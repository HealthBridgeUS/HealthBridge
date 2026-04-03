import SwiftUI
import StoreKit

struct DonateView: View {
    @EnvironmentObject var lang: LanguageManager
    @StateObject private var store = StoreKitManager()

    @State private var showIAPSuccess = false
    @State private var showIAPError = false
    @State private var iapErrorMessage = ""
    @State private var isPurchasing = false
    @State private var customAmount = ""

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {

                // Header
                VStack(spacing: AppTheme.spacingMD) {
                    Text(lang.t("donate.header.title"))
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    Text(lang.t("donate.header.subtitle"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(AppTheme.spacingMD)

                // Why Donate
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("donate.why.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    Text(lang.t("donate.why.subtitle"))
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        DonateReasonItem(text: lang.t("donate.why.1"))
                        DonateReasonItem(text: lang.t("donate.why.2"))
                        DonateReasonItem(text: lang.t("donate.why.3"))
                        DonateReasonItem(text: lang.t("donate.why.4"))
                        DonateReasonItem(text: lang.t("donate.why.5"))
                    }
                    Divider()
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        HStack {
                            Image(systemName: "camera")
                                .foregroundColor(.primaryBlue)
                            Text(lang.t("donate.social.title"))
                                .font(.headline)
                        }
                        Text(lang.t("donate.social.subtitle"))
                            .font(.appCaption())
                            .foregroundColor(.textMuted)
                        Link(destination: URL(string: "https://www.instagram.com/health_bridge_us/")!) {
                            HStack {
                                Image(systemName: "camera")
                                Text("@health_bridge_us")
                                Image(systemName: "arrow.up.right")
                            }
                            .font(.appCaption())
                            .secondaryButtonStyle()
                        }
                    }
                    .padding(AppTheme.spacingMD)
                    .background(Color.primaryBlue.opacity(0.05))
                    .cornerRadius(AppTheme.cornerRadius)
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Option 1 — In-App Purchase via App Store
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("donate.iap.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    Text(lang.t("donate.iap.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    if store.isLoading {
                        HStack {
                            Spacer()
                            ProgressView()
                            Spacer()
                        }
                        .padding(.vertical, AppTheme.spacingMD)
                    } else if store.products.isEmpty {
                        Text(lang.t("donate.iap.unavailable"))
                            .font(.appCaption())
                            .foregroundColor(.textMuted)
                            .padding(.vertical, AppTheme.spacingSM)
                    } else {
                        VStack(spacing: AppTheme.spacingSM) {
                            ForEach(store.products, id: \.id) { product in
                                Button {
                                    Task { await handlePurchase(product) }
                                } label: {
                                    HStack {
                                        Image(systemName: "heart.fill")
                                            .foregroundColor(.primaryBlue)
                                        Text(product.displayName)
                                            .font(.appBody())
                                            .foregroundColor(.textPrimary)
                                        Spacer()
                                        Text(product.displayPrice)
                                            .font(.appBody())
                                            .fontWeight(.semibold)
                                            .foregroundColor(.primaryBlue)
                                    }
                                    .padding(AppTheme.spacingMD)
                                    .background(Color.primaryBlue.opacity(0.05))
                                    .cornerRadius(AppTheme.cornerRadius)
                                    .overlay(
                                        RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                                            .stroke(Color.primaryBlue.opacity(0.2), lineWidth: 1)
                                    )
                                }
                                .disabled(isPurchasing)
                            }
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Option 2 — Custom amount via Website
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("donate.web.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    Text(lang.t("donate.web.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    HStack(spacing: AppTheme.spacingXS) {
                        Image(systemName: "checkmark.seal.fill")
                            .foregroundColor(.green)
                            .font(.appCaption())
                        Text(lang.t("donate.web.guarantee"))
                            .font(.appCaption())
                            .foregroundColor(.textSecondary)
                    }

                    // Custom amount field
                    HStack {
                        Text("$")
                            .font(.appBody())
                            .foregroundColor(.textMuted)
                        TextField(lang.t("donate.web.amount_placeholder"), text: $customAmount)
                            .keyboardType(.decimalPad)
                            .font(.appBody())
                    }
                    .padding(AppTheme.spacingMD)
                    .background(Color.white.opacity(0.8))
                    .cornerRadius(AppTheme.cornerRadius)
                    .overlay(
                        RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                            .stroke(Color.primaryBlue.opacity(0.3), lineWidth: 1)
                    )

                    Button {
                        openPayPal()
                    } label: {
                        HStack {
                            Spacer()
                            Image(systemName: "safari")
                            Text(lang.t("donate.web.button"))
                            Spacer()
                        }
                        .glassButtonStyle()
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Success toast
                if showIAPSuccess {
                    ToastView(
                        title: lang.t("donate.iap.success.title"),
                        message: lang.t("donate.iap.success.message"),
                        type: .success
                    )
                }

                // Error toast
                if showIAPError {
                    ToastView(
                        title: lang.t("donate.iap.error.title"),
                        message: iapErrorMessage,
                        type: .error
                    )
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.donate"))
        .navigationBarTitleDisplayMode(.inline)
    }

    private func openPayPal() {
        let amount = customAmount.trimmingCharacters(in: .whitespaces)
        var components = URLComponents(string: "https://www.paypal.com/donate")!
        var items: [URLQueryItem] = [
            URLQueryItem(name: "business", value: "info@healthbridgeus.com"),
            URLQueryItem(name: "currency_code", value: "USD")
        ]
        if !amount.isEmpty {
            items.append(URLQueryItem(name: "amount", value: amount))
        }
        components.queryItems = items
        if let url = components.url {
            UIApplication.shared.open(url)
        }
    }

    private func handlePurchase(_ product: Product) async {
        isPurchasing = true
        defer { isPurchasing = false }

        let result = await store.purchase(product)
        switch result {
        case .success:
            showIAPSuccess = true
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                showIAPSuccess = false
            }
        case .failed(let message):
            iapErrorMessage = message
            showIAPError = true
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                showIAPError = false
            }
        case .cancelled, .pending:
            break
        }
    }
}

struct DonateReasonItem: View {
    let text: String

    var body: some View {
        HStack(alignment: .top, spacing: AppTheme.spacingSM) {
            Circle()
                .fill(Color.primaryBlue)
                .frame(width: 6, height: 6)
                .padding(.top, 6)
            Text(text)
                .font(.appCaption())
                .foregroundColor(.textSecondary)
        }
    }
}

#Preview {
    NavigationStack {
        DonateView()
    }
    .environmentObject(LanguageManager.shared)
}
