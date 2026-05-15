import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const stats = [
  { number: '2+', label: 'YEARS', desc: 'Of unforgettable sessions' },
  { number: '2', label: 'CITIES', desc: 'Shanghai & Ningbo' },
  { number: '1000+', label: 'MEMORIES', desc: 'Created on the dance floor' },
];

const images = [
  { src: 'community-1.jpg', rotation: -3, zIndex: 1, offsetX: 0, offsetY: 0 },
  { src: 'community-2.jpg', rotation: 2, zIndex: 2, offsetX: 0, offsetY: 30 },
  { src: 'gallery-6.jpg', rotation: -1, zIndex: 3, offsetX: 20, offsetY: 15 },
];

export default function CommunityCultureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const textCol = sectionRef.current.querySelector('.culture-text');
    const imgCol = sectionRef.current.querySelector('.culture-images');

    gsap.fromTo(textCol, { x: -40, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });

    // Count-up animation
    const hasAnimated = { current: false };
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        statRefs.current.forEach((el, i) => {
          if (!el) return;
          const finalNum = parseInt(stats[i].number);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: finalNum,
            duration: 1.5,
            delay: i * 0.15,
            ease: 'power2.out',
            onUpdate: () => {
              const suffix = stats[i].number.includes('+') ? '+' : '';
              el.textContent = Math.round(obj.val) + suffix;
            },
          });
        });
      },
    });

    // Images animation
    const imgEls = sectionRef.current.querySelectorAll('.culture-img');
    gsap.fromTo(imgEls, { scale: 0.9, opacity: 0 }, {
      scale: 1, opacity: 1, duration: 0.7, stagger: 0.2,
      scrollTrigger: { trigger: imgCol, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-off-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="culture-text">
            <p className="font-caption text-blood-red mb-4">THE CULTURE</p>
            <h2 className="font-h2 text-pure-white mb-6">
              What Makes Us Different
            </h2>
            <p className="font-body text-warm-white/80 mb-10">
              The RNB &amp; Slow Sessions community isn&apos;t defined by geography or demographics —
              it&apos;s defined by a shared love for music that moves you. Our crowd comes from every
              walk of life, united by the belief that the best nights are the ones where the music
              is slow and the connections are real.
            </p>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8">
              {stats.map((s, i) => (
                <div key={s.label} className="flex-1">
                  <span
                    ref={(el) => { statRefs.current[i] = el; }}
                    className="font-cinzel text-blood-red block mb-1"
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 3rem)',
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    0
                  </span>
                  <p className="font-caption text-warm-white mb-1">{s.label}</p>
                  <p className="font-body text-warm-white/60">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image collage */}
          <div className="culture-images relative h-[400px] sm:h-[500px]">
            {images.map((img, i) => (
              <div
                key={i}
                className="culture-img absolute"
                style={{
                  zIndex: img.zIndex,
                  transform: `rotate(${img.rotation}deg)`,
                  left: img.offsetX,
                  top: img.offsetY,
                  width: i === 2 ? '55%' : '65%',
                  maxWidth: 300,
                }}
              >
                <img
                  src={img.src}
                  alt="Community moment"
                  className="w-full aspect-square object-cover rounded-lg"
                  style={{
                    border: '8px solid #F5F5F0',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
