import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function CommunityHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(overlineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(
        headlineRef.current ? headlineRef.current.querySelectorAll('.char') : [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.04 },
        '-=0.3'
      )
      .fromTo(subtextRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4');
  }, { scope: sectionRef });

  const headlineText = 'More Than a Night Out';

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <img
        src="community-2.jpg"
        alt="Community"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(5,5,5,0.7)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-[800px] mx-auto py-32">
        <p ref={overlineRef} className="font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
          COMMUNITY
        </p>

        <h1 ref={headlineRef} className="font-h1 text-pure-white mb-6">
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
          A family built on slow jams, shared nostalgia, and real connection
        </p>
      </div>
    </section>
  );
}
