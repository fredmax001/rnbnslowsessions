import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import CountdownTimer from '../../components/CountdownTimer';
import { api } from '../../lib/api';

interface ActiveEvent {
  id: number;
  title: string;
  date: string;
  venue: string;
  city: string;
  status: string;
  flyer_image: string;
  description: string;
  ticket_link: string;
}

export default function EventsHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [event, setEvent] = useState<ActiveEvent | null>(null);
  const [, setLoading] = useState(true);

  useEffect(() => {
    api.getActiveEvent()
      .then((data) => { setEvent(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        '.event-hero-overline',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      )
        .fromTo(
          '.event-hero-title',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' },
          '-=0.3'
        )
        .fromTo(
          '.event-hero-meta',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          '.event-hero-countdown',
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '.event-hero-cta',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [event]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'TBA';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateStr: string) => {
    if (!dateStr) return '8:00 PM';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '8:00 PM';
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const fallbackHero = {
    title: 'RNB & Slow Sessions',
    description: 'Experience the finest R&B and slow jam sessions. Soulful music, unforgettable vibes, and the community that makes it all possible.',
    date: '',
    venue: 'Shanghai',
    ticket_link: 'https://www.sounditent.com',
    image: 'experience-venue.jpg',
  };

  const hero = event || fallbackHero;
  const bgImage = event?.flyer_image || 'experience-venue.jpg';

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] flex items-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(5,5,5,0.5), rgba(5,5,5,0.85)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Red ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(210,31,31,0.1) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Event Info */}
          <div>
            <span className="event-hero-overline inline-block font-caption text-blood-red tracking-[0.25em] text-xs uppercase mb-4" style={{ opacity: 0 }}>
              {event ? 'Upcoming Event' : 'Upcoming Sessions'}
            </span>

            <h1 className="event-hero-title font-h1 text-pure-white mb-6" style={{ opacity: 0 }}>
              {hero.title}
            </h1>

            <p className="event-hero-title font-body-lg text-warm-white/70 max-w-[480px] mb-8" style={{ opacity: 0 }}>
              {hero.description}
            </p>

            <div className="event-hero-meta flex flex-wrap gap-4 sm:gap-6 mb-10" style={{ opacity: 0 }}>
              <div className="flex items-center gap-2 text-pure-white/80">
                <Calendar size={16} className="text-blood-red" />
                <span className="font-caption text-sm">{formatDate(hero.date || '')}</span>
              </div>
              <div className="flex items-center gap-2 text-pure-white/80">
                <Clock size={16} className="text-blood-red" />
                <span className="font-caption text-sm">{formatTime(hero.date || '')}</span>
              </div>
              <div className="flex items-center gap-2 text-pure-white/80">
                <MapPin size={16} className="text-blood-red" />
                <span className="font-caption text-sm">{(hero as any).city || (hero as any).venue || 'Shanghai'}</span>
              </div>
            </div>

            <div className="event-hero-cta flex flex-col sm:flex-row gap-4" style={{ opacity: 0 }}>
              <a
                href={hero.ticket_link || 'https://www.sounditent.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-blood-red text-pure-white font-caption px-8 py-3.5 hover:bg-blood-red/90 transition-all duration-300"
              >
                {event ? 'Get Tickets' : 'Browse Events'}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#upcoming-events"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('upcoming-events')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 border border-pure-white/20 text-pure-white font-caption px-8 py-3.5 hover:border-pure-white/40 hover:bg-pure-white/5 transition-all duration-300"
              >
                View All Events
              </a>
            </div>
          </div>

          {/* Right: Countdown */}
          <div className="event-hero-countdown" style={{ opacity: 0 }}>
            <div className="bg-true-black/60 backdrop-blur-xl border border-pure-white/10 p-6 sm:p-8 rounded-sm">
              <p className="font-caption text-warm-white/50 text-xs tracking-[0.2em] uppercase text-center mb-6">
                {event ? 'Countdown to Event' : 'Stay Tuned'}
              </p>
              {event && event.date ? (
                <>
                  <CountdownTimer targetDate={event.date} />
                  <p className="font-caption text-warm-white/40 text-xs text-center mt-6">
                    Limited tickets available. Secure your spot.
                  </p>
                </>
              ) : (
                <p className="font-caption text-warm-white/40 text-sm text-center">
                  Next event details coming soon. Follow @rnbn_slowsessions for updates.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
