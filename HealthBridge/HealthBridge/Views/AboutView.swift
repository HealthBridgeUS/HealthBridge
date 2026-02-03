import SwiftUI

struct AboutView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingXL) {
                // Header with Logo
                VStack(spacing: AppTheme.spacingMD) {
                    HealthBridgeLogo(size: 72, showText: false)
                    
                    Text("About HealthBridge")
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)
                    
                    Text("Our mission is to make healthcare accessible")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity)
                
                // What We Do & Our Impact
                VStack(spacing: AppTheme.spacingMD) {
                    // What We Do Card
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text("What We Do")
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                        
                        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                            BulletPoint(text: "Connect people with affordable healthcare options")
                            BulletPoint(text: "Provide guidance on insurance eligibility")
                            BulletPoint(text: "Help locate free and low-cost clinics")
                            BulletPoint(text: "Offer resources in multiple languages")
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                    
                    // Our Impact Card
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text("Our Impact")
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                        
                        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                            BulletPoint(text: "Thousands of families connected to care")
                            BulletPoint(text: "Network of over 100 partner clinics")
                            BulletPoint(text: "Resources available in multiple languages")
                            BulletPoint(text: "Free eligibility checks and guidance")
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }
                
                // Partners Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Our Partners")
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                    
                    Text("HealthBridge is proud to partner with organizations dedicated to improving community health access. Our partners help us reach more families in need and provide comprehensive support services.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                    
                    HStack(spacing: AppTheme.spacingLG) {
                        // Glow Community Center
                        VStack(spacing: AppTheme.spacingSM) {
                            AsyncImage(url: URL(string: "https://healthbridgeus.com/attached_assets/favicon_1767381730505.png")) { phase in
                                switch phase {
                                case .empty:
                                    ProgressView()
                                        .frame(width: 80, height: 80)
                                case .success(let image):
                                    image
                                        .resizable()
                                        .aspectRatio(contentMode: .fit)
                                        .frame(width: 80, height: 80)
                                case .failure:
                                    Image(systemName: "sun.max.fill")
                                        .font(.system(size: 48))
                                        .foregroundColor(.warningYellow)
                                @unknown default:
                                    EmptyView()
                                }
                            }
                            Text("Glow Community Center")
                                .font(.appCaption())
                                .foregroundColor(.textPrimary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(AppTheme.spacingLG)
                        .glassCard()
                        
                        // United Cultural Association
                        VStack(spacing: AppTheme.spacingSM) {
                            AsyncImage(url: URL(string: "https://healthbridgeus.com/attached_assets/IMG_1504_(1)_1767381734972.jpeg")) { phase in
                                switch phase {
                                case .empty:
                                    ProgressView()
                                        .frame(width: 80, height: 80)
                                case .success(let image):
                                    image
                                        .resizable()
                                        .aspectRatio(contentMode: .fit)
                                        .frame(width: 80, height: 80)
                                case .failure:
                                    Image(systemName: "globe.americas.fill")
                                        .font(.system(size: 48))
                                        .foregroundColor(.primaryBlue)
                                @unknown default:
                                    EmptyView()
                                }
                            }
                            Text("United Cultural Association")
                                .font(.appCaption())
                                .foregroundColor(.textPrimary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(AppTheme.spacingLG)
                        .glassCard()
                    }
                }
                
                // Team Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Our Team")
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                    
                    Text("HealthBridge was created by a team of passionate students and community advocates who believe that everyone deserves access to quality healthcare information and services.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                    
                    Text("We are committed to continuously improving our platform and expanding our reach to help more families navigate the complex healthcare system.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Contact CTA
                VStack(spacing: AppTheme.spacingMD) {
                    Text("Want to learn more or get involved?")
                        .font(.appBody())
                        .foregroundColor(.textPrimary)
                    
                    NavigationLink(destination: ContactView()) {
                        HStack {
                            Image(systemName: "envelope")
                            Text("Contact Us")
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
        .navigationTitle("About")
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
}
