import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      leftRef.current,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      rightRef.current,
      { x: 40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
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
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
        {/* Left Column - Text */}
        <div ref={leftRef} className="order-2 lg:order-1" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            THE EXPERIENCE
          </p>
          <h2 className="font-h2 text-pure-white mb-6">
            A Night of Pure R&B Emotion
          </h2>
          <p className="font-body-lg text-warm-white/75 mb-4">
            RNB & Slow Sessions is a premium nightlife experience created to bring people together through timeless music, deep emotion, and soulful culture. Every session is curated to transport you back to the golden era of slow jams while embracing the energy of modern luxury nightlife.
          </p>
          <p className="font-body text-warm-white/60 italic mb-8">
            From the first note to the last dance, we create moments that linger long after the night ends.
          </p>
          <Link to="/story" className="btn-ghost">
            Discover Our Story &rarr;
          </Link>
        </div>

        {/* Right Column - Image */}
        <div ref={rightRef} className="order-1 lg:order-2" style={{ opacity: 0 }}>
          <div className="relative overflow-hidden rounded-lg aspect-[4/5]">
            <img
              src="event-dance-spin.jpg"
              alt="Crowd dancing at RNB & Slow Sessions"
              className="w-full h-full object-cover"
            />
            {/* Red gradient vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, transparent 40%, rgba(153,15,2,0.3) 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
