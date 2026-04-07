import SwiftUI

// MARK: - AIView

struct AIView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var selectedLanguage: String? = nil
    @State private var messages: [AIMessage] = []
    @State private var isLoading = false
    @State private var errorMessage: String? = nil
    @State private var rateLimitSeconds = 0
    @State private var sendText: String = ""   // set by chips → picked up by input bar

    private let languages: [(String, String)] = [
        ("en","English"),("es","Español"),("zh","中文"),("fr","Français"),
        ("ar","العربية"),("hi","हिन्दी"),("bn","বাংলা"),("ru","Русский"),
        ("pt","Português"),("ja","日本語"),("de","Deutsch"),("ko","한국어"),
        ("it","Italiano"),("vi","Tiếng Việt"),("tl","Tagalog"),("ur","اردو"),
        ("pl","Polski"),("ha","Hausa"),
    ]

    // Translates using the selected AI chat language, not the app UI language
    private static let aiDicts: [String: [String: String]] = [
        "en": translations_en_ai, "es": translations_es_ai, "zh": translations_zh_ai,
        "fr": translations_fr_ai, "ar": translations_ar_ai, "hi": translations_hi_ai,
        "bn": translations_bn_ai, "ru": translations_ru_ai, "pt": translations_pt_ai,
        "ja": translations_ja_ai, "de": translations_de_ai, "ko": translations_ko_ai,
        "it": translations_it_ai, "vi": translations_vi_ai, "tl": translations_tl_ai,
        "ur": translations_ur_ai, "pl": translations_pl_ai, "ha": translations_ha_ai,
    ]

    private func aiT(_ key: String) -> String {
        let code = selectedLanguage ?? "en"
        return Self.aiDicts[code]?[key] ?? Self.aiDicts["en"]?[key] ?? key
    }

    var body: some View {
        VStack(spacing: 0) {
            if selectedLanguage == nil {
                languagePicker
            } else {
                chatScreen
            }
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("ai.title"))
        .navigationBarTitleDisplayMode(.inline)
    }

    // MARK: Language Picker

    private var languagePicker: some View {
        VStack(spacing: 0) {
            VStack(spacing: 10) {
                Image(systemName: "bubble.left.and.bubble.right.fill")
                    .font(.system(size: 40)).foregroundColor(.primaryBlue)
                Text(lang.t("ai.title")).font(.appHeadline()).foregroundColor(.textPrimary)
                Text(lang.t("ai.subtitle")).font(.appBody()).foregroundColor(.textMuted)
            }
            .padding(.vertical, 28)

            Text(lang.t("ai.language.prompt"))
                .font(.appBody()).fontWeight(.semibold)
                .foregroundColor(.textPrimary)
                .padding(.horizontal, 16).padding(.bottom, 12)

            ScrollView {
                VStack(spacing: 6) {
                    ForEach(languages, id: \.0) { code, name in
                        Button { selectedLanguage = code } label: {
                            HStack {
                                Text(name).font(.appBody()).foregroundColor(.textPrimary)
                                Spacer()
                                Image(systemName: "chevron.right").font(.caption).foregroundColor(.textMuted)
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

    // MARK: Chat Screen

    private var chatScreen: some View {
        VStack(spacing: 0) {
            // top bar
            HStack {
                if let code = selectedLanguage,
                   let name = languages.first(where: { $0.0 == code })?.1 {
                    Label(name, systemImage: "globe").font(.caption).foregroundColor(.textMuted)
                }
                Spacer()
                Button {
                    messages = []; errorMessage = nil; rateLimitSeconds = 0; selectedLanguage = nil
                } label: {
                    Label(aiT("ai.new.chat"), systemImage: "plus.circle.fill")
                        .font(.caption).foregroundColor(.primaryBlue)
                }
            }
            .padding(.horizontal, 16).padding(.vertical, 12)
            .background(Color.cardBg)
            .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
            .shadow(color: Color.black.opacity(0.07), radius: 8, x: 0, y: 4)
            .padding(.horizontal, 12).padding(.top, 8).padding(.bottom, 4)

            // messages or welcome
            if messages.isEmpty {
                welcomeScreen
            } else {
                messageList
            }

            // error banner
            if let err = errorMessage {
                HStack(spacing: 6) {
                    Image(systemName: "exclamationmark.circle.fill").font(.caption).foregroundColor(.red)
                    Text(rateLimitSeconds > 0 ? "\(err) (\(rateLimitSeconds)s)" : err)
                        .font(.caption).foregroundColor(.red)
                    Spacer()
                }
                .padding(.horizontal, 16).padding(.vertical, 8)
                .background(Color.red.opacity(0.08))
            }

            // input bar
            AIInputBar(
                injectText: $sendText,
                isLoading: isLoading,
                locked: rateLimitSeconds > 0,
                placeholder: aiT("ai.placeholder"),
                onSend: handleSend
            )
        }
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            guard rateLimitSeconds > 0 else { return }
            rateLimitSeconds -= 1
            if rateLimitSeconds == 0 { errorMessage = nil }
        }
    }

    // MARK: Welcome

    private var welcomeScreen: some View {
        ScrollView {
            VStack(spacing: 20) {
                VStack(spacing: 10) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 36)).foregroundColor(.primaryBlue)
                    Text(aiT("ai.welcome.title"))
                        .font(.appSubheadline()).foregroundColor(.textPrimary).multilineTextAlignment(.center)
                    Text(aiT("ai.welcome.body"))
                        .font(.appCaption()).foregroundColor(.textMuted).multilineTextAlignment(.center)
                }
                .padding(.horizontal, 24).padding(.top, 24)

                VStack(spacing: 8) {
                    chipButton(aiT("ai.suggestion.1"))
                    chipButton(aiT("ai.suggestion.2"))
                    chipButton(aiT("ai.suggestion.3"))
                }
                .padding(.horizontal, 16)

                Text(aiT("ai.disclaimer"))
                    .font(.caption2).foregroundColor(.textMuted).multilineTextAlignment(.center)
                    .padding(.horizontal, 24).padding(.bottom, 24)
            }
        }
    }

    private func chipButton(_ text: String) -> some View {
        Button { sendText = text } label: {
            HStack {
                Text(text).font(.appCaption()).foregroundColor(.primaryBlue).multilineTextAlignment(.leading)
                Spacer()
            }
            .padding(.horizontal, 14).padding(.vertical, 10)
            .background(Color.primaryBlue.opacity(0.07))
            .cornerRadius(10)
        }
    }

    // MARK: Message List

    private var messageList: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 10) {
                    ForEach(messages) { msg in
                        AIBubble(message: msg).id(msg.id)
                    }
                    if isLoading {
                        HStack(spacing: 8) {
                            ProgressView().scaleEffect(0.7)
                            Text(aiT("ai.thinking")).font(.appCaption()).foregroundColor(.textMuted)
                        }
                        .padding(.horizontal, 16).id("thinking")
                    }
                    Color.clear.frame(height: 4).id("end")
                }
                .padding(12)
            }
            .onChange(of: messages.count) { _, _ in
                withAnimation { proxy.scrollTo("end", anchor: .bottom) }
            }
            .onChange(of: isLoading) { _, _ in
                withAnimation { proxy.scrollTo("end", anchor: .bottom) }
            }
        }
    }

    // MARK: Send

    private func handleSend(_ text: String) {
        let t = text.trimmingCharacters(in: .whitespaces)
        guard !t.isEmpty, let lang = selectedLanguage else { return }
        messages.append(AIMessage(role: "user", content: t))
        isLoading = true
        errorMessage = nil

        Task {
            do {
                let result = try await AIService.shared.sendMessage(
                    messages: messages,
                    language: lang,
                    clientIP: UIDevice.current.identifierForVendor?.uuidString ?? "unknown"
                )
                await MainActor.run {
                    var reply = AIMessage(role: "assistant", content: result.response)
                    reply.clinics = result.clinics
                    reply.insurance = result.insurance
                    messages.append(reply)
                    isLoading = false
                }
            } catch let e as AIService.AIError {
                await MainActor.run {
                    if case .rateLimited(let s) = e { rateLimitSeconds = s }
                    errorMessage = e.localizedDescription
                    isLoading = false
                }
            } catch {
                await MainActor.run {
                    errorMessage = self.lang.t("ai.error")
                    isLoading = false
                }
            }
        }
    }
}

// MARK: - Input Bar (owns its own text state — never causes AIView to re-render while typing)

struct AIInputBar: View {
    @State private var text = ""
    @Binding var injectText: String
    let isLoading: Bool
    let locked: Bool
    let placeholder: String
    let onSend: (String) -> Void

    var body: some View {
        HStack(spacing: 10) {
            TextField(placeholder, text: $text)
                .font(.appBody())
                .padding(.vertical, 10)
                .padding(.leading, 14)
                .disabled(isLoading || locked)

            Button {
                let t = text.trimmingCharacters(in: .whitespaces)
                guard !t.isEmpty else { return }
                text = ""
                onSend(t)
            } label: {
                if isLoading {
                    ProgressView().scaleEffect(0.75).frame(width: 32, height: 32)
                } else {
                    Image(systemName: "arrow.up.circle.fill")
                        .font(.system(size: 30))
                        .foregroundColor(canSend ? .primaryBlue : .gray.opacity(0.35))
                }
            }
            .disabled(!canSend)
            .padding(.trailing, 8)
        }
        .frame(height: 50)
        .background(Color.cardBg)
        .clipShape(Capsule())
        .shadow(color: .black.opacity(0.08), radius: 8, y: 2)
        .padding(.horizontal, 14)
        .padding(.vertical, 10)
        .background(Color.siteBg)
        .onChange(of: injectText) { _, val in
            guard !val.isEmpty else { return }
            text = val
            injectText = ""
        }
    }

    private var canSend: Bool {
        !isLoading && !locked && !text.trimmingCharacters(in: .whitespaces).isEmpty
    }
}

// MARK: - Chat Bubble

struct AIBubble: View {
    let message: AIMessage

    var body: some View {
        VStack(alignment: message.role == "user" ? .trailing : .leading, spacing: 8) {
            HStack {
                if message.role == "user" {
                    Spacer(minLength: 50)
                    Text(message.content)
                        .font(.appBody()).foregroundColor(.white)
                        .padding(.horizontal, 14).padding(.vertical, 10)
                        .background(Color(hex: "5c3d2e"))
                        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
                } else {
                    Text(stripMd(message.content))
                        .font(.appBody()).foregroundColor(.textPrimary)
                        .padding(.horizontal, 14).padding(.vertical, 10)
                        .background(Color.cardBg)
                        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
                    Spacer(minLength: 50)
                }
            }

            if let clinics = message.clinics, !clinics.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(clinics) { c in
                            AIClinicCardLink(card: c)
                        }
                    }
                    .padding(.horizontal, 4)
                }
            }

            if let ins = message.insurance, !ins.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(ins) { p in
                            NavigationLink(destination: InsuranceProvidersView()) {
                                AIInsuranceCard(provider: p)
                            }
                            .buttonStyle(PlainButtonStyle())
                        }
                    }
                    .padding(.horizontal, 4)
                }
            }
        }
    }

    private func stripMd(_ s: String) -> String {
        s.replacingOccurrences(of: "**", with: "")
         .replacingOccurrences(of: "* ", with: "• ")
         .replacingOccurrences(of: "*", with: "")
         .replacingOccurrences(of: "### ", with: "")
         .replacingOccurrences(of: "## ", with: "")
         .replacingOccurrences(of: "# ", with: "")
    }
}

// MARK: - Clinic Card Link (resolves to real Clinic from cache → ClinicDetailView)

struct AIClinicCardLink: View {
    let card: ClinicCard

    private var resolvedClinic: Clinic? {
        guard let id = card.clinicId else { return nil }
        return NetworkManager.shared.cachedClinic(id: id)
    }

    var body: some View {
        if let clinic = resolvedClinic {
            NavigationLink(destination: ClinicDetailView(clinic: clinic)) {
                AIClinicCard(clinic: card)
            }
            .buttonStyle(PlainButtonStyle())
        } else {
            NavigationLink(destination: AIClinicDetailView(clinic: card)) {
                AIClinicCard(clinic: card)
            }
            .buttonStyle(PlainButtonStyle())
        }
    }
}

// MARK: - Clinic Card

struct AIClinicCard: View {
    let clinic: ClinicCard
    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(clinic.name)
                .font(.caption).fontWeight(.semibold).foregroundColor(.textPrimary).lineLimit(2)
            if let city = clinic.city, let state = clinic.state {
                Label("\(city), \(state)", systemImage: "mappin.circle.fill")
                    .font(.caption2).foregroundColor(.textMuted).lineLimit(1)
            }
            if let phone = clinic.phone, phone != "Phone not available" {
                Label(phone, systemImage: "phone.fill")
                    .font(.caption2).foregroundColor(.primaryBlue).lineLimit(1)
            }
            if let type = clinic.type {
                Text(type).font(.caption2).foregroundColor(.textMuted).lineLimit(1)
            }
            HStack(spacing: 3) {
                Image(systemName: "arrow.right.circle.fill").font(.caption2).foregroundColor(.primaryBlue.opacity(0.6))
                Text("View details").font(.caption2).foregroundColor(.primaryBlue.opacity(0.8))
            }
            .padding(.top, 2)
        }
        .padding(12).frame(width: 190, alignment: .leading)
        .background(Color.cardBg).cornerRadius(14)
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.primaryBlue.opacity(0.15), lineWidth: 1))
        .shadow(color: .black.opacity(0.06), radius: 6, y: 2)
    }
}

// MARK: - Insurance Card

struct AIInsuranceCard: View {
    let provider: InsuranceProviderCard
    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(provider.name)
                .font(.caption).fontWeight(.semibold).foregroundColor(.textPrimary).lineLimit(2)
            if let category = provider.category {
                Text(category.capitalized)
                    .font(.caption2).foregroundColor(.white)
                    .padding(.horizontal, 6).padding(.vertical, 2)
                    .background(Color(hex: "5c3d2e").opacity(0.8)).cornerRadius(6)
            }
            if let desc = provider.description {
                Text(desc).font(.caption2).foregroundColor(.textSecondary).lineLimit(2)
            }
            if let feature = provider.keyFeatures?.first {
                Label(feature, systemImage: "checkmark.circle.fill")
                    .font(.caption2).foregroundColor(.successGreen).lineLimit(1)
            }
        }
        .padding(12).frame(width: 190, alignment: .leading)
        .background(Color.cardBg).cornerRadius(14)
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.primaryBlue.opacity(0.15), lineWidth: 1))
        .shadow(color: .black.opacity(0.06), radius: 6, y: 2)
    }
}

// MARK: - Clinic Detail

struct AIClinicDetailView: View {
    let clinic: ClinicCard
    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                VStack(alignment: .leading, spacing: 6) {
                    Text(clinic.name).font(.appHeadline()).foregroundColor(.textPrimary)
                    if let type = clinic.type {
                        Text(type).font(.appCaption()).foregroundColor(.primaryBlue)
                    }
                }
                .padding(AppTheme.spacingLG).frame(maxWidth: .infinity, alignment: .leading).glassCard()

                VStack(alignment: .leading, spacing: 10) {
                    Text(lang.t("clinics.detail.info")).font(.appSubheadline()).foregroundColor(.textPrimary)
                    if let address = clinic.address { detailRow("mappin.circle.fill", .red, address) }
                    if let city = clinic.city, let state = clinic.state {
                        detailRow("building.2.fill", .primaryBlue, "\(city), \(state)")
                    }
                    if let phone = clinic.phone, phone != "Phone not available" {
                        Button {
                            if let url = URL(string: "tel://\(phone.filter { $0.isNumber })") {
                                UIApplication.shared.open(url)
                            }
                        } label: { detailRow("phone.fill", .successGreen, phone) }
                    }
                    if let hours = clinic.hours, hours != "Hours not available" {
                        detailRow("clock.fill", Color(hex: "5c3d2e"), hours)
                    }
                    if let website = clinic.website, let url = URL(string: website) {
                        Link(destination: url) { detailRow("globe", .primaryBlue, website) }
                    }
                }
                .padding(AppTheme.spacingLG).frame(maxWidth: .infinity, alignment: .leading).glassCard()

                chipSection(lang.t("clinics.detail.services"), clinic.services)
                chipSection(lang.t("clinics.detail.insurance"), clinic.acceptedInsurance)
                chipSection(lang.t("clinics.detail.languages"), clinic.languages)
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(clinic.name)
        .navigationBarTitleDisplayMode(.inline)
    }

    private func detailRow(_ icon: String, _ color: Color, _ text: String) -> some View {
        HStack(alignment: .top, spacing: 10) {
            Image(systemName: icon).foregroundColor(color).frame(width: 20)
            Text(text).font(.appBody()).foregroundColor(.textSecondary)
            Spacer()
        }
    }

    @ViewBuilder
    private func chipSection(_ title: String, _ items: [String]?) -> some View {
        if let items = items, !items.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Text(title).font(.appSubheadline()).foregroundColor(.textPrimary)
                FlowLayout(items) { item in
                    Text(item).font(.appCaption()).foregroundColor(.textSecondary)
                        .padding(.horizontal, AppTheme.spacingSM).padding(.vertical, AppTheme.spacingXS)
                        .background(Color.primaryBlueLight).cornerRadius(6)
                }
            }
            .padding(AppTheme.spacingLG).frame(maxWidth: .infinity, alignment: .leading).glassCard()
        }
    }
}

// MARK: - Preview

#Preview {
    NavigationStack { AIView() }
        .environmentObject(LanguageManager.shared)
}
