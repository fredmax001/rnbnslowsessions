import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function GalleryFeaturedRecap() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // VHS frame draws in
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.vhs-border'),
      { opacity: 0, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Text fades in
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.recap-text'),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.3,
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
      className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden section-pad"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(google-photos/10th-edition-ningbo-05.jpg)' }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(5,5,5,0.65)' }} />

      {/* VHS Frame */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        <div className="vhs-border relative p-6 sm:p-10 md:p-16">
          {/* Corner brackets */}
          {/* Top-left */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: 'rgba(210,31,31,0.3)' }} />
          {/* Top-right */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: 'rgba(210,31,31,0.3)' }} />
          {/* Bottom-left */}
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: 'rgba(210,31,31,0.3)' }} />
          {/* Bottom-right */}
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: 'rgba(210,31,31,0.3)' }} />

          {/* Top bar */}
          <div className="absolute top-0 left-8 right-8 flex items-center justify-between py-2">
            <span className="font-mono text-[10px]" style={{ color: 'rgba(216,210,200,0.3)' }}>
              RNB & SLOW SESSIONS — EVENT RECAP
            </span>
          </div>

          {/* Bottom bar */}
          <div className="absolute bottom-0 left-8 right-8 flex items-center justify-between py-2">
            <span className="font-mono text-[10px]" style={{ color: 'rgba(216,210,200,0.3)' }}>
              PLAY &#9654;&nbsp;&nbsp;SP&nbsp;&nbsp;00:00:00
            </span>
          </div>

          {/* Center content */}
          <div className="text-center py-12 sm:py-16">
            <h2 className="recap-text font-h2 text-pure-white mb-6">
              The Sessions Through The Lens
            </h2>
            <p
              className="recap-text font-body-lg max-w-[600px] mx-auto mb-10"
              style={{ color: 'rgba(216,210,200,0.7)' }}
            >
              Every session tells a story. These are the moments that define us.
            </p>
            <button className="recap-text btn-secondary inline-flex items-center gap-3">
              <Play size={18} />
              Watch Recap Reel
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
