import Foundation

struct AIMessage {
    let role: String
    let content: String
}

struct AIResponse: Codable {
    let response: String
}

struct AIRequest: Codable {
    let messages: [[String: String]]
    let language: String
}

class AIService {
    static let shared = AIService()

    private let baseURL = "https://healthbridgeus.com"
    private let maxMessagesPerHour = 20
    private var messageCounts: [String: (count: Int, resetTime: Date)] = [:]

    enum AIError: Error, LocalizedError {
        case invalidURL
        case requestFailed(Error)
        case invalidResponse
        case decodingFailed(Error)
        case serverError(Int, String)
        case rateLimited(Int)
        case offlineMode

        var errorDescription: String? {
            switch self {
            case .invalidURL:
                return "Invalid URL"
            case .requestFailed(let error):
                return "Request failed: \(error.localizedDescription)"
            case .invalidResponse:
                return "Invalid server response"
            case .decodingFailed(let error):
                return "Failed to decode response: \(error.localizedDescription)"
            case .serverError(let code, let message):
                return "Server error \(code): \(message)"
            case .rateLimited(let resetIn):
                return "Rate limited. Try again in \(resetIn) seconds"
            case .offlineMode:
                return "You are currently offline"
            }
        }
    }

    func sendMessage(messages: [AIMessage], language: String, clientIP: String) async throws -> String {
        // Check rate limit
        let currentTime = Date()
        let key = clientIP

        if let (count, resetTime) = messageCounts[key] {
            if currentTime < resetTime {
                if count >= maxMessagesPerHour {
                    let resetIn = Int(resetTime.timeIntervalSince(currentTime))
                    throw AIError.rateLimited(resetIn)
                }
                messageCounts[key] = (count + 1, resetTime)
            } else {
                messageCounts[key] = (1, currentTime.addingTimeInterval(3600))
            }
        } else {
            messageCounts[key] = (1, currentTime.addingTimeInterval(3600))
        }

        guard let url = URL(string: "\(baseURL)/api/chat") else {
            throw AIError.invalidURL
        }

        let messagesArray = messages.map { ["role": $0.role, "content": $0.content] }
        let request = AIRequest(messages: messagesArray, language: language)

        var urlRequest = URLRequest(url: url)
        urlRequest.httpMethod = "POST"
        urlRequest.setValue("application/json", forHTTPHeaderField: "Content-Type")
        urlRequest.httpBody = try JSONEncoder().encode(request)

        let (data, response) = try await URLSession.shared.data(for: urlRequest)

        guard let httpResponse = response as? HTTPURLResponse else {
            throw AIError.invalidResponse
        }

        // Check for rate limit response (429)
        if httpResponse.statusCode == 429 {
            if let responseData = try? JSONDecoder().decode([String: Int].self, from: data),
               let retryAfter = responseData["retryAfter"] ?? responseData["reset"] {
                throw AIError.rateLimited(retryAfter)
            }
            throw AIError.rateLimited(60)
        }

        guard 200..<300 ~= httpResponse.statusCode else {
            if let errorData = try? JSONDecoder().decode([String: String].self, from: data),
               let message = errorData["message"] ?? errorData["error"] {
                throw AIError.serverError(httpResponse.statusCode, message)
            }
            throw AIError.serverError(httpResponse.statusCode, "Unknown error")
        }

        do {
            let decoder = JSONDecoder()
            let aiResponse = try decoder.decode(AIResponse.self, from: data)
            return aiResponse.response
        } catch {
            throw AIError.decodingFailed(error)
        }
    }
}
