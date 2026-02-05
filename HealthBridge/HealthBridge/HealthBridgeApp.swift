import SwiftUI
import UserNotifications

// MARK: - AppDelegate for Push Notifications
class AppDelegate: NSObject, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        UNUserNotificationCenter.current().delegate = self
        return true
    }
    
    // Called when device token is received from APNs
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        let tokenString = deviceToken.map { String(format: "%02.2hhx", $0) }.joined()
        print("Device Token: \(tokenString)")
        
        // Save token to UserDefaults for later use
        UserDefaults.standard.set(tokenString, forKey: "deviceToken")
        
        // Register token with server
        Task {
            let success = await NetworkManager.shared.registerDeviceToken(tokenString)
            print("Device token registration: \(success ? "success" : "failed")")
        }
    }
    
    // Called if registration for remote notifications fails
    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        print("Failed to register for remote notifications: \(error)")
    }
    
    // Handle notifications when app is in foreground
    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .sound, .badge])
    }
    
    // Handle notification tap
    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
        let userInfo = response.notification.request.content.userInfo
        print("Notification tapped with userInfo: \(userInfo)")
        completionHandler()
    }
}

@main
struct HealthBridgeApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate
    
    var body: some Scene {
        WindowGroup {
            ContentView()
                .preferredColorScheme(.light)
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
            
            // Menu Tab (Hamburger menu style)
            NavigationStack {
                MenuView()
            }
            .tabItem {
                Image(systemName: "line.3.horizontal")
                Text("Menu")
            }
            .tag(4)
        }
        .tint(.primaryBlue)
    }
}

// MARK: - Menu View (Hamburger Menu Style)
struct MenuView: View {
    var body: some View {
        ScrollView {
            VStack(spacing: 0) {
                // Header
                VStack(spacing: AppTheme.spacingSM) {
                    HealthBridgeLogo(size: 100, showText: false)
                    
                    Text("HealthBridge")
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    
                    Text("Making healthcare accessible")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }
                .padding(.vertical, AppTheme.spacingLG)
                .frame(maxWidth: .infinity)
                .background(Color.cardBg)
                
                // Main Menu Items
                VStack(spacing: 0) {
                    MenuSection(title: "Explore") {
                        MenuRow(icon: "info.circle.fill", title: "About Us", subtitle: "Learn about our mission", destination: AnyView(AboutView()))
                        MenuRow(icon: "calendar", title: "Events", subtitle: "Community health events", destination: AnyView(EventsView()))
                        MenuRow(icon: "building.2.fill", title: "Insurance Providers", subtitle: "Browse 50+ providers", destination: AnyView(InsuranceProvidersView()))
                        MenuRow(icon: "newspaper.fill", title: "Newsletter", subtitle: "Subscribe for updates", destination: AnyView(NewsletterView()))
                    }
                    
                    MenuSection(title: "Support") {
                        MenuRow(icon: "envelope.fill", title: "Contact Us", subtitle: "Get in touch", destination: AnyView(ContactView()))
                        MenuRow(icon: "heart.fill", title: "Donate", subtitle: "Support our mission", destination: AnyView(DonateView()), iconColor: .errorRed)
                    }
                    
                    MenuSection(title: "App") {
                        MenuRow(icon: "gearshape.fill", title: "Settings", subtitle: "App preferences", destination: AnyView(SettingsView()))
                    }
                }
                .padding(.top, AppTheme.spacingMD)
                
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
                .frame(maxWidth: .infinity)
                .background(Color.cardBg)
                .cornerRadius(AppTheme.cardCornerRadius)
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.top, AppTheme.spacingLG)
                
                // Congressional App Challenge Banner
                VStack(spacing: AppTheme.spacingMD) {
                    HStack {
                        Image(systemName: "trophy.fill")
                            .font(.title2)
                            .foregroundColor(.warningYellow)
                        
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Congressional App Challenge")
                                .font(.caption)
                                .fontWeight(.bold)
                                .foregroundColor(.white)
                            
                            Text("1st Place Winner - NY District 3")
                                .font(.caption2)
                                .foregroundColor(Color(hex: "93c5fd"))
                        }
                    }
                }
                .padding(AppTheme.spacingMD)
                .frame(maxWidth: .infinity)
                .background(
                    LinearGradient(
                        gradient: Gradient(colors: [Color.congressBlue900, Color.congressBlue800]),
                        startPoint: .leading,
                        endPoint: .trailing
                    )
                )
                .cornerRadius(AppTheme.cornerRadius)
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.top, AppTheme.spacingMD)
                
                // Version Info
                Text("HealthBridge v1.0 © 2025")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .padding(.top, AppTheme.spacingLG)
                    .padding(.bottom, AppTheme.spacingXL)
            }
        }
        .background(Color.siteBg)
        .navigationTitle("Menu")
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - Menu Section
struct MenuSection<Content: View>: View {
    let title: String
    let content: Content
    
    init(title: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.content = content()
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(title.uppercased())
                .font(.caption)
                .fontWeight(.semibold)
                .foregroundColor(.textMuted)
                .padding(.horizontal, AppTheme.spacingLG)
                .padding(.top, AppTheme.spacingLG)
                .padding(.bottom, AppTheme.spacingSM)
            
            VStack(spacing: 0) {
                content
            }
            .background(Color.cardBg)
            .cornerRadius(AppTheme.cornerRadius)
            .padding(.horizontal, AppTheme.spacingMD)
        }
    }
}

// MARK: - Menu Row
struct MenuRow: View {
    let icon: String
    let title: String
    let subtitle: String
    let destination: AnyView
    var iconColor: Color = .primaryBlue
    
    var body: some View {
        NavigationLink(destination: destination) {
            HStack(spacing: AppTheme.spacingMD) {
                ZStack {
                    RoundedRectangle(cornerRadius: 8)
                        .fill(iconColor.opacity(0.1))
                        .frame(width: 36, height: 36)
                    
                    Image(systemName: icon)
                        .font(.body)
                        .foregroundColor(iconColor)
                }
                
                VStack(alignment: .leading, spacing: 2) {
                    Text(title)
                        .font(.body)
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
            .padding(.horizontal, AppTheme.spacingMD)
            .padding(.vertical, AppTheme.spacingSM)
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

#Preview {
    ContentView()
}
