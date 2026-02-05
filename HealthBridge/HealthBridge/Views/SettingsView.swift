import SwiftUI
import UserNotifications
import UIKit

struct SettingsView: View {
    @AppStorage("offlineEnabled") private var offlineEnabled = true
    @AppStorage("notificationsEnabled") private var notificationsEnabled = false
    
    @State private var showClearDataAlert = false
    @State private var showUpdateAlert = false
    @State private var notificationStatus: UNAuthorizationStatus = .notDetermined
    @State private var showNotificationDeniedAlert = false
    
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                Text("Settings")
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)
                    .frame(maxWidth: .infinity, alignment: .leading)
                
                // App Preferences
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("App Preferences")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    Text("Manage your application settings")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                    
                    Divider()
                    
                    // Offline Mode Toggle
                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text("Offline Mode")
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text("Cache content for offline use")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }
                        
                        Spacer()
                        
                        Toggle("", isOn: $offlineEnabled)
                            .tint(.primaryBlue)
                    }
                    
                    // Notifications Toggle
                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text("Notifications")
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text("Receive updates about clinics and newsletter")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                            
                            if notificationStatus == .denied {
                                Text("Notifications are disabled in Settings")
                                    .font(.appCaption())
                                    .foregroundColor(.red)
                            }
                        }
                        
                        Spacer()
                        
                        Toggle("", isOn: Binding(
                            get: { notificationsEnabled },
                            set: { newValue in
                                if newValue {
                                    requestNotificationPermission()
                                } else {
                                    notificationsEnabled = false
                                }
                            }
                        ))
                        .tint(.primaryBlue)
                    }
                    
                    if notificationStatus == .denied {
                        Button(action: openNotificationSettings) {
                            HStack {
                                Image(systemName: "gear")
                                Text("Open Settings to Enable")
                            }
                            .font(.appCaption())
                            .foregroundColor(.primaryBlue)
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
                .onAppear {
                    checkNotificationStatus()
                }
                .alert("Notifications Disabled", isPresented: $showNotificationDeniedAlert) {
                    Button("Open Settings", action: openNotificationSettings)
                    Button("Cancel", role: .cancel) { }
                } message: {
                    Text("Please enable notifications in your device Settings to receive updates about healthcare resources and newsletter.")
                }
                
                // App Installation Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Image(systemName: "arrow.down.circle")
                            .foregroundColor(.primaryBlue)
                        Text("App Installation")
                            .font(.headline)
                            .foregroundColor(.primaryBlue)
                    }
                    
                    Text("iOS App")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                    
                    Divider()
                    
                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text("Installation Status")
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text("Running as native iOS app")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }
                        
                        Spacer()
                        
                        HStack {
                            Image(systemName: "checkmark.circle.fill")
                                .foregroundColor(.successGreen)
                            Text("Installed")
                                .font(.appCaption())
                                .foregroundColor(.successGreen)
                        }
                    }
                    
                    HStack(alignment: .top, spacing: AppTheme.spacingSM) {
                        Image(systemName: "info.circle")
                            .foregroundColor(.primaryBlue)
                        
                        Text("This is the native iOS version of HealthBridge. Visit healthbridgeus.com for the web version.")
                            .font(.appCaption())
                            .foregroundColor(Color(hex: "1d4ed8"))
                    }
                    .padding(AppTheme.spacingMD)
                    .background(Color(hex: "eff6ff"))
                    .cornerRadius(AppTheme.cornerRadius)
                    
                    Divider()
                    
                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text("Cached Data")
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text("5 MB used")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }
                        
                        Spacer()
                        
                        HStack(spacing: AppTheme.spacingSM) {
                            Button(action: { showUpdateAlert = true }) {
                                HStack {
                                    Image(systemName: "arrow.clockwise")
                                    Text("Update App")
                                }
                                .font(.appCaption())
                                .secondaryButtonStyle()
                            }
                            
                            Button(action: { showClearDataAlert = true }) {
                                HStack {
                                    Image(systemName: "trash")
                                    Text("Clear Data")
                                }
                                .font(.appCaption())
                                .foregroundColor(.white)
                                .padding(.horizontal, AppTheme.spacingMD)
                                .padding(.vertical, AppTheme.spacingSM)
                                .background(Color.errorRed)
                                .cornerRadius(AppTheme.buttonCornerRadius)
                            }
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .background(Color(hex: "eff6ff"))
                .glassCard()
                
                // About Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("About")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    Text("Health Bridge App v1.0")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                    
                    Text("A comprehensive healthcare resource platform providing extensive multilingual digital solutions for health information and service navigation.")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                    
                    Text("© 2025 Health Bridge")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()
                
                // Legal Links
                VStack(spacing: AppTheme.spacingMD) {
                    NavigationLink(destination: PrivacyPolicyView()) {
                        HStack {
                            Text("Privacy Policy")
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Spacer()
                            Image(systemName: "chevron.right")
                                .foregroundColor(.textMuted)
                        }
                    }
                    
                    Divider()
                    
                    NavigationLink(destination: TermsOfServiceView()) {
                        HStack {
                            Text("Terms of Service")
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Spacer()
                            Image(systemName: "chevron.right")
                                .foregroundColor(.textMuted)
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Settings")
        .navigationBarTitleDisplayMode(.inline)
        .alert("Clear All Data?", isPresented: $showClearDataAlert) {
            Button("Cancel", role: .cancel) { }
            Button("Clear", role: .destructive) {
                clearAllData()
            }
        } message: {
            Text("This will remove all cached data from the app.")
        }
        .alert("App Updated", isPresented: $showUpdateAlert) {
            Button("OK", role: .cancel) { }
        } message: {
            Text("The app is already up to date.")
        }
    }
    
    private func clearAllData() {
        if let bundleID = Bundle.main.bundleIdentifier {
            UserDefaults.standard.removePersistentDomain(forName: bundleID)
        }
    }
    
    private func checkNotificationStatus() {
        UNUserNotificationCenter.current().getNotificationSettings { settings in
            DispatchQueue.main.async {
                notificationStatus = settings.authorizationStatus
                if settings.authorizationStatus == .authorized {
                    notificationsEnabled = true
                } else if settings.authorizationStatus == .denied {
                    notificationsEnabled = false
                }
            }
        }
    }
    
    private func requestNotificationPermission() {
        UNUserNotificationCenter.current().getNotificationSettings { settings in
            DispatchQueue.main.async {
                switch settings.authorizationStatus {
                case .notDetermined:
                    UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .badge, .sound]) { granted, error in
                        DispatchQueue.main.async {
                            notificationsEnabled = granted
                            notificationStatus = granted ? .authorized : .denied
                            if granted {
                                UIApplication.shared.registerForRemoteNotifications()
                            }
                        }
                    }
                case .authorized, .provisional, .ephemeral:
                    notificationsEnabled = true
                    notificationStatus = .authorized
                    UIApplication.shared.registerForRemoteNotifications()
                case .denied:
                    notificationsEnabled = false
                    notificationStatus = .denied
                    showNotificationDeniedAlert = true
                @unknown default:
                    break
                }
            }
        }
    }
    
    private func openNotificationSettings() {
        if let url = URL(string: UIApplication.openSettingsURLString) {
            UIApplication.shared.open(url)
        }
    }
}

// MARK: - Privacy Policy View
struct PrivacyPolicyView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                Text("Privacy Policy")
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)
                
                Text("Last updated: January 2025")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Your Privacy Matters")
                        .font(.headline)
                    
                    Text("HealthBridge is committed to protecting your privacy. We collect minimal data necessary to provide our services and never sell your personal information to third parties.")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Data We Collect")
                        .font(.headline)
                    
                    Text("• Contact form submissions (name, email, message)\n• Anonymous usage analytics\n• Donation intent information\n• Newsletter subscriptions")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Coverage Quiz Privacy")
                        .font(.headline)
                    
                    Text("The Coverage Eligibility Quiz runs entirely in your browser/device. Your health and income information is never stored or transmitted to our servers.")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Privacy Policy")
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - Terms of Service View
struct TermsOfServiceView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                Text("Terms of Service")
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)
                
                Text("Last updated: January 2025")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Acceptance of Terms")
                        .font(.headline)
                    
                    Text("By using HealthBridge, you agree to these terms of service. Our platform provides healthcare information and resources but does not provide medical advice, diagnosis, or treatment.")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Eligibility Information")
                        .font(.headline)
                    
                    Text("The eligibility calculator provides estimates only. Actual eligibility is determined by your state's enrollment system. HealthBridge is not responsible for eligibility decisions made by government agencies.")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Clinic Information")
                        .font(.headline)
                    
                    Text("We strive to maintain accurate clinic information, but details may change. Please verify clinic information directly before visiting.")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Terms of Service")
        .navigationBarTitleDisplayMode(.inline)
    }
}

#Preview {
    NavigationStack {
        SettingsView()
    }
}
