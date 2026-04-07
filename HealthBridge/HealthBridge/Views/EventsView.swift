import SwiftUI

struct EventsView: View {
    @EnvironmentObject var lang: LanguageManager
    @State private var remoteUpcoming: [EventItem] = []
    @State private var remotePrevious: [EventItem] = []
    @State private var isLoading = false

    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text(lang.t("events.header.title"))
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)

                    Text(lang.t("events.header.subtitle"))
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(AppTheme.spacingLG)
                .glassCard()

                // Upcoming Events Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Text(lang.t("events.section.upcoming"))
                            .font(.caption)
                            .fontWeight(.semibold)
                            .foregroundColor(Color(hex: "166534"))
                            .padding(.horizontal, AppTheme.spacingMD)
                            .padding(.vertical, AppTheme.spacingXS)
                            .background(Color(hex: "dcfce7"))
                            .cornerRadius(20)

                        Text(lang.t("events.section.upcoming.title"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                    }

                    if isLoading {
                        ProgressView().padding()
                    } else {
                        ForEach(remoteUpcoming) { event in
                            EventCardView(event: event)
                        }
                    }
                }

                // Previous Events Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Text(lang.t("events.section.past"))
                            .font(.caption)
                            .fontWeight(.semibold)
                            .foregroundColor(Color(hex: "4b5563"))
                            .padding(.horizontal, AppTheme.spacingMD)
                            .padding(.vertical, AppTheme.spacingXS)
                            .background(Color(hex: "f3f4f6"))
                            .cornerRadius(20)

                        Text(lang.t("events.section.past.title"))
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                    }

                    if isLoading {
                        ProgressView().padding()
                    } else {
                        ForEach(remotePrevious) { event in
                            EventCardView(event: event)
                        }
                    }
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle(lang.t("nav.events"))
        .navigationBarTitleDisplayMode(.inline)
        .onAppear {
            Task {
                isLoading = true
                do {
                    let response = try await NetworkManager.shared.fetchEvents()
                    remoteUpcoming = response.upcoming
                    remotePrevious = response.previous
                } catch {
                    // Fall back to hardcoded events on error
                }
                isLoading = false
            }
        }
    }

}

// MARK: - Event Item Model
struct EventItem: Identifiable, Codable {
    let id: Int
    let title: String
    let date: String
    let dateDisplay: String?
    let location: String
    let description: String
    let images: [String]
    let headerImage: String?
    let badge: String?
    let hashtag: String?
    let coHost: String?
    let link: String?
    let linkLabel: String?

    var displayDate: String { dateDisplay ?? date }
}

// MARK: - Event Card View
struct EventCardView: View {
    let event: EventItem

    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            // Header image
            if let headerImage = event.headerImage {
                AsyncImage(url: URL(string: headerImage)) { phase in
                    switch phase {
                    case .success(let image):
                        image.resizable()
                            .aspectRatio(contentMode: .fill)
                            .frame(maxWidth: .infinity)
                            .frame(height: 160)
                            .clipped()
                            .cornerRadius(AppTheme.cornerRadius)
                    case .empty:
                        RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                            .fill(Color.cardBg)
                            .frame(maxWidth: .infinity).frame(height: 160)
                            .overlay(ProgressView())
                    default:
                        EmptyView()
                    }
                }
            }

            Text(event.title)
                .font(.headline)
                .foregroundColor(.textPrimary)

            HStack {
                Image(systemName: "calendar")
                    .foregroundColor(.primaryBlue)
                    .font(.caption)
                Text(event.displayDate)
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
            }

            HStack(alignment: .top) {
                Image(systemName: "mappin")
                    .foregroundColor(.primaryBlue)
                    .font(.caption)
                Text(event.location)
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
            }

            Text(event.description)
                .font(.appBody())
                .foregroundColor(.textSecondary)

            if !event.images.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: AppTheme.spacingSM) {
                        ForEach(event.images, id: \.self) { imageRef in
                            eventImage(for: imageRef)
                        }
                    }
                }
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
    }

// MARK: - Remote Event Card View (for API-fetched events)
struct RemoteEventCardView: View {
    let event: RemoteEvent

    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            // Header Image
            if let headerImage = event.headerImage {
                AsyncImage(url: URL(string: headerImage)) { phase in
                    switch phase {
                    case .empty:
                        RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                            .fill(Color.cardBg)
                            .frame(height: 160)
                            .overlay(ProgressView())
                    case .success(let image):
                        image
                            .resizable()
                            .aspectRatio(contentMode: .fill)
                            .frame(height: 160)
                            .clipped()
                            .cornerRadius(AppTheme.cornerRadius)
                    case .failure:
                        RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                            .fill(Color.cardBg)
                            .frame(height: 160)
                            .overlay(Image(systemName: "photo").foregroundColor(.textMuted))
                    @unknown default:
                        EmptyView()
                    }
                }
            }

            // Title & Date
            HStack(alignment: .top, spacing: AppTheme.spacingMD) {
                VStack(alignment: .leading, spacing: AppTheme.spacingXS) {
                    Text(event.title)
                        .font(.appSubheadline())
                        .foregroundColor(.textPrimary)

                    if let badge = event.badge {
                        Text(badge)
                            .font(.caption)
                            .fontWeight(.semibold)
                            .foregroundColor(Color(hex: "166534"))
                            .padding(.horizontal, AppTheme.spacingMD)
                            .padding(.vertical, AppTheme.spacingXS)
                            .background(Color(hex: "dcfce7"))
                            .cornerRadius(20)
                    }
                }
                Spacer()
                VStack(alignment: .trailing, spacing: AppTheme.spacingXS) {
                    Text(event.dateDisplay ?? event.date)
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                    if let coHost = event.coHost {
                        Text(coHost)
                            .font(.caption)
                            .foregroundColor(.textMuted)
                    }
                }
            }

            // Location
            HStack(alignment: .top) {
                Image(systemName: "mappin")
                    .foregroundColor(.primaryBlue)
                    .font(.caption)
                Text(event.location)
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
            }

            // Description
            Text(event.description)
                .font(.appBody())
                .foregroundColor(.textSecondary)

            // Images
            if let images = event.images, !images.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: AppTheme.spacingSM) {
                        ForEach(images, id: \.self) { imageRef in
                            remoteEventImage(for: imageRef)
                        }
                    }
                }
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
    }

    @ViewBuilder
    private func remoteEventImage(for imageUrl: String) -> some View {
        AsyncImage(url: URL(string: imageUrl)) { phase in
            switch phase {
            case .empty:
                RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                    .fill(Color.cardBg)
                    .frame(width: 150, height: 120)
                    .overlay(ProgressView())
            case .success(let image):
                image
                    .resizable()
                    .aspectRatio(contentMode: .fill)
                    .frame(width: 150, height: 120)
                    .clipped()
                    .cornerRadius(AppTheme.cornerRadius)
            case .failure:
                RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                    .fill(Color.cardBg)
                    .frame(width: 150, height: 120)
                    .overlay(Image(systemName: "photo").foregroundColor(.textMuted))
            @unknown default:
                EmptyView()
            }
        }
    }
}

    // MARK: - Image helpers

    @ViewBuilder
    private func eventImage(for imageRef: String) -> some View {
        if imageRef.hasPrefix("http") {
            AsyncImage(url: URL(string: imageRef)) { phase in
                switch phase {
                case .empty:
                    RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                        .fill(Color.cardBg)
                        .frame(width: 150, height: 120)
                        .overlay(ProgressView())
                case .success(let image):
                    image
                        .resizable()
                        .aspectRatio(contentMode: .fill)
                        .frame(width: 150, height: 120)
                        .clipped()
                        .cornerRadius(AppTheme.cornerRadius)
                case .failure:
                    RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                        .fill(Color.cardBg)
                        .frame(width: 150, height: 120)
                        .overlay(Image(systemName: "photo").foregroundColor(.textMuted))
                @unknown default:
                    EmptyView()
                }
            }
        } else {
            // Asset catalog image — loads instantly, no network needed
            Image(imageRef)
                .resizable()
                .aspectRatio(contentMode: .fill)
                .frame(width: 150, height: 120)
                .clipped()
                .cornerRadius(AppTheme.cornerRadius)
        }
    }
}

#Preview {
    NavigationStack {
        EventsView()
    }
    .environmentObject(LanguageManager.shared)
}
