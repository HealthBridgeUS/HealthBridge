import Foundation

struct ClinicCard: Codable {
    let clinicId: Int?
    let name: String
    let type: String?
    let address: String?
    let city: String?
    let state: String?
    let phone: String?
    let website: String?
    let services: [String]?
    let acceptedInsurance: [String]?
    let languages: [String]?
    let hours: String?

    enum CodingKeys: String, CodingKey {
        case clinicId = "id"
        case name, type, address, city, state, phone, website
        case services, acceptedInsurance, languages, hours
    }
}
extension ClinicCard: Identifiable {
    var id: String { clinicId.map { "\($0)" } ?? "\(name)-\(city ?? "")-\(state ?? "")" }
}

struct InsuranceProviderCard: Codable {
    let name: String
    let category: String?
    let description: String?
    let states: String?
    let website: String?
    let phone: String?
    let keyFeatures: [String]?
    let lowIncomeOptions: Bool?
    let specialPrograms: [String]?
}
extension InsuranceProviderCard: Identifiable {
    var id: String { name }
}

struct AIMessage: Identifiable, Equatable {
    let id = UUID()
    let role: String
    let content: String
    var clinics: [ClinicCard]?
    var insurance: [InsuranceProviderCard]?

    static func == (lhs: AIMessage, rhs: AIMessage) -> Bool { lhs.id == rhs.id }
}

struct AIResult {
    let response: String
    let clinics: [ClinicCard]?
    let insurance: [InsuranceProviderCard]?
}

class AIService {
    static let shared = AIService()

    private let baseURL = "https://healthbridgeus.com/api/chat"
    private let rateLimitKey = "ai_rate_limit"
    private let messageCountKey = "ai_message_count"
    private let maxMessagesPerHour = 20

    enum AIError: LocalizedError {
        case rateLimited(resetIn: Int)
        case networkError
        case decodingError
        case invalidResponse
        case serverError(String)

        var errorDescription: String? {
            switch self {
            case .rateLimited:
                return "Rate limit reached. Please try again later."
            case .networkError:
                return "Network connection failed. Please check your connection."
            case .decodingError:
                return "Failed to decode response."
            case .invalidResponse:
                return "Invalid response from server."
            case .serverError(let message):
                return message
            }
        }
    }

    func sendMessage(
        messages: [AIMessage],
        language: String,
        clientIP: String
    ) async throws -> AIResult {
        // Check rate limit
        checkAndUpdateRateLimit(for: clientIP)

        let messageCount = UserDefaults.standard.integer(forKey: "\(messageCountKey)_\(clientIP)")
        if messageCount >= maxMessagesPerHour {
            let resetTime = UserDefaults.standard.integer(forKey: "\(rateLimitKey)_\(clientIP)")
            let now = Int(Date().timeIntervalSince1970)
            let secondsUntilReset = max(0, resetTime - now)
            throw AIError.rateLimited(resetIn: secondsUntilReset)
        }

        // Prepare request
        var request = URLRequest(url: URL(string: baseURL)!)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")

        let payload: [String: Any] = [
            "messages": messages.map { ["role": $0.role, "content": $0.content] },
            "language": language
        ]

        request.httpBody = try JSONSerialization.data(withJSONObject: payload)

        // Send request with retry logic
        var lastError: Error?
        for attempt in 1...3 {
            do {
                let (data, response) = try await URLSession.shared.data(for: request)

                guard let httpResponse = response as? HTTPURLResponse else {
                    throw AIError.invalidResponse
                }

                // Handle rate limit response
                if httpResponse.statusCode == 429 {
                    if let retryAfter = httpResponse.value(forHTTPHeaderField: "Retry-After"),
                       let resetSeconds = Int(retryAfter) {
                        let resetTime = Int(Date().timeIntervalSince1970) + resetSeconds
                        UserDefaults.standard.set(resetTime, forKey: "\(rateLimitKey)_\(clientIP)")
                        UserDefaults.standard.set(maxMessagesPerHour, forKey: "\(messageCountKey)_\(clientIP)")
                        throw AIError.rateLimited(resetIn: resetSeconds)
                    }
                }

                guard 200...299 ~= httpResponse.statusCode else {
                    if httpResponse.statusCode >= 500 {
                        throw AIError.networkError
                    }
                    throw AIError.serverError("Server returned \(httpResponse.statusCode)")
                }

                // Decode response — fall back to text-only if structured data fails
                guard let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                      let responseText = json["response"] as? String else {
                    throw AIError.decodingError
                }

                var clinics: [ClinicCard]? = nil
                var insurance: [InsuranceProviderCard]? = nil
                if let clinicsArray = json["clinics"] as? [[String: Any]],
                   let clinicData = try? JSONSerialization.data(withJSONObject: clinicsArray),
                   let decoded = try? JSONDecoder().decode([ClinicCard].self, from: clinicData) {
                    clinics = decoded
                }
                if let insuranceArray = json["insurance"] as? [[String: Any]],
                   let insuranceData = try? JSONSerialization.data(withJSONObject: insuranceArray),
                   let decoded = try? JSONDecoder().decode([InsuranceProviderCard].self, from: insuranceData) {
                    insurance = decoded
                }

                // Update message count on success
                UserDefaults.standard.set(messageCount + 1, forKey: "\(messageCountKey)_\(clientIP)")

                return AIResult(response: responseText, clinics: clinics, insurance: insurance)
            } catch let error as AIError {
                throw error
            } catch {
                lastError = error
                if attempt < 3 {
                    try? await Task.sleep(nanoseconds: 2_000_000_000) // 2 second delay
                }
            }
        }

        throw lastError ?? AIError.networkError
    }

    private func checkAndUpdateRateLimit(for clientIP: String) {
        let now = Int(Date().timeIntervalSince1970)
        let lastResetTime = UserDefaults.standard.integer(forKey: "\(rateLimitKey)_\(clientIP)")

        // Reset counter if hour has passed
        if now >= lastResetTime {
            UserDefaults.standard.set(0, forKey: "\(messageCountKey)_\(clientIP)")
            UserDefaults.standard.set(now + 3600, forKey: "\(rateLimitKey)_\(clientIP)")
        }
    }
}

struct AIResponse: Codable {
    let response: String
    let clinics: [ClinicCard]?
    let insurance: [InsuranceProviderCard]?
}
