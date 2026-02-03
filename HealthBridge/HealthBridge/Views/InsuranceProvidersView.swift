import SwiftUI

struct InsuranceProvidersView: View {
    @State private var searchText = ""
    @State private var selectedType = "all"
    
    let providers: [InsuranceProviderItem] = [
        InsuranceProviderItem(name: "Aetna", type: "National", description: "One of the largest health insurers in the US", website: "https://www.aetna.com"),
        InsuranceProviderItem(name: "Anthem Blue Cross Blue Shield", type: "National", description: "Largest for-profit managed health care company", website: "https://www.anthem.com"),
        InsuranceProviderItem(name: "Cigna", type: "National", description: "Global health services company", website: "https://www.cigna.com"),
        InsuranceProviderItem(name: "Humana", type: "National", description: "Health and wellness company", website: "https://www.humana.com"),
        InsuranceProviderItem(name: "Kaiser Permanente", type: "Regional", description: "Integrated managed care consortium", website: "https://www.kaiserpermanente.org"),
        InsuranceProviderItem(name: "UnitedHealthcare", type: "National", description: "Largest healthcare company in the US", website: "https://www.uhc.com"),
        InsuranceProviderItem(name: "Molina Healthcare", type: "Medicaid", description: "Specializes in Medicaid and Medicare", website: "https://www.molinahealthcare.com"),
        InsuranceProviderItem(name: "Centene", type: "Medicaid", description: "Medicaid managed care organization", website: "https://www.centene.com"),
        InsuranceProviderItem(name: "Oscar Health", type: "Marketplace", description: "Technology-focused health insurance company", website: "https://www.hioscar.com"),
        InsuranceProviderItem(name: "Ambetter", type: "Marketplace", description: "Affordable Care Act marketplace plans", website: "https://www.ambetterhealth.com"),
        InsuranceProviderItem(name: "Fidelis Care", type: "Regional", description: "New York State health plan", website: "https://www.fideliscare.org"),
        InsuranceProviderItem(name: "Healthfirst", type: "Regional", description: "New York's largest not-for-profit health plan", website: "https://www.healthfirst.org"),
        InsuranceProviderItem(name: "EmblemHealth", type: "Regional", description: "New York-based health plan", website: "https://www.emblemhealth.com"),
        InsuranceProviderItem(name: "Blue Shield of California", type: "Regional", description: "California-based health plan", website: "https://www.blueshieldca.com"),
        InsuranceProviderItem(name: "Florida Blue", type: "Regional", description: "Florida's Blue Cross and Blue Shield company", website: "https://www.floridablue.com"),
    ]
    
    var filteredProviders: [InsuranceProviderItem] {
        providers.filter { provider in
            let matchesSearch = searchText.isEmpty || provider.name.localizedCaseInsensitiveContains(searchText)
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
                    
                    Text("Browse 50+ health insurance providers and compare plans to find the right coverage for you.")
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
                
                // Disclaimer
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
