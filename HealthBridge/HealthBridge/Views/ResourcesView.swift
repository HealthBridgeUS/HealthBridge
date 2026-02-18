import SwiftUI

struct ResourcesView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedTab = 0

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("resources.header.title"))
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("resources.header.subtitle"))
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
                            TabButton(title: lang.t("resources.tab.insurance"), icon: "shield", isSelected: selectedTab == 0) {
                                withAnimation { selectedTab = 0 }
                            }
                            .id(0)
                            TabButton(title: lang.t("resources.tab.providers"), icon: "heart", isSelected: selectedTab == 1) {
                                withAnimation { selectedTab = 1 }
                            }
                            .id(1)
                            TabButton(title: lang.t("resources.tab.financial"), icon: "dollarsign.circle", isSelected: selectedTab == 2) {
                                withAnimation { selectedTab = 2 }
                            }
                            .id(2)
                            TabButton(title: lang.t("resources.tab.prescriptions"), icon: "pills", isSelected: selectedTab == 3) {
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
                        withAnimation { proxy.scrollTo(newValue, anchor: .center) }
                    }
                }

                // Tab Content
                Group {
                    switch selectedTab {
                    case 0: insuranceContent
                    case 1: providersContent
                    case 2: financialContent
                    case 3: prescriptionsContent
                    default: insuranceContent
                    }
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.resources"))
        .navigationBarTitleDisplayMode(.inline)
    }

    // MARK: - Insurance Content
    private var insuranceContent: some View {
        VStack(spacing: AppTheme.spacingMD) {
            ResourceCard(
                icon: "info.circle",
                title: lang.t("resources.insurance.plans.title"),
                subtitle: lang.t("resources.insurance.plans.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingLG) {
                    PlanComparison(
                        title: lang.t("resources.insurance.hmo.title"),
                        pros: [lang.t("resources.insurance.hmo.pro1"), lang.t("resources.insurance.hmo.pro2"), lang.t("resources.insurance.hmo.pro3")],
                        cons: [lang.t("resources.insurance.hmo.con1"), lang.t("resources.insurance.hmo.con2"), lang.t("resources.insurance.hmo.con3")]
                    )

                    PlanComparison(
                        title: lang.t("resources.insurance.ppo.title"),
                        pros: [lang.t("resources.insurance.ppo.pro1"), lang.t("resources.insurance.ppo.pro2"), lang.t("resources.insurance.ppo.pro3")],
                        cons: [lang.t("resources.insurance.ppo.con1"), lang.t("resources.insurance.ppo.con2"), lang.t("resources.insurance.ppo.con3")]
                    )

                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text(lang.t("resources.insurance.terms.title"))
                            .font(.headline)
                            .foregroundColor(.textPrimary)

                        TermDefinition(term: lang.t("resources.insurance.term.premium"), definition: lang.t("resources.insurance.term.premium.def"))
                        TermDefinition(term: lang.t("resources.insurance.term.deductible"), definition: lang.t("resources.insurance.term.deductible.def"))
                        TermDefinition(term: lang.t("resources.insurance.term.copay"), definition: lang.t("resources.insurance.term.copay.def"))
                        TermDefinition(term: lang.t("resources.insurance.term.coinsurance"), definition: lang.t("resources.insurance.term.coinsurance.def"))
                    }
                }
            }

            ResourceCard(
                icon: "shield",
                title: lang.t("resources.medicaid.title"),
                subtitle: lang.t("resources.medicaid.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("resources.medicaid.what.title"))
                        .font(.headline)

                    BulletPoint(text: lang.t("resources.medicaid.what.1"))
                    BulletPoint(text: lang.t("resources.medicaid.what.2"))
                    BulletPoint(text: lang.t("resources.medicaid.what.3"))

                    Text(lang.t("resources.medicaid.who.title"))
                        .font(.headline)
                        .padding(.top, AppTheme.spacingSM)

                    BulletPoint(text: lang.t("resources.medicaid.who.1"))
                    BulletPoint(text: lang.t("resources.medicaid.who.2"))
                    BulletPoint(text: lang.t("resources.medicaid.who.3"))
                    BulletPoint(text: lang.t("resources.medicaid.who.4"))
                    BulletPoint(text: lang.t("resources.medicaid.who.5"))

                    NavigationLink(destination: CoverageQuizView()) {
                        Text(lang.t("resources.medicaid.check"))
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
                title: lang.t("resources.providers.find.title"),
                subtitle: lang.t("resources.providers.find.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    BulletPoint(text: lang.t("resources.providers.find.1"))
                    BulletPoint(text: lang.t("resources.providers.find.2"))
                    BulletPoint(text: lang.t("resources.providers.find.3"))
                    BulletPoint(text: lang.t("resources.providers.find.4"))
                    BulletPoint(text: lang.t("resources.providers.find.5"))

                    NavigationLink(destination: InsuranceProvidersView()) {
                        Text(lang.t("resources.providers.view"))
                            .glassButtonStyle()
                    }
                    .padding(.top, AppTheme.spacingSM)
                }
            }

            ResourceCard(
                icon: "heart",
                title: lang.t("resources.providers.fqhc.title"),
                subtitle: lang.t("resources.providers.fqhc.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("resources.providers.fqhc.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)

                    BulletPoint(text: lang.t("resources.providers.fqhc.1"))
                    BulletPoint(text: lang.t("resources.providers.fqhc.2"))
                    BulletPoint(text: lang.t("resources.providers.fqhc.3"))
                    BulletPoint(text: lang.t("resources.providers.fqhc.4"))
                    BulletPoint(text: lang.t("resources.providers.fqhc.5"))
                }
            }
        }
    }

    // MARK: - Financial Content
    private var financialContent: some View {
        VStack(spacing: AppTheme.spacingMD) {
            ResourceCard(
                icon: "dollarsign.circle",
                title: lang.t("resources.financial.title"),
                subtitle: lang.t("resources.financial.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("resources.financial.tax.title"))
                        .font(.headline)
                    BulletPoint(text: lang.t("resources.financial.tax.1"))
                    BulletPoint(text: lang.t("resources.financial.tax.2"))

                    Text(lang.t("resources.financial.csr.title"))
                        .font(.headline)
                        .padding(.top, AppTheme.spacingSM)
                    BulletPoint(text: lang.t("resources.financial.csr.1"))
                    BulletPoint(text: lang.t("resources.financial.csr.2"))

                    Text(lang.t("resources.financial.charity.title"))
                        .font(.headline)
                        .padding(.top, AppTheme.spacingSM)
                    BulletPoint(text: lang.t("resources.financial.charity.1"))
                    BulletPoint(text: lang.t("resources.financial.charity.2"))
                }
            }

            ResourceCard(
                icon: "phone",
                title: lang.t("resources.financial.help.title"),
                subtitle: lang.t("resources.financial.help.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    BulletPoint(text: lang.t("resources.financial.help.1"))
                    BulletPoint(text: lang.t("resources.financial.help.2"))
                    BulletPoint(text: lang.t("resources.financial.help.3"))

                    Link(destination: URL(string: "https://www.healthcare.gov")!) {
                        Text(lang.t("resources.financial.visit"))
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
                title: lang.t("resources.rx.saving.title"),
                subtitle: lang.t("resources.rx.saving.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    BulletPoint(text: lang.t("resources.rx.saving.1"))
                    BulletPoint(text: lang.t("resources.rx.saving.2"))
                    BulletPoint(text: lang.t("resources.rx.saving.3"))
                    BulletPoint(text: lang.t("resources.rx.saving.4"))
                    BulletPoint(text: lang.t("resources.rx.saving.5"))
                }
            }

            ResourceCard(
                icon: "cross.case",
                title: lang.t("resources.rx.patient.title"),
                subtitle: lang.t("resources.rx.patient.subtitle")
            ) {
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("resources.rx.patient.body"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)

                    BulletPoint(text: lang.t("resources.rx.patient.1"))
                    BulletPoint(text: lang.t("resources.rx.patient.2"))
                    BulletPoint(text: lang.t("resources.rx.patient.3"))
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

    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            Text(title)
                .font(.headline)
                .foregroundColor(.textPrimary)

            HStack(alignment: .top, spacing: AppTheme.spacingMD) {
                VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                    Text(lang.t("resources.pros"))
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
                    Text(lang.t("resources.cons"))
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
    .environmentObject(LanguageManager.shared)
}
