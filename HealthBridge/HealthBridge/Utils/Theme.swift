import SwiftUI

// MARK: - HealthBridge Theme Colors
// Exact transposition of the web app's warm cream color scheme

extension Color {
    // Main backgrounds - Alcove-inspired warm cream
    static let siteBg = Color(hex: "f5ebe0")
    static let siteBgSolid = Color(hex: "f5ebe0")
    
    // Card/component styling - off-white tones
    static let cardBg = Color(hex: "faf6f1")
    static let cardBgHover = Color(hex: "fff9f4")
    
    // Input and form backgrounds
    static let inputBg = Color(hex: "fdfbf8")
    
    // Navbar background
    static let navbarBg = Color(hex: "f8f3ed")
    
    // Text colors
    static let textPrimary = Color(hex: "2d1810")
    static let textSecondary = Color(hex: "5c4033")
    static let textMuted = Color(hex: "8b7355")
    
    // Primary blue accent - from theme.json: hsl(215 100% 55%)
    static let primaryBlue = Color(hex: "1a75ff")
    static let primaryBlueLight = Color(hex: "e6f0ff")
    
    // Success/Error colors
    static let successGreen = Color(hex: "22c55e")
    static let errorRed = Color(hex: "ef4444")
    static let warningYellow = Color(hex: "facc15")
    
    // Congressional Award gradient colors
    static let congressBlue900 = Color(hex: "1e3a5f")
    static let congressBlue800 = Color(hex: "1e4976")
    static let congressRed700 = Color(hex: "b91c1c")
    
    // Card border color
    static let cardBorder = Color(hex: "431407").opacity(0.08)
    
    // Initialize from hex string
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3: // RGB (12-bit)
            (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6: // RGB (24-bit)
            (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: // ARGB (32-bit)
            (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(
            .sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue: Double(b) / 255,
            opacity: Double(a) / 255
        )
    }
}

// MARK: - Theme Constants
struct AppTheme {
    static let cornerRadius: CGFloat = 16
    static let cardCornerRadius: CGFloat = 24
    static let buttonCornerRadius: CGFloat = 16
    
    static let shadowRadius: CGFloat = 12
    static let shadowOpacity: Double = 0.05
    
    static let animationDuration: Double = 0.3
    
    // Spacing
    static let spacingXS: CGFloat = 4
    static let spacingSM: CGFloat = 8
    static let spacingMD: CGFloat = 16
    static let spacingLG: CGFloat = 24
    static let spacingXL: CGFloat = 32
    static let spacing2XL: CGFloat = 48
    
    // Font sizes
    static let fontSizeXS: CGFloat = 12
    static let fontSizeSM: CGFloat = 14
    static let fontSizeMD: CGFloat = 16
    static let fontSizeLG: CGFloat = 18
    static let fontSizeXL: CGFloat = 24
    static let fontSize2XL: CGFloat = 32
    static let fontSize3XL: CGFloat = 40
}

// MARK: - View Modifiers

struct GlassCardModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .background(Color.cardBg)
            .cornerRadius(AppTheme.cardCornerRadius)
            .shadow(color: Color.textPrimary.opacity(AppTheme.shadowOpacity), radius: AppTheme.shadowRadius, x: 0, y: 2)
            .overlay(
                RoundedRectangle(cornerRadius: AppTheme.cardCornerRadius)
                    .stroke(Color.cardBorder, lineWidth: 1)
            )
    }
}

struct GlassEffectModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .background(Color.cardBg)
            .cornerRadius(AppTheme.cornerRadius)
            .shadow(color: Color.textPrimary.opacity(AppTheme.shadowOpacity), radius: AppTheme.shadowRadius, x: 0, y: 2)
            .overlay(
                RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                    .stroke(Color.cardBorder, lineWidth: 1)
            )
    }
}

struct PrimaryButtonModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .foregroundColor(.white)
            .padding(.horizontal, AppTheme.spacingLG)
            .padding(.vertical, AppTheme.spacingMD)
            .background(
                LinearGradient(
                    gradient: Gradient(colors: [Color(hex: "5c3d2e"), Color(hex: "c8956c")]),
                    startPoint: .leading,
                    endPoint: .trailing
                )
            )
            .cornerRadius(AppTheme.buttonCornerRadius)
            .shadow(color: Color(hex: "5c3d2e").opacity(0.3), radius: 8, x: 0, y: 4)
    }
}

struct GlassButtonModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .foregroundColor(.white)
            .padding(.horizontal, AppTheme.spacingLG)
            .padding(.vertical, AppTheme.spacingMD)
            .background(Color.primaryBlue)
            .cornerRadius(AppTheme.buttonCornerRadius)
            .shadow(color: Color.primaryBlue.opacity(0.3), radius: 8, x: 0, y: 4)
    }
}

struct SecondaryButtonModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .foregroundColor(Color.primaryBlue)
            .padding(.horizontal, AppTheme.spacingLG)
            .padding(.vertical, AppTheme.spacingMD)
            .background(Color.clear)
            .overlay(
                RoundedRectangle(cornerRadius: AppTheme.buttonCornerRadius)
                    .stroke(Color.primaryBlue, lineWidth: 2)
            )
            .cornerRadius(AppTheme.buttonCornerRadius)
    }
}

struct InputFieldModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .padding(AppTheme.spacingMD)
            .background(Color.inputBg)
            .cornerRadius(AppTheme.cornerRadius)
            .overlay(
                RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                    .stroke(Color.cardBorder, lineWidth: 1)
            )
    }
}

// MARK: - View Extensions

extension View {
    func glassCard() -> some View {
        modifier(GlassCardModifier())
    }
    
    func glassEffect() -> some View {
        modifier(GlassEffectModifier())
    }
    
    func primaryButtonStyle() -> some View {
        modifier(PrimaryButtonModifier())
    }
    
    func glassButtonStyle() -> some View {
        modifier(GlassButtonModifier())
    }
    
    func secondaryButtonStyle() -> some View {
        modifier(SecondaryButtonModifier())
    }
    
    func inputFieldStyle() -> some View {
        modifier(InputFieldModifier())
    }
}

// MARK: - Custom Fonts
extension Font {
    static func appTitle() -> Font {
        return .system(size: AppTheme.fontSize3XL, weight: .bold)
    }
    
    static func appHeadline() -> Font {
        return .system(size: AppTheme.fontSize2XL, weight: .bold)
    }
    
    static func appSubheadline() -> Font {
        return .system(size: AppTheme.fontSizeXL, weight: .semibold)
    }
    
    static func appBody() -> Font {
        return .system(size: AppTheme.fontSizeMD, weight: .regular)
    }
    
    static func appCaption() -> Font {
        return .system(size: AppTheme.fontSizeSM, weight: .regular)
    }
}
