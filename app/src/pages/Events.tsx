import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EventsHeroSection from '../sections/events/EventsHeroSection';
import EventsGridSection from '../sections/events/EventsGridSection';
import ReviewsSection from '../sections/reviews/ReviewsSection';
import CTABannerSection from '../sections/events/CTABannerSection';

gsap.registerPlugin(ScrollTrigger);

export default function Events() {
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <EventsHeroSection />
      <EventsGridSection />
      <ReviewsSection />
      <CTABannerSection />
    </div>
  );
}
