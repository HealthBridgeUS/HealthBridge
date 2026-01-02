import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { Calendar, MapPin, Clock } from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time?: string;
  location: string;
  description: string;
  image?: string;
}

export default function Events() {
  const { t } = useTranslation();

  const upcomingEvents: Event[] = [];

  const previousEvents: Event[] = [
    {
      id: 4,
      title: "Holiday Celebration with United Cultural Association",
      date: "2025-12-09",
      location: "United Cultural Association, Chinatown",
      description: "Thank you to the United Cultural Association for having us again for their Holiday celebrations! We were able to meet many great organization leaders to further our endeavour of becoming something everyone can rely on when wanting to locate low-cost clinics.",
      image: "/attached_assets/aef08eb943b57784c0cf54a0949ba9dc_1767388884206.JPG"
    },
    {
      id: 3,
      title: "Partnership with Association of Chinese American Physicians",
      date: "2025-11-15",
      location: "Association of Chinese American Physicians",
      description: "It was a great pleasure getting to partner with the Association of Chinese American Physicians as we navigate our way into the professional sphere!"
    },
    {
      id: 2,
      title: "HealthBridge Website Launch at United Cultural Association",
      date: "2025-10-13",
      location: "United Cultural Association",
      description: "HealthBridge hosted an event, which was a huge success! Thank you to the United Cultural Association for welcoming us into their space as we launched the HealthBridge website and shared resources designed to help community members understand insurance options, find affordable clinics, and navigate the healthcare system with confidence! Hope to see you at the next event!",
      image: "/attached_assets/3eb9275bc97ddda022a1038e581c44cc_1767388884205.JPG"
    },
    {
      id: 1,
      title: "First Event at Glow Community Center",
      date: "2025-06-26",
      location: "Glow Community Center, Flushing",
      description: "Our first event with our partners at the Glow Community Center! Thank you to the over 1,000 seniors who attended this event, and allowed us to introduce ourselves as a way for them to navigate healthcare and to find low-cost clinics that suit them. With more upcoming events, we hope our community continues to grow with the mission to make healthcare accessible to everyone, regardless of their financial situation.",
      image: "/attached_assets/e4dcafb6a3b647b7a196ed14b3c00a85_1767388884206.JPG"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const EventCard = ({ event }: { event: Event }) => (
    <Card className="glass-card rounded-2xl hover:shadow-lg transition-all duration-300 overflow-hidden" data-testid={`event-card-${event.id}`}>
      {event.image && (
        <div className="w-full h-64 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardContent className="pt-6 p-6">
        <h3 className="text-xl font-semibold mb-3">{event.title}</h3>
        <div className="space-y-2 text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{formatDate(event.date)}</span>
          </div>
          {event.time && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span>{event.time}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{event.location}</span>
          </div>
        </div>
        <p className="text-gray-700">{event.description}</p>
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
