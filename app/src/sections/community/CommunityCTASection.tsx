import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CommunityCTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const els = sectionRef.current.querySelectorAll('.cta-anim');

    gsap.fromTo(els, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-gradient-red-smoke overflow-hidden">
      <div className="max-w-[800px] mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="cta-anim font-h2 text-pure-white mb-4" style={{ opacity: 0 }}>
          Share Your Story
        </h2>
        <p className="cta-anim font-body-lg text-warm-white/70 mb-10" style={{ opacity: 0 }}>
          Come feel what everyone is talking about.
        </p>
        <div className="cta-anim flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <Link to="/events" className="btn-primary">
            View Events
          </Link>
          <Link to="/events" className="btn-primary">
            Get Tickets
          </Link>
        </div>
      </div>
    </section>
  );
}
