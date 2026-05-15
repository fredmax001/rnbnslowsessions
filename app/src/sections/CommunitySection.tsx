import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const testimonialRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    // Quote marks
    gsap.fromTo(
      quoteRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 0.15,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );

    // Testimonial
    gsap.fromTo(
      testimonialRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );

    // Newsletter
    gsap.fromTo(
      newsletterRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-true-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Part A - Testimonial */}
        <div className="relative text-center mb-20">
          {/* Quote Marks */}
          <div
            ref={quoteRef}
            className="absolute left-1/2 -translate-x-1/2 -top-8 sm:-top-12 font-cinzel text-blood-red leading-none select-none pointer-events-none"
            style={{ fontSize: 120, opacity: 0 }}
          >
            &ldquo;
          </div>

          {/* Testimonial */}
          <div ref={testimonialRef} className="relative z-10 max-w-[700px] mx-auto" style={{ opacity: 0 }}>
            <p className="font-body-lg text-pure-white/90 italic mb-6">
              &ldquo;RNB & Slow Sessions isn&rsquo;t just a party — it&rsquo;s where I go to feel something real. Every session reminds me why I fell in love with this music.&rdquo;
            </p>
            <p className="font-caption text-warm-white/50">
              &mdash; A Session Regular
            </p>
          </div>
        </div>

        {/* Part B - Newsletter */}
        <div
          ref={newsletterRef}
          className="max-w-[800px] mx-auto"
          style={{ opacity: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Text */}
            <div>
              <h3 className="font-h3 text-pure-white mb-3">
                Stay in The Loop
              </h3>
              <p className="font-body text-warm-white/60">
                Be the first to know about upcoming sessions, exclusive events, and behind-the-scenes moments.
              </p>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div className="text-center md:text-left">
                  <p className="font-body text-blood-red">
                    Thank you for subscribing!
                  </p>
                  <p className="font-mono text-warm-white/30 mt-1">
                    No spam. Only slow jams.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 bg-vinyl-gray border border-pure-white/10 text-pure-white px-5 py-3.5 font-body placeholder-warm-white/30 focus:border-blood-red focus:outline-none transition-colors"
                      required
                    />
                    <button type="submit" className="btn-primary whitespace-nowrap">
                      Subscribe
                    </button>
                  </div>
                  <p className="font-space-mono text-warm-white/30 text-xs">
                    No spam. Only slow jams.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
