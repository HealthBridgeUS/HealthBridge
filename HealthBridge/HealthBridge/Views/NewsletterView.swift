import SwiftUI

struct NewsletterView: View {
    @State private var email = ""
    @State private var isSubscribing = false
    @State private var showSuccess = false
    @State private var errorMessage: String?
    
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(spacing: AppTheme.spacingMD) {
                    Image(systemName: "envelope.open.fill")
                        .font(.system(size: 64))
                        .foregroundColor(.primaryBlue)
                    
                    Text("Stay Connected")
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    
                    Text("Subscribe to our newsletter to receive updates about community events, health resources, and tips for navigating the healthcare system.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(AppTheme.spacingLG)
                
                // Subscribe Form
                VStack(spacing: AppTheme.spacingMD) {
                    Text("Subscribe to Newsletter")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    FormField(
                        label: "Email Address",
                        text: $email,
                        placeholder: "your@email.com",
                        isRequired: true,
                        keyboardType: .emailAddress
                    )
                    
                    Button(action: subscribe) {
                        HStack {
                            if isSubscribing {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                Text("Subscribing...")
                            } else {
                                Image(systemName: "envelope.badge.fill")
                                Text("Subscribe")
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .glassButtonStyle()
                    }
                    .disabled(isSubscribing || email.isEmpty || !email.contains("@"))
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Success/Error Messages
                if showSuccess {
                    ToastView(
                        title: "Subscribed!",
                        message: "Thank you for subscribing to our newsletter.",
                        type: .success
                    )
                }
                
                if let error = errorMessage {
                    ToastView(
                        title: "Error",
                        message: error,
                        type: .error
                    )
                }
                
                // What You'll Receive
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("What You'll Receive")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        NewsletterBenefit(icon: "calendar", text: "Updates about upcoming community health events")
                        NewsletterBenefit(icon: "heart", text: "Health tips and wellness resources")
                        NewsletterBenefit(icon: "building.2", text: "New clinic partnerships and service announcements")
                        NewsletterBenefit(icon: "dollarsign.circle", text: "Information about financial assistance programs")
                        NewsletterBenefit(icon: "globe", text: "Multilingual resource updates")
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()
                
                // Privacy Note
                HStack(alignment: .top, spacing: AppTheme.spacingSM) {
                    Image(systemName: "lock.shield")
                        .foregroundColor(.primaryBlue)
                    
                    Text("We respect your privacy. Your email will only be used to send you our newsletter. You can unsubscribe at any time.")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }
                .padding(AppTheme.spacingLG)
                .background(Color(hex: "eff6ff"))
                .glassCard()
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Newsletter")
        .navigationBarTitleDisplayMode(.inline)
    }
    
    private func subscribe() {
        guard !email.isEmpty && email.contains("@") else { return }
        
        isSubscribing = true
        showSuccess = false
        errorMessage = nil
        
        Task {
            let success = await NetworkManager.shared.subscribeToNewsletter(email: email)
            
            await MainActor.run {
                isSubscribing = false
                
                if success {
                    showSuccess = true
                    email = ""
                    
                    DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                        showSuccess = false
                    }
                } else {
                    errorMessage = "Unable to subscribe. Please try again later."
                }
            }
        }
    }
}

struct NewsletterBenefit: View {
    let icon: String
    let text: String
    
    var body: some View {
        HStack(spacing: AppTheme.spacingSM) {
            Image(systemName: icon)
                .foregroundColor(.primaryBlue)
                .frame(width: 24)
            
            Text(text)
                .font(.appBody())
                .foregroundColor(.textSecondary)
        }
    }
}

#Preview {
    NavigationStack {
        NewsletterView()
    }
}
