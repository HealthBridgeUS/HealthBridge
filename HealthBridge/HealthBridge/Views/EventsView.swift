import SwiftUI

struct EventsView: View {
    @EnvironmentObject var lang: LanguageManager
    @StateObject private var networkManager = NetworkManager.shared
    @State private var remoteUpcoming: [RemoteEvent] = []
    @State private var remotePrevious: [RemoteEvent] = []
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

                    if remoteUpcoming.isEmpty {
                        ForEach(upcomingEvents) { event in
                            EventCardView(event: event)
                        }
                    } else {
                        ForEach(remoteUpcoming) { event in
                            RemoteEventCardView(event: event)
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

                    if remotePrevious.isEmpty {
                        ForEach(previousEvents) { event in
                            EventCardView(event: event)
                        }
                    } else {
                        ForEach(remotePrevious) { event in
                            RemoteEventCardView(event: event)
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
                await fetchRemoteEvents()
            }
        }
    }

    private func fetchRemoteEvents() async {
        isLoading = true
        if let result = await networkManager.fetchEvents() {
            await MainActor.run {
                remoteUpcoming = result.upcoming
                remotePrevious = result.previous
                isLoading = false
            }
        } else {
            await MainActor.run {
                isLoading = false
            }
        }
    }

    // MARK: - Upcoming Events
    private var upcomingEvents: [EventItem] {
        [
            EventItem(
                id: 101,
                title: "Congressional App Challenge Award Ceremony",
                date: "February 7, 2026",
                location: "Cold Spring Harbor, NY",
                description: "Join us as we receive our award for winning the Congressional App Challenge! This ceremony celebrates student innovation and the impact of technology in solving real-world problems.",
                images: []
            )
        ]
    }

    // MARK: - Previous Events
    private var previousEvents: [EventItem] {
        [
            EventItem(
                id: 100,
                title: "Event with United Cultural Association",
                date: "January 19, 2026",
                location: "United Cultural Association, 829 63 Street Brooklyn, NY | 10:30 AM - 11:30 AM",
                description: "Thank you for joining us for a Q&A session with free gifts and multilingual resources. We connected with healthcare resources and support for underserved communities.",
                images: ["event_jan19_01"]
            ),
            EventItem(
                id: 4,
                title: "Event with United Cultural Association",
                date: "December 8, 2025",
                location: "United Cultural Association",
                description: "Thank you to the United Cultural Association for having us again for their Holiday celebrations! We were able to meet many great organization leaders to further our endeavour of becoming something everyone can rely on when wanting to locate low-cost clinics.",
                images: ["event_dec8_01", "event_dec8_02", "event_dec8_03", "event_dec8_04", "event_dec8_05", "event_dec8_06"]
            ),
            EventItem(
                id: 3,
                title: "Event with Association of Chinese American Physicians",
                date: "November 15, 2025",
                location: "Association of Chinese American Physicians; Sheraton LaGuardia East Hotel",
                description: "It was a great pleasure being allowed to host an event at the Association of Chinese American Physicians as we navigate our way into the professional sphere!",
                images: ["event_nov15_01", "event_nov15_02", "event_nov15_03", "event_nov15_04"]
            ),
            EventItem(
                id: 2,
                title: "Event with United Cultural Association",
                date: "October 13, 2025",
                location: "United Cultural Association",
                description: "HealthBridge hosted an event, which was a huge success! Thank you to the United Cultural Association for welcoming us into their space as we launched the HealthBridge website and shared resources designed to help community members understand insurance options, find affordable clinics, and navigate the healthcare system with confidence! Hope to see you at the next event!",
                images: ["event_oct13_01", "event_oct13_02"]
            ),
            EventItem(
                id: 1,
                title: "Event with Glow Community Center",
                date: "June 26, 2025",
                location: "Glow Community Center",
                description: "Our first event with our partners at the Glow Community Center! Thank you to the over 1,000 seniors who attended this event, and allowed us to introduce ourselves as a way for them to navigate healthcare and to find low-cost clinics that suit them. With more upcoming events, we hope our community continues to grow with the mission to make healthcare accessible to everyone, regardless of their financial situation.",
                images: ["event_jun26_04", "event_jun26_05", "event_jun26_06"]
            )
        ]
    }
}

// MARK: - Event Item Model
struct EventItem: Identifiable {
    let id: Int
    let title: String
    let date: String
    let location: String
    let description: String
    let images: [String]
}

// MARK: - Event Card View
struct EventCardView: View {
    let event: EventItem

    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Text(event.title)
                .font(.headline)
                .foregroundColor(.textPrimary)

            HStack {
                Image(systemName: "calendar")
                    .foregroundColor(.primaryBlue)
                    .font(.caption)
                Text(event.date)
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
