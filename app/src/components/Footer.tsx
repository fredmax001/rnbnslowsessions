import { Link } from 'react-router-dom';
import { Instagram, Youtube, Music, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const quickLinks = [
  { to: '/story', label: 'Our Story' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/community', label: 'Community' },
  { to: '/contact', label: 'Contact' },
];

const eventLinks = [
  { to: '/events', label: 'Lovers & Friends' },
  { to: '/events', label: 'Anniversary Celebration' },
  { to: '/events', label: 'NYE Crossover Party' },
  { to: '/events', label: 'City Editions' },
];

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/rnbn_slowsessions', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com/@rnbn_slowsessions', label: 'YouTube' },
  { icon: Music, href: 'https://tiktok.com/@rnbn_slowsessions', label: 'TikTok' },
];

export default function Footer() {
  return (
    <footer className="bg-true-black" style={{ borderTop: '1px solid rgba(245, 245, 240, 0.06)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Logo + About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/">
              <img
                src="logo-main.png"
                alt="RNB & Slow Sessions"
                className="h-20 w-auto object-contain opacity-90 mb-4"
              />
            </Link>
            <p className="font-body text-warm-white/60 max-w-xs">
              A premium R&B nightlife experience curated for lovers of slow jams, soulful connection, and unforgettable moments.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-white/50 hover:text-blood-red hover:scale-[1.15] transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-h3 text-warm-white/70 mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-body text-warm-white/60 hover:text-blood-red transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Events */}
          <div>
            <h4 className="font-h3 text-warm-white/70 mb-4 text-sm">Signature Events</h4>
            <ul className="space-y-3">
              {eventLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-body text-warm-white/60 hover:text-blood-red transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-h3 text-warm-white/70 mb-4 text-sm">Contact</h4>
            <ul className="space-y-3 font-body text-warm-white/60">
              <li>Sound It Entertainment</li>
              <li>
                <a
                  href="mailto:rnbnslowsessions@gmail.com"
                  className="hover:text-blood-red transition-colors duration-200 inline-flex items-center gap-1"
                >
                  rnbnslowsessions@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+8619121317942"
                  className="hover:text-blood-red transition-colors duration-200 inline-flex items-center gap-1"
                >
                  +86 191 2131 7942
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/rnbn_slowsessions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blood-red transition-colors duration-200 inline-flex items-center gap-1"
                >
                  @rnbn_slowsessions
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
            <p className="font-body text-warm-white/40 mt-6 text-sm">
              All tickets available at{' '}
              <a
                href="https://www.sounditent.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blood-red hover:underline inline-flex items-center gap-1"
              >
                sounditent.com
                <ExternalLink size={10} />
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 pt-6 text-center"
          style={{ borderTop: '1px solid rgba(245, 245, 240, 0.04)' }}
        >
          <p className="font-space-mono text-warm-white/40 text-xs tracking-wider">
            &copy; 2025 RNB & Slow Sessions. A Sound It Entertainment Brand.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
