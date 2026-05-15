import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StoryEvolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const els = sectionRef.current.querySelectorAll('.evo-anim');

    gsap.fromTo(els, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="section-pad bg-gradient-red-smoke overflow-hidden"
    >
      <div className="max-w-[800px] mx-auto text-center px-4 sm:px-6 lg:px-8">
        <p className="evo-anim font-caption text-pure-white/60 mb-6" style={{ opacity: 0 }}>
          THE EVOLUTION
        </p>

        <p
          className="evo-anim font-cinzel text-warm-white/40 mb-4 tracking-[0.2em]"
          style={{
            opacity: 0,
            fontSize: 'clamp(1.2rem, 3vw, 2rem)',
            textDecoration: 'line-through',
            textDecorationColor: '#D21F1F',
          }}
        >
          RNB &amp; SLOW JAMZ
        </p>

        <div className="evo-anim mb-6" style={{ opacity: 0 }}>
          <span
            className="inline-block text-blood-red animate-float"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            &#8595;
          </span>
        </div>

        <h2
          className="evo-anim font-cinzel text-pure-white mb-8 tracking-[0.15em]"
          style={{
            opacity: 0,
            fontSize: 'clamp(1.5rem, 4vw, 2.8rem)',
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          RNB &amp; SLOW SESSIONS
        </h2>

        <p
          className="evo-anim font-body-lg text-warm-white/80 mb-8 max-w-[700px] mx-auto"
          style={{ opacity: 0 }}
        >
          The transition from &quot;Jamz&quot; to &quot;Sessions&quot; wasn&apos;t just a name change — it was a
          statement of evolution. The anniversary edition with DJ Akio showed us that we had
          outgrown our original identity. We weren&apos;t just playing slow jams anymore — we were
          curating experiences. We were building sessions. Sessions of connection, of nostalgia, of
          culture, and of community. The new name carries everything we were and everything
          we&apos;re becoming.
        </p>

        <p className="evo-anim font-script-lg text-warm-white/50" style={{ opacity: 0 }}>
          We grew into our name.
        </p>
      </div>
    </section>
  );
}
