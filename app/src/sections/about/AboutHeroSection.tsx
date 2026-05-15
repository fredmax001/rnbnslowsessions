import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      overlineRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );

    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' },
      '-=0.3'
    );

    tl.fromTo(
      subtextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-true-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-off-black via-true-black to-true-black" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-[900px] mx-auto pt-32 pb-20">
        <p
          ref={overlineRef}
          className="font-caption text-blood-red tracking-[0.3em] mb-6"
          style={{ opacity: 0 }}
        >
          ABOUT US
        </p>

        <h1
          ref={headlineRef}
          className="font-hero-display text-pure-white mb-8"
          style={{ opacity: 0 }}
        >
          The People Behind<br className="hidden sm:block" /> The Movement
        </h1>

        <p
          ref={subtextRef}
          className="font-body-lg text-warm-white/80 max-w-[640px] mx-auto"
          style={{ opacity: 0 }}
        >
          RNB & Slow Sessions are powered by a dedicated leadership team committed to culture, quality, and long-term growth.
        </p>
      </div>
    </section>
  );
}
