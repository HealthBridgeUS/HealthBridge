import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { Calendar, MapPin, Clock } from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export default function Events() {
  const { t } = useTranslation();

  const upcomingEvents: Event[] = [
    {
      id: 1,
      title: "Community Health Fair",
      date: "2026-02-15",
      time: "10:00 AM - 4:00 PM",
      location: "Glow Community Center",
      description: "Free health screenings, wellness resources, and family activities."
    },
    {
      id: 2,
      title: "Medicare Enrollment Workshop",
      date: "2026-01-25",
      time: "2:00 PM - 5:00 PM",
      location: "United Cultural Association Hall",
      description: "Learn about Medicare options and get help with enrollment."
    }
  ];

  const previousEvents: Event[] = [
    {
      id: 3,
      title: "Senior Wellness Day",
      date: "2025-12-10",
      time: "9:00 AM - 2:00 PM",
      location: "Glow Community Center",
      description: "Over 100 seniors attended our first wellness event with health screenings and educational workshops."
    },
    {
      id: 4,
      title: "Family Health Night",
      date: "2025-11-15",
      time: "6:00 PM - 8:00 PM",
      location: "Community Recreation Center",
      description: "An evening of health education and activities for the whole family."
    },
    {
      id: 5,
      title: "Healthcare Access Forum",
      date: "2025-10-20",
      time: "1:00 PM - 4:00 PM",
      location: "City Library",
      description: "Community discussion on improving healthcare access for underserved populations."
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
    <Card className="glass-card rounded-2xl hover:shadow-lg transition-all duration-300" data-testid={`event-card-${event.id}`}>
      <CardContent className="pt-6 p-6">
        <h3 className="text-xl font-semibold mb-3">{event.title}</h3>
        <div className="space-y-2 text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>{event.time}</span>
          </div>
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
