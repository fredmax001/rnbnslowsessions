import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  { date: 'MAR 2024', label: 'RNB & Slow Jamz Launches', active: false },
  { date: 'MAY 2025', label: 'First Anniversary with DJ Akio', active: false },
  { date: 'PRESENT', label: 'RNB & Slow Sessions', active: true },
];

export default function StoryPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    // Headline word reveal
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }

    // Timeline nodes stagger
    if (timelineRef.current) {
      const nodes = timelineRef.current.querySelectorAll('.timeline-node');
      gsap.fromTo(
        nodes,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }

    // Connecting line draw
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );

    // Script accent
    gsap.fromTo(
      scriptRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
        delay: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-red-smoke section-pad"
    >
      <div className="max-w-[1400px] mx-auto text-center">
        {/* Overline */}
        <p className="font-caption text-pure-white/60 tracking-[0.2em] mb-4">
          OUR STORY
        </p>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-h1 text-pure-white max-w-[800px] mx-auto mb-12"
        >
          <span className="word inline-block" style={{ opacity: 0 }}>Born</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>From</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>The</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Music.</span>{' '}
          <br className="hidden sm:block" />
          <span className="word inline-block" style={{ opacity: 0 }}>Evolved</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>By</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>The</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Culture.</span>
        </h2>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-[700px] mx-auto mb-10">
          {/* Connecting line */}
          <div className="absolute top-[5px] left-0 right-0 h-[2px] bg-pure-white/20" />
          <div
            ref={lineRef}
            className="absolute top-[5px] left-0 right-0 h-[2px] bg-blood-red origin-left"
            style={{ transform: 'scaleX(0)' }}
          />

          {/* Nodes */}
          <div className="flex justify-between items-start relative z-10">
            {timelineData.map((node) => (
              <div key={node.date} className="timeline-node flex flex-col items-center" style={{ opacity: 0 }}>
                {/* Date */}
                <p className="font-space-mono text-blood-red mb-3">{node.date}</p>
                {/* Circle */}
                <div
                  className={`w-3 h-3 rounded-full border border-pure-white mb-3 ${
                    node.active ? 'bg-blood-red shadow-red-glow' : 'bg-off-black'
                  }`}
                />
                {/* Label */}
                <p className="font-body text-pure-white/80 max-w-[120px]">{node.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Script Accent */}
        <p
          ref={scriptRef}
          className="font-script-lg text-warm-white/50 mb-8"
          style={{ opacity: 0 }}
        >
          Two years. One evolution.
        </p>

        {/* CTA */}
        <Link to="/story" className="btn-ghost inline-block">
          Read The Full Story &rarr;
        </Link>
      </div>
    </section>
  );
}
