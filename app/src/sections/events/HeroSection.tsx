import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Overline
      tl.fromTo(
        overlineRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );

      // Headline - word reveal
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.04,
            ease: 'power4.out',
          },
          '-=0.2'
        );
      }

      // Subtext
      tl.fromTo(
        subtextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="experience-venue.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(5,5,5,0.7)' }} />

      {/* Red ambient atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(210,31,31,0.08) 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-[800px] mx-auto">
        <p
          ref={overlineRef}
          className="font-caption text-blood-red tracking-[0.3em] mb-6"
          style={{ opacity: 0 }}
        >
          EVENTS
        </p>

        <h1
          ref={headlineRef}
          className="font-h1 text-pure-white mb-6 uppercase"
          style={{ opacity: 0 }}
        >
          <span className="word inline-block" style={{ opacity: 0 }}>Every</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Session</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>is</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>a</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Story</span>
        </h1>

        <p
          ref={subtextRef}
          className="font-body-lg text-warm-white/70 max-w-[600px] mx-auto"
          style={{ opacity: 0 }}
        >
          Signature annual experiences and themed nights — each one crafted with emotion, culture, and unforgettable energy.
        </p>
      </div>
    </section>
  );
}
