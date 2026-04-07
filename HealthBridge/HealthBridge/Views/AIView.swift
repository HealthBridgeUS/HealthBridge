import SwiftUI

struct AIView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedLanguage: String?
    @State private var messages: [AIMessage] = []
    @State private var inputText: String = ""
    @State private var isLoading = false
    @State private var errorMessage: String?
    @State private var rateLimitReset: Int?

    private let aiService = AIService.shared
    private let chatLanguages = [
        ("en", "English"),
        ("es", "Español"),
        ("zh", "中文"),
        ("fr", "Français"),
        ("ar", "العربية"),
        ("hi", "हिन्दी"),
        ("bn", "বাংলা"),
        ("ru", "Русский"),
        ("pt", "Português"),
        ("ja", "日本語"),
        ("de", "Deutsch"),
        ("ko", "한국어"),
        ("it", "Italiano"),
        ("vi", "Tiếng Việt"),
        ("tl", "Tagalog"),
        ("ur", "اردو"),
        ("pl", "Polski"),
        ("ha", "Hausa"),
    ]

    var body: some View {
        if selectedLanguage == nil {
            languageSelector
        } else {
            chatScreen
        }
    }

    // MARK: - Language Selector

    private var languageSelector: some View {
        VStack(spacing: AppTheme.spacingLG) {
            VStack(spacing: AppTheme.spacingMD) {
                Image(systemName: "bubble.left.and.bubble.right.fill")
                    .font(.system(size: 48))
                    .foregroundColor(.primaryBlue)

                Text(lang.t("ai.title"))
                    .font(.appTitle())
                    .foregroundColor(.textPrimary)

                Text(lang.t("ai.subtitle"))
                    .font(.appBody())
                    .foregroundColor(.textMuted)
            }
            .padding(AppTheme.spacingLG)

            Text(lang.t("ai.language.prompt"))
                .font(.appSubheadline())
                .foregroundColor(.textPrimary)
                .padding(.horizontal, AppTheme.spacingLG)

            ScrollView {
                VStack(spacing: AppTheme.spacingMD) {
                    ForEach(chatLanguages, id: \.0) { code, name in
                        Button(action: {
                            selectedLanguage = code
                            messages = []
                            inputText = ""
                            errorMessage = nil
                        }) {
                            HStack {
                                Text(name)
                                    .font(.appBody())
                                    .foregroundColor(.textPrimary)
                                Spacer()
                                Image(systemName: "chevron.right")
                                    .foregroundColor(.textMuted)
                            }
                            .padding(AppTheme.spacingLG)
                            .frame(maxWidth: .infinity)
                            .background(Color.cardBg)
                            .cornerRadius(AppTheme.cornerRadius)
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
            }
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("app.tab.ai"))
        .navigationBarTitleDisplayMode(.inline)
    }

    // MARK: - Chat Screen

    private var chatScreen: some View {
        ZStack {
            Color.siteBg.ignoresSafeArea()

            VStack(spacing: 0) {
                // Header
                HStack {
                    if let code = selectedLanguage,
                       let langName = chatLanguages.first(where: { $0.0 == code })?.1 {
                        Text(langName)
                            .font(.caption)
                            .foregroundColor(.textMuted)
                    }
                    Spacer()
                    Button(action: {
                        selectedLanguage = nil
                        messages = []
                        inputText = ""
                        errorMessage = nil
                        rateLimitReset = nil
                    }) {
                        Image(systemName: "plus.circle.fill")
                            .foregroundColor(.primaryBlue)
                            .font(.system(size: 20))
                    }
                }
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.vertical, AppTheme.spacingSM)
                .background(Color.cardBg)

                if messages.isEmpty {
                    welcomeScreen
                } else {
                    messagesList
                }
            }

            // Rate limit overlay
            if let reset = rateLimitReset, reset > 0 {
                Color.black.opacity(0.3).ignoresSafeArea()
                VStack(spacing: AppTheme.spacingMD) {
                    Image(systemName: "clock.fill")
                        .font(.system(size: 32))
                        .foregroundColor(.primaryBlue)
                    Text(lang.t("ai.ratelimit"))
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                        .multilineTextAlignment(.center)
                    Text("\(reset)s")
                        .font(.system(size: 24, weight: .bold))
                        .foregroundColor(.primaryBlue)
                }
                .padding(AppTheme.spacingXL)
                .background(Color.cardBg)
                .cornerRadius(AppTheme.cornerRadius)
                .padding(AppTheme.spacingLG)
            }
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            pillInputBar
        }
        .navigationTitle(lang.t("app.tab.ai"))
        .navigationBarTitleDisplayMode(.inline)
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            if let reset = rateLimitReset, reset > 0 {
                rateLimitReset = reset - 1
            } else if rateLimitReset == 0 {
                rateLimitReset = nil
                errorMessage = nil
            }
        }
    }

    // MARK: - Floating Pill Input Bar

    private var pillInputBar: some View {
        VStack(spacing: 6) {
            if let error = errorMessage {
                HStack(spacing: 6) {
                    Image(systemName: "exclamationmark.circle.fill")
                        .foregroundColor(.red)
                        .font(.caption)
                    Text(error)
                        .font(.caption)
                        .foregroundColor(.red)
                    Spacer()
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 8)
                .background(Color.red.opacity(0.08))
                .cornerRadius(10)
                .padding(.horizontal, 16)
            }

            HStack(spacing: 10) {
                TextField(lang.t("ai.placeholder"), text: $inputText)
                    .font(.appBody())
                    .padding(.horizontal, 16)
                    .padding(.vertical, 12)
                    .disabled(isLoading || rateLimitReset != nil)

                Button(action: sendMessage) {
                    if isLoading {
                        ProgressView()
                            .scaleEffect(0.85)
                            .frame(width: 36, height: 36)
                    } else {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.system(size: 32))
                            .foregroundColor(inputText.trimmingCharacters(in: .whitespaces).isEmpty ? .gray.opacity(0.4) : .primaryBlue)
                    }
                }
                .disabled(isLoading || inputText.trimmingCharacters(in: .whitespaces).isEmpty || rateLimitReset != nil)
                .padding(.trailing, 6)
            }
            .background(Color.cardBg)
            .clipShape(Capsule())
            .shadow(color: Color.black.opacity(0.1), radius: 10, x: 0, y: 4)
            .padding(.horizontal, 16)
            .padding(.bottom, 12)
        }
        .background(Color.siteBg.opacity(0.01)) // transparent so tab bar shows through
    }

    // MARK: - Welcome Screen

    private var welcomeScreen: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                VStack(spacing: AppTheme.spacingMD) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 40))
                        .foregroundColor(.primaryBlue)

                    Text(lang.t("ai.welcome.title"))
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("ai.welcome.body"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(AppTheme.spacingLG)

                VStack(spacing: AppTheme.spacingMD) {
                    Text("Suggestions:")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    ForEach([
                        lang.t("ai.suggestion.1"),
                        lang.t("ai.suggestion.2"),
                        lang.t("ai.suggestion.3")
                    ], id: \.self) { suggestion in
                        Button(action: { inputText = suggestion }) {
                            Text(suggestion)
                                .font(.appCaption())
                                .foregroundColor(.primaryBlue)
                                .padding(AppTheme.spacingMD)
                                .frame(maxWidth: .infinity)
                                .background(Color.primaryBlue.opacity(0.1))
                                .cornerRadius(AppTheme.cornerRadius)
                        }
                    }
                }
                .padding(AppTheme.spacingLG)

                Text(lang.t("ai.disclaimer"))
                    .font(.caption)
                    .foregroundColor(.textMuted)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, AppTheme.spacingLG)
                    .padding(.bottom, AppTheme.spacingLG)
            }
        }
    }

    // MARK: - Messages List

    private var messagesList: some View {
        ScrollViewReader { proxy in
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    ForEach(messages, id: \.id) { message in
                        ChatBubbleView(message: message)
                    }
                    if isLoading {
                        HStack(spacing: 8) {
                            ProgressView().scaleEffect(0.8)
                            Text("Thinking...")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                            Spacer()
                        }
                        .padding(.horizontal, 16)
                        .padding(.vertical, 8)
                        .id("loading")
                    }
                    Color.clear.frame(height: 1).id("bottom")
                }
                .padding(.horizontal, 12)
                .padding(.top, 12)
                .padding(.bottom, 80)
                .onAppear {
                    proxy.scrollTo("bottom", anchor: .bottom)
                }
                .onChange(of: messages.count) { _, _ in
                    withAnimation { proxy.scrollTo("bottom", anchor: .bottom) }
                }
                .onChange(of: isLoading) { _, _ in
                    withAnimation { proxy.scrollTo("bottom", anchor: .bottom) }
                }
            }
        }
    }

    // MARK: - Send

    private func sendMessage() {
        let userMessage = inputText.trimmingCharacters(in: .whitespaces)
        guard !userMessage.isEmpty, let language = selectedLanguage else { return }

        messages.append(AIMessage(role: "user", content: userMessage))
        inputText = ""
        isLoading = true
        errorMessage = nil

        Task {
            do {
                let result = try await aiService.sendMessage(
                    messages: messages,
                    language: language,
                    clientIP: UIDevice.current.identifierForVendor?.uuidString ?? "unknown"
                )
                await MainActor.run {
                    var msg = AIMessage(role: "assistant", content: result.response)
                    msg.clinics = result.clinics
                    msg.insurance = result.insurance
                    messages.append(msg)
                    isLoading = false
                }
            } catch let error as AIService.AIError {
                await MainActor.run {
                    if case .rateLimited(let resetIn) = error {
                        rateLimitReset = resetIn
                        errorMessage = lang.t("ai.ratelimit")
                    } else {
                        errorMessage = error.localizedDescription
                    }
                    isLoading = false
                }
            } catch {
                await MainActor.run {
                    errorMessage = error.localizedDescription
                    isLoading = false
                }
            }
        }
    }
}

// MARK: - Chat Bubble

struct ChatBubbleView: View {
    let message: AIMessage

    var body: some View {
        VStack(alignment: message.role == "user" ? .trailing : .leading, spacing: 8) {
            HStack(alignment: .bottom, spacing: 8) {
                if message.role == "user" {
                    Spacer(minLength: 60)
                    Text(message.content)
                        .font(.appBody())
                        .foregroundColor(.white)
                        .padding(.horizontal, 14)
                        .padding(.vertical, 10)
                        .background(Color(hex: "5c3d2e"))
                        .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
                } else {
                    Text(stripMarkdown(message.content))
                        .font(.appBody())
                        .foregroundColor(.textPrimary)
                        .padding(.horizontal, 14)
                        .padding(.vertical, 10)
                        .background(Color.cardBg)
                        .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
                    Spacer(minLength: 60)
                }
            }

            if let clinics = message.clinics, !clinics.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(clinics) { clinic in
                            AIClinicsCardView(clinic: clinic)
                        }
                    }
                    .padding(.horizontal, 4)
                    .padding(.vertical, 2)
                }
            }

            if let insurance = message.insurance, !insurance.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(insurance) { provider in
                            AIInsuranceCardView(provider: provider)
                        }
                    }
                    .padding(.horizontal, 4)
                    .padding(.vertical, 2)
                }
            }
        }
    }

    private func stripMarkdown(_ text: String) -> String {
        var result = text
        result = result.replacingOccurrences(of: "**", with: "")
        result = result.replacingOccurrences(of: "* ", with: "• ")
        result = result.replacingOccurrences(of: "*", with: "")
        result = result.replacingOccurrences(of: "### ", with: "")
        result = result.replacingOccurrences(of: "## ", with: "")
        result = result.replacingOccurrences(of: "# ", with: "")
        return result
    }
}

// MARK: - AI Clinic Card

struct AIClinicsCardView: View {
    let clinic: ClinicCard

    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(clinic.name)
                .font(.caption).fontWeight(.semibold)
                .foregroundColor(.textPrimary)
                .lineLimit(2)
                .fixedSize(horizontal: false, vertical: true)

            if let city = clinic.city, let state = clinic.state {
                Label("\(city), \(state)", systemImage: "mappin.circle.fill")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .lineLimit(1)
            }

            if let phone = clinic.phone, phone != "Phone not available" {
                Label(phone, systemImage: "phone.fill")
                    .font(.caption2)
                    .foregroundColor(.primaryBlue)
                    .lineLimit(1)
            }

            if let hours = clinic.hours, hours != "Hours not available" {
                Label(hours, systemImage: "clock.fill")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .lineLimit(1)
            }
        }
        .padding(12)
        .frame(width: 190, alignment: .leading)
        .background(Color.cardBg)
        .cornerRadius(14)
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(Color(hex: "431407").opacity(0.1), lineWidth: 1)
        )
        .shadow(color: Color.black.opacity(0.06), radius: 6, x: 0, y: 2)
    }
}

// MARK: - AI Insurance Card

struct AIInsuranceCardView: View {
    let provider: InsuranceProviderCard

    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(provider.name)
                .font(.caption).fontWeight(.semibold)
                .foregroundColor(.textPrimary)
                .lineLimit(2)
                .fixedSize(horizontal: false, vertical: true)

            if let category = provider.category {
                Text(category.capitalized)
                    .font(.caption2)
                    .foregroundColor(.white)
                    .padding(.horizontal, 6)
                    .padding(.vertical, 2)
                    .background(Color(hex: "5c3d2e").opacity(0.8))
                    .cornerRadius(6)
            }

            if let desc = provider.description {
                Text(desc)
                    .font(.caption2)
                    .foregroundColor(.textSecondary)
                    .lineLimit(2)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if let feature = provider.keyFeatures?.first {
                Label(feature, systemImage: "checkmark.circle.fill")
                    .font(.caption2)
                    .foregroundColor(.successGreen)
                    .lineLimit(1)
            }
        }
        .padding(12)
        .frame(width: 190, alignment: .leading)
        .background(Color.cardBg)
        .cornerRadius(14)
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(Color(hex: "431407").opacity(0.1), lineWidth: 1)
        )
        .shadow(color: Color.black.opacity(0.06), radius: 6, x: 0, y: 2)
    }
}

#Preview {
    NavigationStack {
        AIView()
    }
    .environmentObject(LanguageManager.shared)
}
