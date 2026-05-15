import { useEffect, useRef, useState, useCallback } from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { api } from '../lib/api';

gsap.registerPlugin(ScrollTrigger);

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface ActiveEvent {
  id: number;
  title: string;
  date: string;
  venue: string;
  city: string;
  ticket_link: string;
}

function calculateTimeLeft(targetDate: string): TimeLeft | null {
  const difference = new Date(targetDate).getTime() - Date.now();
  if (difference <= 0) return null;
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function formatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}

function getMonthDay(dateStr: string): { month: string; day: string } {
  if (!dateStr) return { month: 'TBA', day: '--' };
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return { month: 'TBA', day: '--' };
  return {
    month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    day: d.getDate().toString().padStart(2, '0'),
  };
}

function getEventDateStr(dateStr: string): string {
  if (!dateStr) return 'TBA';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function CountdownBannerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [event, setEvent] = useState<ActiveEvent | null>(null);

  useEffect(() => {
    api.getActiveEvent().then((data) => setEvent(data)).catch(() => {});
  }, []);

  const targetDate = event?.date || '2026-05-30T20:00:00';

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() =>
    calculateTimeLeft(targetDate)
  );

  const tick = useCallback(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
  }, [targetDate]);

  useEffect(() => {
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [tick]);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.anim'),
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, []);

  if (!timeLeft) return null;

  const units = [
    { value: timeLeft.days, label: 'DAYS' },
    { value: timeLeft.hours, label: 'HRS' },
    { value: timeLeft.minutes, label: 'MIN' },
    { value: timeLeft.seconds, label: 'SEC' },
  ];

  const { month, day } = getMonthDay(event?.date || '');
  const eventTitle = event?.title || 'Next Session';
  const eventLocation = event?.city ? `${event.venue ? event.venue + ', ' : ''}${event.city}` : 'Shanghai';
  const ticketUrl = event?.ticket_link || 'https://www.sounditent.com';

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0d0d0d] border-y border-pure-white/5 overflow-hidden"
    >
      {/* Subtle red glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(210,31,31,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
          {/* Left: Event Info */}
          <div className="anim flex items-center gap-4 sm:gap-6" style={{ opacity: 0 }}>
            <div className="hidden sm:flex flex-col items-center justify-center w-16 h-16 bg-blood-red/10 border border-blood-red/20 rounded-sm">
              <span className="font-space-mono text-blood-red text-lg font-bold leading-none">{month}</span>
              <span className="font-space-mono text-pure-white text-xl font-bold leading-none">{day}</span>
            </div>
            <div>
              <span className="anim font-caption text-blood-red text-xs tracking-[0.2em] uppercase" style={{ opacity: 0 }}>
                Next Session
              </span>
              <h3 className="anim font-h3 text-pure-white mt-0.5" style={{ opacity: 0 }}>
                {eventTitle}
              </h3>
              <div className="anim flex items-center gap-3 mt-1 text-pure-white/40" style={{ opacity: 0 }}>
                <span className="flex items-center gap-1 font-caption text-xs">
                  <Calendar size={12} />
                  {getEventDateStr(event?.date || '')}
                </span>
                <span className="flex items-center gap-1 font-caption text-xs">
                  <MapPin size={12} />
                  {eventLocation}
                </span>
              </div>
            </div>
          </div>

          {/* Center: Countdown */}
          <div className="anim flex items-center gap-2 sm:gap-3" style={{ opacity: 0 }}>
            {units.map((unit, index) => (
              <div key={unit.label} className="flex items-center gap-2 sm:gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className="font-space-mono font-bold text-pure-white tabular-nums"
                    style={{
                      fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                      lineHeight: 1,
                      textShadow: '0 0 16px rgba(210,31,31,0.4)',
                    }}
                  >
                    {formatNumber(unit.value)}
                  </span>
                  <span className="font-caption text-[10px] text-warm-white/40 mt-1 tracking-[0.1em]">
                    {unit.label}
                  </span>
                </div>
                {index < units.length - 1 && (
                  <span
                    className="font-space-mono text-blood-red font-bold self-start mt-1"
                    style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1.25rem)' }}
                  >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Right: CTA */}
          <div className="anim" style={{ opacity: 0 }}>
            <a
              href={ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-blood-red text-pure-white font-caption px-5 py-2.5 hover:bg-blood-red/90 transition-all duration-300"
            >
              Get Tickets
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
