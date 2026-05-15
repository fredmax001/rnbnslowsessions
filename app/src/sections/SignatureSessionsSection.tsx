import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    name: 'LOVERS & FRIENDS',
    month: 'February',
    image: 'lover-friends.jpg',
    accent: '#D21F1F',
    description: 'Our annual Valentine\'s experience — romantic, nostalgic, and emotionally immersive. A night for couples, singles, and everyone who loves R&B.',
  },
  {
    name: 'ANNIVERSARY CELEBRATION',
    month: 'May',
    image: 'anniversary.jpg',
    accent: '#C4A265',
    description: 'Celebrating the growth of our community every May. Special guests, iconic DJs, and unforgettable themed experiences.',
  },
  {
    name: 'NYE CROSSOVER PARTY',
    month: 'December',
    image: 'event-wide-crowd.jpg',
    accent: '#D21F1F',
    description: 'Countdown into the new year with elegance, emotion, and the smoothest crossover celebration in nightlife.',
  },
  {
    name: 'CITY EDITIONS',
    month: 'Year-round',
    image: 'city-edition.JPG',
    accent: '#D21F1F',
    description: 'Taking the Sessions across China — each city embraces the core identity while adding its own local flavor.',
  },
];

export default function SignatureSessionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    );

    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.event-card');
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      id="signature-sessions"
      ref={sectionRef}
      className="bg-true-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            SIGNATURE SESSIONS
          </p>
          <h2 className="font-h2 text-pure-white mb-4">
            Our Annual Experiences
          </h2>
          <p className="font-body text-warm-white/60 max-w-lg">
            Five iconic events that define the RNB & Slow Sessions calendar
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {events.map((event) => (
            <div
              key={event.name}
              className="event-card card-hover group cursor-pointer"
              style={{ opacity: 0 }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 60%)',
                  }}
                />
                {/* Month Tag */}
                <span
                  className="absolute top-4 left-4 font-space-mono"
                  style={{ color: event.accent }}
                >
                  {event.month}
                </span>
                {/* Event Name */}
                <h3 className="font-h3 text-pure-white absolute bottom-4 left-4 right-4 text-base sm:text-lg">
                  {event.name}
                </h3>
              </div>

              {/* Description */}
              <div className="p-4 sm:p-6 bg-off-black">
                <p className="font-body text-warm-white/70 mb-4 line-clamp-3">
                  {event.description}
                </p>
                <Link
                  to="/events"
                  className="font-caption text-blood-red hover:underline"
                >
                  Learn More &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
