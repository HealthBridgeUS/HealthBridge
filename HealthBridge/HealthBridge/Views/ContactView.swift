import SwiftUI

struct ContactView: View {
    @EnvironmentObject var lang: LanguageManager
    @StateObject private var viewModel = ContactViewModel()

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("contact.header.title"))
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("contact.header.subtitle"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)

                // Contact Form
                VStack(spacing: AppTheme.spacingMD) {
                    FormField(
                        label: lang.t("contact.form.name"),
                        text: $viewModel.name,
                        placeholder: lang.t("contact.form.name_placeholder"),
                        isRequired: true
                    )

                    FormField(
                        label: lang.t("contact.form.email"),
                        text: $viewModel.email,
                        placeholder: lang.t("contact.form.email_placeholder"),
                        isRequired: true,
                        keyboardType: .emailAddress
                    )

                    FormField(
                        label: lang.t("contact.form.subject"),
                        text: $viewModel.subject,
                        placeholder: lang.t("contact.form.subject_placeholder"),
                        isRequired: true
                    )

                    FormField(
                        label: lang.t("contact.form.message"),
                        text: $viewModel.message,
                        placeholder: lang.t("contact.form.message_placeholder"),
                        isRequired: true,
                        isMultiline: true
                    )

                    Button(action: viewModel.submitForm) {
                        HStack {
                            if viewModel.isSubmitting {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                Text(lang.t("contact.form.sending"))
                            } else {
                                Image(systemName: "paperplane")
                                Text(lang.t("contact.form.submit"))
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .glassButtonStyle()
                    }
                    .disabled(viewModel.isSubmitting || !viewModel.isFormValid)
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Success Message
                if viewModel.showSuccess {
                    ToastView(
                        title: lang.t("contact.toast.success.title"),
                        message: lang.t("contact.toast.success.message"),
                        type: .success
                    )
                }

                // Error Message
                if let error = viewModel.errorMessage {
                    ToastView(
                        title: lang.t("contact.toast.error.title"),
                        message: error,
                        type: .error
                    )
                }

                // Contact Info
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("contact.other.title"))
                        .font(.headline)
                        .foregroundColor(.textPrimary)

                    HStack {
                        Image(systemName: "envelope")
                            .foregroundColor(.primaryBlue)
                            .frame(width: 24)
                        Text(lang.t("contact.other.email"))
                            .font(.appBody())
                            .foregroundColor(.textSecondary)
                    }

                    HStack {
                        Image(systemName: "globe")
                            .foregroundColor(.primaryBlue)
                            .frame(width: 24)
                        Link(lang.t("contact.other.website"), destination: URL(string: "https://healthbridgeus.com")!)
                            .font(.appBody())
                            .foregroundColor(.primaryBlue)
                    }

                    HStack {
                        Image(systemName: "camera")
                            .foregroundColor(.primaryBlue)
                            .frame(width: 24)
                        Link(lang.t("contact.other.instagram"), destination: URL(string: "https://www.instagram.com/health_bridge_us/")!)
                            .font(.appBody())
                            .foregroundColor(.primaryBlue)
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.contact"))
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - View Model
class ContactViewModel: ObservableObject {
    @Published var name = ""
    @Published var email = ""
    @Published var subject = ""
    @Published var message = ""

    @Published var isSubmitting = false
    @Published var showSuccess = false
    @Published var errorMessage: String?

    var isFormValid: Bool {
        !name.isEmpty && !email.isEmpty && !subject.isEmpty && !message.isEmpty && email.contains("@")
    }

    func submitForm() {
        guard isFormValid else { return }

        isSubmitting = true
        showSuccess = false
        errorMessage = nil

        Task {
            let success = await NetworkManager.shared.submitContactForm(
                name: name,
                email: email,
                subject: subject,
                message: message
            )

            await MainActor.run {
                isSubmitting = false

                if success {
                    showSuccess = true
                    name = ""
                    email = ""
                    subject = ""
                    message = ""

                    DispatchQueue.main.asyncAfter(deadline: .now() + 3) { [weak self] in
                        self?.showSuccess = false
                    }
                } else {
                    errorMessage = "There was a problem sending your message. Please try again."
                }
            }
        }
    }
}

#Preview {
    NavigationStack {
        ContactView()
    }
    .environmentObject(LanguageManager.shared)
}
