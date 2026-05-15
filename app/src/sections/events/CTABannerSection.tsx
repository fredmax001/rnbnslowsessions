import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../../lib/api';

export default function CTABannerSection() {
  const [ticketUrl, setTicketUrl] = useState('https://www.sounditent.com');

  useEffect(() => {
    api.getActiveEvent()
      .then((event) => {
        if (event?.ticket_link) setTicketUrl(event.ticket_link);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="bg-gradient-red-smoke section-pad">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
        }}
        className="max-w-[1400px] mx-auto text-center"
      >
        <h2 className="font-h2 text-pure-white mb-4">Don't Miss The Next Session</h2>
        <p className="font-body text-warm-white/70 mb-8 max-w-[480px] mx-auto">
          Every session sells out. Secure your spot early.
        </p>
        <a
          href={ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 btn-primary text-base px-10 py-4"
        >
          Get Your Tickets
          <ExternalLink size={16} />
        </a>
      </motion.div>
    </section>
  );
}
