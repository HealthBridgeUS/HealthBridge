import SwiftUI

struct EventsView: View {
    var body: some View {
        ScrollView {
            VStack(spacing: AppTheme.spacingLG) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    Text("Events")
                        .font(.appTitle())
                        .foregroundColor(.textPrimary)
                    
                    Text("Join us at our community events to learn about healthcare resources and connect with others.")
                        .font(.appBody())
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Upcoming Events Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Text("Upcoming")
                            .font(.caption)
                            .fontWeight(.semibold)
                            .foregroundColor(Color(hex: "166534"))
                            .padding(.horizontal, AppTheme.spacingMD)
                            .padding(.vertical, AppTheme.spacingXS)
                            .background(Color(hex: "dcfce7"))
                            .cornerRadius(20)
                        
                        Text("Upcoming Events")
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                    }
                    
                    ForEach(upcomingEvents) { event in
                        EventCardView(event: event)
                    }
                }
                
                // Previous Events Section
                VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                    HStack {
                        Text("Past")
                            .font(.caption)
                            .fontWeight(.semibold)
                            .foregroundColor(Color(hex: "4b5563"))
                            .padding(.horizontal, AppTheme.spacingMD)
                            .padding(.vertical, AppTheme.spacingXS)
                            .background(Color(hex: "f3f4f6"))
                            .cornerRadius(20)
                        
                        Text("Previous Events")
                            .font(.appSubheadline())
                            .foregroundColor(.textPrimary)
                    }
                    
                    ForEach(previousEvents) { event in
                        EventCardView(event: event)
                    }
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Events")
        .navigationBarTitleDisplayMode(.inline)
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
                images: [
                    "https://healthbridgeus.com/attached_assets/HealthBridge_1767390346733.jpeg"
                ]
            ),
            EventItem(
                id: 4,
                title: "Event with United Cultural Association",
                date: "December 8, 2025",
                location: "United Cultural Association",
                description: "Thank you to the United Cultural Association for having us again for their Holiday celebrations! We were able to meet many great organization leaders to further our endeavour of becoming something everyone can rely on when wanting to locate low-cost clinics.",
                images: [
                    "https://healthbridgeus.com/attached_assets/5d4f0dce0d2ba27f39df25a85550bade_1767390808586.jpg",
                    "https://healthbridgeus.com/attached_assets/bf2f99e013e8eae7c014b864bb7a39e0_1767390808586.JPG",
                    "https://healthbridgeus.com/attached_assets/7474b7e74513170beaa96539ff507b82_1767390808586.JPG",
                    "https://healthbridgeus.com/attached_assets/3aba0bc35a344686b22f1146d1b15226_1767390808585.JPG",
                    "https://healthbridgeus.com/attached_assets/6d8c1793171354f6a60e351b6561d365_1767390808586.JPG",
                    "https://healthbridgeus.com/attached_assets/3c0139ea4913c4104d555ad715dce054_1767390808586.JPG",
                    "https://healthbridgeus.com/attached_assets/IMG_2681_1767390808587.jpg",
                    "https://healthbridgeus.com/attached_assets/IMG_2682_1767390808587.jpg"
                ]
            ),
            EventItem(
                id: 3,
                title: "Event with Association of Chinese American Physicians",
                date: "November 15, 2025",
                location: "Association of Chinese American Physicians; Sheraton LaGuardia East Hotel",
                description: "It was a great pleasure being allowed to host an event at the Association of Chinese American Physicians as we navigate our way into the professional sphere!",
                images: [
                    "https://healthbridgeus.com/attached_assets/IMG_1520_1768348155262.png",
                    "https://healthbridgeus.com/attached_assets/IMG_1524_1768348155262.png",
                    "https://healthbridgeus.com/attached_assets/dd150cc642b9a2ac7a7f0e5dbb05922e.JPG_1768348155262.png",
                    "https://healthbridgeus.com/attached_assets/427853ef2299b63411764935cb06dcbe.JPG_1768348155263.png"
                ]
            ),
            EventItem(
                id: 2,
                title: "Event with United Cultural Association",
                date: "October 13, 2025",
                location: "United Cultural Association",
                description: "HealthBridge hosted an event, which was a huge success! Thank you to the United Cultural Association for welcoming us into their space as we launched the HealthBridge website and shared resources designed to help community members understand insurance options, find affordable clinics, and navigate the healthcare system with confidence! Hope to see you at the next event!",
                images: [
                    "https://healthbridgeus.com/attached_assets/325aee86a08b4b794d0fbb3686fd245e_1767390458574.JPG",
                    "https://healthbridgeus.com/attached_assets/752ac39d7cb55b4a562a18eb19204872_1767390458574.JPG"
                ]
            ),
            EventItem(
                id: 1,
                title: "Event with Glow Community Center",
                date: "June 26, 2025",
                location: "Glow Community Center",
                description: "Our first event with our partners at the Glow Community Center! Thank you to the over 1,000 seniors who attended this event, and allowed us to introduce ourselves as a way for them to navigate healthcare and to find low-cost clinics that suit them. With more upcoming events, we hope our community continues to grow with the mission to make healthcare accessible to everyone, regardless of their financial situation.",
                images: [
                    "https://healthbridgeus.com/attached_assets/e4dcafb6a3b647b7a196ed14b3c00a85_1767388884206.JPG",
                    "https://healthbridgeus.com/attached_assets/3eb9275bc97ddda022a1038e581c44cc_1767388884205.JPG",
                    "https://healthbridgeus.com/attached_assets/aef08eb943b57784c0cf54a0949ba9dc_1767388884206.JPG"
                ]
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
            
            // Event Images
            if !event.images.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: AppTheme.spacingSM) {
                        ForEach(event.images.prefix(6), id: \.self) { imageUrl in
                            AsyncImage(url: URL(string: imageUrl)) { phase in
                                switch phase {
                                case .empty:
                                    RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                                        .fill(Color.cardBg)
                                        .frame(width: 150, height: 120)
                                        .overlay(
                                            ProgressView()
                                        )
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
                                        .overlay(
                                            Image(systemName: "photo")
                                                .foregroundColor(.textMuted)
                                        )
                                @unknown default:
                                    EmptyView()
                                }
                            }
                        }
                    }
                }
            }
        }
        .padding(AppTheme.spacingLG)
        .frame(maxWidth: .infinity, alignment: .leading)
        .glassCard()
    }
}

#Preview {
    NavigationStack {
        EventsView()
    }
}
