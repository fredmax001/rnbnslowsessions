import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutGroupSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      imageRef.current,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      textRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-true-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Group Photo */}
        <div ref={imageRef} className="relative overflow-hidden rounded-lg mb-10" style={{ opacity: 0 }}>
          <div className="aspect-[16/9] sm:aspect-[21/9]">
            <img
              src="event-wide-crowd.jpg"
              alt="Sound It Leadership Team"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 50%, rgba(5,5,5,0.4) 100%)',
            }}
          />
        </div>

        {/* Quote / Tagline */}
        <div ref={textRef} className="text-center max-w-[800px] mx-auto" style={{ opacity: 0 }}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-blood-red/50" />
            <span className="font-caption text-blood-red tracking-[0.2em]">TOGETHER</span>
            <div className="h-[1px] w-12 bg-blood-red/50" />
          </div>
          <h3 className="font-h2 text-pure-white mb-4">
            One Vision. One Sound.
          </h3>
          <p className="font-body-lg text-warm-white/70 italic">
            "Translating ideas into structured execution — building a bridge between cultures and a growing force in the entertainment space."
          </p>
        </div>
      </div>
    </section>
  );
}
