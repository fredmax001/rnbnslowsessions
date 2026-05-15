import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

interface EventCard {
  image: string;
  badge: string;
  badgeColor: string;
  badgeBg: string;
  accentColor: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  cta: string;
  ctaVariant: 'primary' | 'secondary';
  href: string;
}

const eventCards: EventCard[] = [
  {
    image: 'event-lovers-friends.jpg',
    badge: 'FEBRUARY',
    badgeColor: '#D21F1F',
    badgeBg: 'rgba(210,31,31,0.1)',
    accentColor: '#D21F1F',
    title: 'Lovers & Friends',
    subtitle: "Annual Valentine's Experience",
    description:
      'Our signature Valentine\'s event — an emotionally immersive night of romantic R&B, slow dances, and nostalgic energy. Hosted every February, Lovers & Friends welcomes couples, singles, and everyone who believes in the power of love songs. The entire venue transforms into a red-themed romantic sanctuary.',
    highlights: [
      'Red-themed venue transformation',
      'Curated slow jam setlist all night',
      'Special Valentine\'s cocktails & experiences',
      'Perfect for couples, singles & friend groups',
    ],
    cta: 'Get Tickets',
    ctaVariant: 'primary',
    href: 'https://www.sounditent.com',
  },
  {
    image: 'event-anniversary.jpg',
    badge: 'MAY',
    badgeColor: '#C4A265',
    badgeBg: 'rgba(196,162,101,0.1)',
    accentColor: '#C4A265',
    title: 'Anniversary Celebration',
    subtitle: 'Celebrating Our Journey',
    description:
      'Every May, we celebrate the growth of the RNB & Slow Sessions community. The Anniversary edition features special guest DJs, collaborations, themed experiences, and surprises that honor how far we\'ve come. It\'s our biggest night of the year.',
    highlights: [
      'Special guest DJ performances',
      'Collaborative sets and surprise appearances',
      'Community celebration and recognition',
      'Themed anniversary decor and experiences',
    ],
    cta: 'Get Tickets',
    ctaVariant: 'primary',
    href: 'https://www.sounditent.com',
  },
  {
    image: 'event-nye.jpg',
    badge: 'DECEMBER 31',
    badgeColor: '#D21F1F',
    badgeBg: 'rgba(210,31,31,0.1)',
    accentColor: '#D21F1F',
    title: 'NYE Crossover Party',
    subtitle: 'Countdown Into The New Year',
    description:
      'The most elegant way to crossover into the new year. Our NYE party combines premium nightlife energy with emotional R&B moments — a countdown experience like no other. Champagne, slow jams, and unforgettable midnight moments.',
    highlights: [
      'Premium countdown experience',
      'Champagne toast at midnight',
      'Curated NYE slow jam setlist',
      'Elegant dress code & upscale atmosphere',
    ],
    cta: 'Get Tickets',
    ctaVariant: 'primary',
    href: 'https://www.sounditent.com',
  },
  {
    image: 'event-city-edition.jpg',
    badge: 'YEAR-ROUND',
    badgeColor: '#D21F1F',
    badgeBg: 'rgba(210,31,31,0.1)',
    accentColor: '#D21F1F',
    title: 'City Editions',
    subtitle: 'Taking The Sessions Across China',
    description:
      'Ongoing editions hosted across different cities in China. Each City Edition maintains the core RNB & Slow Sessions identity while embracing the unique nightlife culture of its host city. From intimate venues to grand spaces, every city gets its own Sessions experience.',
    highlights: [
      'Multiple cities across China',
      'Local nightlife culture integration',
      'Same core Sessions identity',
      'Expanding to new locations regularly',
    ],
    cta: 'View City Schedule',
    ctaVariant: 'secondary',
    href: '#upcoming-events',
  },
];

function EventCardComponent({ card, index }: { card: EventCard; index: number }) {
  const isPrimary = card.ctaVariant === 'primary';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: index * 0.2,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      }}
      className="group bg-off-black border border-pure-white/[0.06] rounded-lg overflow-hidden transition-all duration-400 hover:border-blood-red/25 hover:-translate-y-1 hover:shadow-card-hover"
      style={{ borderLeft: `3px solid ${card.accentColor}` }}
    >
      <div className="flex flex-col lg:flex-row">
        {/* Image */}
        <div className="lg:w-[45%] aspect-[4/3] lg:aspect-auto overflow-hidden flex-shrink-0">
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105"
          />
        </div>

        {/* Text Content */}
        <div className="lg:w-[55%] p-6 lg:p-8 flex flex-col justify-center">
          {/* Badge */}
          <span
            className="inline-block self-start font-mono px-3 py-1.5 rounded mb-4"
            style={{ color: card.badgeColor, backgroundColor: card.badgeBg }}
          >
            {card.badge}
          </span>

          {/* Title */}
          <h3 className="font-h2 text-pure-white mb-2">{card.title}</h3>

          {/* Subtitle */}
          <p className="font-body text-warm-white/60 mb-4">{card.subtitle}</p>

          {/* Description */}
          <p className="font-body text-warm-white/70 mb-5 leading-relaxed">
            {card.description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 mb-6">
            {card.highlights.map((item) => (
              <li key={item} className="font-body text-warm-white/70 flex items-start gap-2">
                <span style={{ color: card.accentColor }} className="mt-1.5 flex-shrink-0 text-[8px]">
                  ●
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* CTA */}
          {isPrimary ? (
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-primary self-start"
              style={
                card.accentColor === '#C4A265'
                  ? { backgroundColor: '#C4A265', color: '#050505' }
                  : undefined
              }
            >
              {card.cta}
              <ExternalLink size={14} />
            </a>
          ) : (
            <a href={card.href} className="inline-flex items-center gap-2 btn-secondary self-start">
              {card.cta}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function SignatureSessionsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="bg-true-black section-pad" id="signature-sessions">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
          className="mb-12 lg:mb-16"
        >
          <p className="font-caption text-blood-red tracking-[0.3em] mb-4">SIGNATURE SESSIONS</p>
          <h2 className="font-h2 text-pure-white">Our Annual Experiences</h2>
        </motion.div>

        {/* Event Cards Grid */}
        <div className="flex flex-col gap-8">
          {eventCards.map((card, index) => (
            <EventCardComponent key={card.title} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
