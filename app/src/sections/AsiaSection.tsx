import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AsiaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Background slow zoom
    gsap.fromTo(
      bgRef.current,
      { scale: 1 },
      {
        scale: 1.05,
        duration: 20,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      }
    );

    // Content fade in
    if (contentRef.current) {
      const children = contentRef.current.querySelectorAll('.anim-item');
      gsap.fromTo(
        children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative section-pad overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          ref={bgRef}
          className="absolute inset-0 scale-100"
          style={{ transformOrigin: 'center center' }}
        >
          <img
            src="experience-crowd.jpg"
            alt="Crowd at RNB & Slow Sessions"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-true-black/75" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div ref={contentRef} className="text-center">
          <p className="anim-item font-caption text-blood-red tracking-[0.2em] mb-4" style={{ opacity: 0 }}>
            THE COMMUNITY
          </p>
          <h2 className="anim-item font-h1 text-pure-white mb-6" style={{ opacity: 0 }}>
            Two Cities, One Vibe
          </h2>
          <p className="anim-item font-body-lg text-warm-white/80 max-w-[640px] mx-auto mb-10" style={{ opacity: 0 }}>
            From Shanghai to Ningbo, RNB & Slow Sessions brings the same soulful energy to every floor.
            Each city adds its own flavor, but the music — and the community — stays true.
          </p>

          {/* Script Accent */}
          <p className="anim-item font-script-lg text-warm-white/50 mb-8" style={{ opacity: 0 }}>
            The future is slow. The future is soulful.
          </p>

          {/* CTA */}
          <Link to="/community" className="anim-item btn-primary inline-block" style={{ opacity: 0 }}>
            Join The Movement &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
