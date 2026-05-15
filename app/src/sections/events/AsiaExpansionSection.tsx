import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cities = ['Shanghai', 'Ningbo'];

export default function AsiaExpansionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const citiesRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'center center',
          toggleActions: 'play none none none',
        },
      });

      // Text content fade in
      if (contentRef.current) {
        const children = contentRef.current.children;
        tl.fromTo(
          children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
        );
      }

      // Cities stagger
      if (citiesRef.current) {
        const cityItems = citiesRef.current.children;
        tl.fromTo(
          cityItems,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
          '-=0.6'
        );
      }

      // Script text
      tl.fromTo(
        scriptRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      );

      // Parallax on background image
      gsap.to(sectionRef.current?.querySelector('.bg-image') as Element, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden section-pad"
      id="asia-expansion"
    >
      {/* Background Image */}
      <img
        src="event-asia-vision.jpg"
        alt=""
        className="bg-image absolute inset-0 w-full h-[120%] object-cover -top-[10%]"
      />

      {/* Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(5,5,5,0.8)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto text-center">
        {/* Text Content */}
        <div ref={contentRef} className="mb-10">
          <p
            className="font-caption text-blood-red tracking-[0.3em] mb-4"
            style={{ opacity: 0 }}
          >
            OUR CITIES
          </p>
          <h2
            className="font-h1 text-pure-white mb-6 uppercase"
            style={{ opacity: 0 }}
          >
            Where We Are
          </h2>
          <p
            className="font-body-lg text-warm-white/80 max-w-[640px] mx-auto"
            style={{ opacity: 0 }}
          >
            RNB & Slow Sessions is rooted in Shanghai with events in Ningbo.
            Each city brings its own energy to the sessions.
          </p>
        </div>

        {/* City List */}
        <div
          ref={citiesRef}
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 mb-10"
        >
          {cities.map((city, index) => (
            <span key={city} className="flex items-center gap-2">
              <span className="font-h3 text-pure-white/60 text-sm sm:text-base">{city.toUpperCase()}</span>
              {index < cities.length - 1 && (
                <span className="text-pure-white/30 text-xs">·</span>
              )}
            </span>
          ))}
        </div>

        {/* Script */}
        <p
          ref={scriptRef}
          className="font-script-lg text-warm-white/40"
          style={{ opacity: 0 }}
        >
          The future is slow.
        </p>
      </div>
    </section>
  );
}
