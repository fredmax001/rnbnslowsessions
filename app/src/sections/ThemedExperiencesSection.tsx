import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const themes = [
  { name: 'ALL WHITE NIGHTS', image: 'all-white.JPG', dressCode: 'All White Attire' },
  { name: 'RED ROOM EDITIONS', image: 'event-women-dance.jpg', dressCode: 'Red & Black' },
  { name: 'SLOW DANCE SESSIONS', image: 'event-embrace.jpg', dressCode: 'Elegant Evening' },
  { name: 'VINTAGE LOVE NIGHTS', image: 'event-crowd-sing.jpg', dressCode: 'Vintage Glamour' },
  { name: 'LATE NIGHT CONFESSIONS', image: 'event-starry-ceiling.jpg', dressCode: 'All Black' },
  { name: "90'S R&B EXPERIENCE", image: 'event-saxophone.jpg', dressCode: "90's Throwback" },
  { name: 'CANDLELIGHT SESSIONS', image: 'event-outdoor-lights.jpg', dressCode: 'Formal Attire' },
];

export default function ThemedExperiencesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );

    if (scrollRef.current) {
      const cards = scrollRef.current.querySelectorAll('.theme-card');
      gsap.fromTo(
        cards,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-off-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-10" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            THEMED EXPERIENCES
          </p>
          <h2 className="font-h2 text-pure-white mb-4">
            Curated Nights, Unique Vibes
          </h2>
          <p className="font-body text-warm-white/60 max-w-lg">
            Specially themed editions with unique concepts, dress codes, and storytelling
          </p>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {themes.map((theme) => (
            <div
              key={theme.name}
              className="theme-card flex-shrink-0 w-[280px] sm:w-[320px] snap-start group cursor-pointer relative overflow-hidden rounded-lg"
              style={{ opacity: 0 }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={theme.image}
                  alt={theme.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-true-black/90 via-true-black/30 to-transparent" />

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-caption text-blood-red mb-1">{theme.dressCode}</p>
                <h3 className="font-h3 text-pure-white text-sm sm:text-base">{theme.name}</h3>
              </div>

              {/* VHS Glitch on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150">
                <div
                  className="absolute inset-0 animate-vhs-glitch"
                  style={{
                    background: 'linear-gradient(45deg, rgba(255,0,0,0.1) 0%, transparent 50%, rgba(0,255,255,0.1) 100%)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex items-center gap-2 mt-4 text-warm-white/30">
          <div className="w-6 h-[1px] bg-warm-white/30" />
          <span className="font-caption text-xs">Scroll to explore</span>
          <div className="w-6 h-[1px] bg-warm-white/30" />
        </div>
      </div>
    </section>
  );
}
