import { useRef, useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../../lib/api';

interface UpcomingEvent {
  id: number;
  title: string;
  date: string;
  venue: string;
  city: string;
  status: string;
  ticket_link: string;
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'upcoming') {
    return (
      <span className="inline-block font-caption text-[10px] px-3 py-1 bg-blood-red/20 text-blood-red">
        ON SALE
      </span>
    );
  }
  if (status === 'live') {
    return (
      <span className="inline-block font-caption text-[10px] px-3 py-1 bg-green-500/20 text-green-500">
        LIVE
      </span>
    );
  }
  return (
    <span className="inline-block font-caption text-[10px] px-3 py-1 bg-warm-white/[0.05] text-warm-white/30 line-through">
      PAST
    </span>
  );
}

function EventRow({ event, index }: { event: UpcomingEvent; index: number }) {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'TBA';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  };

  const ticketUrl = event.ticket_link || 'https://www.sounditent.com';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      }}
      className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 py-5 sm:py-6 transition-all duration-300 hover:bg-blood-red/[0.03] px-3 -mx-3 rounded cursor-default"
      style={{ borderBottom: '1px solid rgba(245, 245, 240, 0.06)' }}
    >
      {/* Date */}
      <div className="sm:w-[20%] flex-shrink-0">
        <span className="font-mono text-blood-red text-sm">{formatDate(event.date)}</span>
      </div>

      {/* Event Name */}
      <div className="sm:w-[35%] flex-shrink-0">
        <h4 className="font-h3 text-pure-white text-base sm:text-lg group-hover:translate-x-1 transition-transform duration-300">
          {event.title}
        </h4>
      </div>

      {/* Location */}
      <div className="sm:w-[20%] flex-shrink-0">
        <span className="font-body text-warm-white/60 text-sm">{event.city || 'TBA'}</span>
      </div>

      {/* Type Badge */}
      <div className="sm:w-[15%] flex-shrink-0">
        <StatusBadge status={event.status} />
      </div>

      {/* CTA */}
      <div className="sm:w-[10%] flex-shrink-0 flex justify-start sm:justify-end">
        {event.status === 'upcoming' ? (
          <a
            href={ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-caption text-[10px] text-pure-white bg-blood-red px-4 py-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-red-glow"
          >
            Get Tickets
            <ExternalLink size={10} />
          </a>
        ) : (
          <button
            disabled
            className="inline-flex items-center gap-1.5 font-caption text-[10px] text-warm-white/40 bg-pure-white/[0.04] px-4 py-2 cursor-not-allowed"
          >
            Get Tickets
            <ExternalLink size={10} />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function UpcomingEventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [events, setEvents] = useState<UpcomingEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEvents()
      .then((data) => { setEvents(data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section ref={sectionRef} className="bg-true-black section-pad" id="upcoming-events">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
          className="mb-10 lg:mb-14"
        >
          <p className="font-caption text-blood-red tracking-[0.3em] mb-4">UPCOMING</p>
          <h2 className="font-h2 text-pure-white">Next Sessions</h2>
        </motion.div>

        {loading ? (
          <p className="font-caption text-pure-white/40 text-center py-12">Loading events...</p>
        ) : (
          <div className="flex flex-col">
            {/* Header Row - Desktop only */}
            <div
              className="hidden sm:flex items-center gap-4 pb-4 mb-2"
              style={{ borderBottom: '1px solid rgba(245, 245, 240, 0.1)' }}
            >
              <span className="sm:w-[20%] font-caption text-warm-white/40 text-[10px]">DATE</span>
              <span className="sm:w-[35%] font-caption text-warm-white/40 text-[10px]">EVENT</span>
              <span className="sm:w-[20%] font-caption text-warm-white/40 text-[10px]">LOCATION</span>
              <span className="sm:w-[15%] font-caption text-warm-white/40 text-[10px]">STATUS</span>
              <span className="sm:w-[10%] font-caption text-warm-white/40 text-[10px] text-right">
                &nbsp;
              </span>
            </div>

            {/* Event Rows */}
            {events.length === 0 ? (
              <p className="font-caption text-pure-white/40 text-center py-12">No events scheduled yet.</p>
            ) : (
              events.map((event, index) => (
                <EventRow key={event.id} event={event} index={index} />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
