import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactNewsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Logo animation
    gsap.fromTo(
      sectionRef.current.querySelector('.logo-anim'),
      { opacity: 0, scale: 0.8 },
      {
        opacity: 0.8,
        scale: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Text fade in
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.text-anim'),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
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
      className="relative w-full section-pad"
      style={{ backgroundColor: '#0F0F0F' }}
    >
      <div className="max-w-[700px] mx-auto text-center px-4 sm:px-6">
        {/* Patch Logo */}
        <div className="logo-anim mb-6" style={{ opacity: 0 }}>
          <img
            src="logo-patch.jpg"
            alt="RNB & Slow Sessions"
            className="w-[120px] h-auto mx-auto"
            style={{ opacity: 0.8 }}
          />
        </div>

        {/* Headline */}
        <h2 className="text-anim font-h2 text-pure-white mb-4" style={{ opacity: 0 }}>
          Never Miss a Session
        </h2>

        {/* Subtext */}
        <p
          className="text-anim font-body max-w-[560px] mx-auto mb-10"
          style={{ color: 'rgba(216,210,200,0.6)', opacity: 0 }}
        >
          Get event announcements, exclusive previews, and behind-the-scenes content delivered to your inbox. No spam — only slow jams and good vibes.
        </p>

        {/* Newsletter Form */}
        {!subscribed ? (
          <form
            onSubmit={handleSubmit}
            className="text-anim flex flex-col sm:flex-row items-center gap-3 max-w-[500px] mx-auto"
            style={{ opacity: 0 }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 w-full px-5 py-4 rounded bg-vinyl-gray text-pure-white font-body placeholder:text-warm-white/30 outline-none transition-all duration-300"
              style={{ border: '1px solid rgba(245,245,240,0.08)' }}
              onFocus={(e) => {
                (e.target as HTMLInputElement).style.borderColor = '#D21F1F';
                (e.target as HTMLInputElement).style.boxShadow = '0 0 0 2px rgba(210,31,31,0.15)';
              }}
              onBlur={(e) => {
                (e.target as HTMLInputElement).style.borderColor = 'rgba(245,245,240,0.08)';
                (e.target as HTMLInputElement).style.boxShadow = 'none';
              }}
            />
            <button type="submit" className="btn-primary w-full sm:w-auto whitespace-nowrap">
              Subscribe
            </button>
          </form>
        ) : (
          <p className="text-anim font-body-lg text-pure-white" style={{ opacity: 0 }}>
            You&apos;re subscribed! Welcome to the family.
          </p>
        )}

        {/* Social Row */}
        <div
          className="text-anim flex items-center justify-center gap-8 mt-10"
          style={{ opacity: 0 }}
        >
          {['Instagram', 'TikTok', 'WeChat'].map((social, i) => (
            <a
              key={social}
              href={i === 0 ? 'https://instagram.com/rnbn_slowsessions' : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="font-caption hover:text-blood-red transition-colors duration-200"
              style={{ color: 'rgba(216,210,200,0.4)' }}
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
