import Foundation
import Combine

// MARK: - NetworkManager
class NetworkManager: ObservableObject {
    static let shared = NetworkManager()
    
    // Base URL - Update this to your backend server URL
    private let baseURL = "https://healthbridgeus.com/api"
    
    @Published var isLoading = false
    @Published var error: NetworkError?
    
    private let session: URLSession
    private let decoder: JSONDecoder
    
    init() {
        let configuration = URLSessionConfiguration.default
        configuration.timeoutIntervalForRequest = 30
        configuration.timeoutIntervalForResource = 60
        self.session = URLSession(configuration: configuration)
        
        self.decoder = JSONDecoder()
        self.decoder.keyDecodingStrategy = .convertFromSnakeCase
    }
    
    // MARK: - Error Types
    enum NetworkError: Error, LocalizedError {
        case invalidURL
        case requestFailed(Error)
        case invalidResponse
        case decodingFailed(Error)
        case serverError(Int)
        case noData
        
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
            case .serverError(let code):
                return "Server error: \(code)"
            case .noData:
                return "No data received"
            }
        }
    }
    
    // MARK: - Generic Request Methods
    private func get<T: Decodable>(_ endpoint: String) async throws -> T {
        guard let url = URL(string: "\(baseURL)\(endpoint)") else {
            throw NetworkError.invalidURL
        }
        
        var request = URLRequest(url: url)
        request.httpMethod = "GET"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        
        let (data, response) = try await session.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse else {
            throw NetworkError.invalidResponse
        }
        
        guard (200...299).contains(httpResponse.statusCode) else {
            throw NetworkError.serverError(httpResponse.statusCode)
        }
        
        do {
            return try decoder.decode(T.self, from: data)
        } catch {
            throw NetworkError.decodingFailed(error)
        }
    }
    
    private func post<T: Encodable, R: Decodable>(_ endpoint: String, body: T) async throws -> R {
        guard let url = URL(string: "\(baseURL)\(endpoint)") else {
            throw NetworkError.invalidURL
        }
        
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(body)
        
        let (data, response) = try await session.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse else {
            throw NetworkError.invalidResponse
        }
        
        guard (200...299).contains(httpResponse.statusCode) else {
            throw NetworkError.serverError(httpResponse.statusCode)
        }
        
        do {
            return try decoder.decode(R.self, from: data)
        } catch {
            throw NetworkError.decodingFailed(error)
        }
    }
    
    private func post<T: Encodable>(_ endpoint: String, body: T) async throws {
        guard let url = URL(string: "\(baseURL)\(endpoint)") else {
            throw NetworkError.invalidURL
        }
        
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(body)
        
        let (_, response) = try await session.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse else {
            throw NetworkError.invalidResponse
        }
        
        guard (200...299).contains(httpResponse.statusCode) else {
            throw NetworkError.serverError(httpResponse.statusCode)
        }
    }
    
    // MARK: - Clinics API
    func fetchClinics(
        state: String? = nil,
        type: String? = nil,
        specialty: String? = nil,
        insurance: String? = nil,
        search: String? = nil
    ) async -> [Clinic] {
        var queryItems: [String] = []
        
        if let state = state, !state.isEmpty, state != "all" {
            queryItems.append("state=\(state)")
        }
        if let type = type, !type.isEmpty, type != "all" {
            queryItems.append("type=\(type)")
        }
        if let specialty = specialty, !specialty.isEmpty, specialty != "all" {
            queryItems.append("specialty=\(specialty)")
        }
        if let insurance = insurance, !insurance.isEmpty, insurance != "all" {
            queryItems.append("insurance=\(insurance)")
        }
        if let search = search, !search.isEmpty {
            queryItems.append("search=\(search.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? search)")
        }
        
        let queryString = queryItems.isEmpty ? "" : "?\(queryItems.joined(separator: "&"))"
        
        do {
            let clinics: [Clinic] = try await get("/clinics\(queryString)")
            return clinics
        } catch {
            print("Error fetching clinics: \(error)")
            return []
        }
    }
    
    func fetchClinic(id: Int) async -> Clinic? {
        do {
            return try await get("/clinics/\(id)")
        } catch {
            print("Error fetching clinic: \(error)")
            return nil
        }
    }
    
    func fetchFilterOptions() async -> FilterOptions? {
        do {
            return try await get("/clinics/filters")
        } catch {
            print("Error fetching filter options: \(error)")
            return nil
        }
    }
    
    // MARK: - Reviews API
    func fetchReviews(clinicId: Int) async -> [Review] {
        do {
            return try await get("/reviews/\(clinicId)")
        } catch {
            print("Error fetching reviews: \(error)")
            return []
        }
    }
    
    func submitReview(clinicId: Int, rating: Int, comment: String, authorName: String) async -> Bool {
        struct ReviewPayload: Encodable {
            let clinicId: Int
            let rating: Int
            let comment: String
            let authorName: String
        }
        
        do {
            try await post("/reviews", body: ReviewPayload(
                clinicId: clinicId,
                rating: rating,
                comment: comment,
                authorName: authorName
            ))
            return true
        } catch {
            print("Error submitting review: \(error)")
            return false
        }
    }
    
    // MARK: - Contact API
    func submitContactForm(name: String, email: String, subject: String, message: String) async -> Bool {
        do {
            try await post("/contact", body: ContactSubmission(
                name: name,
                email: email,
                subject: subject,
                message: message
            ))
            return true
        } catch {
            print("Error submitting contact form: \(error)")
            return false
        }
    }
    
    // MARK: - Donations API
    func trackDonation(donation: Donation) async -> Bool {
        do {
            try await post("/donations/track", body: donation)
            return true
        } catch {
            print("Error tracking donation: \(error)")
            return false
        }
    }
    
    // MARK: - Newsletter API
    func fetchNewsletterPosts() async -> [NewsletterPost] {
        do {
            return try await get("/newsletter")
        } catch {
            print("Error fetching newsletter posts: \(error)")
            return []
        }
    }
    
    func subscribeToNewsletter(fullName: String, email: String) async -> Bool {
        do {
            try await post("/newsletter/subscribe", body: NewsletterSubscription(
                fullName: fullName,
                email: email,
                preferences: "all"
            ))
            return true
        } catch {
            print("Error subscribing to newsletter: \(error)")
            return false
        }
    }
    
    func subscribeToNewsletter(email: String) async -> Bool {
        do {
            try await post("/newsletter/subscribe", body: NewsletterSubscription(
                fullName: "",
                email: email,
                preferences: "all"
            ))
            return true
        } catch {
            print("Error subscribing to newsletter: \(error)")
            return false
        }
    }
    
    // MARK: - Eligibility Programs API
    func fetchEligibilityPrograms() async -> [EligibilityProgram] {
        do {
            return try await get("/eligibility-programs")
        } catch {
            print("Error fetching eligibility programs: \(error)")
            return []
        }
    }
    
    // MARK: - Notifications API
    func fetchNotifications(clinicId: Int? = nil) async -> [AppNotification] {
        let endpoint = clinicId != nil ? "/notifications?clinicId=\(clinicId!)" : "/notifications"
        do {
            return try await get(endpoint)
        } catch {
            print("Error fetching notifications: \(error)")
            return []
        }
    }
    
    func markNotificationAsRead(id: Int) async -> Bool {
        do {
            try await post("/notifications/\(id)/read", body: EmptyBody())
            return true
        } catch {
            print("Error marking notification as read: \(error)")
            return false
        }
    }
    
    // MARK: - Visit Count
    func fetchVisitCount() async -> Int? {
        struct MetricResponse: Decodable {
            let metricValue: Int
        }
        
        do {
            let response: [SiteMetric] = try await get("/metrics")
            return response.first(where: { $0.metricName == "total_visits" })?.metricValue
        } catch {
            print("Error fetching visit count: \(error)")
            return nil
        }
    }
}

// Empty body for POST requests without payload
struct EmptyBody: Encodable {}
