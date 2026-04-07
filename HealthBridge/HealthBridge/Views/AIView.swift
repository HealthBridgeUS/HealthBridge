import SwiftUI

struct AIView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedLanguage: String?
    @State private var messages: [AIMessage] = []
    @State private var inputText: String = ""
    @State private var isLoading = false
    @State private var errorMessage: String?
    @State private var rateLimitReset: Int?
    @State private var shouldShowNewChatButton = false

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
            // Language Selector Screen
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

                Spacer()
            }
            .background(Color.siteBg)
            .navigationTitle(lang.t("app.tab.ai"))
            .navigationBarTitleDisplayMode(.inline)
        } else {
            // Chat Screen
            ZStack {
                VStack(spacing: 0) {
                    // Header with language and new chat button
                    HStack {
                        if let lang = selectedLanguage,
                           let langName = chatLanguages.first(where: { $0.0 == lang })?.1 {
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
                    .padding(AppTheme.spacingMD)
                    .background(Color.cardBg)

                    // Messages
                    if messages.isEmpty {
                        welcomeScreen
                    } else {
                        ScrollViewReader { proxy in
                            ScrollView {
                                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                                    ForEach(messages, id: \.self) { message in
                                        ChatBubbleView(message: message)
                                    }
                                    if isLoading {
                                        HStack {
                                            ProgressView()
                                                .scaleEffect(0.8)
                                            Text("AI is thinking...")
                                                .font(.appCaption())
                                                .foregroundColor(.textMuted)
                                            Spacer()
                                        }
                                        .padding(AppTheme.spacingMD)
                                    }
                                }
                                .padding(AppTheme.spacingMD)
                                .id("bottom")
                                .onAppear {
                                    proxy.scrollTo("bottom", anchor: .bottom)
                                }
                                .onChange(of: messages) { _ in
                                    withAnimation {
                                        proxy.scrollTo("bottom", anchor: .bottom)
                                    }
                                }
                            }
                        }
                    }

                    Spacer()

                    // Error & Rate Limit Messages
                    if let error = errorMessage {
                        VStack(spacing: AppTheme.spacingSM) {
                            HStack {
                                Image(systemName: "exclamationmark.circle.fill")
                                    .foregroundColor(.red)
                                Text(error)
                                    .font(.appCaption())
                                    .foregroundColor(.red)
                                Spacer()
                            }
                            .padding(AppTheme.spacingMD)
                            .background(Color.red.opacity(0.1))
                            .cornerRadius(AppTheme.cornerRadius)
                        }
                        .padding(AppTheme.spacingMD)
                    }

                    // Input Area
                    HStack(spacing: AppTheme.spacingMD) {
                        TextField(lang.t("ai.placeholder"), text: $inputText)
                            .font(.appBody())
                            .padding(AppTheme.spacingMD)
                            .background(Color.cardBg)
                            .cornerRadius(AppTheme.cornerRadius)
                            .disabled(isLoading || rateLimitReset != nil)

                        Button(action: sendMessage) {
                            if isLoading {
                                ProgressView()
                                    .scaleEffect(0.8)
                                    .frame(width: 40, height: 40)
                            } else {
                                Image(systemName: "arrow.up.circle.fill")
                                    .font(.system(size: 24))
                                    .foregroundColor(.primaryBlue)
                            }
                        }
                        .disabled(isLoading || inputText.trimmingCharacters(in: .whitespaces).isEmpty || rateLimitReset != nil)
                        .frame(width: 40, height: 40)
                    }
                    .padding(AppTheme.spacingMD)
                    .background(Color.cardBg)
                }

                // Rate Limit Timer Overlay
                if let reset = rateLimitReset, reset > 0 {
                    VStack {
                        Spacer()
                        VStack(spacing: AppTheme.spacingMD) {
                            Image(systemName: "clock.fill")
                                .font(.system(size: 32))
                                .foregroundColor(.primaryBlue)
                            Text(lang.t("ai.ratelimit"))
                                .font(.appSubheadline())
                                .foregroundColor(.textPrimary)
                            Text("\(reset)s")
                                .font(.system(size: 24, weight: .bold))
                                .foregroundColor(.primaryBlue)
                        }
                        .padding(AppTheme.spacingLG)
                        .background(Color.cardBg)
                        .cornerRadius(AppTheme.cornerRadius)
                        .padding(AppTheme.spacingLG)
                        Spacer()
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(Color.black.opacity(0.3))
                }
            }
            .background(Color.siteBg)
            .navigationTitle(lang.t("app.tab.ai"))
            .navigationBarTitleDisplayMode(.inline)
            .onReceive(Timer.publish(every: 1).autoconnect()) { _ in
                if let reset = rateLimitReset, reset > 0 {
                    rateLimitReset = reset - 1
                } else if rateLimitReset == 0 {
                    rateLimitReset = nil
                    errorMessage = nil
                }
            }
        }
    }

    private var welcomeScreen: some View {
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
                    Button(action: {
                        inputText = suggestion
                    }) {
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

            Spacer()

            VStack(spacing: AppTheme.spacingSM) {
                Text(lang.t("ai.disclaimer"))
                    .font(.caption)
                    .foregroundColor(.textMuted)
                    .multilineTextAlignment(.center)
            }
            .padding(AppTheme.spacingLG)
        }
        .padding(AppTheme.spacingMD)
    }

    private func sendMessage() {
        let userMessage = inputText.trimmingCharacters(in: .whitespaces)
        guard !userMessage.isEmpty, let language = selectedLanguage else { return }

        messages.append(AIMessage(role: "user", content: userMessage))
        inputText = ""
        isLoading = true
        errorMessage = nil

        Task {
            do {
                let response = try await aiService.sendMessage(
                    messages: messages,
                    language: language,
                    clientIP: UIDevice.current.identifierForVendor?.uuidString ?? "unknown"
                )
                await MainActor.run {
                    messages.append(AIMessage(role: "assistant", content: response))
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

struct ChatBubbleView: View {
    let message: AIMessage

    var body: some View {
        HStack(alignment: .bottom, spacing: AppTheme.spacingMD) {
            if message.role == "user" {
                Spacer()
                VStack(alignment: .trailing, spacing: 4) {
                    Text(message.content)
                        .font(.appBody())
                        .foregroundColor(.white)
                }
                .padding(AppTheme.spacingLG)
                .background(Color(hex: "5c3d2e"))
                .cornerRadius(AppTheme.cornerRadius)
            } else {
                VStack(alignment: .leading, spacing: 4) {
                    Text(message.content)
                        .font(.appBody())
                        .foregroundColor(.textPrimary)
                }
                .padding(AppTheme.spacingLG)
                .background(Color.cardBg)
                .cornerRadius(AppTheme.cornerRadius)
                Spacer()
            }
        }
    }
}

#Preview {
    NavigationStack {
        AIView()
    }
    .environmentObject(LanguageManager.shared)
}
