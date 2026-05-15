import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactHeroSection from '../sections/contact/ContactHeroSection';
import ContactFormInfo from '../sections/contact/ContactFormInfo';
import ContactInquiryTypes from '../sections/contact/ContactInquiryTypes';
import ContactVenuePartners from '../sections/contact/ContactVenuePartners';
import ContactNewsletter from '../sections/contact/ContactNewsletter';
import ContactCTA from '../sections/contact/ContactCTA';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  useEffect(() => {
    // Refresh ScrollTrigger after all sections mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      // Clean up only this page's ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <ContactHeroSection />
      <ContactFormInfo />
      <ContactInquiryTypes />
      <ContactVenuePartners />
      <ContactNewsletter />
      <ContactCTA />
    </div>
  );
}
