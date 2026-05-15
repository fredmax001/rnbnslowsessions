import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CommunityNewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const els = sectionRef.current.querySelectorAll('.news-anim');

    gsap.fromTo(els, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
    });
  }, { scope: sectionRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section ref={sectionRef} className="section-pad bg-true-black">
      <div className="max-w-[600px] mx-auto text-center px-4 sm:px-6">
        <h2 className="news-anim font-h2 text-pure-white mb-4" style={{ opacity: 0 }}>
          Stay in The Loop
        </h2>
        <p className="news-anim font-body text-warm-white/60 mb-8" style={{ opacity: 0 }}>
          Be the first to know about upcoming sessions, exclusive events, and behind-the-scenes
          moments. No spam — only slow jams.
        </p>

        {submitted ? (
          <div
            className="news-anim bg-off-black border border-blood-red/30 rounded-lg p-6"
            style={{ opacity: 0 }}
          >
            <p className="font-body-lg text-pure-white mb-2">You&apos;re in!</p>
            <p className="font-body text-warm-white/60">Welcome to the family.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="news-anim flex flex-col sm:flex-row gap-3" style={{ opacity: 0 }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 bg-vinyl-gray border border-pure-white/10 rounded-none px-4 py-3.5 text-pure-white placeholder:text-warm-white/40 font-body focus:outline-none focus:border-blood-red transition-colors"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        )}

        <p
          className="news-anim font-mono text-warm-white/30 mt-4"
          style={{ opacity: 0 }}
        >
          Join 5,000+ session lovers
        </p>
      </div>
    </section>
  );
}
