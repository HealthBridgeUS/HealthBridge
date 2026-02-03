import SwiftUI

struct HomeView: View {
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacing2XL) {
                // Hero Section
                heroSection
                
                // Featured Quiz Section
                featuredQuizSection
                
                // Congressional App Challenge Winner
                congressionalSection
                
                // Feature Cards Grid
                featureCardsSection
                
                // Partnership Section
                partnershipSection
                
                // Social Media Section
                socialMediaSection
            }
            .padding(.horizontal, AppTheme.spacingMD)
            .padding(.vertical, AppTheme.spacingLG)
        }
        .background(Color.siteBg)
    }
    
    // MARK: - Hero Section
    private var heroSection: some View {
        VStack(spacing: AppTheme.spacingLG) {
            // HealthBridge Logo
            HealthBridgeLogo(size: 72, showText: false)
            
            Text("Welcome to HealthBridge")
                .font(.appTitle())
                .foregroundColor(.textPrimary)
                .multilineTextAlignment(.center)
            
            SlidingText()
            
            HStack(spacing: AppTheme.spacingMD) {
                NavigationLink(destination: CoverageQuizView()) {
                    HStack {
                        Image(systemName: "list.clipboard")
                        Text("Take Coverage Quiz")
                    }
                    .primaryButtonStyle()
                }
                
                NavigationLink(destination: ClinicsView()) {
                    HStack {
                        Text("Locate Nearby Clinics")
                    }
                    .secondaryButtonStyle()
                }
            }
            
            // Trusted By Counter
            HStack(spacing: AppTheme.spacingSM) {
                Text("Trusted by")
                    .fontWeight(.bold)
                    .foregroundColor(.textPrimary)
                VisitCounter()
                Text("people")
                    .fontWeight(.bold)
                    .foregroundColor(.textPrimary)
            }
            .padding(.horizontal, AppTheme.spacingLG)
            .padding(.vertical, AppTheme.spacingMD)
            .glassCard()
        }
        .padding(.vertical, AppTheme.spacingXL)
    }
    
    // MARK: - Featured Quiz Section
    private var featuredQuizSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Badge(text: "New Feature")
            
            Text("Find the Right Health Coverage for You")
                .font(.appHeadline())
                .foregroundColor(.textPrimary)
            
            Text("Answer a few quick questions to discover which health insurance options match your situation.")
                .font(.appBody())
                .foregroundColor(.textMuted)
            
            NavigationLink(destination: CoverageQuizView()) {
                HStack {
                    Image(systemName: "list.clipboard")
                    Text("Start Coverage Quiz")
                }
                .glassButtonStyle()
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
    }
    
    // MARK: - Congressional Section
    private var congressionalSection: some View {
        HStack(spacing: AppTheme.spacingLG) {
            VStack(spacing: AppTheme.spacingMD) {
                Image("CongressionalAward")
                    .resizable()
                    .aspectRatio(contentMode: .fit)
                    .frame(maxHeight: 120)
            }
            .padding()
            .background(Color.cardBg)
            .cornerRadius(AppTheme.cornerRadius)
            
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                Text("🏆 1st Place Winner")
                    .font(.caption)
                    .fontWeight(.bold)
                    .foregroundColor(Color(hex: "854d0e"))
                    .padding(.horizontal, AppTheme.spacingMD)
                    .padding(.vertical, AppTheme.spacingXS)
                    .background(Color.warningYellow)
                    .cornerRadius(20)
                
                Text("Congressional App Challenge Winner")
                    .font(.appSubheadline())
                    .foregroundColor(.white)
                
                Text("HealthBridge is proud to announce that we have won 1st place in the Congressional App Challenge for New York's 3rd Congressional District, represented by Congressman Tom Suozzi.")
                    .font(.appBody())
                    .foregroundColor(Color(hex: "bfdbfe"))
                
                Text("Thank you to everyone who supported us on this journey to make healthcare more accessible!")
                    .font(.appCaption())
                    .foregroundColor(Color(hex: "93c5fd"))
            }
        }
        .padding(AppTheme.spacingLG)
        .background(
            LinearGradient(
                gradient: Gradient(colors: [
                    Color.congressBlue900,
                    Color.congressBlue800,
                    Color.congressRed700
                ]),
                startPoint: .leading,
                endPoint: .trailing
            )
        )
        .cornerRadius(AppTheme.cardCornerRadius)
    }
    
    // MARK: - Feature Cards Section
    private var featureCardsSection: some View {
        LazyVGrid(columns: [
            GridItem(.flexible()),
            GridItem(.flexible())
        ], spacing: AppTheme.spacingMD) {
            NavigationLink(destination: CoverageQuizView()) {
                FeatureCardItem(
                    icon: "stethoscope",
                    title: "Insurance Information",
                    description: "Find out if you qualify for free or low-cost health coverage."
                )
            }
            .buttonStyle(PlainButtonStyle())
            
            NavigationLink(destination: ClinicsView()) {
                FeatureCardItem(
                    icon: "list.clipboard",
                    title: "Find Nearby Clinics",
                    description: "Locate affordable healthcare providers in your area."
                )
            }
            .buttonStyle(PlainButtonStyle())
            
            NavigationLink(destination: ResourcesView()) {
                FeatureCardItem(
                    icon: "person.3",
                    title: "Community Programs",
                    description: "Explore local health programs and support services."
                )
            }
            .buttonStyle(PlainButtonStyle())
            
            NavigationLink(destination: InsuranceProvidersView()) {
                FeatureCardItem(
                    icon: "building.2",
                    title: "Insurance Providers",
                    description: "Browse 50+ health insurance providers and compare plans."
                )
            }
            .buttonStyle(PlainButtonStyle())
        }
    }
    
    // MARK: - Partnership Section
    private var partnershipSection: some View {
        VStack(spacing: AppTheme.spacingMD) {
            Badge(text: "New Partnership", color: Color(hex: "166534"), backgroundColor: Color(hex: "dcfce7"))
            
            Text("Partnering with Glow Community Center")
                .font(.appHeadline())
                .foregroundColor(Color(hex: "166534"))
                .multilineTextAlignment(.center)
            
            Text("We are excited to announce our new partnership with Glow Community Center to expand healthcare access and wellness programs in our community.")
                .font(.appBody())
                .foregroundColor(.textSecondary)
                .multilineTextAlignment(.center)
            
            HStack(spacing: AppTheme.spacingMD) {
                NavigationLink(destination: AboutView()) {
                    Text("Learn More About Our Partnership")
                        .font(.appCaption())
                        .fontWeight(.semibold)
                        .foregroundColor(.white)
                        .padding(.horizontal, AppTheme.spacingMD)
                        .padding(.vertical, AppTheme.spacingSM)
                        .background(Color(hex: "16a34a"))
                        .cornerRadius(AppTheme.buttonCornerRadius)
                }
                
                NavigationLink(destination: ContactView()) {
                    Text("Get Involved")
                        .font(.appCaption())
                        .fontWeight(.semibold)
                        .foregroundColor(Color(hex: "16a34a"))
                        .padding(.horizontal, AppTheme.spacingMD)
                        .padding(.vertical, AppTheme.spacingSM)
                        .overlay(
                            RoundedRectangle(cornerRadius: AppTheme.buttonCornerRadius)
                                .stroke(Color(hex: "16a34a"), lineWidth: 1)
                        )
                }
            }
        }
        .padding(AppTheme.spacingLG)
        .background(
            LinearGradient(
                gradient: Gradient(colors: [Color(hex: "f0fdf4"), Color(hex: "eff6ff")]),
                startPoint: .leading,
                endPoint: .trailing
            )
        )
        .glassCard()
    }
    
    // MARK: - Social Media Section
    private var socialMediaSection: some View {
        VStack(spacing: AppTheme.spacingLG) {
            Text("Connect With Us")
                .font(.appSubheadline())
                .foregroundColor(.textPrimary)
            
            Text("Follow us on social media for health tips, community updates, and latest resources")
                .font(.appBody())
                .foregroundColor(.textMuted)
                .multilineTextAlignment(.center)
            
            HStack(spacing: AppTheme.spacingLG) {
                Link(destination: URL(string: "https://www.instagram.com/health_bridge_us/?hl=en")!) {
                    VStack(spacing: AppTheme.spacingSM) {
                        ZStack {
                            LinearGradient(
                                gradient: Gradient(colors: [
                                    Color(hex: "a855f7"),
                                    Color(hex: "ec4899"),
                                    Color(hex: "fb923c")
                                ]),
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            )
                            .frame(width: 48, height: 48)
                            .cornerRadius(12)
                            
                            Image(systemName: "camera")
                                .font(.title2)
                                .foregroundColor(.white)
                        }
                        Text("Instagram")
                            .font(.appCaption())
                            .foregroundColor(.textPrimary)
                    }
                }
                .glassCard()
                
                Link(destination: URL(string: "https://www.reddit.com/user/Health_Bridge/")!) {
                    VStack(spacing: AppTheme.spacingSM) {
                        ZStack {
                            LinearGradient(
                                gradient: Gradient(colors: [
                                    Color(hex: "ea580c"),
                                    Color(hex: "ef4444")
                                ]),
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            )
                            .frame(width: 48, height: 48)
                            .cornerRadius(12)
                            
                            Image(systemName: "globe")
                                .font(.title2)
                                .foregroundColor(.white)
                        }
                        Text("Reddit")
                            .font(.appCaption())
                            .foregroundColor(.textPrimary)
                    }
                }
                .glassCard()
            }
        }
        .padding(.vertical, AppTheme.spacingLG)
    }
}

// MARK: - Feature Card Item
struct FeatureCardItem: View {
    let icon: String
    let title: String
    let description: String
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Image(systemName: icon)
                .font(.system(size: 40))
                .foregroundColor(.primaryBlue)
            
            Text(title)
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            Text(description)
                .font(.appCaption())
                .foregroundColor(.textMuted)
                .lineLimit(3)
            
            Spacer()
            
            HStack {
                Text("Learn More")
                    .font(.appCaption())
                    .foregroundColor(.primaryBlue)
                Image(systemName: "arrow.right")
                    .font(.caption)
                    .foregroundColor(.primaryBlue)
            }
        }
        .padding(AppTheme.spacingMD)
        .frame(minHeight: 200)
        .glassCard()
    }
}

#Preview {
    NavigationStack {
        HomeView()
    }
}
