import SwiftUI

struct ContactView: View {
    @StateObject private var viewModel = ContactViewModel()
    
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Contact Us")
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)
                    
                    Text("Have questions? We're here to help. Send us a message and we'll respond as soon as possible.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                
                // Contact Form
                VStack(spacing: AppTheme.spacingMD) {
                    FormField(
                        label: "Name",
                        text: $viewModel.name,
                        placeholder: "Your name",
                        isRequired: true
                    )
                    
                    FormField(
                        label: "Email",
                        text: $viewModel.email,
                        placeholder: "your@email.com",
                        isRequired: true,
                        keyboardType: .emailAddress
                    )
                    
                    FormField(
                        label: "Subject",
                        text: $viewModel.subject,
                        placeholder: "How can we help?",
                        isRequired: true
                    )
                    
                    FormField(
                        label: "Message",
                        text: $viewModel.message,
                        placeholder: "Tell us more about your inquiry...",
                        isRequired: true,
                        isMultiline: true
                    )
                    
                    Button(action: viewModel.submitForm) {
                        HStack {
                            if viewModel.isSubmitting {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                Text("Sending...")
                            } else {
                                Image(systemName: "paperplane")
                                Text("Send Message")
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
                        title: "Message Sent",
                        message: "We'll get back to you as soon as possible.",
                        type: .success
                    )
                }
                
                // Error Message
                if let error = viewModel.errorMessage {
                    ToastView(
                        title: "Error",
                        message: error,
                        type: .error
                    )
                }
                
                // Contact Info
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Other Ways to Reach Us")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    HStack {
                        Image(systemName: "envelope")
                            .foregroundColor(.primaryBlue)
                            .frame(width: 24)
                        Text("info@healthbridgeus.com")
                            .font(.appBody())
                            .foregroundColor(.textSecondary)
                    }
                    
                    HStack {
                        Image(systemName: "globe")
                            .foregroundColor(.primaryBlue)
                            .frame(width: 24)
                        Link("healthbridgeus.com", destination: URL(string: "https://healthbridgeus.com")!)
                            .font(.appBody())
                            .foregroundColor(.primaryBlue)
                    }
                    
                    HStack {
                        Image(systemName: "camera")
                            .foregroundColor(.primaryBlue)
                            .frame(width: 24)
                        Link("@health_bridge_us", destination: URL(string: "https://www.instagram.com/health_bridge_us/")!)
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
        .navigationTitle("Contact")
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
                    // Reset form
                    name = ""
                    email = ""
                    subject = ""
                    message = ""
                    
                    // Hide success after 3 seconds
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
}
