import SwiftUI
import UserNotifications
import UIKit

struct SettingsView: View {
    @EnvironmentObject var lang: LanguageManager
    @AppStorage("offlineEnabled") private var offlineEnabled = true
    @AppStorage("notificationsEnabled") private var notificationsEnabled = false

    @State private var showClearDataAlert = false
    @State private var showUpdateAlert = false
    @State private var notificationStatus: UNAuthorizationStatus = .notDetermined
    @State private var showNotificationDeniedAlert = false
    @State private var showLanguagePicker = false

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                Text(lang.t("settings.title"))
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)
                    .frame(maxWidth: .infinity, alignment: .leading)

                // Language Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("settings.language.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)

                    Text(lang.t("settings.language.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    Divider()

                    LanguagePickerButton(showPicker: $showLanguagePicker)
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
                .sheet(isPresented: $showLanguagePicker) {
                    LanguagePickerSheet()
                }

                // App Preferences
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("settings.prefs.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)

                    Text(lang.t("settings.prefs.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    Divider()

                    // Offline Mode Toggle
                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text(lang.t("settings.prefs.offline"))
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text(lang.t("settings.prefs.offline.subtitle"))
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
                            Text(lang.t("settings.prefs.notifications"))
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text(lang.t("settings.prefs.notifications.subtitle"))
                                .font(.appCaption())
                                .foregroundColor(.textMuted)

                            if notificationStatus == .denied {
                                Text(lang.t("settings.prefs.notifications.denied"))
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
                                Text(lang.t("settings.prefs.open_settings"))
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
                .alert(lang.t("settings.prefs.notifications.denied.title"), isPresented: $showNotificationDeniedAlert) {
                    Button(lang.t("settings.prefs.open_settings"), action: openNotificationSettings)
                    Button(lang.t("action.cancel"), role: .cancel) { }
                } message: {
                    Text(lang.t("settings.prefs.notifications.denied.message"))
                }

                // App Installation Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Image(systemName: "arrow.down.circle")
                            .foregroundColor(.primaryBlue)
                        Text(lang.t("settings.install.title"))
                            .font(.headline)
                            .foregroundColor(.primaryBlue)
                    }

                    Text(lang.t("settings.install.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    Divider()

                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text(lang.t("settings.install.status"))
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text(lang.t("settings.install.status.value"))
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }

                        Spacer()

                        HStack {
                            Image(systemName: "checkmark.circle.fill")
                                .foregroundColor(.successGreen)
                            Text(lang.t("settings.install.installed"))
                                .font(.appCaption())
                                .foregroundColor(.successGreen)
                        }
                    }

                    HStack(alignment: .top, spacing: AppTheme.spacingSM) {
                        Image(systemName: "info.circle")
                            .foregroundColor(.primaryBlue)

                        Text(lang.t("settings.install.info"))
                            .font(.appCaption())
                            .foregroundColor(Color(hex: "1d4ed8"))
                    }
                    .padding(AppTheme.spacingMD)
                    .background(Color(hex: "eff6ff"))
                    .cornerRadius(AppTheme.cornerRadius)

                    Divider()

                    HStack {
                        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                            Text(lang.t("settings.install.cached_data"))
                                .font(.appBody())
                                .foregroundColor(.textPrimary)
                            Text(lang.t("settings.install.cached_value"))
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }

                        Spacer()

                        HStack(spacing: AppTheme.spacingSM) {
                            Button(action: { showUpdateAlert = true }) {
                                HStack {
                                    Image(systemName: "arrow.clockwise")
                                    Text(lang.t("settings.install.update"))
                                }
                                .font(.appCaption())
                                .secondaryButtonStyle()
                            }

                            Button(action: { showClearDataAlert = true }) {
                                HStack {
                                    Image(systemName: "trash")
                                    Text(lang.t("settings.install.clear"))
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
                    Text(lang.t("settings.about.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)

                    Text(lang.t("settings.about.version"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)

                    Text(lang.t("settings.about.description"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    Text(lang.t("settings.about.copyright"))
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
                            Text(lang.t("settings.legal.privacy"))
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
                            Text(lang.t("settings.legal.terms"))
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
        .navigationTitle(lang.t("nav.settings"))
        .navigationBarTitleDisplayMode(.inline)
        .alert(lang.t("settings.install.clear.confirm.title"), isPresented: $showClearDataAlert) {
            Button(lang.t("action.cancel"), role: .cancel) { }
            Button(lang.t("settings.install.clear"), role: .destructive) {
                clearAllData()
            }
        } message: {
            Text(lang.t("settings.install.clear.confirm.message"))
        }
        .alert(lang.t("settings.install.update.title"), isPresented: $showUpdateAlert) {
            Button(lang.t("action.ok"), role: .cancel) { }
        } message: {
            Text(lang.t("settings.install.update.message"))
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
    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                Text(lang.t("settings.privacy.title"))
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)

                Text(lang.t("settings.privacy.updated"))
                    .font(.appCaption())
                    .foregroundColor(.textMuted)

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("settings.privacy.matters.title"))
                        .font(.headline)

                    Text(lang.t("settings.privacy.matters.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("settings.privacy.collect.title"))
                        .font(.headline)

                    Text(lang.t("settings.privacy.collect.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("settings.privacy.quiz.title"))
                        .font(.headline)

                    Text(lang.t("settings.privacy.quiz.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.privacy"))
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - Terms of Service View
struct TermsOfServiceView: View {
    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                Text(lang.t("settings.terms.title"))
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)

                Text(lang.t("settings.terms.updated"))
                    .font(.appCaption())
                    .foregroundColor(.textMuted)

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("settings.terms.acceptance.title"))
                        .font(.headline)

                    Text(lang.t("settings.terms.acceptance.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("settings.terms.eligibility.title"))
                        .font(.headline)

                    Text(lang.t("settings.terms.eligibility.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("settings.terms.clinic.title"))
                        .font(.headline)

                    Text(lang.t("settings.terms.clinic.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.terms"))
        .navigationBarTitleDisplayMode(.inline)
    }
}

#Preview {
    NavigationStack {
        SettingsView()
    }
    .environmentObject(LanguageManager.shared)
}
