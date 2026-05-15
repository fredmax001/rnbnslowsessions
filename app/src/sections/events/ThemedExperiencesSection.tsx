import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface ThemedCard {
  image: string;
  title: string;
  dressCode: string;
  description: string;
}

const themedCards: ThemedCard[] = [
  {
    image: 'themed-all-white.jpg',
    title: 'All White Nights',
    dressCode: 'All White Attire',
    description:
      'An evening of pure elegance. Every guest dressed in white, the venue bathed in soft white and red lighting — a visual spectacle of unity and class.',
  },
  {
    image: 'themed-red-room.jpg',
    title: 'Red Room Editions',
    dressCode: 'Red & Black',
    description:
      'The entire venue transforms into a crimson sanctuary. Red lighting, red decor, red cocktails — an immersive red-themed experience from entrance to exit.',
  },
  {
    image: 'themed-slow-dance.jpg',
    title: 'Slow Dance Sessions',
    dressCode: 'Elegant Evening',
    description:
      'A night dedicated to the art of the slow dance. Dim lights, smooth jams, and the kind of intimacy that only slow music can create.',
  },
  {
    image: 'themed-vintage-love.jpg',
    title: 'Vintage Love Nights',
    dressCode: 'Vintage Glamour',
    description:
      'Step into a time capsule of romance. Vintage decor, love letter stations, Polaroid moments — a night that feels like an old love song come to life.',
  },
  {
    image: 'event-lovers-friends.jpg',
    title: 'Late Night Confessions',
    dressCode: 'All Black',
    description:
      'The lights go down, the music gets slower, and the confessions begin. An intimate late-night session for deep conversations and deeper connections.',
  },
  {
    image: 'gallery-4.jpg',
    title: "90's R&B Experience",
    dressCode: "90's Throwback",
    description:
      "Full 90's immersion — from the fashion to the music to the vibe. Come dressed in your finest 90's R&B inspired look and relive the golden era.",
  },
  {
    image: 'themed-candlelight.jpg',
    title: 'Candlelight Sessions',
    dressCode: 'Formal Attire',
    description:
      'Our most intimate experience. Hundreds of candles, acoustic R&B sets, and an atmosphere of pure emotional connection.',
  },
];

function ThemedCardComponent({ card, index }: { card: ThemedCard; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      }}
      className="flex-shrink-0 w-[280px] sm:w-[300px] group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
        {/* Dress Code Badge */}
        <span className="absolute top-3 left-3 z-10 font-caption px-2.5 py-1 bg-blood-red/20 text-pure-white text-[10px] rounded">
          {card.dressCode}
        </span>

        {/* Image */}
        <img
          src={card.image}
          alt={card.title}
          className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105"
          style={isHovered ? { animation: 'vhs-glitch 0.15s steps(3)' } : undefined}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-true-black/90 via-true-black/20 to-transparent" />

        {/* Title on image */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
          <h3 className="font-h3 text-pure-white text-base sm:text-lg">{card.title}</h3>
        </div>

        {/* Description panel on hover */}
        <div className="absolute inset-0 bg-true-black/85 flex items-center justify-center p-5 transition-opacity duration-300 opacity-0 group-hover:opacity-100 z-20">
          <p className="font-body text-pure-white/90 text-center text-sm leading-relaxed">
            {card.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ThemedExperiencesSection() {
  return (
    <section className="bg-off-black section-pad" id="themed-experiences">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
          className="mb-10 lg:mb-14"
        >
          <p className="font-caption text-blood-red tracking-[0.3em] mb-4">THEMED EXPERIENCES</p>
          <h2 className="font-h2 text-pure-white mb-4">Curated Nights, Unique Vibes</h2>
          <p className="font-body text-warm-white/60 max-w-[640px]">
            Each themed edition offers a unique concept, dress code, visual aesthetic, and storytelling experience
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-4 sm:px-6 lg:px-8 pb-4"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* Left spacer for alignment with max-width container */}
        <div className="flex-shrink-0 w-0 lg:w-[calc((100vw-1400px)/2)]" />
        {themedCards.map((card, index) => (
          <div key={card.title} className="snap-start">
            <ThemedCardComponent card={card} index={index} />
          </div>
        ))}
        {/* Right spacer */}
        <div className="flex-shrink-0 w-4 lg:w-[calc((100vw-1400px)/2)]" />
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
