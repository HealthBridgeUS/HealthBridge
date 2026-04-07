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
    @StateObject private var languageManager = LanguageManager.shared

    var body: some Scene {
        WindowGroup {
            ContentView()
                .preferredColorScheme(.light)
                .environmentObject(languageManager)
        }
    }
}

struct ContentView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedTab = 0

    var body: some View {
        TabView(selection: $selectedTab) {
            // Home Tab
            NavigationStack {
                HomeView()
            }
            .tabItem {
                Image(systemName: "house.fill")
                Text(lang.t("app.tab.home"))
            }
            .tag(0)

            // Clinics Tab
            NavigationStack {
                ClinicsView()
            }
            .tabItem {
                Image(systemName: "cross.case.fill")
                Text(lang.t("app.tab.clinics"))
            }
            .tag(1)

            // Coverage Quiz Tab
            NavigationStack {
                CoverageQuizView()
            }
            .tabItem {
                Image(systemName: "list.clipboard.fill")
                Text(lang.t("app.tab.quiz"))
            }
            .tag(2)

            // Resources Tab
            NavigationStack {
                ResourcesView()
            }
            .tabItem {
                Image(systemName: "book.fill")
                Text(lang.t("app.tab.resources"))
            }
            .tag(3)

            // AI Tab
            NavigationStack {
                AIView()
            }
            .tabItem {
                Image(systemName: "bubble.left.and.bubble.right.fill")
                Text(lang.t("app.tab.ai"))
            }
            .tag(4)

            // Menu Tab (Hamburger menu style)
            NavigationStack {
                MenuView()
            }
            .tabItem {
                Image(systemName: "line.3.horizontal")
                Text(lang.t("app.tab.menu"))
            }
            .tag(5)
        }
        .tint(.primaryBlue)
        .environment(\.layoutDirection, lang.layoutDirection)
    }
}

// MARK: - Menu View (Hamburger Menu Style)
struct MenuView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var showLanguagePicker = false

    var body: some View {
        ScrollView {
            VStack(spacing: 0) {
                // Header
                VStack(spacing: AppTheme.spacingSM) {
                    HealthBridgeLogo(size: 100, showText: false)
                    
                    Text(lang.t("menu.title"))
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("menu.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }
                .padding(.vertical, AppTheme.spacingLG)
                .frame(maxWidth: .infinity)
                .background(Color.cardBg)
                
                // Main Menu Items
                VStack(spacing: 0) {
                    MenuSection(title: lang.t("menu.section.explore")) {
                        MenuRow(icon: "bubble.left.and.bubble.right.fill", title: lang.t("menu.row.ai"), subtitle: lang.t("menu.row.ai.subtitle"), destination: AnyView(AIView()))
                        MenuRow(icon: "info.circle.fill", title: lang.t("menu.row.about"), subtitle: lang.t("menu.row.about.subtitle"), destination: AnyView(AboutView()))
                        MenuRow(icon: "calendar", title: lang.t("menu.row.events"), subtitle: lang.t("menu.row.events.subtitle"), destination: AnyView(EventsView()))
                        MenuRow(icon: "building.2.fill", title: lang.t("menu.row.insurance"), subtitle: lang.t("menu.row.insurance.subtitle"), destination: AnyView(InsuranceProvidersView()))
                        MenuRow(icon: "newspaper.fill", title: lang.t("menu.row.newsletter"), subtitle: lang.t("menu.row.newsletter.subtitle"), destination: AnyView(NewsletterView()))
                    }

                    MenuSection(title: lang.t("menu.section.support")) {
                        MenuRow(icon: "envelope.fill", title: lang.t("menu.row.contact"), subtitle: lang.t("menu.row.contact.subtitle"), destination: AnyView(ContactView()))
                        MenuRow(icon: "heart.fill", title: lang.t("menu.row.donate"), subtitle: lang.t("menu.row.donate.subtitle"), destination: AnyView(DonateView()), iconColor: .errorRed)
                    }

                    MenuSection(title: lang.t("menu.section.app")) {
                        MenuRow(icon: "gearshape.fill", title: lang.t("menu.row.settings"), subtitle: lang.t("menu.row.settings.subtitle"), destination: AnyView(SettingsView()))
                        Button {
                            showLanguagePicker = true
                        } label: {
                            HStack(spacing: AppTheme.spacingMD) {
                                ZStack {
                                    RoundedRectangle(cornerRadius: 8)
                                        .fill(Color.primaryBlue.opacity(0.1))
                                        .frame(width: 36, height: 36)
                                    Image(systemName: "globe")
                                        .font(.body)
                                        .foregroundColor(.primaryBlue)
                                }
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(lang.t("home.language.title"))
                                        .font(.body)
                                        .foregroundColor(.textPrimary)
                                    Text(lang.t("home.language.button"))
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
                .padding(.top, AppTheme.spacingMD)
                
                // Social Links
                VStack(spacing: AppTheme.spacingMD) {
                    Text(lang.t("menu.social.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)

                    HStack(spacing: AppTheme.spacingLG) {
                        Link(destination: URL(string: "https://www.instagram.com/health_bridge_us/")!) {
                            SocialButton(icon: "camera", platform: lang.t("menu.social.instagram"), colors: [Color(hex: "a855f7"), Color(hex: "ec4899")])
                        }

                        Link(destination: URL(string: "https://www.reddit.com/user/Health_Bridge/")!) {
                            SocialButton(icon: "globe", platform: lang.t("menu.social.reddit"), colors: [Color(hex: "ea580c"), Color(hex: "ef4444")])
                        }

                        Link(destination: URL(string: "https://healthbridgeus.com")!) {
                            SocialButton(icon: "globe", platform: lang.t("menu.social.website"), colors: [Color.primaryBlue, Color(hex: "22c55e")])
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
                            Text(lang.t("menu.congressional.title"))
                                .font(.caption)
                                .fontWeight(.bold)
                                .foregroundColor(.white)

                            Text(lang.t("menu.congressional.subtitle"))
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
                Text(lang.t("app.version"))
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .padding(.top, AppTheme.spacingLG)
                    .padding(.bottom, AppTheme.spacingXL)
            }
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.menu"))
        .navigationBarTitleDisplayMode(.inline)
        .sheet(isPresented: $showLanguagePicker) {
            LanguagePickerSheet()
                .environmentObject(lang)
        }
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
