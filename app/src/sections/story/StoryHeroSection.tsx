import { useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function StoryHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  /* Ken Burns background */
  useEffect(() => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      scale: 1.08,
      duration: 15,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    });
  }, []);

  /* Text entrance */
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(overlineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(
        headlineRef.current ? headlineRef.current.querySelectorAll('.char') : [],
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.025 },
        '-=0.3'
      )
      .fromTo(subtextRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
      .fromTo(scrollIndicatorRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.2');
  }, { scope: sectionRef });

  const headlineText = 'Every Great Night Has a Beginning';

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with Ken Burns */}
      <img
        ref={imgRef}
        src="story-hero.jpg"
        alt="Our Story"
        className="absolute inset-0 w-full h-full object-cover scale-100"
        style={{ willChange: 'transform' }}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(5,5,5,0.65)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-[900px] mx-auto py-32">
        <p ref={overlineRef} className="font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
          OUR STORY
        </p>

        <h1
          ref={headlineRef}
          className="font-h1 text-pure-white mb-6"
        >
          {headlineText.split('').map((char, i) => (
            <span key={i} className="char inline-block" style={{ opacity: 0 }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <p
          ref={subtextRef}
          className="font-body-lg text-warm-white/70 max-w-[600px] mx-auto"
          style={{ opacity: 0 }}
        >
          From a vision to a movement — the journey of RNB &amp; Slow Sessions
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        style={{ opacity: 0 }}
      >
        <ChevronDown className="w-6 h-6 text-pure-white animate-scroll-pulse" />
      </div>
    </section>
  );
}
