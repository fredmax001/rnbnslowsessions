import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutFounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      imageRef.current,
      { x: -50, opacity: 0 },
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
      textRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.15,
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
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-center">
        {/* Image Column */}
        <div ref={imageRef} style={{ opacity: 0 }}>
          <div className="relative overflow-hidden rounded-lg aspect-[4/5]">
            <img
              src="fred-max.JPG"
              alt="Fred Max - Founder"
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

        {/* Text Column */}
        <div ref={textRef} style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            FOUNDER
          </p>
          <h2 className="font-h1 text-pure-white mb-2">
            FRED MAX
          </h2>
          <p className="font-caption text-warm-white/60 tracking-wider mb-8">
            Visionary | Creative Director | Lead DJ
          </p>

          <div className="space-y-4 mb-8">
            <p className="font-body-lg text-warm-white/75">
              Fred Max is the founder of Sound It Entertainment Corporation and the driving force behind Sound It Events and RNB & Slow Sessions. With a strong background in music curation, DJ performance, and event production, he has built Sound It into a recognized cross-cultural nightlife platform in China.
            </p>
            <p className="font-body text-warm-white/60">
              He oversees brand strategy, partnerships, international bookings, creative direction, and overall execution. Known for blending African, R&B, and global sounds seamlessly, Fred Max has positioned Sound It as a bridge between cultures and a growing force in the entertainment space.
            </p>
            <p className="font-body text-warm-white/60">
              His long-term vision includes expanding into festivals, media, and global collaborations.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="h-[2px] w-12 bg-blood-red" />
            <span className="font-caption text-warm-white/40 text-sm">
              Sound It Entertainment Corporation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
