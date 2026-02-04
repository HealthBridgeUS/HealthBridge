import Foundation
import Combine

// MARK: - NetworkManager (Offline Mode for Swift Playgrounds)
class NetworkManager: ObservableObject {
    static let shared = NetworkManager()
    
    @Published var isLoading = false
    @Published var error: NetworkError?
    
    private let localData = LocalDataManager.shared
    private var allClinics: [Clinic] = []
    
    init() {
        allClinics = localData.loadClinics()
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
                return "App is running in offline mode"
            }
        }
    }
    
    // MARK: - Clinics API (Local Data)
    func fetchClinics(
        state: String? = nil,
        type: String? = nil,
        specialty: String? = nil,
        insurance: String? = nil,
        search: String? = nil
    ) async -> [Clinic] {
        await MainActor.run { isLoading = true }
        
        // Simulate slight delay for natural feel
        try? await Task.sleep(nanoseconds: 100_000_000)
        
        let filtered = localData.filterClinics(
            clinics: allClinics,
            state: state,
            type: type,
            specialty: specialty,
            insurance: insurance,
            search: search
        )
        
        await MainActor.run { isLoading = false }
        return filtered
    }
    
    func fetchClinic(id: Int) async -> Clinic? {
        return allClinics.first { $0.id == id }
    }
    
    func fetchFilterOptions() async -> FilterOptions? {
        return localData.getFilterOptions(from: allClinics)
    }
    
    // MARK: - Reviews API (Local Storage)
    private var localReviews: [Int: [Review]] = [:]
    
    func fetchReviews(clinicId: Int) async -> [Review] {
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
        
        if localReviews[clinicId] == nil {
            localReviews[clinicId] = []
        }
        localReviews[clinicId]?.append(newReview)
        
        return true
    }
    
    // MARK: - Contact API (Local - Always succeeds)
    func submitContactForm(name: String, email: String, subject: String, message: String) async -> Bool {
        // In offline mode, pretend submission succeeded
        // In a real app, this could be queued for later submission
        try? await Task.sleep(nanoseconds: 500_000_000)
        return true
    }
    
    // MARK: - Donations API (Local - Always succeeds)
    func trackDonation(donation: Donation) async -> Bool {
        try? await Task.sleep(nanoseconds: 500_000_000)
        return true
    }
    
    // MARK: - Newsletter API (Local Data)
    func fetchNewsletterPosts() async -> [NewsletterPost] {
        return localData.loadNewsletterPosts()
    }
    
    private var newsletterSubscribers: [String] = []
    
    func subscribeToNewsletter(fullName: String, email: String) async -> Bool {
        newsletterSubscribers.append(email)
        return true
    }
    
    func subscribeToNewsletter(email: String) async -> Bool {
        newsletterSubscribers.append(email)
        return true
    }
    
    // MARK: - Eligibility Programs API (Local Data)
    func fetchEligibilityPrograms() async -> [EligibilityProgram] {
        return localData.loadEligibilityPrograms()
    }
    
    // MARK: - Notifications API (Local)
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
    
    // MARK: - Visit Count (Local)
    func fetchVisitCount() async -> Int? {
        return 329
    }
}

// Empty body for POST requests without payload
struct EmptyBody: Encodable {}
