import { useRef } from 'react';
import { Instagram, Music, MessageCircle, BookOpen } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const platforms = [
  {
    name: 'Instagram',
    handle: '@rnbslowsessions',
    desc: 'Behind-the-scenes moments, event previews, and community features',
    icon: Instagram,
    href: 'https://instagram.com',
  },
  {
    name: 'TikTok',
    handle: '@rnbslowsessions',
    desc: 'Session highlights, slow jam clips, and viral moments',
    icon: Music,
    href: 'https://tiktok.com',
  },
  {
    name: 'WeChat',
    handle: 'RNB & Slow Sessions',
    desc: 'Event updates, exclusive content, and community chat',
    icon: MessageCircle,
    href: '#',
  },
  {
    name: 'RED (Xiaohongshu)',
    handle: 'RNB\u6162\u6447\u8282\u62cd',
    desc: 'Lifestyle content, fashion features, and session recaps',
    icon: BookOpen,
    href: 'https://xiaohongshu.com',
  },
];

export default function CommunitySocialSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.social-card');

    gsap.fromTo(cards, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.6, stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-true-black">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-caption text-blood-red mb-4">FOLLOW US</p>
          <h2 className="font-h2 text-pure-white">Stay Connected</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[900px] mx-auto">
          {platforms.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card group bg-off-black border border-pure-white/[0.06] rounded-lg p-6 sm:p-8 transition-all duration-400 hover:border-blood-red/30 hover:-translate-y-0.5"
            >
              <p.icon className="w-10 h-10 text-pure-white mb-4 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-h3 text-pure-white mb-1">{p.name}</h3>
              <p className="font-body text-warm-white/60 mb-4">{p.desc}</p>
              <span className="font-caption text-blood-red flex items-center gap-1">
                Follow &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
