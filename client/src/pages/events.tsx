import { useTranslation } from "react-i18next";
import { Calendar, MapPin } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Event {
  id: number;
  title: string;
  date: string;
  dateDisplay?: string;
  time?: string;
  location: string;
  description: string;
  images?: string[];
  headerImage?: string;
  badge?: string;
  hashtag?: string;
  coHost?: string;
  link?: string;
  linkLabel?: string;
}

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.06 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`hb-fade-up ${className}`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both", animationPlayState: inView ? "running" : "paused", opacity: inView ? undefined : 0 }}
    >
      {children}
    </div>
  );
}

export default function Events() {
  const { t, i18n } = useTranslation();

  const upcomingEvents: Event[] = [
    {
      id: 102,
      title: "NYC Tech Week 2026",
      date: "2026-06-01",
      dateDisplay: "June 1–7, 2026",
      location: "Chinatown, Manhattan, New York City",
      description: t('nyc_tech_week_description'),
      headerImage: "/assets/techweek-ny-black.png",
      badge: t('Upcoming'),
      hashtag: "#NYCTechWeek",
      coHost: "Youth Civic Service",
      link: "https://partiful.com/e/0LocuRgix8qV58uAv9EU?c=5KUGz0UV",
      linkLabel: t('View Event Invite'),
    }
  ];

  const previousEvents: Event[] = [
    {
      id: 101,
      title: "Congressional App Challenge Award Ceremony",
      date: "2026-02-07",
      location: "Cold Spring Harbor, NY",
      description: "Join us as we receive our award for winning the Congressional App Challenge! This ceremony celebrates student innovation and the impact of technology in solving real-world problems.",
      images: ["/assets/congressional-app-challenge.png"],
    },
    {
      id: 100,
      title: "Event with United Cultural Association",
      date: "2026-01-19",
      location: "United Cultural Association, 829 63 Street Brooklyn, NY | 10:30 AM - 11:30 AM",
      description: "Thank you for joining us for a Q&A session with free gifts and multilingual resources. We connected with healthcare resources and support for underserved communities.",
      images: ["/attached_assets/HealthBridge_1767390346733.jpeg"]
    },
    {
      id: 4,
      title: "Event with United Cultural Association",
      date: "2025-12-08",
      location: "United Cultural Association",
      description: "Thank you to the United Cultural Association for having us again for their Holiday celebrations! We were able to meet many great organization leaders to further our endeavour of becoming something everyone can rely on when wanting to locate low-cost clinics.",
      images: [
        "/attached_assets/5d4f0dce0d2ba27f39df25a85550bade_1767390808586.jpg",
        "/attached_assets/bf2f99e013e8eae7c014b864bb7a39e0_1767390808586.JPG",
        "/attached_assets/7474b7e74513170beaa96539ff507b82_1767390808586.JPG",
        "/attached_assets/3aba0bc35a344686b22f1146d1b15226_1767390808585.JPG",
        "/attached_assets/6d8c1793171354f6a60e351b6561d365_1767390808586.JPG",
        "/attached_assets/3c0139ea4913c4104d555ad715dce054_1767390808586.JPG",
        "/attached_assets/IMG_2681_1767390808587.jpg",
        "/attached_assets/IMG_2682_1767390808587.jpg"
      ]
    },
    {
      id: 3,
      title: "Event with Association of Chinese American Physicians",
      date: "2025-11-15",
      location: "Association of Chinese American Physicians; Sheraton LaGuardia East Hotel",
      description: "It was a great pleasure being allowed to host an event at the Association of Chinese American Physicians as we navigate our way into the professional sphere!",
      images: [
        "/attached_assets/IMG_1520_1768348155262.png",
        "/attached_assets/IMG_1524_1768348155262.png",
        "/attached_assets/dd150cc642b9a2ac7a7f0e5dbb05922e.JPG_1768348155262.png",
        "/attached_assets/427853ef2299b63411764935cb06dcbe.JPG_1768348155263.png"
      ]
    },
    {
      id: 2,
      title: "Event with United Cultural Association",
      date: "2025-10-13",
      location: "United Cultural Association",
      description: "HealthBridge hosted an event, which was a huge success! Thank you to the United Cultural Association for welcoming us into their space as we launched the HealthBridge website and shared resources designed to help community members understand insurance options, find affordable clinics, and navigate the healthcare system with confidence! Hope to see you at the next event!",
      images: [
        "/attached_assets/325aee86a08b4b794d0fbb3686fd245e_1767390458574.JPG",
        "/attached_assets/752ac39d7cb55b4a562a18eb19204872_1767390458574.JPG"
      ]
    },
    {
      id: 1,
      title: "Event with Glow Community Center",
      date: "2025-06-26",
      location: "Glow Community Center",
      description: "Our first event with our partners at the Glow Community Center! Thank you to the over 1,000 seniors who attended this event, and allowed us to introduce ourselves as a way for them to navigate healthcare and to find low-cost clinics that suit them. With more upcoming events, we hope our community continues to grow with the mission to make healthcare accessible to everyone, regardless of their financial situation.",
      images: [
        "/attached_assets/e4dcafb6a3b647b7a196ed14b3c00a85_1767388884206.JPG",
        "/attached_assets/3eb9275bc97ddda022a1038e581c44cc_1767388884205.JPG",
        "/attached_assets/aef08eb943b57784c0cf54a0949ba9dc_1767388884206.JPG"
      ]
    }
  ];

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString(i18n.language || "en", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });

  const EventCard = ({ event, index }: { event: Event; index: number }) => (
    <AnimatedSection delay={index * 60}>
      <div className="showcase-card sc-tilt overflow-hidden mb-4" data-testid={`event-card-${event.id}`}>
        {event.headerImage && (
          <div className="flex items-center justify-center p-6 mb-4 rounded-xl" style={{ background: "rgba(92,61,46,0.05)", borderBottom: "1px solid rgba(92,61,46,0.08)" }}>
            <img src={event.headerImage} alt={event.title} className="max-h-28 max-w-xs object-contain" />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 mb-3">
          {event.badge && (
            <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(26,117,255,0.1)", color: "#1a75ff" }}>
              {event.badge}
            </span>
          )}
          {event.hashtag && (
            <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>{event.hashtag}</span>
          )}
        </div>

        <h3 className="sc-title" style={{ fontSize: "1.3rem" }}>{event.title}</h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <Calendar size={14} style={{ color: "#c8956c", flexShrink: 0 }} />
            <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{event.dateDisplay || formatDate(event.date)}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin size={14} style={{ color: "#c8956c", flexShrink: 0, marginTop: 2 }} />
            <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{event.location}</span>
          </div>
          {event.coHost && (
            <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(200,149,108,0.12)", color: "#8a5a3e" }}>
              {t('Co-hosted with')} {event.coHost}
            </span>
          )}
        </div>

        <p className="sc-body mb-5">{event.description}</p>

        {event.link && (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hb-cta-primary inline-flex mb-5"
            style={{ textDecoration: "none" }}
          >
            {event.linkLabel || t('View Event Invite')}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        )}

        {event.images && event.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
            {event.images.map((img, i) => {
              const useCenterCrop = img.includes("dd150cc642b9a2ac7a7f0e5dbb05922e") || img.includes("427853ef2299b63411764935cb06dcbe");
              return (
                <div key={i} className="rounded-xl overflow-hidden" style={{ height: 180 }}>
                  <img
                    src={img}
                    alt={`${event.title} - Photo ${i + 1}`}
                    className={`w-full h-full object-cover ${useCenterCrop ? "object-[center_35%]" : "object-top"}`}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AnimatedSection>
  );

  return (
    <div className="max-w-4xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Community')}</div>
        <h1 className="sc-hero-title mb-5">{t('Events')}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 520, fontSize: "1.05rem" }}>
          {t('Join us at our community events to learn about healthcare resources and connect with others.')}
        </p>
      </AnimatedSection>

      {/* Upcoming */}
      <div className="sc-divider">
        <div className="sc-divider-line" />
        <div className="sc-divider-label">{t('Upcoming Events')}</div>
        <div className="sc-divider-line" />
      </div>

      {upcomingEvents.length > 0 ? (
        upcomingEvents
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .map((event, i) => <EventCard key={event.id} event={event} index={i} />)
      ) : (
        <p className="sc-body text-center py-8">{t('No upcoming events at this time. Check back soon!')}</p>
      )}

      {/* Previous */}
      <div className="sc-divider">
        <div className="sc-divider-line" />
        <div className="sc-divider-label">{t('Previous Events')}</div>
        <div className="sc-divider-line" />
      </div>

      {previousEvents.length > 0 ? (
        previousEvents
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((event, i) => <EventCard key={event.id} event={event} index={i} />)
      ) : (
        <p className="sc-body text-center py-8">{t('No previous events to display.')}</p>
      )}

    </div>
  );
}
