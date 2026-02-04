import SwiftUI

struct DonateView: View {
    @StateObject private var viewModel = DonateViewModel()
    
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(spacing: AppTheme.spacingMD) {
                    Text("Support Our Mission")
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    
                    Text("Your donation helps us provide essential healthcare resources and information to underserved communities.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(AppTheme.spacingMD)
                
                // Why Donate Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Why Donate?")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    Text("Your support enables us to:")
                        .font(.appBody())
                        .foregroundColor(.textSecondary)
                    
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        DonateReasonItem(text: "Increase access to healthcare information for low-income families")
                        DonateReasonItem(text: "Develop multilingual resources in 18+ languages")
                        DonateReasonItem(text: "Expand our database of affordable clinics and health services")
                        DonateReasonItem(text: "Create educational content about health insurance options")
                        DonateReasonItem(text: "Maintain and enhance our digital platforms")
                    }
                    
                    Divider()
                    
                    // Social Media
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        HStack {
                            Image(systemName: "camera")
                                .foregroundColor(.primaryBlue)
                            Text("Follow Us on Social Media")
                                .font(.headline)
                        }
                        
                        Text("Join our community and stay updated with the latest resources and information.")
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
                    Text("Make a Donation")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    Text("Please enter your information below. You will be redirected to PayPal to complete your donation.")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                    
                    FormField(
                        label: "Full Name",
                        text: $viewModel.fullName,
                        isRequired: true
                    )
                    
                    FormField(
                        label: "Email",
                        text: $viewModel.email,
                        isRequired: true,
                        keyboardType: .emailAddress
                    )
                    
                    // Amount Selection
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text("Donation Amount")
                            .font(.appCaption())
                            .fontWeight(.medium)
                        
                        // Quick Amount Buttons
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
                        
                        // Custom Amount Toggle
                        Button(action: {
                            viewModel.isCustomAmount.toggle()
                            if viewModel.isCustomAmount {
                                viewModel.amount = ""
                            }
                        }) {
                            HStack {
                                Image(systemName: viewModel.isCustomAmount ? "checkmark.circle.fill" : "circle")
                                    .foregroundColor(.primaryBlue)
                                Text("Enter custom amount")
                                    .font(.appCaption())
                                    .foregroundColor(.textSecondary)
                            }
                        }
                        .padding(.top, AppTheme.spacingXS)
                        
                        // Custom Amount Input Field
                        if viewModel.isCustomAmount {
                            HStack {
                                Text("$")
                                    .font(.appBody())
                                    .foregroundColor(.textMuted)
                                TextField("Enter your amount", text: $viewModel.amount)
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
                        label: "Message (Optional)",
                        text: $viewModel.message,
                        placeholder: "Share why you're donating"
                    )
                    
                    Button(action: viewModel.processDonation) {
                        HStack {
                            if viewModel.isProcessing {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                Text("Preparing donation...")
                            } else {
                                Image(systemName: "heart.fill")
                                Text("Donate with PayPal")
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
                        title: "Thank you for your donation intent!",
                        message: "You'll be redirected to PayPal to complete your donation.",
                        type: .success
                    )
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Donate")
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
        
        // Track donation intent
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
                
                // Open PayPal link
                let paypalURL = "https://www.paypal.com/paypalme/HealthBridgeUS/\(amount)"
                if let url = URL(string: paypalURL) {
                    UIApplication.shared.open(url)
                }
                
                // Reset form
                fullName = ""
                email = ""
                amount = "25"
                message = ""
                isCustomAmount = false
                
                // Hide success after 3 seconds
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
}
