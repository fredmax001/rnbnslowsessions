import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.cta-anim'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full section-pad bg-gradient-red-smoke overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto text-center relative z-10 px-4 sm:px-6">
        <h2 className="cta-anim font-h2 text-pure-white mb-4" style={{ opacity: 0 }}>
          Ready For The Next Session?
        </h2>
        <p
          className="cta-anim font-body max-w-[500px] mx-auto mb-10"
          style={{ color: 'rgba(216,210,200,0.7)', opacity: 0 }}
        >
          Every session is a story. Make yours unforgettable.
        </p>
        <div className="cta-anim flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <Link to="/events" className="btn-primary">
            View Events
          </Link>
          <Link to="/events" className="btn-primary inline-flex items-center gap-2">
            Get Tickets
          </Link>
        </div>
      </div>
    </section>
  );
}
