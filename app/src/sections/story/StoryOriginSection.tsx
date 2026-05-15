import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StoryOriginSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const img = sectionRef.current.querySelector('.origin-img');
    const text = sectionRef.current.querySelector('.origin-text');

    gsap.fromTo(img, { x: -50, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });

    gsap.fromTo(text, { x: 50, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.8, delay: 0.1,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-true-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="origin-img relative overflow-hidden rounded-lg">
            <img
              src="founder-portrait.jpg"
              alt="Founder silhouette"
              className="w-full aspect-[3/4] object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(210,31,31,0.15) 0%, transparent 50%, rgba(5,5,5,0.2) 100%)',
              }}
            />
          </div>

          {/* Text */}
          <div className="origin-text">
            <p className="font-caption text-blood-red mb-4">THE BEGINNING</p>
            <h2 className="font-h2 text-pure-white mb-6">
              It Started With a Love for R&amp;B
            </h2>
            <p className="font-body-lg text-warm-white/80 mb-4">
              RNB &amp; Slow Sessions was founded on March 31, 2024, under the original name
              &quot;RNB &amp; Slow Jamz.&quot; What began as a passion project rooted in timeless
              R&amp;B culture quickly grew into something far greater — a community of music
              lovers, dreamers, and night owls who believe that the best moments happen when
              the music slows down.
            </p>
            <p className="font-body text-warm-white/70 mb-6">
              Founded by Fred Max under the Sound It Entertainment umbrella, the brand was
              built on a simple belief: that R&amp;B has the power to bring people together, to
              make strangers feel like family, and to turn an ordinary night into an
              unforgettable memory.
            </p>
            <p className="font-script text-warm-white/40 mb-8">
              Where words fail, music speaks.
            </p>
            <a href="#founder" className="btn-ghost inline-block py-3 px-6 border border-pure-white/20 hover:border-blood-red">
              Meet the Founder
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
