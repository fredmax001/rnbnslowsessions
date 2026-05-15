import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const venues = [
  'SHANGHAI VENUE',
  'BEIJING VENUE',
  'SHENZHEN VENUE',
  'SOUND IT ENTERTAINMENT',
];

export default function ContactVenuePartners() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Section header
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

    // Venue cards stagger
    const cards = sectionRef.current.querySelectorAll('.venue-card');
    gsap.fromTo(
      cards,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current.querySelector('.venues-grid'),
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full section-pad bg-true-black"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="section-header font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
            VENUES & PARTNERS
          </p>
          <h2 className="section-header font-h2 text-pure-white" style={{ opacity: 0 }}>
            Where The Magic Happens
          </h2>
        </div>

        {/* Venue Grid */}
        <div className="venues-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue, i) => (
            <div
              key={i}
              className="venue-card p-8 rounded-lg text-center transition-all duration-300 cursor-default"
              style={{
                backgroundColor: '#0F0F0F',
                border: '1px solid rgba(245,245,240,0.04)',
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(210,31,31,0.2)';
                el.querySelector('h3')!.style.color = '#F5F5F0';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(245,245,240,0.04)';
                el.querySelector('h3')!.style.color = 'rgba(216,210,200,0.4)';
              }}
            >
              <h3
                className="font-h3 transition-colors duration-300"
                style={{ color: 'rgba(216,210,200,0.4)' }}
              >
                {venue}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
