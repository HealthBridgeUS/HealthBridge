import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { Calendar, MapPin } from "lucide-react";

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(i18n.language || 'en', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const EventCard = ({ event }: { event: Event }) => (
    <Card className="glass-card rounded-2xl hover:shadow-lg transition-all duration-300 overflow-hidden" data-testid={`event-card-${event.id}`}>
      {event.headerImage && (
        <div className="flex items-center justify-center p-8 border-b border-[#c4a882]">
          <img
            src={event.headerImage}
            alt={event.title}
            className="max-h-32 max-w-xs object-contain"
          />
        </div>
      )}
      <CardContent className="pt-6 p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {event.badge && (
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
              {event.badge}
            </span>
          )}
          {event.hashtag && (
            <span className="text-xs text-gray-500 font-medium">{event.hashtag}</span>
          )}
        </div>
        <h3 className="text-xl font-semibold mb-3">{event.title}</h3>
        <div className="space-y-2 text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{event.dateDisplay || formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{event.location}</span>
          </div>
          {event.coHost && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">{t('Co-hosted with')} {event.coHost}</span>
            </div>
          )}
        </div>
        <p className="text-gray-700 mb-4">{event.description}</p>
        {event.link && (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity mb-4"
          >
            {event.linkLabel || t('View Event Invite')}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        )}
        {event.images && event.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {event.images.map((img, index) => {
              const useCenterCrop = img.includes('dd150cc642b9a2ac7a7f0e5dbb05922e') || 
                                    img.includes('427853ef2299b63411764935cb06dcbe');
              return (
                <div key={index} className="rounded-xl overflow-hidden h-48">
                  <img 
                    src={img} 
                    alt={`${event.title} - Photo ${index + 1}`}
                    className={`w-full h-full object-cover ${useCenterCrop ? 'object-[center_35%]' : 'object-top'}`}
                  />
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <section>
        <h1 className="text-4xl font-bold mb-6">{t('Events')}</h1>
        <p className="text-lg text-muted-foreground">
          {t('Join us at our community events to learn about healthcare resources and connect with others.')}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
            {t('Upcoming')}
          </span>
          {t('Upcoming Events')}
        </h2>
        {upcomingEvents.length > 0 ? (
          <div className="space-y-4">
            {upcomingEvents
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map(event => (
                <EventCard key={event.id} event={event} />
              ))}
          </div>
        ) : (
          <p className="text-muted-foreground">{t('No upcoming events at this time. Check back soon!')}</p>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
            {t('Past')}
          </span>
          {t('Previous Events')}
        </h2>
        {previousEvents.length > 0 ? (
          <div className="space-y-4">
            {previousEvents
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map(event => (
                <EventCard key={event.id} event={event} />
              ))}
          </div>
        ) : (
          <p className="text-muted-foreground">{t('No previous events to display.')}</p>
        )}
      </section>
    </div>
  );
}
