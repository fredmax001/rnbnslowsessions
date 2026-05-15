import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../../lib/api';

export default function TicketRedirectSection() {
  const [ticketUrl, setTicketUrl] = useState('https://www.sounditent.com');

  useEffect(() => {
    api.getActiveEvent()
      .then((event) => {
        if (event?.ticket_link) setTicketUrl(event.ticket_link);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="bg-[rgba(210,31,31,0.08)] py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center"
      >
        <ExternalLink size={20} className="text-blood-red flex-shrink-0" />
        <p className="font-body text-warm-white/70">
          All ticket purchases are handled through Sound It Entertainment's secure platform.
        </p>
        <a
          href={ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-caption text-blood-red hover:underline inline-flex items-center gap-1.5 flex-shrink-0"
        >
          Get tickets
          <ExternalLink size={12} />
        </a>
      </motion.div>
    </section>
  );
}
