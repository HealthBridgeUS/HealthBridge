import Foundation

// MARK: - Location
struct Location: Codable, Hashable {
    let lat: Double
    let lng: Double
    let address: String
}

// MARK: - Service
struct Service: Codable, Hashable {
    let service: String
    let fee: Double
}

// MARK: - Clinic
struct Clinic: Codable, Identifiable, Hashable {
    let id: Int
    let name: String
    let type: String
    let services: [Service]
    let location: Location
    let contact: String
    let specialties: [String]
    let acceptedInsurance: [String]
    let verificationStatus: String
    let lastVerifiedAt: String?
    let lastVerifiedBy: String?
    let isLocked: Bool
    let lockedReason: String?
    let lockedBy: String?
    let lockedAt: String?
    let state: String
    let city: String
    let phone: String
    let website: String
    let rating: Double?
    let reviewCount: Int?
    let hours: String
    let languages: [String]
    let additionalInfo: String
    let priceRange: String
}

// MARK: - Review
struct Review: Codable, Identifiable {
    let id: Int
    let clinicId: Int
    let rating: Int
    let comment: String
    let authorName: String
    let createdAt: String
}

// MARK: - ContactSubmission
struct ContactSubmission: Codable {
    let name: String
    let email: String
    let subject: String
    let message: String
}

// MARK: - Donation
struct Donation: Codable {
    let fullName: String
    let email: String
    let amount: String
    let message: String?
    let charity: String?
    let paymentMethod: String
    let status: String
}

// MARK: - User
struct User: Codable, Identifiable {
    let id: String
    let email: String?
    let firstName: String?
    let lastName: String?
    let profileImageUrl: String?
    let createdAt: String?
    let updatedAt: String?
    let preferredLanguage: String?
    let phoneNumber: String?
    let isEmailVerified: Bool?
    let isPhoneVerified: Bool?
}

// MARK: - EligibilityProgram
struct EligibilityProgram: Codable, Identifiable {
    let id: Int
    let name: String
    let description: String
    let requirements: EligibilityRequirements
    let applicationInstructions: [String]
    let officialLinks: [OfficialLink]
}

struct EligibilityRequirements: Codable {
    let minIncome: Double
    let maxIncome: Double?
    let minAge: Int?
    let maxAge: Int?
    let citizenship: String?
    let residency: String?
    
    init(minIncome: Double, maxIncome: Double?, minAge: Int? = nil, maxAge: Int? = nil, citizenship: String? = nil, residency: String? = nil) {
        self.minIncome = minIncome
        self.maxIncome = maxIncome
        self.minAge = minAge
        self.maxAge = maxAge
        self.citizenship = citizenship
        self.residency = residency
    }
}

struct OfficialLink: Codable {
    let name: String
    let url: String
}

// MARK: - Newsletter
struct NewsletterPost: Codable, Identifiable {
    let id: Int
    let title: String
    let content: String
    let summary: String
    let author: String
    let isPublished: Bool
    let publishedAt: String?
    let createdAt: String
    let updatedAt: String
    let category: String
    let tags: [String]
    let priority: String  // "normal", "high", "urgent"
}

struct NewsletterSubscription: Codable {
    let fullName: String
    let email: String
    let preferences: String
}

// MARK: - Site Metrics
struct SiteMetric: Codable {
    let id: Int
    let metricName: String
    let metricValue: Int
    let lastUpdated: String
}

// MARK: - Notification
struct AppNotification: Codable, Identifiable {
    let id: Int
    let title: String
    let message: String
    let type: String
    let isRead: Bool
    let createdAt: String
    let clinicId: Int?
}

// MARK: - Filter Options
struct FilterOptions: Codable {
    let states: [String]
    let types: [String]
    let specialties: [String]
    let insurances: [String]
}

// MARK: - Eligibility Input & Result
struct EligibilityInput {
    var income: Double
    var householdSize: Int
    var state: String
    var age: Int
    var isPregnant: Bool
    var hasDisability: Bool
    var isUndocumented: Bool
    var recentlyLostInsurance: Bool
}

struct EligibilityResult {
    let eligible: Bool
    let primaryMessage: String
    let explanation: String
    let programs: [String]
    let benefits: [String]
    let nextSteps: [String]
    let specialNotes: [String]
    let enrollmentUrl: String
}

// MARK: - US States
struct USState: Identifiable {
    let id: String
    let code: String
    let name: String
    
    static let allStates: [USState] = [
        USState(id: "AL", code: "AL", name: "Alabama"),
        USState(id: "AK", code: "AK", name: "Alaska"),
        USState(id: "AZ", code: "AZ", name: "Arizona"),
        USState(id: "AR", code: "AR", name: "Arkansas"),
        USState(id: "CA", code: "CA", name: "California"),
        USState(id: "CO", code: "CO", name: "Colorado"),
        USState(id: "CT", code: "CT", name: "Connecticut"),
        USState(id: "DE", code: "DE", name: "Delaware"),
        USState(id: "FL", code: "FL", name: "Florida"),
        USState(id: "GA", code: "GA", name: "Georgia"),
        USState(id: "HI", code: "HI", name: "Hawaii"),
        USState(id: "ID", code: "ID", name: "Idaho"),
        USState(id: "IL", code: "IL", name: "Illinois"),
        USState(id: "IN", code: "IN", name: "Indiana"),
        USState(id: "IA", code: "IA", name: "Iowa"),
        USState(id: "KS", code: "KS", name: "Kansas"),
        USState(id: "KY", code: "KY", name: "Kentucky"),
        USState(id: "LA", code: "LA", name: "Louisiana"),
        USState(id: "ME", code: "ME", name: "Maine"),
        USState(id: "MD", code: "MD", name: "Maryland"),
        USState(id: "MA", code: "MA", name: "Massachusetts"),
        USState(id: "MI", code: "MI", name: "Michigan"),
        USState(id: "MN", code: "MN", name: "Minnesota"),
        USState(id: "MS", code: "MS", name: "Mississippi"),
        USState(id: "MO", code: "MO", name: "Missouri"),
        USState(id: "MT", code: "MT", name: "Montana"),
        USState(id: "NE", code: "NE", name: "Nebraska"),
        USState(id: "NV", code: "NV", name: "Nevada"),
        USState(id: "NH", code: "NH", name: "New Hampshire"),
        USState(id: "NJ", code: "NJ", name: "New Jersey"),
        USState(id: "NM", code: "NM", name: "New Mexico"),
        USState(id: "NY", code: "NY", name: "New York"),
        USState(id: "NC", code: "NC", name: "North Carolina"),
        USState(id: "ND", code: "ND", name: "North Dakota"),
        USState(id: "OH", code: "OH", name: "Ohio"),
        USState(id: "OK", code: "OK", name: "Oklahoma"),
        USState(id: "OR", code: "OR", name: "Oregon"),
        USState(id: "PA", code: "PA", name: "Pennsylvania"),
        USState(id: "RI", code: "RI", name: "Rhode Island"),
        USState(id: "SC", code: "SC", name: "South Carolina"),
        USState(id: "SD", code: "SD", name: "South Dakota"),
        USState(id: "TN", code: "TN", name: "Tennessee"),
        USState(id: "TX", code: "TX", name: "Texas"),
        USState(id: "UT", code: "UT", name: "Utah"),
        USState(id: "VT", code: "VT", name: "Vermont"),
        USState(id: "VA", code: "VA", name: "Virginia"),
        USState(id: "WA", code: "WA", name: "Washington"),
        USState(id: "WV", code: "WV", name: "West Virginia"),
        USState(id: "WI", code: "WI", name: "Wisconsin"),
        USState(id: "WY", code: "WY", name: "Wyoming")
    ]
}

// MARK: - Insurance Provider
struct InsuranceProvider: Identifiable {
    let id: String
    let name: String
    let type: String
    let description: String
    let website: String
    let phone: String
    let states: [String]
}

// MARK: - Charity
struct Charity: Identifiable {
    let id: String
    let name: String
    
    static let allCharities: [Charity] = [
        Charity(id: "health-bridge", name: "HealthBridge Foundation"),
        Charity(id: "childrens-health", name: "Children's Health Initiative"),
        Charity(id: "community-care", name: "Community Care Coalition"),
        Charity(id: "medical-access", name: "Medical Access for All"),
        Charity(id: "mental-health", name: "Mental Health Alliance")
    ]
}
