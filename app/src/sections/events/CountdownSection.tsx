import { useRef, useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import CountdownTimer from '../../components/CountdownTimer';
import { api } from '../../lib/api';

interface ActiveEvent {
  title: string;
  date: string;
  city: string;
  ticket_link: string;
}

export default function CountdownSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [event, setEvent] = useState<ActiveEvent | null>(null);

  useEffect(() => {
    api.getActiveEvent()
      .then((data) => setEvent(data))
      .catch(() => {});
  }, []);

  const title = event?.title || 'Next Session';
  const date = event?.date || '2026-05-30T20:00:00';
  const city = event?.city || 'Shanghai';
  const ticketUrl = event?.ticket_link || 'https://www.sounditent.com';

  const formatDate = (d: string) => {
    if (!d) return 'TBA';
    const dateObj = new Date(d);
    return isNaN(dateObj.getTime()) ? d : dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-vinyl section-pad overflow-hidden"
      id="countdown"
    >
      {/* Subtle red ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(210,31,31,0.06) 0%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
        }}
        className="relative z-10 max-w-[1400px] mx-auto text-center"
      >
        {/* Overline */}
        <p className="font-caption text-blood-red tracking-[0.3em] mb-4">NEXT SESSION</p>

        {/* Event Name */}
        <h2 className="font-h2 text-pure-white mb-8 sm:mb-10">{title}</h2>

        {/* Countdown Timer */}
        <div className="mb-8 sm:mb-10">
          <CountdownTimer targetDate={date} />
        </div>

        {/* Date */}
        <p className="font-body text-warm-white/60 mb-8">
          {formatDate(date)} &middot; {city}
        </p>

        {/* CTA */}
        <a
          href={ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 btn-primary text-base px-10 py-4"
        >
          Get Tickets
          <ExternalLink size={16} />
        </a>
      </motion.div>
    </section>
  );
}
