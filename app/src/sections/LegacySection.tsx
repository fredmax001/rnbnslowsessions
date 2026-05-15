import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collaborations = [
  {
    image: 'dj-akio.jpg',
    name: 'DJ AKIO',
    description: 'Founder of Strictly Soul. The anniversary that changed everything.',
    rotation: -2,
  },
  {
    image: 'master-wen.jpg',
    name: 'MASTER WEN',
    description: 'Chinese music influencer and cultural bridge-builder bringing R&B soul to new audiences.',
    rotation: 0,
  },
  {
    image: 'community-1.jpg',
    name: 'THE COMMUNITY',
    description: "International DJs, hosts, creatives, and event partners who've joined the movement.",
    rotation: 2,
  },
];

export default function LegacySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    );

    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.polaroid-card');
      cards.forEach((card, i) => {
        const rotation = collaborations[i]?.rotation ?? 0;
        gsap.fromTo(
          card,
          { y: 40, opacity: 0, rotate: rotation * 1.5 },
          {
            y: 0,
            opacity: 1,
            rotate: rotation,
            duration: 0.8,
            delay: i * 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );

        // Floating animation once visible
        gsap.to(card, {
          y: '+=5',
          duration: 4 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.3,
        });
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-vinyl section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            THE LEGACY
          </p>
          <h2 className="font-h2 text-pure-white mb-4">
            Two Years of Unforgettable Moments
          </h2>
          <p className="font-body text-warm-white/60 max-w-xl mx-auto">
            Celebrating the artists, DJs, creatives, and partners who've shaped our journey
          </p>
        </div>

        {/* Polaroid Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-[1000px] mx-auto mb-12"
        >
          {collaborations.map((collab) => (
            <div
              key={collab.name}
              className="polaroid-card bg-pure-white p-3 pb-5 rounded-sm shadow-2xl cursor-pointer group transition-all duration-400 hover:rotate-0 hover:scale-[1.03] hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              style={{
                opacity: 0,
                transform: `rotate(${collab.rotation}deg)`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-4" style={{ filter: 'saturate(0.7)' }}>
                <img
                  src={collab.image}
                  alt={collab.name}
                  className="w-full h-full object-cover transition-all duration-400 group-hover:saturate-100"
                />
                {/* Red tint on hover */}
                <div className="absolute inset-0 bg-blood-red/0 group-hover:bg-blood-red/10 transition-colors duration-400" />
              </div>

              {/* Label */}
              <p className="font-caption text-off-black text-center text-xs tracking-widest">
                {collab.name}
              </p>
              <p className="font-body text-off-black/60 text-center text-xs mt-1">
                {collab.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/story" className="btn-ghost">
            Explore All Collaborations &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
