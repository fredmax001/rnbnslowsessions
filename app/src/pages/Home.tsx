import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../sections/HeroSection';
import CountdownBannerSection from '../sections/CountdownBannerSection';
import BrandIntroSection from '../sections/BrandIntroSection';
import StoryPreviewSection from '../sections/StoryPreviewSection';
import SignatureSessionsSection from '../sections/SignatureSessionsSection';
import ThemedExperiencesSection from '../sections/ThemedExperiencesSection';
import ExperienceSection from '../sections/ExperienceSection';
import LegacySection from '../sections/LegacySection';
import GallerySection from '../sections/GallerySection';
import AsiaSection from '../sections/AsiaSection';
import CommunitySection from '../sections/CommunitySection';
import ReviewsSection from '../sections/reviews/ReviewsSection';
import Marquee from '../components/Marquee';

gsap.registerPlugin(ScrollTrigger);

function FooterCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.anim'),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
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
    <section ref={sectionRef} className="relative py-20 sm:py-28 bg-gradient-red-smoke overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <p className="anim font-script-lg text-warm-white/50 mb-4" style={{ opacity: 0 }}>
          Ready to feel something real?
        </p>
        <h2 className="anim font-h1 text-pure-white mb-6 max-w-[700px] mx-auto" style={{ opacity: 0 }}>
          Join The Next Session
        </h2>
        <p className="anim font-body-lg text-warm-white/80 max-w-[500px] mx-auto mb-10" style={{ opacity: 0 }}>
          Be part of the movement. Experience the music, the culture, and the community.
        </p>
        <div className="anim flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <a
            href="https://www.sounditent.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Get Tickets
          </a>
          <Link to="/contact" className="btn-secondary">
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <HeroSection />
      <Marquee />
      <CountdownBannerSection />
      <BrandIntroSection />
      <StoryPreviewSection />
      <SignatureSessionsSection />
      <ThemedExperiencesSection />
      <ExperienceSection />
      <LegacySection />
      <GallerySection />
      <AsiaSection />
      <CommunitySection />
      <ReviewsSection />
      <FooterCTA />
    </div>
  );
}
