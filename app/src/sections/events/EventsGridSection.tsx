import { useRef, useState, useEffect } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { api } from '../../lib/api';

interface EventItem {
  id: number;
  title: string;
  date: string;
  venue: string;
  city: string;
  status: string;
  flyer_image: string;
  description: string;
  ticket_link: string;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  'upcoming': { label: 'On Sale', className: 'bg-blood-red/15 text-blood-red border-blood-red/20' },
  'live': { label: 'Live', className: 'bg-green-500/15 text-green-500 border-green-500/20' },
  'past': { label: 'Past', className: 'bg-pure-white/5 text-pure-white/30 border-pure-white/5 line-through' },
};

export default function EventsGridSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEvents()
      .then((data) => { setEvents(data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'TBA';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  };

  return (
    <section
      ref={sectionRef}
      id="upcoming-events"
      className="section-pad bg-true-black"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-caption text-blood-red tracking-[0.2em] text-xs uppercase">
              2026 Calendar
            </span>
            <h2 className="font-h2 text-pure-white mt-2">All Events</h2>
          </div>
          <p className="font-body-lg text-pure-white/50 max-w-md">
            Every session tells a story. Find your moment and secure your spot.
          </p>
        </div>

        {loading ? (
          <p className="font-caption text-pure-white/40 text-center py-12">Loading events...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {events.map((event) => {
              const status = statusConfig[event.status] || statusConfig['upcoming'];
              const image = event.flyer_image || 'event-dj-crowd-1.jpg';
              const ticketUrl = event.ticket_link || 'https://www.sounditent.com';
              return (
                <div
                  key={event.id}
                  className="event-card group relative bg-[#0d0d0d] border border-pure-white/10 rounded-sm overflow-hidden hover:border-blood-red/30 transition-all duration-500"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={image}
                      alt={event.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`inline-block px-2.5 py-1 text-[10px] font-caption uppercase tracking-wider border rounded-sm ${status.className}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-2 text-pure-white/50">
                      <span className="flex items-center gap-1 font-caption text-xs">
                        <Calendar size={12} />
                        {formatDate(event.date)}
                      </span>
                      <span className="flex items-center gap-1 font-caption text-xs">
                        <MapPin size={12} />
                        {event.city || 'TBA'}
                      </span>
                    </div>

                    <h3 className="font-h3 text-pure-white text-base group-hover:text-blood-red transition-colors duration-300 mb-2">
                      {event.title}
                    </h3>

                    <p className="font-caption text-pure-white/40 text-xs leading-relaxed mb-4">
                      {event.description || 'Details coming soon.'}
                    </p>

                    {event.status === 'upcoming' && (
                      <a
                        href={ticketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-caption text-xs text-blood-red hover:text-pure-white transition-colors duration-300"
                      >
                        Get Tickets
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {events.length === 0 && !loading && (
          <p className="font-caption text-pure-white/40 text-center py-12">No events scheduled yet.</p>
        )}
      </div>
    </section>
  );
}
