import SwiftUI

struct AboutView: View {
    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingXL) {
                // Header with Logo
                VStack(spacing: AppTheme.spacingMD) {
                    HealthBridgeLogo(size: 72, showText: false)

                    Text(lang.t("about.header.title"))
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("about.header.subtitle"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity)

                // What We Do & Our Impact
                VStack(spacing: AppTheme.spacingMD) {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text(lang.t("about.do.title"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)

                        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                            BulletPoint(text: lang.t("about.do.1"))
                            BulletPoint(text: lang.t("about.do.2"))
                            BulletPoint(text: lang.t("about.do.3"))
                            BulletPoint(text: lang.t("about.do.4"))
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()

                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text(lang.t("about.impact.title"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)

                        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                            BulletPoint(text: lang.t("about.impact.1"))
                            BulletPoint(text: lang.t("about.impact.2"))
                            BulletPoint(text: lang.t("about.impact.3"))
                            BulletPoint(text: lang.t("about.impact.4"))
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }

                // Partners Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("about.partners.title"))
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("about.partners.body"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)

                    VStack(spacing: AppTheme.spacingMD) {
                        HStack(spacing: AppTheme.spacingLG) {
                            VStack(spacing: AppTheme.spacingSM) {
                                Image("glow_logo")
                                    .resizable()
                                    .aspectRatio(contentMode: .fit)
                                    .frame(width: 80, height: 80)
                                    .cornerRadius(8)
                                Text(lang.t("about.partners.glow"))
                                    .font(.appCaption())
                                    .foregroundColor(.textPrimary)
                                    .multilineTextAlignment(.center)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(AppTheme.spacingLG)
                            .glassCard()

                            VStack(spacing: AppTheme.spacingSM) {
                                Image("uca_logo")
                                    .resizable()
                                    .aspectRatio(contentMode: .fit)
                                    .frame(width: 80, height: 80)
                                    .cornerRadius(8)
                                Text(lang.t("about.partners.uca"))
                                    .font(.appCaption())
                                    .foregroundColor(.textPrimary)
                                    .multilineTextAlignment(.center)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(AppTheme.spacingLG)
                            .glassCard()
                        }

                        HStack(spacing: AppTheme.spacingLG) {
                            VStack(spacing: AppTheme.spacingSM) {
                                Image("ycs_logo")
                                    .resizable()
                                    .aspectRatio(contentMode: .fit)
                                    .frame(width: 80, height: 80)
                                    .cornerRadius(8)
                                Text(lang.t("about.partners.ycs"))
                                    .font(.appCaption())
                                    .foregroundColor(.textPrimary)
                                    .multilineTextAlignment(.center)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(AppTheme.spacingLG)
                            .glassCard()

                            Spacer()
                        }
                    }
                }

                // Team Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("about.team.title"))
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("about.team.body1"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)

                    Text(lang.t("about.team.body2"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Contact CTA
                VStack(spacing: AppTheme.spacingMD) {
                    Text(lang.t("about.cta.title"))
                        .font(.appBody())
                        .foregroundColor(.textPrimary)

                    NavigationLink(destination: ContactView()) {
                        HStack {
                            Image(systemName: "envelope")
                            Text(lang.t("about.cta.button"))
                        }
                        .glassButtonStyle()
                    }
                }
                .frame(maxWidth: .infinity)
                .padding(AppTheme.spacingLG)
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.about"))
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct BulletPoint: View {
    let text: String

    var body: some View {
        HStack(alignment: .top, spacing: AppTheme.spacingSM) {
            Circle()
                .fill(Color.primaryBlue)
                .frame(width: 6, height: 6)
                .padding(.top, 6)

            Text(text)
                .font(.appBody())
                .foregroundColor(.textSecondary)
        }
    }
}

#Preview {
    NavigationStack {
        AboutView()
    }
    .environmentObject(LanguageManager.shared)
}
