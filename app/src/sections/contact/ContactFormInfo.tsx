import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Instagram, ExternalLink, Music, CheckCircle, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const inquiryOptions = [
  'Select inquiry type',
  'Sponsorship Inquiry',
  'Table Reservation',
  'Collaboration / Partnership',
  'Booking Request',
  'General Inquiry',
];

interface ContactInfoItem {
  label: string;
  value: string;
  href?: string;
  icon: typeof Mail;
  external?: boolean;
}

const contactInfo: ContactInfoItem[] = [
  {
    label: 'EMAIL',
    value: 'rnbnslowsessions@gmail.com',
    href: 'mailto:rnbnslowsessions@gmail.com',
    icon: Mail,
  },
  {
    label: 'SOCIAL',
    value: '@rnbn_slowsessions',
    href: 'https://instagram.com/rnbn_slowsessions',
    icon: Instagram,
    external: true,
  },
  {
    label: 'PHONE',
    value: '+86 191 2131 7942',
    href: 'tel:+8619121317942',
    icon: Phone,
  },
  {
    label: 'PARENT BRAND',
    value: 'Sound It Entertainment',
    href: 'https://www.sounditent.com',
    icon: Music,
    external: true,
  },
  {
    label: 'TICKETS',
    value: 'sounditent.com',
    href: 'https://www.sounditent.com',
    icon: ExternalLink,
    external: true,
  },
];

export default function ContactFormInfo() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiry: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend only - no backend
    setSubmitted(true);
  };

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Form slides in from left
    gsap.fromTo(
      sectionRef.current.querySelector('.form-col'),
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Info slides in from right
    gsap.fromTo(
      sectionRef.current.querySelector('.info-col'),
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.1,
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
    <section
      ref={sectionRef}
      className="relative w-full section-pad bg-true-black"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left - Form */}
          <div className="form-col lg:col-span-3" style={{ opacity: 0 }}>
            <h3 className="font-h3 text-pure-white mb-8">Send Us a Message</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle size={48} className="text-blood-red mb-4" />
                <p className="font-body-lg text-pure-white">
                  Message sent. We'll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded bg-vinyl-gray text-pure-white font-body placeholder:text-warm-white/30 outline-none transition-all duration-300"
                    style={{
                      border: '1px solid rgba(245,245,240,0.08)',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLInputElement).style.borderColor = '#D21F1F';
                      (e.target as HTMLInputElement).style.boxShadow = '0 0 0 2px rgba(210,31,31,0.15)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(245,245,240,0.08)';
                      (e.target as HTMLInputElement).style.boxShadow = 'none';
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded bg-vinyl-gray text-pure-white font-body placeholder:text-warm-white/30 outline-none transition-all duration-300"
                    style={{
                      border: '1px solid rgba(245,245,240,0.08)',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLInputElement).style.borderColor = '#D21F1F';
                      (e.target as HTMLInputElement).style.boxShadow = '0 0 0 2px rgba(210,31,31,0.15)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(245,245,240,0.08)';
                      (e.target as HTMLInputElement).style.boxShadow = 'none';
                    }}
                  />
                </div>

                {/* Inquiry Type */}
                <div>
                  <select
                    name="inquiry"
                    required
                    value={formData.inquiry}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded bg-vinyl-gray text-pure-white font-body outline-none transition-all duration-300 appearance-none cursor-pointer"
                    style={{
                      border: '1px solid rgba(245,245,240,0.08)',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23D8D2C8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 16px center',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLSelectElement).style.borderColor = '#D21F1F';
                      (e.target as HTMLSelectElement).style.boxShadow = '0 0 0 2px rgba(210,31,31,0.15)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLSelectElement).style.borderColor = 'rgba(245,245,240,0.08)';
                      (e.target as HTMLSelectElement).style.boxShadow = 'none';
                    }}
                  >
                    {inquiryOptions.map((opt) => (
                      <option key={opt} value={opt === 'Select inquiry type' ? '' : opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    placeholder="Tell us more..."
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded bg-vinyl-gray text-pure-white font-body placeholder:text-warm-white/30 outline-none transition-all duration-300 resize-none"
                    style={{
                      border: '1px solid rgba(245,245,240,0.08)',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLTextAreaElement).style.borderColor = '#D21F1F';
                      (e.target as HTMLTextAreaElement).style.boxShadow = '0 0 0 2px rgba(210,31,31,0.15)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(245,245,240,0.08)';
                      (e.target as HTMLTextAreaElement).style.boxShadow = 'none';
                    }}
                  />
                </div>

                {/* Submit */}
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right - Contact Info */}
          <div className="info-col lg:col-span-2" style={{ opacity: 0 }}>
            <h3 className="font-h3 text-pure-white mb-8">Get in Touch</h3>

            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <div key={i}>
                  {i > 0 && (
                    <div className="mb-6" style={{ borderTop: '1px solid rgba(245,245,240,0.06)' }} />
                  )}
                  <div className="flex items-start gap-4">
                    <item.icon size={20} className="text-warm-white/50 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-caption text-blood-red mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="font-body hover:text-blood-red transition-colors duration-200"
                          style={{ color: 'rgba(216,210,200,0.8)' }}
                        >
                          <span className="flex items-center gap-2">
                            {item.value}
                            {item.external && <ExternalLink size={12} />}
                          </span>
                        </a>
                      ) : (
                        <p className="font-body" style={{ color: 'rgba(216,210,200,0.8)' }}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <p className="font-caption text-blood-red mb-4">FOLLOW US</p>
              <div className="flex items-center gap-4">
                {[
                  { label: 'Instagram', href: 'https://instagram.com/rnbn_slowsessions' },
                  { label: 'TikTok', href: '#' },
                  { label: 'WeChat', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-warm-white/60 hover:text-blood-red transition-colors duration-200"
                    style={{ fontSize: 'clamp(0.8rem, 1vw, 0.9rem)' }}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
