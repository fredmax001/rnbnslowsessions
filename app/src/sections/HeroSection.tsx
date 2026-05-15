import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Video fade in
      if (videoRef.current) {
        gsap.fromTo(videoRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 });
      }

      // Overline
      tl.fromTo(
        overlineRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        0.3
      );

      // Headline - SplitText-like animation using words
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.08,
            ease: 'power4.out',
          },
          0.5
        );
      }

      // Subtext
      tl.fromTo(
        subtextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );

      // CTA Buttons
      if (ctaRef.current) {
        const buttons = ctaRef.current.children;
        tl.fromTo(
          buttons,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out' },
          '-=0.2'
        );
      }

      // Scroll indicator
      tl.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        2.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToEvents = () => {
    const el = document.getElementById('signature-sessions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden vhs-scanlines"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="event-dj-crowd-1.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0 }}
      >
        <source src="/hero-bg-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero z-[1]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-[900px] mx-auto">
        {/* Overline */}
        <p
          ref={overlineRef}
          className="font-caption text-warm-white/60 tracking-[0.3em] mb-6"
          style={{ opacity: 0 }}
        >
          SOUND IT ENTERTAINMENT PRESENTS
        </p>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-hero-display text-pure-white mb-8"
          style={{ opacity: 0 }}
        >
          <span className="word inline-block" style={{ opacity: 0 }}>Where</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Timeless</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Music</span>{' '}
          <br className="hidden sm:block" />
          <span className="word inline-block" style={{ opacity: 0 }}>Meets</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Timeless</span>{' '}
          <span className="word inline-block" style={{ opacity: 0 }}>Memories</span>
        </h1>

        {/* Subtext */}
        <p
          ref={subtextRef}
          className="font-body-lg text-warm-white/80 max-w-[560px] mx-auto mb-10"
          style={{ opacity: 0 }}
        >
          A premium R&B nightlife experience curated for lovers of slow jams, soulful connection, and unforgettable moments.
        </p>

        {/* CTA Row */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ opacity: 0 }}
        >
          <button onClick={scrollToEvents} className="btn-primary">
            Upcoming Events
          </button>
          <Link to="/gallery" className="btn-secondary">
            View Gallery
          </Link>
          <Link to="/community" className="btn-secondary">
            Join The Community
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-scroll-pulse"
        style={{ opacity: 0 }}
      >
        <ChevronDown size={24} className="text-warm-white/40" />
      </div>
    </section>
  );
}
