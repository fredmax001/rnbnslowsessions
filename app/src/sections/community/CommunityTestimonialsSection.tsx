import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "RNB & Slow Sessions isn't just a party — it's where I go to feel something real. Every session reminds me why I fell in love with this music.",
    name: 'Session Regular',
    location: 'Shanghai',
  },
  {
    quote: "I've been to clubs all over Asia, but nothing compares to the energy of a Sessions night. The music, the people, the vibe — it's unmatched.",
    name: 'Music Lover',
    location: 'Beijing',
  },
  {
    quote: "The first time I walked into a Sessions event, I knew I'd found my people. It's not just about the music — it's about the connection.",
    name: 'Community Member',
    location: 'Shenzhen',
  },
  {
    quote: "Fred Max has created something truly special. A space where R&B isn't just played — it's felt, lived, and shared.",
    name: 'Event Collaborator',
    location: '',
  },
  {
    quote: "Every session feels like coming home. The slow jams, the red lights, the crowd — it's my favorite place in the world.",
    name: 'Loyal Attendee',
    location: 'Shanghai',
  },
  {
    quote: "I brought my partner to Lovers & Friends and it became our thing. Now we don't miss a single session.",
    name: 'Couple Regular',
    location: 'Beijing',
  },
];

export default function CommunityTestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.testimonial-card');

    gsap.fromTo(cards, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-true-black">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-caption text-blood-red mb-4">VOICES</p>
          <h2 className="font-h2 text-pure-white">What The Community Says</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card group relative bg-off-black border border-pure-white/[0.06] rounded-lg p-8 transition-all duration-400 hover:border-blood-red/20 hover:-translate-y-0.5"
            >
              {/* Quote mark */}
              <span
                className="absolute top-4 left-4 font-cinzel text-blood-red/10 select-none"
                style={{ fontSize: 60, lineHeight: 1 }}
              >
                &ldquo;
              </span>

              {/* Quote */}
              <p className="font-body text-warm-white/85 italic mb-6 relative z-10 pt-4">
                {t.quote}
              </p>

              {/* Divider */}
              <div
                className="mb-4"
                style={{ width: 30, height: 1, backgroundColor: 'rgba(210,31,31,0.3)' }}
              />

              {/* Attribution */}
              <p className="font-caption text-pure-white mb-1">{t.name}</p>
              {t.location && (
                <p className="font-mono text-warm-white/40">{t.location}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
