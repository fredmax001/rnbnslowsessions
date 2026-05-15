import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: 'LIVE DJ SETS',
    description: "World-class DJs spinning the smoothest R&B and slow jams all night long. From classic 90's slow jams to modern R&B anthems, every set is a journey through emotion.",
    image: 'live-dj.JPG',
  },
  {
    title: 'EMOTIONAL CONNECTION',
    description: 'More than a party — it\'s a space where music creates bonds. Close your eyes, feel the bass, and connect with strangers who become friends through shared nostalgia.',
    image: 'emmotional-connection.jpg',
  },
  {
    title: 'PREMIUM ATMOSPHERE',
    description: 'Upscale venues with curated aesthetics — red velvet, ambient lighting, vintage decor, and a level of sophistication that elevates every moment.',
    image: 'premium-atmosphere.jpg',
  },
  {
    title: 'FASHION & CULTURE',
    description: 'A space where style meets soul. Our community brings their best — from vintage R&B inspired looks to modern luxury fashion. Every session is a runway.',
    image: 'fashion-culture.jpg',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);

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

    if (rowsRef.current) {
      const rows = rowsRef.current.querySelectorAll('.exp-row');
      rows.forEach((row) => {
        const imageCol = row.querySelector('.exp-image');
        const textCol = row.querySelector('.exp-text');
        const divider = row.querySelector('.exp-divider');

        const isEven = Array.from(rows).indexOf(row) % 2 === 0;

        gsap.fromTo(
          imageCol,
          { x: isEven ? -50 : 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 75%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          textCol,
          { x: isEven ? 50 : -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 75%',
              once: true,
            },
          }
        );

        if (divider) {
          gsap.fromTo(
            divider,
            { width: 0 },
            {
              width: 40,
              duration: 0.4,
              delay: 0.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 75%',
                once: true,
              },
            }
          );
        }
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-true-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            THE EXPERIENCE
          </p>
          <h2 className="font-h2 text-pure-white">
            What Awaits You
          </h2>
        </div>

        {/* Experience Rows */}
        <div ref={rowsRef} className="space-y-16 lg:space-y-24">
          {experiences.map((exp, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={exp.title}
                className={`exp-row grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
              >
                {/* Image */}
                <div
                  className={`exp-image overflow-hidden rounded-lg ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  style={{ opacity: 0 }}
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Text */}
                <div
                  className={`exp-text ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  style={{ opacity: 0 }}
                >
                  <h3 className="font-h3 text-pure-white mb-4">{exp.title}</h3>
                  <div
                    className="exp-divider h-[2px] bg-blood-red mb-4"
                    style={{ width: 0 }}
                  />
                  <p className="font-body-lg text-warm-white/70">
                    {exp.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
