import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Overline and subtext fade in
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.fade-in'),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.1,
      }
    );

    // Headline word-by-word reveal
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.04,
          ease: 'power2.out',
          delay: 0.2,
        }
      );
    }
  }, { scope: sectionRef });

  const headlineWords = ["Let's", 'Connect'];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(experience-venue.jpg)' }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(5,5,5,0.8)' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 py-20">
        <p className="fade-in font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
          CONTACT
        </p>
        <h1
          ref={headlineRef}
          className="font-h1 text-pure-white mb-6"
        >
          {headlineWords.map((word, i) => (
            <span key={i} className="word inline-block mr-[0.3em]" style={{ opacity: 0 }}>
              {word}
            </span>
          ))}
        </h1>
        <p
          className="fade-in font-body-lg max-w-[600px] mx-auto"
          style={{ color: 'rgba(216,210,200,0.7)', opacity: 0 }}
        >
          Sponsorships, table reservations, collaborations, or just saying hello
        </p>
      </div>
    </section>
  );
}
