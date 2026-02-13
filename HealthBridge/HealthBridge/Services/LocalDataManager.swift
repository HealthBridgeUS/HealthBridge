import Foundation

class LocalDataManager {
    static let shared = LocalDataManager()
    
    private var cachedClinics: [Clinic]?
    private var cachedNewsletterPosts: [NewsletterPost]?
    private var cachedEligibilityPrograms: [EligibilityProgram]?
    
    private init() {}
    
    func loadClinics() -> [Clinic] {
        if let cached = cachedClinics { return cached }
        var allClinics: [Clinic] = []
        allClinics.append(contentsOf: clinicsPart001)
        allClinics.append(contentsOf: clinicsPart002)
        allClinics.append(contentsOf: clinicsPart003)
        allClinics.append(contentsOf: clinicsPart004)
        allClinics.append(contentsOf: clinicsPart005)
        allClinics.append(contentsOf: clinicsPart006)
        allClinics.append(contentsOf: clinicsPart007)
        allClinics.append(contentsOf: clinicsPart008)
        allClinics.append(contentsOf: clinicsPart009)
        allClinics.append(contentsOf: clinicsPart010)
        allClinics.append(contentsOf: clinicsPart011)
        allClinics.append(contentsOf: clinicsPart012)
        allClinics.append(contentsOf: clinicsPart013)
        allClinics.append(contentsOf: clinicsPart014)
        allClinics.append(contentsOf: clinicsPart015)
        allClinics.append(contentsOf: clinicsPart016)
        allClinics.append(contentsOf: clinicsPart017)
        allClinics.append(contentsOf: clinicsPart018)
        allClinics.append(contentsOf: clinicsPart019)
        allClinics.append(contentsOf: clinicsPart020)
        allClinics.append(contentsOf: clinicsPart021)
        allClinics.append(contentsOf: clinicsPart022)
        allClinics.append(contentsOf: clinicsPart023)
        allClinics.append(contentsOf: clinicsPart024)
        allClinics.append(contentsOf: clinicsPart025)
        allClinics.append(contentsOf: clinicsPart026)
        allClinics.append(contentsOf: clinicsPart027)
        allClinics.append(contentsOf: clinicsPart028)
        allClinics.append(contentsOf: clinicsPart029)
        allClinics.append(contentsOf: clinicsPart030)
        allClinics.append(contentsOf: clinicsPart031)
        allClinics.append(contentsOf: clinicsPart032)
        allClinics.append(contentsOf: clinicsPart033)
        allClinics.append(contentsOf: clinicsPart034)
        allClinics.append(contentsOf: clinicsPart035)
        allClinics.append(contentsOf: clinicsPart036)
        allClinics.append(contentsOf: clinicsPart037)
        allClinics.append(contentsOf: clinicsPart038)
        allClinics.append(contentsOf: clinicsPart039)
        allClinics.append(contentsOf: clinicsPart040)
        allClinics.append(contentsOf: clinicsPart041)
        allClinics.append(contentsOf: clinicsPart042)
        allClinics.append(contentsOf: clinicsPart043)
        allClinics.append(contentsOf: clinicsPart044)
        allClinics.append(contentsOf: clinicsPart045)
        allClinics.append(contentsOf: clinicsPart046)
        allClinics.append(contentsOf: clinicsPart047)
        allClinics.append(contentsOf: clinicsPart048)
        allClinics.append(contentsOf: clinicsPart049)
        allClinics.append(contentsOf: clinicsPart050)
        allClinics.append(contentsOf: clinicsPart051)
        allClinics.append(contentsOf: clinicsPart052)
        allClinics.append(contentsOf: clinicsPart053)
        allClinics.append(contentsOf: clinicsPart054)
        allClinics.append(contentsOf: clinicsPart055)
        allClinics.append(contentsOf: clinicsPart056)
        allClinics.append(contentsOf: clinicsPart057)
        allClinics.append(contentsOf: clinicsPart058)
        allClinics.append(contentsOf: clinicsPart059)
        allClinics.append(contentsOf: clinicsPart060)
        allClinics.append(contentsOf: clinicsPart061)
        allClinics.append(contentsOf: clinicsPart062)
        allClinics.append(contentsOf: clinicsPart063)
        allClinics.append(contentsOf: clinicsPart064)
        allClinics.append(contentsOf: clinicsPart065)
        allClinics.append(contentsOf: clinicsPart066)
        allClinics.append(contentsOf: clinicsPart067)
        allClinics.append(contentsOf: clinicsPart068)
        allClinics.append(contentsOf: clinicsPart069)
        allClinics.append(contentsOf: clinicsPart070)
        allClinics.append(contentsOf: clinicsPart071)
        allClinics.append(contentsOf: clinicsPart072)
        allClinics.append(contentsOf: clinicsPart073)
        allClinics.append(contentsOf: clinicsPart074)
        allClinics.append(contentsOf: clinicsPart075)
        allClinics.append(contentsOf: clinicsPart076)
        allClinics.append(contentsOf: clinicsPart077)
        allClinics.append(contentsOf: clinicsPart078)
        allClinics.append(contentsOf: clinicsPart079)
        allClinics.append(contentsOf: clinicsPart080)
        allClinics.append(contentsOf: clinicsPart081)
        allClinics.append(contentsOf: clinicsPart082)
        allClinics.append(contentsOf: clinicsPart083)
        allClinics.append(contentsOf: clinicsPart084)
        allClinics.append(contentsOf: clinicsPart085)
        allClinics.append(contentsOf: clinicsPart086)
        allClinics.append(contentsOf: clinicsPart087)
        allClinics.append(contentsOf: clinicsPart088)
        allClinics.append(contentsOf: clinicsPart089)
        allClinics.append(contentsOf: clinicsPart090)
        allClinics.append(contentsOf: clinicsPart091)
        allClinics.append(contentsOf: clinicsPart092)
        allClinics.append(contentsOf: clinicsPart093)
        allClinics.append(contentsOf: clinicsPart094)
        allClinics.append(contentsOf: clinicsPart095)
        allClinics.append(contentsOf: clinicsPart096)
        allClinics.append(contentsOf: clinicsPart097)
        allClinics.append(contentsOf: clinicsPart098)
        allClinics.append(contentsOf: clinicsPart099)
        allClinics.append(contentsOf: clinicsPart100)
        allClinics.append(contentsOf: clinicsPart101)
        allClinics.append(contentsOf: clinicsPart102)
        allClinics.append(contentsOf: clinicsPart103)
        allClinics.append(contentsOf: clinicsPart104)
        allClinics.append(contentsOf: clinicsPart105)
        allClinics.append(contentsOf: clinicsPart106)
        allClinics.append(contentsOf: clinicsPart107)
        allClinics.append(contentsOf: clinicsPart108)
        allClinics.append(contentsOf: clinicsPart109)
        allClinics.append(contentsOf: clinicsPart110)
        allClinics.append(contentsOf: clinicsPart111)
        allClinics.append(contentsOf: clinicsPart112)
        allClinics.append(contentsOf: clinicsPart113)
        allClinics.append(contentsOf: clinicsPart114)
        allClinics.append(contentsOf: clinicsPart115)
        allClinics.append(contentsOf: clinicsPart116)
        allClinics.append(contentsOf: clinicsPart117)
        allClinics.append(contentsOf: clinicsPart118)
        allClinics.append(contentsOf: clinicsPart119)
        allClinics.append(contentsOf: clinicsPart120)
        allClinics.append(contentsOf: clinicsPart121)
        allClinics.append(contentsOf: clinicsPart122)
        allClinics.append(contentsOf: clinicsPart123)
        allClinics.append(contentsOf: clinicsPart124)
        allClinics.append(contentsOf: clinicsPart125)
        allClinics.append(contentsOf: clinicsPart126)
        allClinics.append(contentsOf: clinicsPart127)
        allClinics.append(contentsOf: clinicsPart128)
        allClinics.append(contentsOf: clinicsPart129)
        allClinics.append(contentsOf: clinicsPart130)
        allClinics.append(contentsOf: clinicsPart131)
        allClinics.append(contentsOf: clinicsPart132)
        allClinics.append(contentsOf: clinicsPart133)
        allClinics.append(contentsOf: clinicsPart134)
        allClinics.append(contentsOf: clinicsPart135)
        allClinics.append(contentsOf: clinicsPart136)
        allClinics.append(contentsOf: clinicsPart137)
        allClinics.append(contentsOf: clinicsPart138)
        allClinics.append(contentsOf: clinicsPart139)
        allClinics.append(contentsOf: clinicsPart140)
        allClinics.append(contentsOf: clinicsPart141)
        allClinics.append(contentsOf: clinicsPart142)
        allClinics.append(contentsOf: clinicsPart143)
        allClinics.append(contentsOf: clinicsPart144)
        allClinics.append(contentsOf: clinicsPart145)
        allClinics.append(contentsOf: clinicsPart146)
        allClinics.append(contentsOf: clinicsPart147)
        allClinics.append(contentsOf: clinicsPart148)
        cachedClinics = allClinics
        return allClinics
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
