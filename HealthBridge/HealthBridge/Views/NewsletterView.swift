import SwiftUI

struct NewsletterView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var posts: [NewsletterPost] = []
    @State private var isLoading = true
    @State private var expandedPostId: Int? = nil

    @State private var email = ""
    @State private var isSubscribing = false
    @State private var showSuccess = false
    @State private var errorMessage: String?

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(spacing: AppTheme.spacingSM) {
                    Image(systemName: "newspaper.fill")
                        .font(.system(size: 48))
                        .foregroundColor(.primaryBlue)

                    Text(lang.t("newsletter.header.title"))
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("newsletter.header.subtitle"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                        .multilineTextAlignment(.center)
                }
                .padding(.top, AppTheme.spacingMD)

                // Post List
                if isLoading {
                    ProgressView()
                        .progressViewStyle(CircularProgressViewStyle(tint: .primaryBlue))
                        .padding(.vertical, AppTheme.spacingLG)
                } else if posts.isEmpty {
                    VStack(spacing: AppTheme.spacingSM) {
                        Image(systemName: "newspaper")
                            .font(.system(size: 36))
                            .foregroundColor(.textMuted)
                        Text(lang.t("newsletter.empty.title"))
                            .font(.appBody())
                            .foregroundColor(.textMuted)
                        Text(lang.t("newsletter.empty.subtitle"))
                            .font(.appCaption())
                            .foregroundColor(.textMuted)
                    }
                    .padding(.vertical, AppTheme.spacingLG)
                } else {
                    ForEach(posts) { post in
                        NewsletterPostCard(
                            post: post,
                            isExpanded: expandedPostId == post.id,
                            onTap: {
                                withAnimation(.easeInOut(duration: 0.2)) {
                                    expandedPostId = expandedPostId == post.id ? nil : post.id
                                }
                            }
                        )
                    }
                }

                // Subscribe Form
                VStack(spacing: AppTheme.spacingMD) {
                    HStack(spacing: AppTheme.spacingSM) {
                        Image(systemName: "envelope.fill")
                            .foregroundColor(.primaryBlue)
                        Text(lang.t("newsletter.subscribe.title"))
                            .font(.headline)
                            .foregroundColor(.textPrimary)
                    }

                    Text(lang.t("newsletter.subscribe.subtitle"))
                        .font(.appCaption())
                        .foregroundColor(.textMuted)

                    FormField(
                        label: lang.t("newsletter.subscribe.email"),
                        text: $email,
                        placeholder: lang.t("newsletter.subscribe.email_placeholder"),
                        isRequired: true,
                        keyboardType: .emailAddress
                    )

                    Button(action: subscribe) {
                        HStack {
                            if isSubscribing {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                Text(lang.t("newsletter.subscribe.subscribing"))
                            } else {
                                Image(systemName: "envelope.badge.fill")
                                Text(lang.t("newsletter.subscribe.button"))
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .glassButtonStyle()
                    }
                    .disabled(isSubscribing || email.isEmpty || !email.contains("@"))

                    if showSuccess {
                        ToastView(
                            title: lang.t("newsletter.toast.success.title"),
                            message: lang.t("newsletter.toast.success.message"),
                            type: .success
                        )
                    }

                    if let error = errorMessage {
                        ToastView(
                            title: lang.t("common.error"),
                            message: error,
                            type: .error
                        )
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Privacy Note
                HStack(alignment: .top, spacing: AppTheme.spacingSM) {
                    Image(systemName: "lock.shield")
                        .foregroundColor(.primaryBlue)

                    Text(lang.t("newsletter.privacy"))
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
        .navigationTitle(lang.t("nav.newsletter"))
        .navigationBarTitleDisplayMode(.inline)
        .onAppear {
            loadPosts()
        }
    }

    private func loadPosts() {
        isLoading = true
        Task {
            let fetched = await NetworkManager.shared.fetchNewsletterPosts()
            await MainActor.run {
                posts = fetched.sorted { a, b in
                    let dateA = a.publishedAt ?? a.createdAt
                    let dateB = b.publishedAt ?? b.createdAt
                    return dateA > dateB
                }
                isLoading = false
            }
        }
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

// MARK: - Newsletter Post Card
struct NewsletterPostCard: View {
    let post: NewsletterPost
    let isExpanded: Bool
    let onTap: () -> Void

    @EnvironmentObject var lang: LanguageManager

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Button(action: onTap) {
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    HStack(spacing: AppTheme.spacingSM) {
                        CategoryBadge(category: post.category)
                        if post.priority != "normal" {
                            PriorityBadge(priority: post.priority)
                        }
                        Spacer()
                        Image(systemName: isExpanded ? "chevron.up" : "chevron.down")
                            .font(.caption)
                            .foregroundColor(.textMuted)
                    }

                    Text(post.title)
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)
                        .lineLimit(isExpanded ? nil : 2)

                    if !isExpanded {
                        Text(post.summary)
                            .font(.appCaption())
                            .foregroundColor(.textMuted)
                            .lineLimit(2)
                    }

                    HStack {
                        Text(lang.t("newsletter.post.by", post.author))
                            .font(.caption2)
                            .foregroundColor(.textMuted)
                        Spacer()
                        Text(formattedDate(post.publishedAt ?? post.createdAt))
                            .font(.caption2)
                            .foregroundColor(.textMuted)
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .buttonStyle(PlainButtonStyle())

            if isExpanded {
                Divider()
                    .padding(.horizontal, AppTheme.spacingLG)

                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(post.content)
                        .font(.appBody())
                        .foregroundColor(.textSecondary)

                    if !post.tags.isEmpty {
                        HStack(spacing: AppTheme.spacingXS) {
                            ForEach(post.tags, id: \.self) { tag in
                                Text("#\(tag)")
                                    .font(.caption2)
                                    .foregroundColor(.primaryBlue)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 3)
                                    .background(Color.primaryBlue.opacity(0.1))
                                    .cornerRadius(12)
                            }
                        }
                        .padding(.top, AppTheme.spacingXS)
                    }
                }
                .padding(AppTheme.spacingLG)
            }
        }
        .glassCard()
    }

    private func formattedDate(_ dateString: String) -> String {
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        if let date = formatter.date(from: dateString) {
            let df = DateFormatter()
            df.dateStyle = .medium
            df.timeStyle = .none
            return df.string(from: date)
        }
        let formatter2 = ISO8601DateFormatter()
        if let date = formatter2.date(from: dateString) {
            let df = DateFormatter()
            df.dateStyle = .medium
            df.timeStyle = .none
            return df.string(from: date)
        }
        return dateString
    }
}

// MARK: - Category Badge
struct CategoryBadge: View {
    let category: String

    private var color: Color {
        switch category.lowercased() {
        case "events":      return Color(hex: "7c3aed")
        case "insurance":   return Color(hex: "2563eb")
        case "health tips": return Color(hex: "16a34a")
        case "resources":   return Color(hex: "ea580c")
        default:            return .primaryBlue
        }
    }

    var body: some View {
        Text(category)
            .font(.caption2)
            .fontWeight(.semibold)
            .foregroundColor(.white)
            .padding(.horizontal, 10)
            .padding(.vertical, 3)
            .background(color)
            .cornerRadius(12)
    }
}

// MARK: - Priority Badge
struct PriorityBadge: View {
    let priority: String

    @EnvironmentObject var lang: LanguageManager

    private var label: String {
        switch priority {
        case "urgent": return lang.t("newsletter.priority.urgent")
        case "high":   return lang.t("newsletter.priority.important")
        default:       return priority.capitalized
        }
    }

    private var bgColor: Color {
        switch priority {
        case "urgent": return Color(hex: "fef2f2")
        case "high":   return Color(hex: "fff7ed")
        default:       return Color(hex: "f3f4f6")
        }
    }

    private var textColor: Color {
        switch priority {
        case "urgent": return Color(hex: "dc2626")
        case "high":   return Color(hex: "ea580c")
        default:       return .textMuted
        }
    }

    var body: some View {
        Text(label)
            .font(.caption2)
            .fontWeight(.semibold)
            .foregroundColor(textColor)
            .padding(.horizontal, 8)
            .padding(.vertical, 3)
            .background(bgColor)
            .cornerRadius(12)
    }
}

#Preview {
    NavigationStack {
        NewsletterView()
    }
    .environmentObject(LanguageManager.shared)
}
