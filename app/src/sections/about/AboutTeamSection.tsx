import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TeamMember {
  name: string;
  role: string;
  specialties: string;
  bio: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'JAYEL BELFORD',
    role: 'Co-Founder & Finance Manager',
    specialties: 'Operations | Financial Strategy | Structural Growth',
    bio: 'Jayel Belford plays a key leadership role in the company\'s stability and scalability. As Co-Founder and Finance Manager, he oversees budgeting, financial planning, compliance, and event cost management. His structured financial oversight ensures sustainability, smart expansion, and responsible growth. Jayel is instrumental in maintaining clear operational systems and long-term profitability while supporting the creative vision of the brand. Together with the founder, he helps translate ideas into structured execution.',
    image: 'jayel-belford.jpg',
  },
  {
    name: 'THEMBI',
    role: 'Manager',
    specialties: 'Event Coordination | Logistics | Team Management',
    bio: 'Thembi manages the operational flow of Sound It Events and RNB & Slow Sessions. From vendor coordination to team scheduling and event-day supervision, she ensures that every event runs smoothly. Her attention to detail, communication skills, and hands-on coordination allow the brand to deliver high-quality experiences consistently. She bridges communication between performers, venues, and internal teams, making sure every production element aligns.',
    image: 'thembi.JPG',
  },
  {
    name: 'LYNIQUE',
    role: 'Official Host',
    specialties: 'Brand Voice | Audience Engagement | Stage Presence',
    bio: 'Lynique serves as the official host and energy curator of Sound It events. She brings charisma, professionalism, and audience connection to every stage. Her role extends beyond hosting — she strengthens brand personality, keeps audiences engaged, and ensures each event maintains a dynamic and memorable atmosphere. She represents the voice and energy of the Sound It community.',
    image: 'lynique.jpg',
  },
];

export default function AboutTeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    );

    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.team-card');
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-off-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            SOUND IT LEADERSHIP TEAM
          </p>
          <h2 className="font-h2 text-pure-white mb-4">
            The Minds Behind The Magic
          </h2>
          <p className="font-body text-warm-white/60 max-w-xl mx-auto">
            A dedicated team committed to culture, quality, and long-term growth
          </p>
        </div>

        {/* Team Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
        >
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="team-card group"
              style={{ opacity: 0 }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-lg aspect-[4/5] mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 50%)',
                  }}
                />
                {/* Name on image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-h3 text-pure-white text-lg sm:text-xl">
                    {member.name}
                  </h3>
                  <p className="font-caption text-blood-red text-sm mt-1">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="px-1">
                <p className="font-caption text-warm-white/50 text-xs tracking-wider mb-3">
                  {member.specialties}
                </p>
                <p className="font-body text-warm-white/70 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
