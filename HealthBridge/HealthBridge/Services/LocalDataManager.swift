import Foundation

class LocalDataManager {
    static let shared = LocalDataManager()
    
    private var cachedClinics: [Clinic]?
    private var cachedNewsletterPosts: [NewsletterPost]?
    private var cachedEligibilityPrograms: [EligibilityProgram]?
    
    private init() {}
    
    func loadClinics() -> [Clinic] {
        if let cached = cachedClinics {
            return cached
        }
        
        guard let url = Bundle.main.url(forResource: "clinics", withExtension: "json"),
              let data = try? Data(contentsOf: url) else {
            print("Could not load clinics.json")
            return []
        }
        
        let decoder = JSONDecoder()
        
        do {
            let clinics = try decoder.decode([Clinic].self, from: data)
            cachedClinics = clinics
            return clinics
        } catch {
            print("Error decoding clinics: \(error)")
            return []
        }
    }
    
    func loadNewsletterPosts() -> [NewsletterPost] {
        if let cached = cachedNewsletterPosts {
            return cached
        }
        
        let posts = [
            NewsletterPost(
                id: 1,
                title: "First Glow Community Center Event a Success!",
                content: "Over 100 seniors attended our inaugural community health event at the Glow Community Center. The event featured free health screenings, nutrition workshops, and social activities. Thank you to all our volunteers and partners who made this possible!",
                summary: "A recap of our successful community health event at the Glow Community Center.",
                author: "HealthBridge Team",
                isPublished: true,
                publishedAt: "2025-10-12T10:00:00Z",
                createdAt: "2025-10-12T10:00:00Z",
                updatedAt: "2025-10-12T10:00:00Z",
                category: "Events",
                tags: ["community", "event"],
                priority: "normal"
            ),
            NewsletterPost(
                id: 2,
                title: "New Medicare Open Enrollment Period",
                content: "Medicare Open Enrollment runs from October 15 to December 7. This is your chance to review and make changes to your Medicare coverage for next year. Our team is available to help you understand your options.",
                summary: "Medicare Open Enrollment is here — review your coverage options before December 7.",
                author: "HealthBridge Team",
                isPublished: true,
                publishedAt: "2025-10-01T09:00:00Z",
                createdAt: "2025-10-01T09:00:00Z",
                updatedAt: "2025-10-01T09:00:00Z",
                category: "Insurance",
                tags: ["medicare", "enrollment"],
                priority: "high"
            ),
            NewsletterPost(
                id: 3,
                title: "Free Flu Shots Available",
                content: "Protect yourself and your loved ones this flu season. Many of our partner clinics are offering free flu shots for uninsured and underinsured individuals. Check our clinic finder for locations near you.",
                summary: "Free flu shots are available at partner clinics for uninsured and underinsured individuals.",
                author: "HealthBridge Team",
                isPublished: true,
                publishedAt: "2025-09-15T08:00:00Z",
                createdAt: "2025-09-15T08:00:00Z",
                updatedAt: "2025-09-15T08:00:00Z",
                category: "Health Tips",
                tags: ["flu", "vaccination"],
                priority: "normal"
            ),
            NewsletterPost(
                id: 4,
                title: "Understanding Medicaid Expansion",
                content: "Many states have expanded Medicaid coverage under the Affordable Care Act. If you previously didn't qualify, you may now be eligible. Use our coverage quiz to check your eligibility.",
                summary: "Learn how Medicaid expansion may make you newly eligible for coverage.",
                author: "HealthBridge Team",
                isPublished: true,
                publishedAt: "2025-09-01T10:00:00Z",
                createdAt: "2025-09-01T10:00:00Z",
                updatedAt: "2025-09-01T10:00:00Z",
                category: "Insurance",
                tags: ["medicaid", "aca"],
                priority: "normal"
            ),
            NewsletterPost(
                id: 5,
                title: "Mental Health Resources Available",
                content: "Your mental health matters. We've partnered with community health centers across the country to provide accessible mental health services. Many offer sliding scale fees based on income.",
                summary: "Accessible mental health services are now available through our partner clinics.",
                author: "HealthBridge Team",
                isPublished: true,
                publishedAt: "2025-08-20T11:00:00Z",
                createdAt: "2025-08-20T11:00:00Z",
                updatedAt: "2025-08-20T11:00:00Z",
                category: "Resources",
                tags: ["mental health", "wellness"],
                priority: "normal"
            )
        ]
        
        cachedNewsletterPosts = posts
        return posts
    }
    
    func loadEligibilityPrograms() -> [EligibilityProgram] {
        if let cached = cachedEligibilityPrograms {
            return cached
        }
        
        let programs = [
            EligibilityProgram(
                id: 1,
                name: "Medicaid",
                description: "Medicaid provides free or low-cost health coverage to millions of Americans, including eligible low-income adults, children, pregnant women, elderly adults and people with disabilities.",
                requirements: EligibilityRequirements(
                    minIncome: 0,
                    maxIncome: 17774,
                    minAge: 0,
                    maxAge: nil,
                    citizenship: "US Citizen or Qualified Immigrant",
                    residency: "State Resident"
                ),
                applicationInstructions: [
                    "Visit your state's Medicaid website or Healthcare.gov",
                    "Gather required documents (ID, proof of income, residency)",
                    "Complete the application online, by phone, or in person",
                    "Wait for eligibility determination (usually 45 days)"
                ],
                officialLinks: [
                    OfficialLink(name: "Healthcare.gov", url: "https://www.healthcare.gov/medicaid-chip/"),
                    OfficialLink(name: "Find Your State Medicaid", url: "https://www.medicaid.gov/about-us/contact-us/contact-state-page.html")
                ]
            ),
            EligibilityProgram(
                id: 2,
                name: "CHIP (Children's Health Insurance Program)",
                description: "CHIP provides low-cost health coverage to children in families that earn too much money to qualify for Medicaid but can't afford private insurance.",
                requirements: EligibilityRequirements(
                    minIncome: 0,
                    maxIncome: 50000,
                    minAge: 0,
                    maxAge: 19,
                    citizenship: "US Citizen or Qualified Immigrant",
                    residency: "State Resident"
                ),
                applicationInstructions: [
                    "Apply through Healthcare.gov or your state's Medicaid agency",
                    "Provide proof of child's age and family income",
                    "Submit application and await determination"
                ],
                officialLinks: [
                    OfficialLink(name: "InsureKidsNow.gov", url: "https://www.insurekidsnow.gov/")
                ]
            ),
            EligibilityProgram(
                id: 3,
                name: "Medicare",
                description: "Medicare is federal health insurance for people 65 and older, and some younger people with disabilities or certain conditions.",
                requirements: EligibilityRequirements(
                    minIncome: 0,
                    maxIncome: nil,
                    minAge: 65,
                    maxAge: nil,
                    citizenship: "US Citizen or Legal Resident (5+ years)",
                    residency: "US Resident"
                ),
                applicationInstructions: [
                    "Apply 3 months before turning 65",
                    "Visit ssa.gov or call Social Security",
                    "Provide required documentation"
                ],
                officialLinks: [
                    OfficialLink(name: "Medicare.gov", url: "https://www.medicare.gov/"),
                    OfficialLink(name: "Social Security", url: "https://www.ssa.gov/medicare/")
                ]
            ),
            EligibilityProgram(
                id: 4,
                name: "Marketplace Insurance (ACA)",
                description: "The Health Insurance Marketplace offers plans with financial assistance for those who qualify based on income and household size.",
                requirements: EligibilityRequirements(
                    minIncome: 14580,
                    maxIncome: 58320,
                    minAge: 0,
                    maxAge: 64,
                    citizenship: "US Citizen or Lawfully Present",
                    residency: "US Resident"
                ),
                applicationInstructions: [
                    "Visit Healthcare.gov during Open Enrollment (Nov 1 - Jan 15)",
                    "Create an account and complete application",
                    "Compare plans and select coverage",
                    "Pay first premium to activate coverage"
                ],
                officialLinks: [
                    OfficialLink(name: "Healthcare.gov", url: "https://www.healthcare.gov/")
                ]
            )
        ]
        
        cachedEligibilityPrograms = programs
        return programs
    }
    
    func filterClinics(
        clinics: [Clinic],
        state: String? = nil,
        type: String? = nil,
        specialty: String? = nil,
        insurance: String? = nil,
        search: String? = nil
    ) -> [Clinic] {
        var filtered = clinics
        
        if let state = state, !state.isEmpty, state.lowercased() != "all" {
            filtered = filtered.filter { $0.state.lowercased() == state.lowercased() }
        }
        
        if let type = type, !type.isEmpty, type.lowercased() != "all" {
            filtered = filtered.filter { $0.type.lowercased().contains(type.lowercased()) }
        }
        
        if let specialty = specialty, !specialty.isEmpty, specialty.lowercased() != "all" {
            filtered = filtered.filter { clinic in
                clinic.specialties.contains { $0.lowercased().contains(specialty.lowercased()) }
            }
        }
        
        if let insurance = insurance, !insurance.isEmpty, insurance.lowercased() != "all" {
            filtered = filtered.filter { clinic in
                clinic.acceptedInsurance.contains { $0.lowercased().contains(insurance.lowercased()) }
            }
        }
        
        if let search = search, !search.isEmpty {
            let searchLower = search.lowercased()
            filtered = filtered.filter { clinic in
                clinic.name.lowercased().contains(searchLower) ||
                clinic.city.lowercased().contains(searchLower) ||
                clinic.state.lowercased().contains(searchLower) ||
                clinic.type.lowercased().contains(searchLower)
            }
        }
        
        return filtered
    }
    
    func getFilterOptions(from clinics: [Clinic]) -> FilterOptions {
        let states = Array(Set(clinics.compactMap { $0.state.isEmpty ? nil : $0.state })).sorted()
        let types = Array(Set(clinics.map { $0.type })).sorted()
        let specialties = Array(Set(clinics.flatMap { $0.specialties })).sorted()
        let insurances = Array(Set(clinics.flatMap { $0.acceptedInsurance })).sorted()
        
        return FilterOptions(
            states: states,
            types: types,
            specialties: specialties,
            insurances: insurances
        )
    }
}
