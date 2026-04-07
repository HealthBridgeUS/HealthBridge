import SwiftUI
import UIKit

// MARK: - AIView

struct AIView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedLanguage: String? = nil
    @State private var messages: [AIMessage] = []
    @State private var isLoading = false
    @State private var errorMessage: String? = nil
    @State private var rateLimitSecondsRemaining: Int = 0
    @State private var suggestedText: String = ""

    private let aiService = AIService.shared
    private let chatLanguages: [(String, String)] = [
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
                LanguageSelectorView(languages: chatLanguages) { code in
                    selectedLanguage = code
                }
            } else {
                chatView
            }
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("ai.title"))
        .navigationBarTitleDisplayMode(.inline)
    }

    // MARK: - Chat View

    private var chatView: some View {
        ZStack(alignment: .bottom) {
            VStack(spacing: 0) {
                chatHeader
                Divider()
                if messages.isEmpty {
                    welcomeView
                } else {
                    messagesScrollView
                }
            }
        }
        .safeAreaInset(edge: .bottom) {
            VStack(spacing: 0) {
                if let err = errorMessage {
                    errorBanner(err)
                }
                AIInputBar(
                    suggestedText: $suggestedText,
                    isLoading: isLoading,
                    rateLimitSeconds: rateLimitSecondsRemaining,
                    placeholder: lang.t("ai.placeholder"),
                    onSend: sendMessage
                )
            }
        }
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            if rateLimitSecondsRemaining > 0 {
                rateLimitSecondsRemaining -= 1
                if rateLimitSecondsRemaining == 0 { errorMessage = nil }
            }
        }
    }

    // MARK: - Chat Header

    private var chatHeader: some View {
        HStack {
            if let code = selectedLanguage,
               let name = chatLanguages.first(where: { $0.0 == code })?.1 {
                Label(name, systemImage: "globe")
                    .font(.caption)
                    .foregroundColor(.textMuted)
            }
            Spacer()
            Button {
                messages = []
                errorMessage = nil
                rateLimitSecondsRemaining = 0
                suggestedText = ""
                selectedLanguage = nil
            } label: {
                Label(lang.t("ai.new.chat"), systemImage: "plus.circle.fill")
                    .font(.caption)
                    .foregroundColor(.primaryBlue)
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(Color.cardBg)
    }

    // MARK: - Welcome View

    private var welcomeView: some View {
        ScrollView {
            VStack(spacing: 24) {
                Spacer(minLength: 24)

                VStack(spacing: 12) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 40))
                        .foregroundColor(.primaryBlue)
                    Text(lang.t("ai.welcome.title"))
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                        .multilineTextAlignment(.center)
                    Text(lang.t("ai.welcome.body"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(.horizontal, 24)

                VStack(spacing: 8) {
                    SuggestionChip(text: lang.t("ai.suggestion.1")) {
                        suggestedText = lang.t("ai.suggestion.1")
                    }
                    SuggestionChip(text: lang.t("ai.suggestion.2")) {
                        suggestedText = lang.t("ai.suggestion.2")
                    }
                    SuggestionChip(text: lang.t("ai.suggestion.3")) {
                        suggestedText = lang.t("ai.suggestion.3")
                    }
                }
                .padding(.horizontal, 16)

                Text(lang.t("ai.disclaimer"))
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 24)

                Spacer(minLength: 80)
            }
        }
    }

    // MARK: - Messages Scroll View

    private var messagesScrollView: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 12) {
                    ForEach(messages) { msg in
                        MessageBubble(message: msg)
                            .id(msg.id)
                    }
                    if isLoading {
                        ThinkingIndicator()
                            .id("thinking")
                    }
                    Color.clear.frame(height: 80).id("bottom")
                }
                .padding(.horizontal, 12)
                .padding(.top, 12)
            }
            .onChange(of: messages.count) { _, _ in
                scrollToBottom(proxy: proxy)
            }
            .onChange(of: isLoading) { _, _ in
                scrollToBottom(proxy: proxy)
            }
        }
    }

    private func scrollToBottom(proxy: ScrollViewProxy) {
        withAnimation(.easeOut(duration: 0.2)) {
            proxy.scrollTo("bottom", anchor: .bottom)
        }
    }

    // MARK: - Error Banner

    private func errorBanner(_ message: String) -> some View {
        HStack(spacing: 8) {
            Image(systemName: "exclamationmark.circle.fill")
                .foregroundColor(.red)
                .font(.caption)
            Text(rateLimitSecondsRemaining > 0
                 ? "\(message) (\(rateLimitSecondsRemaining)s)"
                 : message)
                .font(.caption)
                .foregroundColor(.red)
            Spacer()
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 8)
        .background(Color.red.opacity(0.08))
    }

    // MARK: - Send Message

    private func sendMessage(text: String) {
        let trimmed = text.trimmingCharacters(in: .whitespaces)
        guard !trimmed.isEmpty, let language = selectedLanguage else { return }

        messages.append(AIMessage(role: "user", content: trimmed))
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
                        rateLimitSecondsRemaining = resetIn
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

// MARK: - Language Selector View

private struct LanguageSelectorView: View {
    let languages: [(String, String)]
    let onSelect: (String) -> Void

    var body: some View {
        VStack(spacing: 0) {
            VStack(spacing: 12) {
                Image(systemName: "bubble.left.and.bubble.right.fill")
                    .font(.system(size: 44))
                    .foregroundColor(.primaryBlue)
                Text("HealthBridge AI")
                    .font(.appHeadline())
                    .foregroundColor(.textPrimary)
                Text("Choose your language")
                    .font(.appBody())
                    .foregroundColor(.textMuted)
            }
            .padding(.vertical, 28)

            ScrollView {
                VStack(spacing: 6) {
                    ForEach(languages, id: \.0) { code, name in
                        Button {
                            onSelect(code)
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
                            .padding(14)
                            .background(Color.cardBg)
                            .cornerRadius(10)
                        }
                    }
                }
                .padding(.horizontal, 16)
                .padding(.bottom, 32)
            }
        }
    }
}

// MARK: - Input Bar

struct AIInputBar: View {
    @State private var text: String = ""
    @Binding var suggestedText: String
    let isLoading: Bool
    let rateLimitSeconds: Int
    let placeholder: String
    let onSend: (String) -> Void

    private var canSend: Bool {
        !isLoading && rateLimitSeconds == 0 && !text.trimmingCharacters(in: .whitespaces).isEmpty
    }

    var body: some View {
        HStack(spacing: 8) {
            TextField(placeholder, text: $text, axis: .vertical)
                .font(.appBody())
                .lineLimit(1...4)
                .padding(.horizontal, 14)
                .padding(.vertical, 10)
                .disabled(isLoading || rateLimitSeconds > 0)

            Button {
                let t = text.trimmingCharacters(in: .whitespaces)
                guard !t.isEmpty else { return }
                text = ""
                onSend(t)
            } label: {
                if isLoading {
                    ProgressView()
                        .scaleEffect(0.8)
                        .frame(width: 34, height: 34)
                } else {
                    Image(systemName: "arrow.up.circle.fill")
                        .font(.system(size: 32))
                        .foregroundColor(canSend ? .primaryBlue : Color.gray.opacity(0.35))
                }
            }
            .disabled(!canSend)
            .padding(.trailing, 6)
        }
        .background(Color.cardBg)
        .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
        .shadow(color: Color.black.opacity(0.1), radius: 10, x: 0, y: 2)
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .background(Color.siteBg)
        .onChange(of: suggestedText) { _, newVal in
            guard !newVal.isEmpty else { return }
            text = newVal
            suggestedText = ""
        }
    }
}

// MARK: - Suggestion Chip

private struct SuggestionChip: View {
    let text: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack {
                Text(text)
                    .font(.appCaption())
                    .foregroundColor(.primaryBlue)
                    .multilineTextAlignment(.leading)
                Spacer()
                Image(systemName: "arrow.up.left")
                    .font(.caption2)
                    .foregroundColor(.primaryBlue.opacity(0.5))
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .background(Color.primaryBlue.opacity(0.07))
            .cornerRadius(10)
        }
    }
}

// MARK: - Thinking Indicator

private struct ThinkingIndicator: View {
    var body: some View {
        HStack(spacing: 8) {
            ProgressView().scaleEffect(0.75)
            Text("Thinking…")
                .font(.appCaption())
                .foregroundColor(.textMuted)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 8)
    }
}

// MARK: - Message Bubble

struct MessageBubble: View {
    let message: AIMessage

    var body: some View {
        VStack(alignment: message.role == "user" ? .trailing : .leading, spacing: 8) {
            HStack(alignment: .bottom, spacing: 0) {
                if message.role == "user" {
                    Spacer(minLength: 50)
                    Text(message.content)
                        .font(.appBody())
                        .foregroundColor(.white)
                        .padding(.horizontal, 14)
                        .padding(.vertical, 10)
                        .background(Color(hex: "5c3d2e"))
                        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
                } else {
                    Text(stripped(message.content))
                        .font(.appBody())
                        .foregroundColor(.textPrimary)
                        .padding(.horizontal, 14)
                        .padding(.vertical, 10)
                        .background(Color.cardBg)
                        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
                    Spacer(minLength: 50)
                }
            }

            // Clinic cards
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

            // Insurance cards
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

    private func stripped(_ text: String) -> String {
        text
            .replacingOccurrences(of: "**", with: "")
            .replacingOccurrences(of: "* ", with: "• ")
            .replacingOccurrences(of: "*", with: "")
            .replacingOccurrences(of: "### ", with: "")
            .replacingOccurrences(of: "## ", with: "")
            .replacingOccurrences(of: "# ", with: "")
    }
}

// MARK: - Clinic Card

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
                    .font(.caption2).foregroundColor(.textMuted).lineLimit(1)
            }
            if let phone = clinic.phone, phone != "Phone not available" {
                Label(phone, systemImage: "phone.fill")
                    .font(.caption2).foregroundColor(.primaryBlue).lineLimit(1)
            }
            if let type = clinic.type {
                Text(type)
                    .font(.caption2).foregroundColor(.textMuted).lineLimit(1)
            }

            HStack(spacing: 3) {
                Image(systemName: "arrow.right.circle.fill")
                    .font(.caption2).foregroundColor(.primaryBlue.opacity(0.6))
                Text("View details")
                    .font(.caption2).foregroundColor(.primaryBlue.opacity(0.8))
            }
            .padding(.top, 2)
        }
        .padding(12)
        .frame(width: 190, alignment: .leading)
        .background(Color.cardBg)
        .cornerRadius(14)
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.primaryBlue.opacity(0.15), lineWidth: 1))
        .shadow(color: Color.black.opacity(0.06), radius: 6, x: 0, y: 2)
    }
}

// MARK: - Insurance Card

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
                    .font(.caption2).foregroundColor(.white)
                    .padding(.horizontal, 6).padding(.vertical, 2)
                    .background(Color(hex: "5c3d2e").opacity(0.8))
                    .cornerRadius(6)
            }
            if let desc = provider.description {
                Text(desc)
                    .font(.caption2).foregroundColor(.textSecondary).lineLimit(2)
            }
            if let feature = provider.keyFeatures?.first {
                Label(feature, systemImage: "checkmark.circle.fill")
                    .font(.caption2).foregroundColor(.successGreen).lineLimit(1)
            }
        }
        .padding(12)
        .frame(width: 190, alignment: .leading)
        .background(Color.cardBg)
        .cornerRadius(14)
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.primaryBlue.opacity(0.15), lineWidth: 1))
        .shadow(color: Color.black.opacity(0.06), radius: 6, x: 0, y: 2)
    }
}

// MARK: - Clinic Detail View

struct AIClinicDetailView: View {
    let clinic: ClinicCard
    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {

                // Header card
                VStack(alignment: .leading, spacing: 6) {
                    Text(clinic.name)
                        .font(.appHeadline()).foregroundColor(.textPrimary)
                    if let type = clinic.type {
                        Text(type)
                            .font(.appCaption()).foregroundColor(.primaryBlue)
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()

                // Info card
                VStack(alignment: .leading, spacing: 10) {
                    Text(lang.t("clinics.detail.info"))
                        .font(.appSubheadline()).foregroundColor(.textPrimary)

                    if let address = clinic.address {
                        InfoRow(icon: "mappin.circle.fill", color: .red, text: address)
                    }
                    if let city = clinic.city, let state = clinic.state {
                        InfoRow(icon: "building.2.fill", color: .primaryBlue, text: "\(city), \(state)")
                    }
                    if let phone = clinic.phone, phone != "Phone not available" {
                        Button {
                            if let url = URL(string: "tel://\(phone.filter { $0.isNumber })") {
                                UIApplication.shared.open(url)
                            }
                        } label: {
                            InfoRow(icon: "phone.fill", color: .successGreen, text: phone)
                        }
                    }
                    if let hours = clinic.hours, hours != "Hours not available" {
                        InfoRow(icon: "clock.fill", color: Color(hex: "5c3d2e"), text: hours)
                    }
                    if let website = clinic.website, let url = URL(string: website) {
                        Link(destination: url) {
                            InfoRow(icon: "globe", color: .primaryBlue, text: website)
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()

                chipSection(title: lang.t("clinics.detail.services"), items: clinic.services)
                chipSection(title: lang.t("clinics.detail.insurance"), items: clinic.acceptedInsurance)
                chipSection(title: lang.t("clinics.detail.languages"), items: clinic.languages)
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(clinic.name)
        .navigationBarTitleDisplayMode(.inline)
    }

    @ViewBuilder
    private func chipSection(title: String, items: [String]?) -> some View {
        if let items = items, !items.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Text(title)
                    .font(.appSubheadline()).foregroundColor(.textPrimary)
                FlowLayout(items) { item in
                    Text(item)
                        .font(.appCaption()).foregroundColor(.textSecondary)
                        .padding(.horizontal, AppTheme.spacingSM)
                        .padding(.vertical, AppTheme.spacingXS)
                        .background(Color.primaryBlueLight)
                        .cornerRadius(6)
                }
            }
            .padding(AppTheme.spacingLG)
            .frame(maxWidth: .infinity, alignment: .leading)
            .glassCard()
        }
    }
}

private struct InfoRow: View {
    let icon: String
    let color: Color
    let text: String

    var body: some View {
        HStack(alignment: .top, spacing: 10) {
            Image(systemName: icon).foregroundColor(color).frame(width: 20)
            Text(text).font(.appBody()).foregroundColor(.textSecondary)
            Spacer()
        }
    }
}

// MARK: - Preview

#Preview {
    NavigationStack {
        AIView()
    }
    .environmentObject(LanguageManager.shared)
}
