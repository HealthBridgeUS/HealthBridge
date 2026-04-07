import Foundation
import Combine
import Network

// MARK: - NetworkManager (Hybrid Online/Offline Mode)
class NetworkManager: ObservableObject {
    static let shared = NetworkManager()
    
    @Published var isLoading = false
    @Published var error: NetworkError?
    @Published var isOnline = false
    
    private let localData = LocalDataManager.shared
    private var cachedClinics: [Clinic] = []
    private let monitor = NWPathMonitor()
    private let monitorQueue = DispatchQueue(label: "NetworkMonitor")
    
    private let baseURL = "https://healthbridgeus.com"
    
    init() {
        cachedClinics = localData.loadClinics()
        startNetworkMonitoring()
    }
    
    private func startNetworkMonitoring() {
        monitor.pathUpdateHandler = { [weak self] path in
            DispatchQueue.main.async {
                self?.isOnline = path.status == .satisfied
            }
        }
        monitor.start(queue: monitorQueue)
    }
    
    // MARK: - Error Types
    enum NetworkError: Error, LocalizedError {
        case invalidURL
        case requestFailed(Error)
        case invalidResponse
        case decodingFailed(Error)
        case serverError(Int)
        case noData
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
            case .serverError(let code):
                return "Server error: \(code)"
            case .noData:
                return "No data received"
            case .offlineMode:
                return "You are currently offline. This feature requires an internet connection."
            }
        }
    }
    
    // MARK: - Generic API Request
    private func apiRequest<T: Decodable>(
        endpoint: String,
        method: String = "GET",
        body: Data? = nil
    ) async throws -> T {
        guard let url = URL(string: "\(baseURL)\(endpoint)") else {
            throw NetworkError.invalidURL
        }
        
        var request = URLRequest(url: url)
        request.httpMethod = method
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        
        if let body = body {
            request.httpBody = body
        }
        
        let (data, response) = try await URLSession.shared.data(for: request)
        
        guard let httpResponse = response as? HTTPURLResponse else {
            throw NetworkError.invalidResponse
        }
        
        guard 200..<300 ~= httpResponse.statusCode else {
            throw NetworkError.serverError(httpResponse.statusCode)
        }
        
        do {
            let decoder = JSONDecoder()
            return try decoder.decode(T.self, from: data)
        } catch {
            throw NetworkError.decodingFailed(error)
        }
    }
    
    // MARK: - Clinics API (Hybrid: Online API or Offline Cache)
    func fetchClinics(
        state: String? = nil,
        type: String? = nil,
        specialty: String? = nil,
        insurance: String? = nil,
        search: String? = nil
    ) async -> [Clinic] {
        await MainActor.run { isLoading = true }
        
        var clinics: [Clinic] = []
        
        if isOnline {
            do {
                var queryItems: [URLQueryItem] = []
                if let state = state, state != "all" {
                    queryItems.append(URLQueryItem(name: "state", value: state))
                }
                if let type = type, type != "all" {
                    queryItems.append(URLQueryItem(name: "type", value: type))
                }
                if let specialty = specialty, specialty != "all" {
                    queryItems.append(URLQueryItem(name: "specialty", value: specialty))
                }
                if let insurance = insurance, insurance != "all" {
                    queryItems.append(URLQueryItem(name: "insurance", value: insurance))
                }
                if let search = search, !search.isEmpty {
                    queryItems.append(URLQueryItem(name: "search", value: search))
                }
                
                var urlComponents = URLComponents(string: "\(baseURL)/api/clinics")!
                if !queryItems.isEmpty {
                    urlComponents.queryItems = queryItems
                }
                
                guard let url = urlComponents.url else {
                    throw NetworkError.invalidURL
                }
                
                let (data, response) = try await URLSession.shared.data(from: url)
                
                guard let httpResponse = response as? HTTPURLResponse,
                      200..<300 ~= httpResponse.statusCode else {
                    throw NetworkError.invalidResponse
                }
                
                clinics = try JSONDecoder().decode([Clinic].self, from: data)
            } catch {
                print("Online fetch failed, using cached data: \(error)")
                clinics = localData.filterClinics(
                    clinics: cachedClinics,
                    state: state,
                    type: type,
                    specialty: specialty,
                    insurance: insurance,
                    search: search
                )
            }
        } else {
            clinics = localData.filterClinics(
                clinics: cachedClinics,
                state: state,
                type: type,
                specialty: specialty,
                insurance: insurance,
                search: search
            )
        }
        
        await MainActor.run { isLoading = false }
        return clinics
    }
    
    func fetchClinic(id: Int) async -> Clinic? {
        if isOnline {
            do {
                return try await apiRequest(endpoint: "/api/clinics/\(id)")
            } catch {
                return cachedClinics.first { $0.id == id }
            }
        }
        return cachedClinics.first { $0.id == id }
    }
    
    func fetchFilterOptions() async -> FilterOptions? {
        if isOnline {
            do {
                return try await apiRequest(endpoint: "/api/clinics/filters")
            } catch {
                return localData.getFilterOptions(from: cachedClinics)
            }
        }
        return localData.getFilterOptions(from: cachedClinics)
    }
    
    // MARK: - Add Clinic API (Online Only)
    func addClinic(_ clinic: NewClinic) async throws -> Clinic {
        guard isOnline else {
            throw NetworkError.offlineMode
        }
        
        let encoder = JSONEncoder()
        let body = try encoder.encode(clinic)
        
        return try await apiRequest(endpoint: "/api/clinics", method: "POST", body: body)
    }
    
    // MARK: - Submit Clinic Change (For approval workflow)
    func submitClinicChange(_ change: ClinicChangeSubmission) async throws -> Bool {
        guard isOnline else {
            throw NetworkError.offlineMode
        }
        
        let encoder = JSONEncoder()
        let body = try encoder.encode(change)
        
        let _: ClinicChangeResponse = try await apiRequest(endpoint: "/api/clinic-changes", method: "POST", body: body)
        return true
    }
    
    // MARK: - Reviews API
    private var localReviews: [Int: [Review]] = [:]
    
    func fetchReviews(clinicId: Int) async -> [Review] {
        if isOnline {
            do {
                return try await apiRequest(endpoint: "/api/clinics/\(clinicId)/reviews")
            } catch {
                return localReviews[clinicId] ?? []
            }
        }
        return localReviews[clinicId] ?? []
    }
    
    func submitReview(clinicId: Int, rating: Int, comment: String, authorName: String) async -> Bool {
        let newReview = Review(
            id: Int.random(in: 1000...9999),
            clinicId: clinicId,
            rating: rating,
            comment: comment,
            authorName: authorName,
            createdAt: ISO8601DateFormatter().string(from: Date())
        )
        
        if isOnline {
            do {
                let reviewRequest = ReviewSubmission(
                    clinicId: clinicId,
                    rating: rating,
                    comment: comment,
                    authorName: authorName
                )
                let body = try JSONEncoder().encode(reviewRequest)
                let _: Review = try await apiRequest(endpoint: "/api/reviews", method: "POST", body: body)
                return true
            } catch {
                if localReviews[clinicId] == nil {
                    localReviews[clinicId] = []
                }
                localReviews[clinicId]?.append(newReview)
                return true
            }
        }
        
        if localReviews[clinicId] == nil {
            localReviews[clinicId] = []
        }
        localReviews[clinicId]?.append(newReview)
        return true
    }
    
    // MARK: - Contact API
    func submitContactForm(name: String, email: String, subject: String, message: String) async -> Bool {
        guard isOnline else { return false }
        do {
            let body = try JSONEncoder().encode([
                "name": name,
                "email": email,
                "subject": subject,
                "message": message
            ])
            let _: ContactResponse = try await apiRequest(endpoint: "/api/contact", method: "POST", body: body)
            return true
        } catch {
            return false
        }
    }
    
    // MARK: - Donations API
    func trackDonation(donation: Donation) async -> Bool {
        if isOnline {
            do {
                let body = try JSONEncoder().encode(donation)
                let _: DonationResponse = try await apiRequest(endpoint: "/api/donations", method: "POST", body: body)
                return true
            } catch {
                return true
            }
        }
        return true
    }
    
    // MARK: - Newsletter API
    func fetchNewsletterPosts() async -> [NewsletterPost] {
        if isOnline {
            do {
                return try await apiRequest(endpoint: "/api/newsletter")
            } catch {
                return localData.loadNewsletterPosts()
            }
        }
        return localData.loadNewsletterPosts()
    }
    
    private var newsletterSubscribers: [String] = []
    
    func subscribeToNewsletter(fullName: String, email: String) async -> Bool {
        if isOnline {
            do {
                let body = try JSONEncoder().encode(["fullName": fullName, "email": email])
                let _: SubscriptionResponse = try await apiRequest(endpoint: "/api/newsletter/subscribe", method: "POST", body: body)
                return true
            } catch {
                newsletterSubscribers.append(email)
                return true
            }
        }
        newsletterSubscribers.append(email)
        return true
    }
    
    func subscribeToNewsletter(email: String) async -> Bool {
        return await subscribeToNewsletter(fullName: "", email: email)
    }
    
    // MARK: - Push Notification Device Token Registration
    func registerDeviceToken(_ token: String) async -> Bool {
        guard isOnline else {
            print("Cannot register device token while offline")
            return false
        }
        
        do {
            let body = try JSONEncoder().encode([
                "deviceToken": token,
                "platform": "ios"
            ])
            let _: DeviceTokenResponse = try await apiRequest(endpoint: "/api/device-tokens", method: "POST", body: body)
            print("Device token registered successfully")
            return true
        } catch {
            print("Failed to register device token: \(error)")
            return false
        }
    }
    
    func deactivateDeviceToken(_ token: String) async -> Bool {
        guard isOnline else { return false }
        
        do {
            guard let url = URL(string: "\(baseURL)/api/device-tokens/\(token)") else {
                return false
            }
            var request = URLRequest(url: url)
            request.httpMethod = "DELETE"
            let (_, response) = try await URLSession.shared.data(for: request)
            guard let httpResponse = response as? HTTPURLResponse,
                  200..<300 ~= httpResponse.statusCode else {
                return false
            }
            return true
        } catch {
            return false
        }
    }
    
    // MARK: - Eligibility Programs API
    func fetchEligibilityPrograms() async -> [EligibilityProgram] {
        if isOnline {
            do {
                return try await apiRequest(endpoint: "/api/eligibility-programs")
            } catch {
                return localData.loadEligibilityPrograms()
            }
        }
        return localData.loadEligibilityPrograms()
    }
    
    // MARK: - Notifications API
    private var localNotifications: [AppNotification] = [
        AppNotification(
            id: 1,
            title: "Welcome to HealthBridge!",
            message: "Thank you for downloading the app. Explore healthcare resources near you.",
            type: "info",
            isRead: false,
            createdAt: ISO8601DateFormatter().string(from: Date()),
            clinicId: nil
        )
    ]
    
    func fetchNotifications(clinicId: Int? = nil) async -> [AppNotification] {
        if let clinicId = clinicId {
            return localNotifications.filter { $0.clinicId == clinicId }
        }
        return localNotifications
    }
    
    func markNotificationAsRead(id: Int) async -> Bool {
        if let index = localNotifications.firstIndex(where: { $0.id == id }) {
            var notification = localNotifications[index]
            notification = AppNotification(
                id: notification.id,
                title: notification.title,
                message: notification.message,
                type: notification.type,
                isRead: true,
                createdAt: notification.createdAt,
                clinicId: notification.clinicId
            )
            localNotifications[index] = notification
            return true
        }
        return false
    }
    
    // MARK: - Visit Count
    func fetchVisitCount() async -> Int? {
        if isOnline {
            do {
                let response: MetricResponse = try await apiRequest(endpoint: "/api/metrics/unique_visitors")
                return response.count
            } catch {
                return 329
            }
        }
        return 329
    }

    // MARK: - Events API
    func fetchEvents() async -> (upcoming: [RemoteEvent], previous: [RemoteEvent])? {
        if isOnline {
            do {
                let response: EventsResponse = try await apiRequest(endpoint: "/api/events")
                return (upcoming: response.upcoming, previous: response.previous)
            } catch {
                print("Failed to fetch events: \(error)")
                return nil
            }
        }
        return nil
    }
}

// MARK: - Request/Response Types
struct NewClinic: Codable {
    let name: String
    let type: String
    let services: [ServiceItem]
    let location: ClinicLocation
    let contact: String
    let specialties: [String]
    let acceptedInsurance: [String]
    let state: String
    let city: String
    let phone: String
    let website: String
    let hours: String
    let languages: [String]
    let additionalInfo: String
    let priceRange: String
}

struct ServiceItem: Codable {
    let service: String
    let fee: Int
}

struct ClinicLocation: Codable {
    let lat: Double
    let lng: Double
    let address: String
}

struct ClinicChangeSubmission: Codable {
    let clinicId: Int
    let changeType: String
    let previousValue: String?
    let newValue: String
    let submittedBy: String
}

struct ClinicChangeResponse: Codable {
    let id: Int
}

struct ContactResponse: Codable {
    let id: Int?
    let message: String?
}

struct DonationResponse: Codable {
    let id: Int?
    let message: String?
}

struct SubscriptionResponse: Codable {
    let id: Int?
    let message: String?
}

struct DeviceTokenResponse: Codable {
    let success: Bool
    let id: Int?
}

struct MetricResponse: Codable {
    let name: String?
    let count: Int
}

struct ReviewSubmission: Codable {
    let clinicId: Int
    let rating: Int
    let comment: String
    let authorName: String
}

struct EmptyBody: Encodable {}

struct EventsResponse: Codable {
    let upcoming: [RemoteEvent]
    let previous: [RemoteEvent]
}

struct RemoteEvent: Codable, Identifiable {
    let id: Int
    let title: String
    let date: String
    let dateDisplay: String?
    let location: String
    let description: String
    let images: [String]?
    let headerImage: String?
    let badge: String?
    let hashtag: String?
    let coHost: String?
    let link: String?
    let linkLabel: String?

    enum CodingKeys: String, CodingKey {
        case id, title, date, dateDisplay, location, description, images, headerImage, badge, hashtag, coHost, link, linkLabel
    }
}
