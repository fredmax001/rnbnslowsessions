import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StoryFounderSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const textCol = sectionRef.current.querySelector('.founder-text');
    const imgCol = sectionRef.current.querySelector('.founder-img');

    gsap.fromTo(textCol, { x: -40, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });

    gsap.fromTo(imgCol, { x: 40, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.8, delay: 0.1,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="founder" className="section-pad bg-true-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="founder-text order-2 lg:order-1">
            <p className="font-caption text-blood-red mb-4">THE FOUNDER</p>
            <h2 className="font-h2 text-pure-white mb-3">Fred Max</h2>
            <p className="font-caption text-warm-white/60 mb-6">
              Founder &amp; Creative Director — RNB &amp; Slow Sessions
            </p>
            <div
              className="mb-6"
              style={{ width: 60, height: 2, backgroundColor: '#D21F1F' }}
            />
            <p className="font-body text-warm-white/80 mb-4">
              Fred Max founded RNB &amp; Slow Sessions under Sound It Entertainment with a vision
              to create more than just another nightlife event. Drawing from a deep love for
              90&apos;s R&amp;B culture, classic slow jams, and the emotional power of music, Fred
              built an experience that resonates with anyone who&apos;s ever felt something real on
              a dance floor.
            </p>
            <p className="font-body text-warm-white/70 mb-6">
              Under his direction, the brand has grown from intimate local gatherings to a
              recognized name in premium R&amp;B nightlife, with expansion plans reaching across
              Asia. Every detail — from the music selection to the venue aesthetics — carries
              Fred&apos;s commitment to authenticity and emotional connection.
            </p>
            <blockquote className="font-body-lg italic text-warm-white/80 border-l-2 border-blood-red/30 pl-4 mb-4">
              &quot;I wanted to create the kind of night I always wished existed — where the music is
              slow, the vibes are real, and every moment feels like a scene from a classic R&amp;B
              video.&quot;
            </blockquote>
            <p className="font-script text-warm-white/50">— Fred Max</p>
          </div>

          {/* Image */}
          <div className="founder-img order-1 lg:order-2 relative overflow-hidden rounded-lg">
            <img
              src="founder-portrait.jpg"
              alt="Fred Max"
              className="w-full aspect-[3/4] object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(210,31,31,0.2) 0%, transparent 50%, rgba(5,5,5,0.2) 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
