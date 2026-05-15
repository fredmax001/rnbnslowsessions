import { useState, useEffect, useRef, useCallback } from 'react';

interface CountdownTimerProps {
  targetDate: string;
  onExpire?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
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

export default function CountdownTimer({ targetDate, onExpire }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => calculateTimeLeft(targetDate));
  const prevSeconds = useRef<number | null>(null);
  const flipRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const tick = useCallback(() => {
    const newTimeLeft = calculateTimeLeft(targetDate);
    setTimeLeft(newTimeLeft);
    if (!newTimeLeft && onExpire) {
      onExpire();
    }
  }, [targetDate, onExpire]);

  useEffect(() => {
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [tick]);

  // Trigger flip animation on seconds change
  useEffect(() => {
    if (timeLeft && prevSeconds.current !== null && prevSeconds.current !== timeLeft.seconds) {
      // Flip the seconds digit
      const secEl = flipRefs.current[3];
      if (secEl) {
        secEl.style.animation = 'none';
        void secEl.offsetHeight; // trigger reflow
        secEl.style.animation = 'flipDigit 0.3s ease-out';
      }
      // Also flip minutes when seconds wrap to 0
      if (timeLeft.seconds === 0 && timeLeft.minutes !== prevSeconds.current) {
        const minEl = flipRefs.current[2];
        if (minEl) {
          minEl.style.animation = 'none';
          void minEl.offsetHeight;
          minEl.style.animation = 'flipDigit 0.3s ease-out';
        }
      }
    }
    prevSeconds.current = timeLeft?.seconds ?? null;
  }, [timeLeft]);

  if (!timeLeft) {
    return (
      <div className="flex items-center justify-center">
        <span
          className="font-space-mono font-bold text-pure-white tracking-wider"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', textShadow: '0 0 20px rgba(210,31,31,0.5)' }}
        >
          EVENT LIVE NOW
        </span>
      </div>
    );
  }

  const units: { value: number; label: string }[] = [
    { value: timeLeft.days, label: 'DAYS' },
    { value: timeLeft.hours, label: 'HOURS' },
    { value: timeLeft.minutes, label: 'MINUTES' },
    { value: timeLeft.seconds, label: 'SECONDS' },
  ];

  return (
    <>
      <style>{`
        @keyframes flipDigit {
          0% { transform: rotateX(0deg); }
          50% { transform: rotateX(90deg); opacity: 0.5; }
          100% { transform: rotateX(0deg); }
        }
      `}</style>
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex items-center gap-3 sm:gap-6">
            <div className="flex flex-col items-center">
              <span
                ref={(el) => { flipRefs.current[index] = el; }}
                className="font-space-mono font-bold text-pure-white tabular-nums inline-block"
                style={{
                  fontSize: 'clamp(3rem, 6vw, 5rem)',
                  lineHeight: 1,
                  textShadow: '0 0 24px rgba(210,31,31,0.5), 0 0 48px rgba(210,31,31,0.2)',
                  perspective: '400px',
                }}
              >
                {formatNumber(unit.value)}
              </span>
              <span className="font-caption text-warm-white/50 mt-2 sm:mt-3 tracking-[0.15em]">
                {unit.label}
              </span>
            </div>
            {index < units.length - 1 && (
              <span
                className="font-space-mono text-blood-red font-bold self-start mt-2"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
