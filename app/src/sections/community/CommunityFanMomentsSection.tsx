import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const moments = [
  { src: 'gallery-1.jpg', caption: 'Red Light Session' },
  { src: 'gallery-3.jpg', caption: 'Lovers & Friends Night' },
  { src: 'community-1.jpg', caption: 'Squad Goals' },
  { src: 'community-2.jpg', caption: 'Slow Dance Moment' },
  { src: 'event-lovers-friends.jpg', caption: 'Valentine\'s Special' },
  { src: 'themed-slow-dance.jpg', caption: 'Last Dance' },
];

export default function CommunityFanMomentsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('.moment-item');

    gsap.fromTo(items, { x: 50, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.6, stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-off-black">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-caption text-blood-red mb-4">FAN MOMENTS</p>
          <h2 className="font-h2 text-pure-white">Your Sessions Stories</h2>
        </div>

        {/* Horizontal scrolling gallery */}
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin">
          {moments.map((m, i) => {
            const rotations = [-2, 1, -1.5, 2.5, -0.5, 1.5];
            return (
              <div
                key={i}
                className="moment-item group flex-shrink-0 snap-start"
                style={{ width: 300 }}
              >
                <div
                  className="relative transition-transform duration-400 group-hover:scale-[1.02]"
                  style={{ transform: `rotate(${rotations[i]}deg)` }}
                >
                  {/* Polaroid card */}
                  <div
                    className="bg-pure-white rounded-sm overflow-hidden"
                    style={{
                      padding: 12,
                      boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
                    }}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={m.src}
                        alt={m.caption}
                        className="w-full aspect-square object-cover"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-true-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="text-center">
                          <p className="font-caption text-pure-white mb-1">{m.caption}</p>
                          <p className="font-mono text-warm-white/70">@rnbn_slowsessions</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com/rnbn_slowsessions"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-block"
          >
            Share Your Moment &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
