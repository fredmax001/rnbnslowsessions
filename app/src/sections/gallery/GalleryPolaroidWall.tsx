import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PolaroidCard {
  src: string;
  caption: string;
  rotation: number;
}

const polaroids: PolaroidCard[] = [
  { src: 'google-photos/1-3-edition-01.jpg', caption: '1/3 Edition', rotation: -3 },
  { src: 'google-photos/10th-edition-ningbo-01.jpg', caption: 'Ningbo Session', rotation: 2 },
  { src: 'google-photos/1yr-anniversary-7th-01.jpg', caption: '1yr Anniversary', rotation: -2 },
  { src: 'google-photos/1-3-edition-07.jpg', caption: 'Slow Jamz Vibes', rotation: 4 },
  { src: 'google-photos/10th-edition-ningbo-08.jpg', caption: 'Crowd Energy', rotation: -1 },
  { src: 'google-photos/1yr-anniversary-7th-12.jpg', caption: 'Fashion & Soul', rotation: 3 },
];

export default function GalleryPolaroidWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    // Section header animation
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.section-header'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Polaroid cards fly in from random directions
    const cards = cardsRef.current.querySelectorAll('.polaroid-card');
    cards.forEach((card, i) => {
      const directions = [
        { x: -200, y: -100 },
        { x: 200, y: -80 },
        { x: -150, y: 100 },
        { x: 250, y: 50 },
        { x: -100, y: -150 },
        { x: 180, y: 120 },
      ];
      const dir = directions[i % directions.length];

      gsap.fromTo(
        card,
        { x: dir.x, y: dir.y, opacity: 0, rotation: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          rotation: polaroids[i].rotation,
          duration: 0.8,
          ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full section-pad overflow-hidden"
      style={{ backgroundColor: '#0F0F0F' }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-header font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
            BEHIND THE SCENES
          </p>
          <h2 className="section-header font-h2 text-pure-white" style={{ opacity: 0 }}>
            Polaroid Memories
          </h2>
        </div>

        {/* Polaroid Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 place-items-center"
        >
          {polaroids.map((item, i) => (
            <div
              key={i}
              className="polaroid-card relative cursor-pointer transition-all duration-400 ease-out hover:!rotate-0 hover:scale-105 hover:z-10 group"
              style={{
                backgroundColor: '#F5F5F0',
                padding: '16px 16px 48px 16px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                transform: `rotate(${item.rotation}deg)`,
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(210,31,31,0.3), 0 8px 25px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
              }}
            >
              {/* Image */}
              <div className="overflow-hidden" style={{ width: '100%', maxWidth: '320px' }}>
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-auto object-cover"
                  style={{
                    aspectRatio: '4/3',
                    filter: 'sepia(0.15) contrast(1.05)',
                  }}
                  loading="lazy"
                />
              </div>
              {/* Handwritten caption */}
              <p
                className="absolute bottom-3 left-0 right-0 text-center font-script"
                style={{ color: '#2A2A2A' }}
              >
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
