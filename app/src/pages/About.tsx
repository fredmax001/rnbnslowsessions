import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutHeroSection from '../sections/about/AboutHeroSection';
import AboutFounderSection from '../sections/about/AboutFounderSection';
import AboutTeamSection from '../sections/about/AboutTeamSection';
import AboutGroupSection from '../sections/about/AboutGroupSection';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <AboutHeroSection />
      <AboutFounderSection />
      <AboutTeamSection />
      <AboutGroupSection />
    </div>
  );
}
