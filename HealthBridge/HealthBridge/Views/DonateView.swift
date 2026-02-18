import SwiftUI

struct DonateView: View {
    @EnvironmentObject var lang: LanguageManager
    @StateObject private var viewModel = DonateViewModel()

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

                // Why Donate Section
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

                // Donation Form
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("donate.form.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)

                    Text(lang.t("donate.form.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    FormField(
                        label: lang.t("donate.form.name"),
                        text: $viewModel.fullName,
                        isRequired: true
                    )

                    FormField(
                        label: lang.t("donate.form.email"),
                        text: $viewModel.email,
                        isRequired: true,
                        keyboardType: .emailAddress
                    )

                    // Amount Selection
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text(lang.t("donate.form.amount"))
                            .font(.appCaption())
                            .fontWeight(.medium)

                        LazyVGrid(columns: [
                            GridItem(.flexible()),
                            GridItem(.flexible()),
                            GridItem(.flexible()),
                            GridItem(.flexible())
                        ], spacing: AppTheme.spacingSM) {
                            ForEach(["10", "25", "50", "100"], id: \.self) { amount in
                                Button(action: {
                                    viewModel.amount = amount
                                    viewModel.isCustomAmount = false
                                }) {
                                    Text("$\(amount)")
                                        .font(.appCaption())
                                        .fontWeight(.medium)
                                        .foregroundColor(viewModel.amount == amount && !viewModel.isCustomAmount ? .white : .primaryBlue)
                                        .frame(maxWidth: .infinity)
                                        .padding(.vertical, AppTheme.spacingSM)
                                        .background(viewModel.amount == amount && !viewModel.isCustomAmount ? Color.primaryBlue : Color.primaryBlueLight)
                                        .cornerRadius(AppTheme.cornerRadius)
                                }
                            }
                        }

                        Button(action: {
                            viewModel.isCustomAmount.toggle()
                            if viewModel.isCustomAmount { viewModel.amount = "" }
                        }) {
                            HStack {
                                Image(systemName: viewModel.isCustomAmount ? "checkmark.circle.fill" : "circle")
                                    .foregroundColor(.primaryBlue)
                                Text(lang.t("donate.form.custom"))
                                    .font(.appCaption())
                                    .foregroundColor(.textSecondary)
                            }
                        }
                        .padding(.top, AppTheme.spacingXS)

                        if viewModel.isCustomAmount {
                            HStack {
                                Text("$")
                                    .font(.appBody())
                                    .foregroundColor(.textMuted)
                                TextField(lang.t("donate.form.custom_placeholder"), text: $viewModel.amount)
                                    .keyboardType(.decimalPad)
                                    .font(.appBody())
                            }
                            .padding()
                            .background(Color.white.opacity(0.8))
                            .cornerRadius(AppTheme.cornerRadius)
                            .overlay(
                                RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                                    .stroke(Color.primaryBlue.opacity(0.3), lineWidth: 1)
                            )
                        }
                    }

                    FormField(
                        label: lang.t("donate.form.message"),
                        text: $viewModel.message,
                        placeholder: lang.t("donate.form.message_placeholder")
                    )

                    Button(action: viewModel.processDonation) {
                        HStack {
                            if viewModel.isProcessing {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                Text(lang.t("donate.form.processing"))
                            } else {
                                Image(systemName: "heart.fill")
                                Text(lang.t("donate.form.submit"))
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .glassButtonStyle()
                    }
                    .disabled(viewModel.isProcessing || !viewModel.isFormValid)
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Success Message
                if viewModel.showSuccess {
                    ToastView(
                        title: lang.t("donate.toast.title"),
                        message: lang.t("donate.toast.message"),
                        type: .success
                    )
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.donate"))
        .navigationBarTitleDisplayMode(.inline)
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

// MARK: - View Model
class DonateViewModel: ObservableObject {
    @Published var fullName = ""
    @Published var email = ""
    @Published var amount = "25"
    @Published var message = ""
    @Published var isCustomAmount = false

    @Published var isProcessing = false
    @Published var showSuccess = false

    var isFormValid: Bool {
        !fullName.isEmpty && !email.isEmpty && !amount.isEmpty && email.contains("@")
    }

    func processDonation() {
        guard isFormValid else { return }

        isProcessing = true

        let donation = Donation(
            fullName: fullName,
            email: email,
            amount: amount,
            message: message.isEmpty ? nil : message,
            charity: "health-bridge",
            paymentMethod: "paypal",
            status: "attempted"
        )

        Task {
            _ = await NetworkManager.shared.trackDonation(donation: donation)

            await MainActor.run {
                isProcessing = false
                showSuccess = true

                let paypalURL = "https://www.paypal.com/paypalme/HealthBridgeUS/\(amount)"
                if let url = URL(string: paypalURL) {
                    UIApplication.shared.open(url)
                }

                fullName = ""
                email = ""
                amount = "25"
                message = ""
                isCustomAmount = false

                DispatchQueue.main.asyncAfter(deadline: .now() + 3) { [weak self] in
                    self?.showSuccess = false
                }
            }
        }
    }
}

#Preview {
    NavigationStack {
        DonateView()
    }
    .environmentObject(LanguageManager.shared)
}
