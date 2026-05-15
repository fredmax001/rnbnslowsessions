import { useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Film grain animation - change background position every 100ms
    const interval = setInterval(() => {
      if (grainRef.current) {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        grainRef.current.style.backgroundPosition = `${x}% ${y}%`;
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-[100dvh]">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 pb-16 lg:pb-0">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Film Grain Overlay */}
      <div
        ref={grainRef}
        className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* VHS Scanline Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[9998] opacity-[0.02]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
        }}
      />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
}
