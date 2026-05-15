import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Diamond, Calendar, Handshake, Mic } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface InquiryCard {
  icon: typeof Diamond;
  title: string;
  description: string;
  cta: string;
}

const inquiryCards: InquiryCard[] = [
  {
    icon: Diamond,
    title: 'SPONSORSHIPS',
    description:
      'Partner with RNB & Slow Sessions. Align your brand with premium R&B nightlife and reach an engaged, culturally-connected audience.',
    cta: 'Inquire Now',
  },
  {
    icon: Calendar,
    title: 'TABLE RESERVATIONS',
    description:
      'Secure premium table service for you and your guests. Experience Sessions in VIP style with dedicated service and the best views.',
    cta: 'Reserve a Table',
  },
  {
    icon: Handshake,
    title: 'COLLABORATIONS',
    description:
      'Artists, DJs, hosts, creatives, and brands — let\'s create something unforgettable together. We\'re always open to meaningful partnerships.',
    cta: 'Partner With Us',
  },
  {
    icon: Mic,
    title: 'BOOKING REQUESTS',
    description:
      'Want RNB & Slow Sessions at your venue or event? Submit a booking request and let\'s discuss how we can bring the experience to you.',
    cta: 'Submit Request',
  },
];

export default function ContactInquiryTypes() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Section header
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.section-header'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Cards stagger in
    const cards = sectionRef.current.querySelectorAll('.inquiry-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current.querySelector('.cards-grid'),
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full section-pad"
      style={{ backgroundColor: '#0F0F0F' }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="section-header font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
            INQUIRIES
          </p>
          <h2 className="section-header font-h2 text-pure-white" style={{ opacity: 0 }}>
            How Can We Help?
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {inquiryCards.map((card, i) => (
            <div
              key={i}
              className="inquiry-card group p-8 rounded-lg transition-all duration-400 ease-out"
              style={{
                backgroundColor: '#0F0F0F',
                border: '1px solid rgba(245,245,240,0.06)',
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(210,31,31,0.25)';
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = '0 8px 40px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(245,245,240,0.06)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              {/* Icon */}
              <card.icon
                size={36}
                className="text-blood-red mb-4"
                strokeWidth={1.5}
              />

              {/* Title */}
              <h3 className="font-h3 text-pure-white mb-3" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.3rem)' }}>
                {card.title}
              </h3>

              {/* Description */}
              <p
                className="font-body mb-6"
                style={{ color: 'rgba(216,210,200,0.6)' }}
              >
                {card.description}
              </p>

              {/* CTA */}
              <span
                className="font-caption text-blood-red cursor-pointer inline-flex items-center gap-1 group-hover:underline"
              >
                {card.cta}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
