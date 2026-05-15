import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CommunityHeroSection from '../sections/community/CommunityHeroSection';
import CommunityTestimonialsSection from '../sections/community/CommunityTestimonialsSection';
import CommunityCultureSection from '../sections/community/CommunityCultureSection';
import CommunitySocialSection from '../sections/community/CommunitySocialSection';
import CommunityFanMomentsSection from '../sections/community/CommunityFanMomentsSection';
import CommunityNewsletterSection from '../sections/community/CommunityNewsletterSection';
import CommunityCTASection from '../sections/community/CommunityCTASection';

gsap.registerPlugin(ScrollTrigger);

export default function Community() {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <CommunityHeroSection />
      <CommunityTestimonialsSection />
      <CommunityCultureSection />
      <CommunitySocialSection />
      <CommunityFanMomentsSection />
      <CommunityNewsletterSection />
      <CommunityCTASection />
    </div>
  );
}
