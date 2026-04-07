import SwiftUI

struct AIView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedLanguage: String?
    @State private var messages: [AIMessage] = []
    @State private var isLoading = false
    @State private var errorMessage: String?
    @State private var rateLimitSeconds: Int = 0
    @State private var suggestedText: String = ""

    private let aiService = AIService.shared
    private let chatLanguages = [
        ("en", "English"), ("es", "Español"), ("zh", "中文"),
        ("fr", "Français"), ("ar", "العربية"), ("hi", "हिन्दी"),
        ("bn", "বাংলা"), ("ru", "Русский"), ("pt", "Português"),
        ("ja", "日本語"), ("de", "Deutsch"), ("ko", "한국어"),
        ("it", "Italiano"), ("vi", "Tiếng Việt"), ("tl", "Tagalog"),
        ("ur", "اردو"), ("pl", "Polski"), ("ha", "Hausa"),
    ]

    var body: some View {
        Group {
            if selectedLanguage == nil {
                languageSelector
            } else {
                chatScreen
            }
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("ai.title"))
        .navigationBarTitleDisplayMode(.inline)
    }

    // MARK: - Language Selector

    private var languageSelector: some View {
        VStack(spacing: 0) {
            VStack(spacing: AppTheme.spacingMD) {
                Image(systemName: "bubble.left.and.bubble.right.fill")
                    .font(.system(size: 44))
                    .foregroundColor(.primaryBlue)
                Text(lang.t("ai.title"))
                    .font(.appHeadline())
                    .foregroundColor(.textPrimary)
                Text(lang.t("ai.subtitle"))
                    .font(.appBody())
                    .foregroundColor(.textMuted)
            }
            .padding(.vertical, AppTheme.spacingLG)

            Text(lang.t("ai.language.prompt"))
                .font(.appBody())
                .fontWeight(.semibold)
                .foregroundColor(.textPrimary)
                .padding(.horizontal, AppTheme.spacingLG)
                .padding(.bottom, AppTheme.spacingMD)

            ScrollView {
                VStack(spacing: AppTheme.spacingSM) {
                    ForEach(chatLanguages, id: \.0) { code, name in
                        Button {
                            selectedLanguage = code
                        } label: {
                            HStack {
                                Text(name)
                                    .font(.appBody())
                                    .foregroundColor(.textPrimary)
                                Spacer()
                                Image(systemName: "chevron.right")
                                    .font(.caption)
                                    .foregroundColor(.textMuted)
                            }
                            .padding(AppTheme.spacingMD)
                            .background(Color.cardBg)
                            .cornerRadius(AppTheme.cornerRadius)
                        }
                    }
                }
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.bottom, AppTheme.spacingLG)
            }
        }
    }

    // MARK: - Chat Screen

    private var chatScreen: some View {
        VStack(spacing: 0) {
            // Header bar
            HStack {
                if let code = selectedLanguage,
                   let langName = chatLanguages.first(where: { $0.0 == code })?.1 {
                    Text(langName)
                        .font(.caption)
                        .foregroundColor(.textMuted)
                }
                Spacer()
                Button {
                    selectedLanguage = nil
                    messages = []
                    suggestedText = ""
                    errorMessage = nil
                    rateLimitSeconds = 0
                } label: {
                    Label(lang.t("ai.new.chat"), systemImage: "plus.circle.fill")
                        .font(.caption)
                        .foregroundColor(.primaryBlue)
                }
            }
            .padding(.horizontal, AppTheme.spacingMD)
            .padding(.vertical, AppTheme.spacingSM)
            .background(Color.cardBg)

            // Messages or welcome
            if messages.isEmpty {
                welcomeScreen
            } else {
                messagesList
            }

            // Error / rate limit banner
            if let error = errorMessage {
                HStack(spacing: 6) {
                    Image(systemName: "exclamationmark.circle.fill")
                        .foregroundColor(.red)
                        .font(.caption)
                    Text(rateLimitSeconds > 0 ? "\(error) (\(rateLimitSeconds)s)" : error)
                        .font(.caption)
                        .foregroundColor(.red)
                    Spacer()
                }
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.vertical, AppTheme.spacingSM)
                .background(Color.red.opacity(0.08))
            }

            // Isolated input bar — text state lives inside, zero rerender of parent on keystrokes
            AIInputBar(
                suggestedText: $suggestedText,
                isLoading: isLoading,
                rateLimitSeconds: rateLimitSeconds,
                placeholder: lang.t("ai.placeholder"),
                onSend: { text in sendMessage(text: text) }
            )
        }
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            guard rateLimitSeconds > 0 else { return }
            rateLimitSeconds -= 1
            if rateLimitSeconds == 0 {
                errorMessage = nil
            }
        }
    }


    // MARK: - Welcome Screen

    private var welcomeScreen: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                VStack(spacing: AppTheme.spacingMD) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 36))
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

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(lang.t("ai.suggestion.1"))
                        .suggestionChip { suggestedText = lang.t("ai.suggestion.1") }
                    Text(lang.t("ai.suggestion.2"))
                        .suggestionChip { suggestedText = lang.t("ai.suggestion.2") }
                    Text(lang.t("ai.suggestion.3"))
                        .suggestionChip { suggestedText = lang.t("ai.suggestion.3") }
                }
                .padding(.horizontal, AppTheme.spacingMD)

                Text(lang.t("ai.disclaimer"))
                    .font(.caption)
                    .foregroundColor(.textMuted)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, AppTheme.spacingLG)
            }
            .padding(.bottom, AppTheme.spacingXL)
        }
    }

    // MARK: - Messages List

    private var messagesList: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 12) {
                    ForEach(messages) { message in
                        ChatBubbleView(message: message)
                            .id(message.id)
                    }
                    if isLoading {
                        HStack(spacing: 8) {
                            ProgressView().scaleEffect(0.75)
                            Text("Thinking...")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }
                        .padding(.horizontal, 16)
                        .id("loading")
                    }
                    Color.clear.frame(height: 1).id("bottom")
                }
                .padding(12)
            }
            .onChange(of: messages.count) { _, _ in
                withAnimation(.easeOut(duration: 0.2)) {
                    proxy.scrollTo("bottom", anchor: .bottom)
                }
            }
            .onChange(of: isLoading) { _, _ in
                withAnimation(.easeOut(duration: 0.2)) {
                    proxy.scrollTo("bottom", anchor: .bottom)
                }
            }
        }
    }

    // MARK: - Send

    private func sendMessage(text: String) {
        let text = text.trimmingCharacters(in: .whitespaces)
        guard !text.isEmpty, let language = selectedLanguage else { return }

        messages.append(AIMessage(role: "user", content: text))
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
                    var reply = AIMessage(role: "assistant", content: result.response)
                    reply.clinics = result.clinics
                    reply.insurance = result.insurance
                    messages.append(reply)
                    isLoading = false
                }
            } catch let error as AIService.AIError {
                await MainActor.run {
                    if case .rateLimited(let resetIn) = error {
                        rateLimitSeconds = resetIn
                        errorMessage = lang.t("ai.ratelimit")
                    } else {
                        errorMessage = error.localizedDescription
                    }
                    isLoading = false
                }
            } catch {
                await MainActor.run {
                    errorMessage = lang.t("ai.error")
                    isLoading = false
                }
            }
        }
    }
}

// MARK: - Input Bar (isolated to prevent full-view rerender on keystrokes)

struct AIInputBar: View {
    // Text state lives HERE — typing never rerenders the parent AIView
    @State private var text = ""
    @Binding var suggestedText: String
    let isLoading: Bool
    let rateLimitSeconds: Int
    let placeholder: String
    let onSend: (String) -> Void

    private var canSend: Bool {
        !isLoading && !text.trimmingCharacters(in: .whitespaces).isEmpty && rateLimitSeconds == 0
    }

    var body: some View {
        HStack(spacing: 10) {
            TextField(placeholder, text: $text)
                .font(.appBody())
                .padding(.horizontal, 14)
                .padding(.vertical, 10)
                .disabled(isLoading || rateLimitSeconds > 0)

            Button {
                let trimmed = text.trimmingCharacters(in: .whitespaces)
                guard !trimmed.isEmpty else { return }
                text = ""
                onSend(trimmed)
            } label: {
                if isLoading {
                    ProgressView()
                        .scaleEffect(0.8)
                        .frame(width: 32, height: 32)
                } else {
                    Image(systemName: "arrow.up.circle.fill")
                        .font(.system(size: 30))
                        .foregroundColor(canSend ? .primaryBlue : .gray.opacity(0.4))
                }
            }
            .disabled(!canSend)
            .padding(.trailing, 6)
        }
        .background(Color.cardBg)
        .clipShape(Capsule())
        .shadow(color: Color.black.opacity(0.08), radius: 8, x: 0, y: 2)
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(Color.siteBg)
        .onChange(of: suggestedText) { _, newVal in
            guard !newVal.isEmpty else { return }
            text = newVal
            suggestedText = ""
        }
    }
}

// MARK: - Suggestion Chip Modifier

private extension Text {
    func suggestionChip(action: @escaping () -> Void) -> some View {
        Button(action: action) {
            self
                .font(.appCaption())
                .foregroundColor(.primaryBlue)
                .padding(.horizontal, AppTheme.spacingMD)
                .padding(.vertical, AppTheme.spacingSM)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Color.primaryBlue.opacity(0.08))
                .cornerRadius(AppTheme.cornerRadius)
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
                            NavigationLink(destination: AIClinicDetailView(clinic: clinic)) {
                                AIClinicsCardView(clinic: clinic)
                            }
                            .buttonStyle(PlainButtonStyle())
                        }
                    }
                    .padding(.horizontal, 4)
                }
            }

            if let insurance = message.insurance, !insurance.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(insurance) { provider in
                            NavigationLink(destination: InsuranceProvidersView()) {
                                AIInsuranceCardView(provider: provider)
                            }
                            .buttonStyle(PlainButtonStyle())
                        }
                    }
                    .padding(.horizontal, 4)
                }
            }
        }
    }

    private func stripMarkdown(_ text: String) -> String {
        var r = text
        r = r.replacingOccurrences(of: "**", with: "")
        r = r.replacingOccurrences(of: "* ", with: "• ")
        r = r.replacingOccurrences(of: "*", with: "")
        r = r.replacingOccurrences(of: "### ", with: "")
        r = r.replacingOccurrences(of: "## ", with: "")
        r = r.replacingOccurrences(of: "# ", with: "")
        return r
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
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color(hex: "431407").opacity(0.1), lineWidth: 1))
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
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color(hex: "431407").opacity(0.1), lineWidth: 1))
        .shadow(color: Color.black.opacity(0.06), radius: 6, x: 0, y: 2)
    }
}

// MARK: - AI Clinic Detail View

struct AIClinicDetailView: View {
    let clinic: ClinicCard
    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {

                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(clinic.name)
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    if let type = clinic.type {
                        Text(type)
                            .font(.appBody())
                            .foregroundColor(.primaryBlue)
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()

                // Location & Contact
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("clinics.detail.info"))
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)

                    if let address = clinic.address {
                        DetailRow(icon: "mappin.circle.fill", color: .red, text: address)
                    }
                    if let city = clinic.city, let state = clinic.state {
                        DetailRow(icon: "building.2.fill", color: .primaryBlue, text: "\(city), \(state)")
                    }
                    if let phone = clinic.phone, phone != "Phone not available" {
                        Button {
                            if let url = URL(string: "tel://\(phone.filter { $0.isNumber })") {
                                UIApplication.shared.open(url)
                            }
                        } label: {
                            DetailRow(icon: "phone.fill", color: .successGreen, text: phone)
                        }
                    }
                    if let hours = clinic.hours, hours != "Hours not available" {
                        DetailRow(icon: "clock.fill", color: Color(hex: "5c3d2e"), text: hours)
                    }
                    if let website = clinic.website {
                        if let url = URL(string: website) {
                            Link(destination: url) {
                                DetailRow(icon: "globe", color: .primaryBlue, text: website)
                            }
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()

                // Services
                if let services = clinic.services, !services.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text(lang.t("clinics.detail.services"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                        FlowLayout(services) { item in
                            Text(item).font(.appCaption()).foregroundColor(.textSecondary)
                                .padding(.horizontal, AppTheme.spacingSM).padding(.vertical, AppTheme.spacingXS)
                                .background(Color.primaryBlueLight).cornerRadius(6)
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }

                // Insurance
                if let insurance = clinic.acceptedInsurance, !insurance.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text(lang.t("clinics.detail.insurance"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                        FlowLayout(insurance) { item in
                            Text(item).font(.appCaption()).foregroundColor(.textSecondary)
                                .padding(.horizontal, AppTheme.spacingSM).padding(.vertical, AppTheme.spacingXS)
                                .background(Color.primaryBlueLight).cornerRadius(6)
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }

                // Languages
                if let languages = clinic.languages, !languages.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                        Text(lang.t("clinics.detail.languages"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                        FlowLayout(languages) { item in
                            Text(item).font(.appCaption()).foregroundColor(.textSecondary)
                                .padding(.horizontal, AppTheme.spacingSM).padding(.vertical, AppTheme.spacingXS)
                                .background(Color.primaryBlueLight).cornerRadius(6)
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .glassCard()
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(clinic.name)
        .navigationBarTitleDisplayMode(.inline)
    }
}

private struct DetailRow: View {
    let icon: String
    let color: Color
    let text: String

    var body: some View {
        HStack(alignment: .top, spacing: AppTheme.spacingMD) {
            Image(systemName: icon)
                .foregroundColor(color)
                .frame(width: 20)
            Text(text)
                .font(.appBody())
                .foregroundColor(.textSecondary)
            Spacer()
        }
    }
}


#Preview {
    NavigationStack {
        AIView()
    }
    .environmentObject(LanguageManager.shared)
}
