import SwiftUI

struct ResourcesView: View {
    @State private var selectedTab = 0
    
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Healthcare Resources")
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)
                    
                    Text("Access comprehensive information about healthcare programs, insurance options, and financial assistance.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()
                
                // Tab Selector
                ScrollViewReader { proxy in
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 0) {
                            TabButton(title: "Insurance", icon: "shield", isSelected: selectedTab == 0) {
                                withAnimation { selectedTab = 0 }
                            }
                            .id(0)
                            TabButton(title: "Providers", icon: "heart", isSelected: selectedTab == 1) {
                                withAnimation { selectedTab = 1 }
                            }
                            .id(1)
                            TabButton(title: "Financial Help", icon: "dollarsign.circle", isSelected: selectedTab == 2) {
                                withAnimation { selectedTab = 2 }
                            }
                            .id(2)
                            TabButton(title: "Prescriptions", icon: "pills", isSelected: selectedTab == 3) {
                                withAnimation { selectedTab = 3 }
                            }
                            .id(3)
                        }
                        .padding(4)
                        .background(Color.primaryBlueLight)
                        .cornerRadius(30)
                    }
                    .frame(maxWidth: .infinity)
                    .mask(
                        HStack(spacing: 0) {
                            LinearGradient(colors: [.clear, .black], startPoint: .leading, endPoint: .trailing)
                                .frame(width: 20)
                            Rectangle().fill(.black)
                            LinearGradient(colors: [.black, .clear], startPoint: .leading, endPoint: .trailing)
                                .frame(width: 20)
                        }
                    )
                    .onChange(of: selectedTab) { _, newValue in
                        withAnimation {
                            proxy.scrollTo(newValue, anchor: .center)
                        }
                    }
                }
                
                // Tab Content
                Group {
                    switch selectedTab {
                    case 0:
                        insuranceContent
                    case 1:
                        providersContent
                    case 2:
                        financialContent
                    case 3:
                        prescriptionsContent
                    default:
                        insuranceContent
                    }
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Resources")
        .navigationBarTitleDisplayMode(.inline)
    }
    
    // MARK: - Insurance Content
    private var insuranceContent: some View {
        VStack(spacing: AppTheme.spacingMD) {
            // Understanding Health Insurance Plans
            ResourceCard(
                icon: "info.circle",
                title: "Understanding Health Insurance Plans",
                subtitle: "Compare different types of health insurance plans and their features"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingLG) {
                    PlanComparison(
                        title: "HMO (Health Maintenance Organization)",
                        pros: ["Lower monthly premiums", "Lower out-of-pocket costs", "Primary care physician coordinates care"],
                        cons: ["Limited network of providers", "Referral needed for specialists", "No out-of-network coverage"]
                    )
                    
                    PlanComparison(
                        title: "PPO (Preferred Provider Organization)",
                        pros: ["Large network of providers", "No referrals needed", "Out-of-network coverage available"],
                        cons: ["Higher monthly premiums", "Higher out-of-pocket costs", "More expensive for families"]
                    )
                    
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text("Key Terms to Know")
                            .font(.headline)
                            .foregroundColor(.textPrimary)
                        
                        TermDefinition(term: "Premium", definition: "Monthly payment for insurance coverage")
                        TermDefinition(term: "Deductible", definition: "Amount you pay before insurance begins coverage")
                        TermDefinition(term: "Copay", definition: "Fixed amount you pay for covered services")
                        TermDefinition(term: "Coinsurance", definition: "Percentage of costs you pay after deductible")
                    }
                }
            }
            
            // Medicaid & CHIP
            ResourceCard(
                icon: "shield",
                title: "Medicaid & CHIP",
                subtitle: "Free or low-cost health coverage for eligible individuals and families"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("What is Medicaid?")
                        .font(.headline)
                    
                    BulletPoint(text: "Joint federal and state program that provides free or low-cost health coverage")
                    BulletPoint(text: "Covers essential health benefits including doctor visits, hospital stays, preventive care, and prescriptions")
                    BulletPoint(text: "May include dental, vision, and long-term care services")
                    
                    Text("Who Can Qualify?")
                        .font(.headline)
                        .padding(.top, AppTheme.spacingSM)
                    
                    BulletPoint(text: "Low-income adults")
                    BulletPoint(text: "Children and teenagers up to age 19")
                    BulletPoint(text: "Pregnant women")
                    BulletPoint(text: "Elderly individuals")
                    BulletPoint(text: "People with disabilities")
                    
                    NavigationLink(destination: CoverageQuizView()) {
                        Text("Check Eligibility")
                            .glassButtonStyle()
                    }
                    .padding(.top, AppTheme.spacingSM)
                }
            }
        }
    }
    
    // MARK: - Providers Content
    private var providersContent: some View {
        VStack(spacing: AppTheme.spacingMD) {
            ResourceCard(
                icon: "building.2",
                title: "Finding Healthcare Providers",
                subtitle: "Tips for finding the right doctors and clinics"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    BulletPoint(text: "Check if the provider accepts your insurance")
                    BulletPoint(text: "Read reviews from other patients")
                    BulletPoint(text: "Consider location and office hours")
                    BulletPoint(text: "Ask about sliding fee scales for the uninsured")
                    BulletPoint(text: "Look for community health centers (FQHCs)")
                    
                    NavigationLink(destination: InsuranceProvidersView()) {
                        Text("View Insurance Providers")
                            .glassButtonStyle()
                    }
                    .padding(.top, AppTheme.spacingSM)
                }
            }
            
            ResourceCard(
                icon: "heart",
                title: "Community Health Centers",
                subtitle: "Federally Qualified Health Centers (FQHCs)"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("FQHCs provide healthcare to all patients regardless of ability to pay. Services include:")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                    
                    BulletPoint(text: "Primary medical care")
                    BulletPoint(text: "Dental services")
                    BulletPoint(text: "Mental health counseling")
                    BulletPoint(text: "Substance abuse treatment")
                    BulletPoint(text: "Pharmacy services")
                }
            }
        }
    }
    
    // MARK: - Financial Content
    private var financialContent: some View {
        VStack(spacing: AppTheme.spacingMD) {
            ResourceCard(
                icon: "dollarsign.circle",
                title: "Financial Assistance Programs",
                subtitle: "Help paying for healthcare costs"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Premium Tax Credits")
                        .font(.headline)
                    BulletPoint(text: "Lower your monthly insurance premiums through the Marketplace")
                    BulletPoint(text: "Based on income and household size")
                    
                    Text("Cost-Sharing Reductions")
                        .font(.headline)
                        .padding(.top, AppTheme.spacingSM)
                    BulletPoint(text: "Lower out-of-pocket costs like deductibles and copays")
                    BulletPoint(text: "Available with Silver plans on the Marketplace")
                    
                    Text("Charity Care Programs")
                        .font(.headline)
                        .padding(.top, AppTheme.spacingSM)
                    BulletPoint(text: "Many hospitals offer free or reduced-cost care")
                    BulletPoint(text: "Ask about financial assistance before or after treatment")
                }
            }
            
            ResourceCard(
                icon: "phone",
                title: "Get Help",
                subtitle: "Free assistance is available"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    BulletPoint(text: "Contact a local insurance navigator for free assistance")
                    BulletPoint(text: "Call the Marketplace Call Center: 1-800-318-2596")
                    BulletPoint(text: "Visit a local enrollment center for in-person help")
                    
                    Link(destination: URL(string: "https://www.healthcare.gov")!) {
                        Text("Visit Healthcare.gov")
                            .secondaryButtonStyle()
                    }
                    .padding(.top, AppTheme.spacingSM)
                }
            }
        }
    }
    
    // MARK: - Prescriptions Content
    private var prescriptionsContent: some View {
        VStack(spacing: AppTheme.spacingMD) {
            ResourceCard(
                icon: "pills",
                title: "Saving on Prescriptions",
                subtitle: "Ways to reduce medication costs"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    BulletPoint(text: "Ask your doctor about generic alternatives")
                    BulletPoint(text: "Compare prices at different pharmacies")
                    BulletPoint(text: "Use prescription discount cards like GoodRx")
                    BulletPoint(text: "Check manufacturer patient assistance programs")
                    BulletPoint(text: "Look into state pharmaceutical assistance programs")
                }
            }
            
            ResourceCard(
                icon: "cross.case",
                title: "Patient Assistance Programs",
                subtitle: "Free or low-cost medications from manufacturers"
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Many pharmaceutical companies offer programs to help patients who cannot afford their medications.")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                    
                    BulletPoint(text: "Check the manufacturer's website for your medication")
                    BulletPoint(text: "Ask your doctor's office to help you apply")
                    BulletPoint(text: "Visit NeedyMeds.org for a database of programs")
                }
            }
        }
    }
}

// MARK: - Tab Button
struct TabButton: View {
    let title: String
    let icon: String
    let isSelected: Bool
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            HStack(spacing: 4) {
                Image(systemName: icon)
                    .font(.caption)
                Text(title)
                    .font(.caption)
                    .fontWeight(.semibold)
            }
            .foregroundColor(isSelected ? .white : .primaryBlue)
            .padding(.horizontal, AppTheme.spacingMD)
            .padding(.vertical, AppTheme.spacingSM)
            .background(isSelected ? Color.primaryBlue : Color.clear)
            .cornerRadius(20)
        }
    }
}

// MARK: - Resource Card
struct ResourceCard<Content: View>: View {
    let icon: String
    let title: String
    let subtitle: String
    let content: Content
    
    init(icon: String, title: String, subtitle: String, @ViewBuilder content: () -> Content) {
        self.icon = icon
        self.title = title
        self.subtitle = subtitle
        self.content = content()
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            HStack(spacing: AppTheme.spacingSM) {
                Image(systemName: icon)
                    .foregroundColor(.primaryBlue)
                Text(title)
                    .font(.headline)
                    .foregroundColor(.textPrimary)
            }
            
            Text(subtitle)
                .font(.appCaption())
                .foregroundColor(.textMuted)
            
            Divider()
            
            content
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
    }
}

// MARK: - Plan Comparison
struct PlanComparison: View {
    let title: String
    let pros: [String]
    let cons: [String]
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            Text(title)
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            HStack(alignment: .top, spacing: AppTheme.spacingMD) {
                VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                    Text("Pros:")
                        .font(.caption)
                        .fontWeight(.medium)
                    ForEach(pros, id: \.self) { pro in
                        HStack(alignment: .top, spacing: 4) {
                            Image(systemName: "arrow.right")
                                .font(.caption2)
                                .foregroundColor(.primaryBlue)
                            Text(pro)
                                .font(.caption)
                                .foregroundColor(.textSecondary)
                        }
                    }
                }
                
                VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                    Text("Cons:")
                        .font(.caption)
                        .fontWeight(.medium)
                    ForEach(cons, id: \.self) { con in
                        HStack(alignment: .top, spacing: 4) {
                            Image(systemName: "arrow.right")
                                .font(.caption2)
                                .foregroundColor(.primaryBlue)
                            Text(con)
                                .font(.caption)
                                .foregroundColor(.textSecondary)
                        }
                    }
                }
            }
        }
    }
}

// MARK: - Term Definition
struct TermDefinition: View {
    let term: String
    let definition: String
    
    var body: some View {
        HStack(alignment: .top, spacing: 4) {
            Image(systemName: "arrow.right")
                .font(.caption)
                .foregroundColor(.primaryBlue)
            Text(term)
                .font(.caption)
                .fontWeight(.medium)
                .foregroundColor(.textPrimary)
            Text(definition)
                .font(.caption)
                .foregroundColor(.textSecondary)
        }
    }
}

#Preview {
    NavigationStack {
        ResourcesView()
    }
}
