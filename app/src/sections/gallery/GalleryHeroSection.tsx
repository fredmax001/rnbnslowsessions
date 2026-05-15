import { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GalleryHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const playRef = useRef<HTMLSpanElement>(null);
  const [timecode, setTimecode] = useState('00:00:00:00');

  // VHS timecode counter
  useEffect(() => {
    const interval = setInterval(() => {
      const h = String(Math.floor(Math.random() * 24)).padStart(2, '0');
      const m = String(Math.floor(Math.random() * 60)).padStart(2, '0');
      const s = String(Math.floor(Math.random() * 60)).padStart(2, '0');
      const f = String(Math.floor(Math.random() * 30)).padStart(2, '0');
      setTimecode(`${h}:${m}:${s}:${f}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Headline reveal
    if (headlineRef.current) {
      const chars = headlineRef.current.querySelectorAll('.char');
      gsap.fromTo(
        chars,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.02,
          ease: 'power2.out',
          delay: 0.3,
        }
      );
    }

    // Subtext and overline fade in
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.fade-in'),
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.1,
      }
    );

    // VHS elements glitch in
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.vhs-element'),
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.3,
        stagger: 0.1,
        ease: 'steps(3)',
        delay: 0.6,
      }
    );
  }, { scope: sectionRef });

  const headlineText = 'Moments in Motion';

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(google-photos/1yr-anniversary-7th-09.jpg)' }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(5,5,5,0.75)' }} />

      {/* VHS scanlines */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
        }}
      />

      {/* VHS tracking line glitch */}
      <div
        className="absolute left-0 right-0 h-[2px] pointer-events-none z-[3] vhs-element"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(210,31,31,0.3), transparent)',
          top: '40%',
          animation: 'trackingGlitch 8s infinite',
          opacity: 0,
        }}
      />

      {/* PLAY indicator */}
      <span
        ref={playRef}
        className="vhs-element absolute top-6 left-6 font-mono text-blood-red z-[4]"
        style={{
          animation: 'playBlink 1s ease-in-out infinite',
          opacity: 0,
        }}
      >
        PLAY
      </span>

      {/* Timecode */}
      <span
        className="vhs-element absolute bottom-6 right-6 font-mono z-[4]"
        style={{ color: 'rgba(216,210,200,0.3)', opacity: 0 }}
      >
        {timecode}
      </span>

      {/* Content */}
      <div className="relative z-[5] text-center px-4 sm:px-6 lg:px-8 py-20">
        <p className="fade-in font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
          GALLERY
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
          className="fade-in font-body-lg max-w-[600px] mx-auto"
          style={{ color: 'rgba(216,210,200,0.7)', opacity: 0 }}
        >
          Visual memories from every session — captured with the soul of vintage film
        </p>
      </div>

      {/* Inline keyframes */}
      <style>{`
        @keyframes playBlink {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes trackingGlitch {
          0%, 90%, 100% { transform: translateY(-100px); opacity: 0; }
          92% { transform: translateY(0); opacity: 1; }
          94% { transform: translateY(50px); opacity: 0; }
          96% { transform: translateY(-30px); opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
