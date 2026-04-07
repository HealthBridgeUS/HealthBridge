import SwiftUI

struct HomeView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var showLanguagePicker = false

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacing2XL) {
                // Hero Section
                heroSection

                // Language Picker Card
                languagePickerCard

                // Featured Quiz Section
                featuredQuizSection

                // Congressional App Challenge Winner
                congressionalSection

                // AI Announcement
                aiAnnouncementSection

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
        .sheet(isPresented: $showLanguagePicker) {
            LanguagePickerSheet()
        }
    }

    // MARK: - Hero Section
    private var heroSection: some View {
        VStack(spacing: AppTheme.spacingLG) {
            HealthBridgeLogo(size: 100, showText: false)

            Text(lang.t("home.hero.welcome"))
                .font(.appTitle())
                .foregroundColor(.textPrimary)
                .multilineTextAlignment(.center)

            SlidingText()

            HStack(spacing: AppTheme.spacingMD) {
                NavigationLink(destination: CoverageQuizView()) {
                    HStack {
                        Image(systemName: "list.clipboard")
                        Text(lang.t("home.hero.cta.quiz"))
                    }
                    .primaryButtonStyle()
                }

                NavigationLink(destination: ClinicsView()) {
                    HStack {
                        Text(lang.t("home.hero.cta.clinics"))
                    }
                    .secondaryButtonStyle()
                }
            }
        }
        .padding(.vertical, AppTheme.spacingXL)
    }

    // MARK: - Language Picker Card
    private var languagePickerCard: some View {
        LanguagePickerButton(showPicker: $showLanguagePicker)
    }

    // MARK: - Featured Quiz Section
    private var featuredQuizSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Badge(text: lang.t("home.quiz.badge"))

            Text(lang.t("home.quiz.title"))
                .font(.appHeadline())
                .foregroundColor(.textPrimary)

            Text(lang.t("home.quiz.description"))
                .font(.appBody())
                .foregroundColor(.textMuted)

            NavigationLink(destination: CoverageQuizView()) {
                HStack {
                    Image(systemName: "list.clipboard")
                    Text(lang.t("home.quiz.cta"))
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
        VStack(spacing: AppTheme.spacingLG) {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                Text(lang.t("home.congressional.badge"))
                    .font(.caption)
                    .fontWeight(.bold)
                    .foregroundColor(Color(hex: "854d0e"))
                    .padding(.horizontal, AppTheme.spacingMD)
                    .padding(.vertical, AppTheme.spacingXS)
                    .background(Color.warningYellow)
                    .cornerRadius(20)

                Text(lang.t("home.congressional.title"))
                    .font(.appSubheadline())
                    .foregroundColor(.textPrimary)

                Text(lang.t("home.congressional.body"))
                    .font(.appBody())
                    .foregroundColor(.textSecondary)

                Text(lang.t("home.congressional.thanks"))
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
            }
            .frame(maxWidth: .infinity, alignment: .leading)

            Image("CongressionalAward")
                .resizable()
                .aspectRatio(contentMode: .fit)
                .frame(maxHeight: 150)
                .padding()
                .background(Color.cardBg)
                .cornerRadius(AppTheme.cornerRadius)
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }

    // MARK: - AI Announcement Section
    private var aiAnnouncementSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            HStack(spacing: AppTheme.spacingSM) {
                Badge(text: lang.t("home.ai.badge"), color: .white, backgroundColor: Color(hex: "5c3d2e"))
                Spacer()
                Image(systemName: "bubble.left.and.bubble.right.fill")
                    .foregroundColor(Color(hex: "5c3d2e"))
                    .font(.title2)
            }

            Text(lang.t("home.ai.title"))
                .font(.appHeadline())
                .foregroundColor(.textPrimary)

            Text(lang.t("home.ai.body"))
                .font(.appBody())
                .foregroundColor(.textSecondary)

            NavigationLink(destination: AIView()) {
                HStack {
                    Image(systemName: "sparkles")
                    Text(lang.t("home.ai.cta"))
                }
                .font(.appBody())
                .fontWeight(.semibold)
                .foregroundColor(.white)
                .padding(.horizontal, AppTheme.spacingLG)
                .padding(.vertical, AppTheme.spacingMD)
                .background(
                    LinearGradient(
                        gradient: Gradient(colors: [Color(hex: "5c3d2e"), Color(hex: "c8956c")]),
                        startPoint: .leading,
                        endPoint: .trailing
                    )
                )
                .cornerRadius(AppTheme.buttonCornerRadius)
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(hex: "fdf6ee"))
        .glassCard()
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
                    title: lang.t("home.cards.insurance.title"),
                    description: lang.t("home.cards.insurance.description")
                )
            }
            .buttonStyle(PlainButtonStyle())

            NavigationLink(destination: ClinicsView()) {
                FeatureCardItem(
                    icon: "list.clipboard",
                    title: lang.t("home.cards.clinics.title"),
                    description: lang.t("home.cards.clinics.description")
                )
            }
            .buttonStyle(PlainButtonStyle())

            NavigationLink(destination: ResourcesView()) {
                FeatureCardItem(
                    icon: "person.3",
                    title: lang.t("home.cards.community.title"),
                    description: lang.t("home.cards.community.description")
                )
            }
            .buttonStyle(PlainButtonStyle())

            NavigationLink(destination: InsuranceProvidersView()) {
                FeatureCardItem(
                    icon: "building.2",
                    title: lang.t("home.cards.providers.title"),
                    description: lang.t("home.cards.providers.description")
                )
            }
            .buttonStyle(PlainButtonStyle())
        }
    }

    // MARK: - Partnership Section
    private var partnershipSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            HStack(spacing: AppTheme.spacingMD) {
                Image("ycs_logo")
                    .resizable()
                    .aspectRatio(contentMode: .fit)
                    .frame(width: 56, height: 56)
                    .cornerRadius(10)

                VStack(alignment: .leading, spacing: 2) {
                    Badge(text: lang.t("home.partnership.badge"), color: Color(hex: "5c3d2e"), backgroundColor: Color(hex: "5c3d2e").opacity(0.1))
                    Text("Youth Civic Service")
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                }
            }

            Text(lang.t("home.partnership.body"))
                .font(.appBody())
                .foregroundColor(.textSecondary)

            HStack(spacing: AppTheme.spacingMD) {
                NavigationLink(destination: AboutView()) {
                    Text(lang.t("home.partnership.cta.learn"))
                        .font(.appCaption())
                        .fontWeight(.semibold)
                        .foregroundColor(.white)
                        .padding(.horizontal, AppTheme.spacingMD)
                        .padding(.vertical, AppTheme.spacingSM)
                        .background(Color(hex: "5c3d2e"))
                        .cornerRadius(AppTheme.buttonCornerRadius)
                }

                NavigationLink(destination: ContactView()) {
                    Text(lang.t("home.partnership.cta.involved"))
                        .font(.appCaption())
                        .fontWeight(.semibold)
                        .foregroundColor(Color(hex: "5c3d2e"))
                        .padding(.horizontal, AppTheme.spacingMD)
                        .padding(.vertical, AppTheme.spacingSM)
                        .overlay(
                            RoundedRectangle(cornerRadius: AppTheme.buttonCornerRadius)
                                .stroke(Color(hex: "5c3d2e"), lineWidth: 1)
                        )
                }
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(hex: "fdf6ee"))
        .glassCard()
    }

    // MARK: - Social Media Section
    private var socialMediaSection: some View {
        VStack(spacing: AppTheme.spacingLG) {
            Text(lang.t("home.social.title"))
                .font(.appSubheadline())
                .foregroundColor(.textPrimary)

            Text(lang.t("home.social.description"))
                .font(.appBody())
                .foregroundColor(.textMuted)
                .multilineTextAlignment(.center)

            HStack(spacing: AppTheme.spacingXL) {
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
                        Text(lang.t("home.social.instagram"))
                            .font(.appCaption())
                            .foregroundColor(.textPrimary)
                    }
                }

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
                        Text(lang.t("home.social.reddit"))
                            .font(.appCaption())
                            .foregroundColor(.textPrimary)
                    }
                }
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity)
        .glassCard()
    }
}

// MARK: - Feature Card Item
struct FeatureCardItem: View {
    let icon: String
    let title: String
    let description: String

    @EnvironmentObject var lang: LanguageManager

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
                Text(lang.t("home.cards.learn_more"))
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
    .environmentObject(LanguageManager.shared)
}
