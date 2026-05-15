import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collabs = [
  {
    name: 'DJ AKIO',
    role: 'DJ & Founder, Strictly Soul',
    image: 'dj-akio.jpg',
    desc: 'The anniversary that elevated everything. DJ Akio brought Strictly Soul\'s legendary energy to our biggest night.',
  },
  {
    name: 'MASTER WEN',
    role: 'Chinese Music Influencer',
    image: 'master-wen.jpg',
    desc: 'A prominent voice in China\'s music scene, Master Wen brought cultural depth and influence to the RNB & Slow Sessions experience.',
  },
  {
    name: 'STRICTLY SOUL',
    role: 'R&B Collective',
    image: 'collab-strictly-soul.jpg',
    desc: 'A collaboration built on shared passion for timeless R&B culture and premium musical experiences.',
  },
  {
    name: 'INTERNATIONAL DJS',
    role: 'Global Talent',
    image: 'experience-dj.jpg',
    desc: 'World-class DJs who\'ve graced our decks, each bringing their unique interpretation of the slow jam.',
  },
  {
    name: 'CREATIVES',
    role: 'Visual Artists',
    image: 'gallery-2.jpg',
    desc: 'Photographers, videographers, and visual artists who capture the magic of every session.',
  },
  {
    name: 'SOUND IT ENTERTAINMENT',
    role: 'Parent Brand',
    image: 'logo-main.png',
    desc: 'The foundation. Sound It Entertainment provides the infrastructure, vision, and support behind every session.',
  },
];

export default function StoryCollaborationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.collab-card');

    gsap.fromTo(cards, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="legacy" className="section-pad bg-off-black">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-caption text-blood-red mb-4">THE LEGACY</p>
          <h2 className="font-h2 text-pure-white mb-4">Two Years of Collaborations</h2>
          <p className="font-body text-warm-white/60 max-w-[600px] mx-auto">
            The artists, DJs, creatives, and partners who&apos;ve shaped our story
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collabs.map((c) => (
            <div
              key={c.name}
              className="collab-card group bg-off-black border border-pure-white/[0.06] rounded-lg overflow-hidden transition-all duration-400 hover:border-blood-red/30 hover:-translate-y-1 hover:shadow-card-hover"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'saturate(0.85) sepia(0.1)' }}
                />
                <div
                  className="absolute inset-0 bg-blood-red/0 group-hover:bg-blood-red/10 transition-colors duration-400"
                />
              </div>
              {/* Content */}
              <div className="p-6">
                <h3 className="font-h3 text-pure-white mb-1">{c.name}</h3>
                <p className="font-caption text-blood-red mb-3">{c.role}</p>
                <p className="font-body text-warm-white/60">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
