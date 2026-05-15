import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    date: 'MAR 31, 2024',
    title: 'RNB & Slow Jamz Launches',
    desc: 'The first edition. A room full of strangers who would soon become family. The vision was simple — create a space where slow jams ruled the night.',
    side: 'left' as const,
  },
  {
    date: 'MID 2024',
    title: 'The Community Grows',
    desc: 'Word spread. The crowd got bigger. The energy got deeper. Every session felt more like a reunion than a party.',
    side: 'right' as const,
  },
  {
    date: 'LATE 2024',
    title: 'City Expansion Begins',
    desc: 'Taking the Sessions beyond our home city. Each new location brought its own flavor while keeping the soul intact.',
    side: 'left' as const,
  },
  {
    date: 'FEB 2025',
    title: 'Lovers & Friends',
    desc: 'Our first Valentine\'s edition. The room was electric with romance — couples, singles, and everyone who believes in love through music.',
    side: 'right' as const,
  },
  {
    date: 'MAY 2025',
    title: 'First Anniversary',
    desc: 'A landmark moment. Featuring DJ Akio, founder of Strictly Soul, the anniversary edition proved that RNB & Slow Jamz had become a movement.',
    side: 'left' as const,
  },
  {
    date: 'POST-ANNIVERSARY',
    title: 'The Evolution',
    desc: 'After the anniversary, the brand evolved. \'RNB & Slow Jamz\' became \'RNB & Slow Sessions\' — a name that reflected growth, maturity, and a refined vision for the future.',
    side: 'right' as const,
  },
  {
    date: 'PRESENT',
    title: 'The Movement Continues',
    desc: 'Now a recognized name in premium R&B nightlife, RNB & Slow Sessions continues to expand across China and beyond — staying true to the culture while reaching for new heights.',
    side: 'left' as const,
  },
];

export default function StoryTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !wrapperRef.current || !lineRef.current) return;

    const cards = gsap.utils.toArray<HTMLElement>('.timeline-card');
    const nodes = gsap.utils.toArray<HTMLElement>('.timeline-node');

    const ctx = gsap.context(() => {
      // Pin the timeline section and drive scroll progress
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200vh',
        pin: wrapperRef.current,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          // Draw vertical line
          gsap.set(lineRef.current, { scaleY: progress, transformOrigin: 'top center' });
          // Activate nodes based on progress
          nodes.forEach((node, i) => {
            const nodeProgress = (i + 1) / nodes.length;
            if (progress >= nodeProgress - 0.1) {
              gsap.to(node, { scale: 1, opacity: 1, duration: 0.3 });
            } else {
              gsap.to(node, { scale: 0, opacity: 0, duration: 0.3 });
            }
          });
          // Fade in cards
          cards.forEach((card, i) => {
            const cardProgress = (i + 0.5) / cards.length;
            if (progress >= cardProgress - 0.08) {
              gsap.to(card, { opacity: 1, x: 0, duration: 0.3 });
            } else {
              const side = milestones[i].side;
              gsap.to(card, { opacity: 0, x: side === 'left' ? -30 : 30, duration: 0.3 });
            }
          });
        },
      });

      // Set initial states
      gsap.set(lineRef.current, { scaleY: 0, transformOrigin: 'top center' });
      nodes.forEach((node) => gsap.set(node, { scale: 0, opacity: 0 }));
      cards.forEach((card, i) => {
        const side = milestones[i].side;
        gsap.set(card, { opacity: 0, x: side === 'left' ? -30 : 30 });
      });

      return () => { st.kill(); };
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative bg-off-black">
      {/* Wrapper that gets pinned */}
      <div ref={wrapperRef} className="min-h-[100dvh] section-pad flex flex-col items-center justify-center">
        {/* Section header */}
        <div className="text-center mb-12 relative z-10">
          <p className="font-caption text-blood-red mb-4">THE TIMELINE</p>
          <h2 className="font-h2 text-pure-white">From Slow Jamz to Sessions</h2>
        </div>

        {/* Timeline container */}
        <div className="relative max-w-[1000px] w-full mx-auto">
          {/* Vertical line (track) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-blood-red/15" />

          {/* Animated vertical line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-blood-red/60"
          />

          {/* Milestones */}
          <div className="relative space-y-12 sm:space-y-16">
            {milestones.map((m, i) => (
              <div
                key={m.date}
                className={`relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-16 items-center ${
                  i === milestones.length - 1 ? '' : ''
                }`}
              >
                {/* Left card */}
                {m.side === 'left' ? (
                  <>
                    <div className="timeline-card text-right sm:pr-8">
                      <TimelineCardContent m={m} />
                    </div>
                    <div className="hidden sm:flex items-center justify-start relative">
                      <div className="timeline-node absolute left-0 -translate-x-1/2 w-4 h-4 rounded-full bg-blood-red border border-pure-white" />
                      <div className="w-10 h-[1px] bg-blood-red/30 ml-2" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="hidden sm:flex items-center justify-end relative">
                      <div className="w-10 h-[1px] bg-blood-red/30 mr-2" />
                      <div className="timeline-node absolute right-0 translate-x-1/2 w-4 h-4 rounded-full bg-blood-red border border-pure-white" />
                    </div>
                    <div className="timeline-card text-left sm:pl-8">
                      <TimelineCardContent m={m} />
                    </div>
                  </>
                )}

                {/* Mobile node indicator */}
                <div className="sm:hidden absolute left-1/2 -translate-x-1/2 top-0 -mt-2">
                  <div className="timeline-node w-3 h-3 rounded-full bg-blood-red border border-pure-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCardContent({ m }: { m: typeof milestones[0] }) {
  return (
    <div
      className="inline-block bg-off-black border border-pure-white/[0.06] rounded-lg p-6 sm:p-8 max-w-[420px]"
    >
      <p className="font-mono text-blood-red mb-2">{m.date}</p>
      <h3 className="font-h3 text-pure-white mb-3">{m.title}</h3>
      <p className="font-body text-warm-white/70">{m.desc}</p>
    </div>
  );
}
