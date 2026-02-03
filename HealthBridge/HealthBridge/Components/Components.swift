import SwiftUI

// MARK: - HealthBridge Logo Component
struct HealthBridgeLogo: View {
    var size: CGFloat = 48
    var showText: Bool = true
    
    var body: some View {
        HStack(spacing: AppTheme.spacingSM) {
            AsyncImage(url: URL(string: "https://healthbridgeus.com/attached_assets/favicon_1767381730505.png")) { phase in
                switch phase {
                case .empty:
                    Image(systemName: "heart.text.square.fill")
                        .font(.system(size: size))
                        .foregroundColor(.primaryBlue)
                case .success(let image):
                    image
                        .resizable()
                        .aspectRatio(contentMode: .fit)
                        .frame(width: size, height: size)
                case .failure:
                    Image(systemName: "heart.text.square.fill")
                        .font(.system(size: size))
                        .foregroundColor(.primaryBlue)
                @unknown default:
                    EmptyView()
                }
            }
            
            if showText {
                Text("HealthBridge")
                    .font(.system(size: size * 0.5, weight: .bold))
                    .foregroundColor(.textPrimary)
            }
        }
    }
}

// MARK: - GlassCard Component
struct GlassCard<Content: View>: View {
    let content: Content
    
    init(@ViewBuilder content: () -> Content) {
        self.content = content()
    }
    
    var body: some View {
        content
            .padding(AppTheme.spacingLG)
            .glassCard()
    }
}

// MARK: - GlassButton Component
struct GlassButton: View {
    let title: String
    let icon: String?
    let action: () -> Void
    var isLoading: Bool = false
    var variant: ButtonVariant = .primary
    
    enum ButtonVariant {
        case primary
        case secondary
        case link
        case destructive
    }
    
    init(_ title: String, icon: String? = nil, variant: ButtonVariant = .primary, isLoading: Bool = false, action: @escaping () -> Void) {
        self.title = title
        self.icon = icon
        self.variant = variant
        self.isLoading = isLoading
        self.action = action
    }
    
    var body: some View {
        Button(action: action) {
            buttonContent
        }
        .disabled(isLoading)
    }
    
    @ViewBuilder
    private var buttonContent: some View {
        let content = HStack(spacing: AppTheme.spacingSM) {
            if isLoading {
                ProgressView()
                    .progressViewStyle(CircularProgressViewStyle(tint: variant == .secondary ? .primaryBlue : .white))
                    .scaleEffect(0.8)
            } else if let icon = icon {
                Image(systemName: icon)
            }
            Text(title)
                .fontWeight(.semibold)
        }
        
        switch variant {
        case .primary:
            content.modifier(GlassButtonModifier())
        case .secondary:
            content.modifier(SecondaryButtonModifier())
        case .link:
            content.modifier(LinkButtonModifier())
        case .destructive:
            content.modifier(DestructiveButtonModifier())
        }
    }
}

struct LinkButtonModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .foregroundColor(Color.primaryBlue)
            .padding(.horizontal, AppTheme.spacingSM)
            .padding(.vertical, AppTheme.spacingXS)
    }
}

struct DestructiveButtonModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .foregroundColor(.white)
            .padding(.horizontal, AppTheme.spacingLG)
            .padding(.vertical, AppTheme.spacingMD)
            .background(Color.errorRed)
            .cornerRadius(AppTheme.buttonCornerRadius)
    }
}

// MARK: - FeatureCard Component
struct FeatureCard: View {
    let icon: String
    let title: String
    let description: String
    let linkText: String
    let destination: String
    var animationDelay: Double = 0
    
    @State private var isHovered = false
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Image(systemName: icon)
                .font(.system(size: 48))
                .foregroundColor(.primaryBlue)
                .padding(.bottom, AppTheme.spacingSM)
            
            Text(title)
                .font(.appSubheadline())
                .foregroundColor(.textPrimary)
            
            Text(description)
                .font(.appBody())
                .foregroundColor(.textMuted)
                .lineLimit(3)
            
            Spacer()
            
            HStack {
                Text(linkText)
                    .foregroundColor(.primaryBlue)
                    .fontWeight(.medium)
                Image(systemName: "arrow.right")
                    .foregroundColor(.primaryBlue)
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
        .scaleEffect(isHovered ? 1.02 : 1.0)
        .animation(.easeInOut(duration: 0.2), value: isHovered)
    }
}

// MARK: - SlidingText Component (Rotating Taglines)
struct SlidingText: View {
    let taglines = [
        "Bridging the gap to affordable healthcare",
        "Your health, our priority",
        "Healthcare access for everyone",
        "Connecting communities to care"
    ]
    
    @State private var currentIndex = 0
    @State private var opacity: Double = 1.0
    
    var body: some View {
        Text(taglines[currentIndex])
            .font(.appBody())
            .foregroundColor(.textSecondary)
            .opacity(opacity)
            .animation(.easeInOut(duration: 0.5), value: opacity)
            .onAppear {
                startSliding()
            }
    }
    
    private func startSliding() {
        Timer.scheduledTimer(withTimeInterval: 3.0, repeats: true) { _ in
            withAnimation {
                opacity = 0
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
                currentIndex = (currentIndex + 1) % taglines.count
                withAnimation {
                    opacity = 1
                }
            }
        }
    }
}

// MARK: - VisitCounter Component
struct VisitCounter: View {
    @StateObject private var networkManager = NetworkManager.shared
    @State private var visitCount: Int = 0
    
    var body: some View {
        Text("\(visitCount)")
            .font(.headline)
            .fontWeight(.bold)
            .foregroundColor(.primaryBlue)
            .onAppear {
                loadVisitCount()
            }
    }
    
    private func loadVisitCount() {
        Task {
            if let count = await networkManager.fetchVisitCount() {
                await MainActor.run {
                    visitCount = count
                }
            }
        }
    }
}

// MARK: - Badge Component
struct Badge: View {
    let text: String
    var color: Color = .primaryBlue
    var backgroundColor: Color = .primaryBlueLight
    
    var body: some View {
        Text(text)
            .font(.caption)
            .fontWeight(.medium)
            .foregroundColor(color)
            .padding(.horizontal, AppTheme.spacingMD)
            .padding(.vertical, AppTheme.spacingXS)
            .background(backgroundColor)
            .cornerRadius(20)
    }
}

// MARK: - FormField Component
struct FormField: View {
    let label: String
    @Binding var text: String
    var placeholder: String = ""
    var isRequired: Bool = false
    var keyboardType: UIKeyboardType = .default
    var isMultiline: Bool = false
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            HStack {
                Text(label)
                    .font(.appCaption())
                    .fontWeight(.medium)
                    .foregroundColor(.textPrimary)
                if isRequired {
                    Text("*")
                        .foregroundColor(.errorRed)
                }
            }
            
            if isMultiline {
                TextEditor(text: $text)
                    .frame(minHeight: 100)
                    .inputFieldStyle()
            } else {
                TextField(placeholder, text: $text)
                    .keyboardType(keyboardType)
                    .inputFieldStyle()
            }
        }
    }
}

// MARK: - LoadingView Component
struct LoadingView: View {
    var message: String = "Loading..."
    
    var body: some View {
        VStack(spacing: AppTheme.spacingMD) {
            ProgressView()
                .progressViewStyle(CircularProgressViewStyle(tint: .primaryBlue))
                .scaleEffect(1.5)
            Text(message)
                .font(.appBody())
                .foregroundColor(.textMuted)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.siteBg)
    }
}

// MARK: - ErrorView Component
struct ErrorView: View {
    let message: String
    var retryAction: (() -> Void)?
    
    var body: some View {
        VStack(spacing: AppTheme.spacingMD) {
            Image(systemName: "exclamationmark.triangle")
                .font(.system(size: 48))
                .foregroundColor(.errorRed)
            
            Text(message)
                .font(.appBody())
                .foregroundColor(.textSecondary)
                .multilineTextAlignment(.center)
            
            if let retryAction = retryAction {
                GlassButton("Try Again", icon: "arrow.clockwise") {
                    retryAction()
                }
            }
        }
        .padding(AppTheme.spacingXL)
    }
}

// MARK: - SectionHeader Component
struct SectionHeader: View {
    let title: String
    var subtitle: String?
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
            Text(title)
                .font(.appHeadline())
                .foregroundColor(.textPrimary)
            
            if let subtitle = subtitle {
                Text(subtitle)
                    .font(.appBody())
                    .foregroundColor(.textMuted)
            }
        }
    }
}

// MARK: - StarRating Component
struct StarRating: View {
    let rating: Double
    var maxRating: Int = 5
    var size: CGFloat = 16
    
    var body: some View {
        HStack(spacing: 2) {
            ForEach(1...maxRating, id: \.self) { index in
                Image(systemName: starImage(for: index))
                    .font(.system(size: size))
                    .foregroundColor(.warningYellow)
            }
        }
    }
    
    private func starImage(for index: Int) -> String {
        if Double(index) <= rating {
            return "star.fill"
        } else if Double(index) - rating < 1 {
            return "star.leadinghalf.filled"
        } else {
            return "star"
        }
    }
}

// MARK: - CheckboxField Component
struct CheckboxField: View {
    let label: String
    let description: String
    @Binding var isChecked: Bool
    
    var body: some View {
        Button(action: { isChecked.toggle() }) {
            HStack(alignment: .top, spacing: AppTheme.spacingMD) {
                Image(systemName: isChecked ? "checkmark.square.fill" : "square")
                    .font(.title2)
                    .foregroundColor(isChecked ? .primaryBlue : .textMuted)
                
                VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                    Text(label)
                        .font(.appBody())
                        .fontWeight(.medium)
                        .foregroundColor(.textPrimary)
                    
                    Text(description)
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                }
                
                Spacer()
            }
        }
        .buttonStyle(PlainButtonStyle())
    }
}

// MARK: - Toast/Alert Component
struct ToastView: View {
    let title: String
    let message: String
    var type: ToastType = .success
    
    enum ToastType {
        case success, error, warning, info
        
        var color: Color {
            switch self {
            case .success: return .successGreen
            case .error: return .errorRed
            case .warning: return .warningYellow
            case .info: return .primaryBlue
            }
        }
        
        var icon: String {
            switch self {
            case .success: return "checkmark.circle.fill"
            case .error: return "xmark.circle.fill"
            case .warning: return "exclamationmark.triangle.fill"
            case .info: return "info.circle.fill"
            }
        }
    }
    
    var body: some View {
        HStack(spacing: AppTheme.spacingMD) {
            Image(systemName: type.icon)
                .foregroundColor(type.color)
            
            VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                Text(title)
                    .font(.appBody())
                    .fontWeight(.semibold)
                    .foregroundColor(.textPrimary)
                
                Text(message)
                    .font(.appCaption())
                    .foregroundColor(.textSecondary)
            }
            
            Spacer()
        }
        .padding(AppTheme.spacingMD)
        .background(Color.cardBg)
        .cornerRadius(AppTheme.cornerRadius)
        .shadow(color: Color.black.opacity(0.1), radius: 8, x: 0, y: 4)
    }
}
