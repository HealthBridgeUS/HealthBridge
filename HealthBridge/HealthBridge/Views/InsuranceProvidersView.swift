import SwiftUI

struct InsuranceProvidersView: View {
    @State private var searchText = ""
    @State private var selectedType = "all"
    @AppStorage("hideInsuranceDisclaimer") private var hideDisclaimer = false
    
    let providers: [InsuranceProviderItem] = [
        // MEDICAID MANAGED CARE ORGANIZATIONS
        InsuranceProviderItem(name: "Centene Corporation (Ambetter)", type: "Medicaid", description: "Nation's largest Medicaid MCO serving 13 million Medicaid members across 30 states. Also leads ACA marketplace with 5.8 million members through Ambetter brand.", website: "https://www.centene.com"),
        InsuranceProviderItem(name: "Molina Healthcare", type: "Medicaid", description: "Nonprofit insurer serving 5.3+ million members across 19 states with 90% Medicaid-focused membership.", website: "https://www.molinahealthcare.com"),
        InsuranceProviderItem(name: "CareSource", type: "Medicaid", description: "Nonprofit MCO headquartered in Ohio, operating across 6 states with specialized programs for behavioral health and dual-eligible members.", website: "https://www.caresource.com"),
        InsuranceProviderItem(name: "Amerigroup (Elevance Health)", type: "Medicaid", description: "Nation's largest provider of healthcare for public programs, covering 7.7 million members across 26 states.", website: "https://www.amerigroup.com"),
        InsuranceProviderItem(name: "L.A. Care Health Plan", type: "Medicaid", description: "Largest public health plan in Los Angeles County providing Medi-Cal coverage to over 2.6 million members.", website: "https://www.lacare.org"),
        InsuranceProviderItem(name: "CountyCare", type: "Medicaid", description: "Cook County, Illinois Medicaid plan serving nearly 400,000 members as Illinois's highest-rated plan with 4/5 NCQA rating.", website: "https://www.countycare.com"),
        InsuranceProviderItem(name: "Community Health Plan of Washington", type: "Medicaid", description: "Apple Health (Washington Medicaid) coverage statewide with unique value-added benefits.", website: "https://www.chpw.org"),
        InsuranceProviderItem(name: "WellCare (Centene)", type: "Medicaid", description: "Major Medicaid and Medicare insurer now part of Centene, serving millions across multiple states.", website: "https://www.wellcare.com"),
        InsuranceProviderItem(name: "CalOptima", type: "Medicaid", description: "Orange County, California's Medi-Cal health plan serving over 900,000 members.", website: "https://www.caloptima.org"),
        InsuranceProviderItem(name: "Partnership HealthPlan of California", type: "Medicaid", description: "Northern California Medi-Cal managed care plan serving 14 counties.", website: "https://www.partnershiphp.org"),
        
        // MAJOR NATIONAL COMMERCIAL INSURERS
        InsuranceProviderItem(name: "UnitedHealthcare", type: "National", description: "Largest national insurer with 46+ million medical members, marketplace plans in 27 states, and Medicare Advantage in all 50 states.", website: "https://www.uhc.com"),
        InsuranceProviderItem(name: "Cigna Healthcare", type: "National", description: "Major national insurer serving ~19 million medical customers with marketplace plans in 11 states.", website: "https://www.cigna.com"),
        InsuranceProviderItem(name: "Aetna (CVS Health)", type: "National", description: "Major insurer now focused on Medicare, Medicaid, and employer plans. CVS integration with 9,000+ pharmacies and 1,000+ MinuteClinics.", website: "https://www.aetna.com"),
        InsuranceProviderItem(name: "Elevance Health (Anthem/Wellpoint)", type: "National", description: "Largest for-profit BCBS member with 46.8+ million members operating under Anthem BCBS and Wellpoint brands.", website: "https://www.elevancehealth.com"),
        
        // BLUE CROSS BLUE SHIELD NETWORK
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Michigan", type: "BCBS", description: "Covers all 83 Michigan counties with 38 marketplace plans, the only insurer offering PPO plans statewide.", website: "https://www.bcbsm.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Texas", type: "BCBS", description: "Serves 8 million members across all 254 Texas counties with HMO options statewide.", website: "https://www.bcbstx.com"),
        InsuranceProviderItem(name: "Florida Blue", type: "BCBS", description: "Florida's Blue Cross Blue Shield licensee operating in all 67 counties with multiple plan types.", website: "https://www.floridablue.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of North Carolina", type: "BCBS", description: "Only insurer offering ACA plans in all 100 North Carolina counties since 2014.", website: "https://www.bluecrossnc.com"),
        InsuranceProviderItem(name: "Highmark BCBS", type: "BCBS", description: "Regional BCBS serving Pennsylvania, Delaware, West Virginia, and New York with high subsidy qualification rates.", website: "https://www.highmark.com"),
        InsuranceProviderItem(name: "Independence Blue Cross", type: "BCBS", description: "Philadelphia region BCBS serving five Pennsylvania counties with tiered network options.", website: "https://www.ibx.com"),
        InsuranceProviderItem(name: "Blue Shield of California", type: "BCBS", description: "California-based nonprofit health plan with comprehensive coverage options.", website: "https://www.blueshieldca.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Illinois", type: "BCBS", description: "Major BCBS licensee serving Illinois with comprehensive marketplace and employer coverage.", website: "https://www.bcbsil.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Alabama", type: "BCBS", description: "Alabama's dominant health insurer providing coverage statewide.", website: "https://www.bcbsal.org"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Arizona", type: "BCBS", description: "Arizona BCBS licensee with comprehensive marketplace coverage.", website: "https://www.azblue.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Georgia (Anthem)", type: "BCBS", description: "Georgia BCBS coverage through Anthem/Elevance Health.", website: "https://www.anthem.com/ga"),
        InsuranceProviderItem(name: "BlueCross BlueShield of Tennessee", type: "BCBS", description: "Tennessee's BCBS licensee providing statewide coverage.", website: "https://www.bcbst.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Kansas", type: "BCBS", description: "Kansas BCBS licensee with comprehensive coverage options.", website: "https://www.bcbsks.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Louisiana", type: "BCBS", description: "Louisiana's BCBS licensee providing comprehensive health coverage.", website: "https://www.bcbsla.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Massachusetts", type: "BCBS", description: "Massachusetts BCBS licensee with extensive network and innovative programs.", website: "https://www.bluecrossma.org"),
        InsuranceProviderItem(name: "Horizon Blue Cross Blue Shield of New Jersey", type: "BCBS", description: "New Jersey's BCBS licensee providing comprehensive statewide coverage.", website: "https://www.horizonblue.com"),
        InsuranceProviderItem(name: "Blue Cross Blue Shield of Minnesota", type: "BCBS", description: "Minnesota's BCBS licensee with comprehensive coverage options.", website: "https://www.bluecrossmn.com"),
        
        // MEDICARE-FOCUSED INSURERS
        InsuranceProviderItem(name: "Humana", type: "Medicare", description: "Medicare Advantage leader covering 48 states + D.C. + Puerto Rico with 793 plans. Average MA premium ~$14/month projected for 2026.", website: "https://www.humana.com"),
        InsuranceProviderItem(name: "Devoted Health", type: "Medicare", description: "Medicare Advantage startup in 29 states with ~210,000 members and average 4.19-star rating. 92% of plans at $0 premium.", website: "https://www.devoted.com"),
        InsuranceProviderItem(name: "Clover Health", type: "Medicare", description: "Tech-forward Medicare Advantage insurer serving 100,000+ members across 5 states with AI-powered clinical support.", website: "https://www.cloverhealth.com"),
        InsuranceProviderItem(name: "Alignment Healthcare", type: "Medicare", description: "Medicare Advantage insurer with 100% of members in 4+ star plans for two consecutive years.", website: "https://www.alignmenthealth.com"),
        
        // DUAL-ELIGIBLE SPECIALISTS
        InsuranceProviderItem(name: "Humana D-SNP Plans", type: "Dual-Eligible", description: "Dual Special Needs Plans for individuals qualifying for both Medicare and Medicaid, available in all 50 states.", website: "https://www.humana.com"),
        InsuranceProviderItem(name: "Kaiser Permanente Dual Complete", type: "Dual-Eligible", description: "Integrated dual-eligible plans serving 192,000+ members in California with comprehensive coverage.", website: "https://www.kp.org"),
        InsuranceProviderItem(name: "UPMC for Life D-SNP", type: "Dual-Eligible", description: "Pennsylvania dual-eligible plan with Flex Spend Cards and comprehensive prescription coverage.", website: "https://www.upmchealthplan.com"),
        
        // REGIONAL POWERHOUSES
        InsuranceProviderItem(name: "Kaiser Permanente", type: "Regional", description: "Unique integrated care model with 12.6 million members across 8 regions, combining insurance, hospitals, and physicians.", website: "https://www.kp.org"),
        InsuranceProviderItem(name: "UPMC Health Plan", type: "Regional", description: "Pennsylvania-based insurer serving 4.1 million members, ranked #1 in Medicare Advantage satisfaction for 2023-2025.", website: "https://www.upmchealthplan.com"),
        InsuranceProviderItem(name: "Priority Health", type: "Regional", description: "Michigan insurer ranked #1 in customer satisfaction per Newsweek 2025 with 4/5 CMS stars.", website: "https://www.priorityhealth.com"),
        InsuranceProviderItem(name: "HealthPartners", type: "Regional", description: "Consumer-governed nonprofit serving Minnesota, Wisconsin, Iowa, and the Dakotas with Part B premium giveback options.", website: "https://www.healthpartners.com"),
        InsuranceProviderItem(name: "SelectHealth (Intermountain)", type: "Regional", description: "Intermountain Health's insurance arm covering 1+ million members with full access to their healthcare network.", website: "https://www.selecthealth.org"),
        InsuranceProviderItem(name: "Healthfirst", type: "Regional", description: "New York-based nonprofit insurer serving 1.8+ million members across New York City and Long Island.", website: "https://www.healthfirst.org"),
        InsuranceProviderItem(name: "EmblemHealth", type: "Regional", description: "New York-based nonprofit serving members through HIP and GHI plans.", website: "https://www.emblemhealth.com"),
        InsuranceProviderItem(name: "Fidelis Care", type: "Regional", description: "New York State health plan with comprehensive coverage options.", website: "https://www.fideliscare.org"),
        InsuranceProviderItem(name: "MetroPlus Health Plan", type: "Regional", description: "New York City's public health plan serving over 700,000 members.", website: "https://www.metroplus.org"),
        InsuranceProviderItem(name: "Medical Mutual of Ohio", type: "Regional", description: "Ohio's oldest and largest health insurer with comprehensive individual and group coverage.", website: "https://www.medmutual.com"),
        InsuranceProviderItem(name: "Geisinger Health Plan", type: "Regional", description: "Pennsylvania-based integrated health system offering innovative care models.", website: "https://www.geisinger.org"),
        InsuranceProviderItem(name: "Community Health Choice", type: "Regional", description: "Houston-area nonprofit offering Medicaid, CHIP, and marketplace plans.", website: "https://www.communityhealthchoice.org"),
        
        // MARKETPLACE INNOVATORS
        InsuranceProviderItem(name: "Oscar Health", type: "Marketplace", description: "Tech-enabled marketplace disruptor with 2.1 million members across 18 states, known for specialized condition-specific plans.", website: "https://www.hioscar.com"),
        InsuranceProviderItem(name: "Sendero Health Plans", type: "Marketplace", description: "Texas's only 4-star marketplace plan offering nonprofit coverage in the Austin area.", website: "https://www.senderohealth.com"),
        InsuranceProviderItem(name: "Bright Health", type: "Marketplace", description: "Marketplace insurer focused on value-based care partnerships.", website: "https://www.brighthealthplan.com"),
        InsuranceProviderItem(name: "Friday Health Plans", type: "Marketplace", description: "Affordable marketplace plans focused on essential coverage in select states.", website: "https://www.fridayhealthplans.com"),
    ]
    
    var filteredProviders: [InsuranceProviderItem] {
        providers.filter { provider in
            let matchesSearch = searchText.isEmpty || provider.name.localizedCaseInsensitiveContains(searchText) || provider.description.localizedCaseInsensitiveContains(searchText)
            let matchesType = selectedType == "all" || provider.type == selectedType
            return matchesSearch && matchesType
        }
    }
    
    var providerTypes: [String] {
        Array(Set(providers.map { $0.type })).sorted()
    }
    
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Insurance Providers")
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)
                    
                    Text("Browse \(providers.count)+ health insurance providers and compare plans to find the right coverage for you.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Search and Filter
                VStack(spacing: AppTheme.spacingMD) {
                    HStack {
                        Image(systemName: "magnifyingglass")
                            .foregroundColor(.textMuted)
                        TextField("Search providers...", text: $searchText)
                            .font(.appBody())
                    }
                    .inputFieldStyle()
                    
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: AppTheme.spacingSM) {
                            FilterChip(title: "All", isSelected: selectedType == "all") {
                                selectedType = "all"
                            }
                            
                            ForEach(providerTypes, id: \.self) { type in
                                FilterChip(title: type, isSelected: selectedType == type) {
                                    selectedType = type
                                }
                            }
                        }
                    }
                }
                .padding(AppTheme.spacingMD)
                .glassCard()
                
                // Results Count
                Text("\(filteredProviders.count) providers found")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                    .frame(maxWidth: .infinity, alignment: .leading)
                
                // Provider List
                LazyVStack(spacing: AppTheme.spacingMD) {
                    ForEach(filteredProviders) { provider in
                        ProviderCard(provider: provider)
                    }
                }
                
                if !hideDisclaimer {
                    ZStack(alignment: .topTrailing) {
                        VStack(spacing: AppTheme.spacingSM) {
                            Text("Note: This list is not exhaustive. Coverage and availability vary by state. Always verify plan details directly with the insurance provider.")
                                .font(.caption2)
                                .foregroundColor(.textMuted)
                                .multilineTextAlignment(.center)
                            
                            NavigationLink(destination: CoverageQuizView()) {
                                HStack {
                                    Image(systemName: "list.clipboard")
                                    Text("Take Coverage Quiz to Find the Best Plan")
                                }
                                .glassButtonStyle()
                            }
                        }
                        .padding(AppTheme.spacingMD)
                        .padding(.trailing, 20)
                        
                        Button(action: {
                            withAnimation {
                                hideDisclaimer = true
                            }
                        }) {
                            Image(systemName: "xmark")
                                .font(.caption2)
                                .foregroundColor(.textMuted)
                                .padding(6)
                                .background(Color.textMuted.opacity(0.1))
                                .clipShape(Circle())
                        }
                        .padding(8)
                    }
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Insurance Providers")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct InsuranceProviderItem: Identifiable {
    let id = UUID()
    let name: String
    let type: String
    let description: String
    let website: String
}

struct ProviderCard: View {
    let provider: InsuranceProviderItem
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            HStack {
                VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                    Text(provider.name)
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    Badge(text: provider.type, color: typeColor, backgroundColor: typeBackgroundColor)
                }
                
                Spacer()
                
                Link(destination: URL(string: provider.website)!) {
                    Image(systemName: "arrow.up.right.square")
                        .font(.title2)
                        .foregroundColor(.primaryBlue)
                }
            }
            
            Text(provider.description)
                .font(.appCaption())
                .foregroundColor(.textMuted)
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }
    
    var typeColor: Color {
        switch provider.type {
        case "National":
            return .primaryBlue
        case "Regional":
            return Color(hex: "059669")
        case "Medicaid":
            return Color(hex: "7c3aed")
        case "Marketplace":
            return Color(hex: "ea580c")
        case "Medicare":
            return Color(hex: "0891b2")
        case "BCBS":
            return Color(hex: "2563eb")
        case "Dual-Eligible":
            return Color(hex: "9333ea")
        default:
            return .textSecondary
        }
    }
    
    var typeBackgroundColor: Color {
        switch provider.type {
        case "National":
            return .primaryBlueLight
        case "Regional":
            return Color(hex: "d1fae5")
        case "Medicaid":
            return Color(hex: "ede9fe")
        case "Marketplace":
            return Color(hex: "ffedd5")
        case "Medicare":
            return Color(hex: "cffafe")
        case "BCBS":
            return Color(hex: "dbeafe")
        case "Dual-Eligible":
            return Color(hex: "f3e8ff")
        default:
            return Color(hex: "f3f4f6")
        }
    }
}

struct FilterChip: View {
    let title: String
    let isSelected: Bool
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            Text(title)
                .font(.appCaption())
                .fontWeight(.medium)
                .foregroundColor(isSelected ? .white : .primaryBlue)
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.vertical, AppTheme.spacingSM)
                .background(isSelected ? Color.primaryBlue : Color.primaryBlueLight)
                .cornerRadius(20)
        }
    }
}

#Preview {
    NavigationStack {
        InsuranceProvidersView()
    }
}
