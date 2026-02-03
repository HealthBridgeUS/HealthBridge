import SwiftUI

@main
struct HealthBridgeApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}

struct ContentView: View {
    @State private var selectedTab = 0
    
    var body: some View {
        TabView(selection: $selectedTab) {
            // Home Tab
            NavigationStack {
                HomeView()
            }
            .tabItem {
                Image(systemName: "house.fill")
                Text("Home")
            }
            .tag(0)
            
            // Clinics Tab
            NavigationStack {
                ClinicsView()
            }
            .tabItem {
                Image(systemName: "cross.case.fill")
                Text("Clinics")
            }
            .tag(1)
            
            // Coverage Quiz Tab
            NavigationStack {
                CoverageQuizView()
            }
            .tabItem {
                Image(systemName: "list.clipboard.fill")
                Text("Quiz")
            }
            .tag(2)
            
            // Resources Tab
            NavigationStack {
                ResourcesView()
            }
            .tabItem {
                Image(systemName: "book.fill")
                Text("Resources")
            }
            .tag(3)
            
            // More Tab (with navigation to other pages)
            NavigationStack {
                MoreView()
            }
            .tabItem {
                Image(systemName: "ellipsis.circle.fill")
                Text("More")
            }
            .tag(4)
        }
        .tint(.primaryBlue)
    }
}

// MARK: - More View (Menu for additional pages)
struct MoreView: View {
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingMD) {
                // Header
                VStack(spacing: AppTheme.spacingSM) {
                    Image(systemName: "heart.text.square.fill")
                        .font(.system(size: 64))
                        .foregroundColor(.primaryBlue)
                    
                    Text("HealthBridge")
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    
                    Text("Making healthcare accessible")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }
                .padding(.vertical, AppTheme.spacingLG)
                
                // Menu Items
                VStack(spacing: 0) {
                    MenuLink(
                        icon: "info.circle.fill",
                        title: "About",
                        subtitle: "Learn about our mission",
                        destination: AnyView(AboutView())
                    )
                    
                    Divider().padding(.leading, 60)
                    
                    MenuLink(
                        icon: "building.2.fill",
                        title: "Insurance Providers",
                        subtitle: "Browse 50+ providers",
                        destination: AnyView(InsuranceProvidersView())
                    )
                    
                    Divider().padding(.leading, 60)
                    
                    MenuLink(
                        icon: "calendar",
                        title: "Events",
                        subtitle: "Community health events",
                        destination: AnyView(EventsView())
                    )
                    
                    Divider().padding(.leading, 60)
                    
                    MenuLink(
                        icon: "envelope.fill",
                        title: "Contact Us",
                        subtitle: "Get in touch",
                        destination: AnyView(ContactView())
                    )
                    
                    Divider().padding(.leading, 60)
                    
                    MenuLink(
                        icon: "heart.fill",
                        title: "Donate",
                        subtitle: "Support our mission",
                        destination: AnyView(DonateView()),
                        iconColor: .errorRed
                    )
                    
                    Divider().padding(.leading, 60)
                    
                    MenuLink(
                        icon: "gearshape.fill",
                        title: "Settings",
                        subtitle: "App preferences",
                        destination: AnyView(SettingsView())
                    )
                }
                .glassCard()
                
                // Social Links
                VStack(spacing: AppTheme.spacingMD) {
                    Text("Connect With Us")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    HStack(spacing: AppTheme.spacingLG) {
                        Link(destination: URL(string: "https://www.instagram.com/health_bridge_us/")!) {
                            SocialButton(icon: "camera", platform: "Instagram", colors: [Color(hex: "a855f7"), Color(hex: "ec4899")])
                        }
                        
                        Link(destination: URL(string: "https://www.reddit.com/user/Health_Bridge/")!) {
                            SocialButton(icon: "globe", platform: "Reddit", colors: [Color(hex: "ea580c"), Color(hex: "ef4444")])
                        }
                        
                        Link(destination: URL(string: "https://healthbridgeus.com")!) {
                            SocialButton(icon: "globe", platform: "Website", colors: [Color.primaryBlue, Color(hex: "22c55e")])
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Version Info
                Text("HealthBridge v1.0 © 2025")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .padding(.top, AppTheme.spacingMD)
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("More")
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - Menu Link
struct MenuLink: View {
    let icon: String
    let title: String
    let subtitle: String
    let destination: AnyView
    var iconColor: Color = .primaryBlue
    
    var body: some View {
        NavigationLink(destination: destination) {
            HStack(spacing: AppTheme.spacingMD) {
                Image(systemName: icon)
                    .font(.title2)
                    .foregroundColor(iconColor)
                    .frame(width: 40)
                
                VStack(alignment: .leading, spacing: 2) {
                    Text(title)
                        .font(.appBody())
                        .foregroundColor(.textPrimary)
                    Text(subtitle)
                        .font(.caption)
                        .foregroundColor(.textMuted)
                }
                
                Spacer()
                
                Image(systemName: "chevron.right")
                    .font(.caption)
                    .foregroundColor(.textMuted)
            }
            .padding(AppTheme.spacingMD)
        }
    }
}

// MARK: - Social Button
struct SocialButton: View {
    let icon: String
    let platform: String
    let colors: [Color]
    
    var body: some View {
        VStack(spacing: AppTheme.spacingSM) {
            ZStack {
                LinearGradient(
                    gradient: Gradient(colors: colors),
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
                .frame(width: 48, height: 48)
                .cornerRadius(12)
                
                Image(systemName: icon)
                    .font(.title2)
                    .foregroundColor(.white)
            }
            
            Text(platform)
                .font(.caption2)
                .foregroundColor(.textPrimary)
        }
    }
}

// MARK: - Events View (Placeholder)
struct EventsView: View {
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Community Events")
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)
                    
                    Text("Stay updated with health fairs, vaccination clinics, and community wellness programs in your area.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Example Events
                EventCard(
                    title: "Free Health Screening",
                    date: "February 15, 2025",
                    location: "Glow Community Center",
                    description: "Free blood pressure, cholesterol, and diabetes screenings for all ages."
                )
                
                EventCard(
                    title: "Vaccination Clinic",
                    date: "February 22, 2025",
                    location: "United Cultural Association",
                    description: "Flu shots and COVID-19 boosters available at no cost."
                )
                
                EventCard(
                    title: "Health Insurance Enrollment Help",
                    date: "Every Saturday",
                    location: "HealthBridge Office",
                    description: "Free assistance with Medicaid, CHIP, and Marketplace enrollment."
                )
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Events")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct EventCard: View {
    let title: String
    let date: String
    let location: String
    let description: String
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            Text(title)
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            HStack {
                Image(systemName: "calendar")
                    .foregroundColor(.primaryBlue)
                Text(date)
                    .font(.appCaption())
                    .foregroundColor(.textSecondary)
            }
            
            HStack {
                Image(systemName: "mappin")
                    .foregroundColor(.primaryBlue)
                Text(location)
                    .font(.appCaption())
                    .foregroundColor(.textSecondary)
            }
            
            Text(description)
                .font(.appCaption())
                .foregroundColor(.textMuted)
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
    }
}

#Preview {
    ContentView()
}
