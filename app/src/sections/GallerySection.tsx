import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: 'google-photos/1yr-anniversary-7th-09.jpg', alt: '1yr Anniversary crowd moment', tall: true },
  { src: 'google-photos/10th-edition-ningbo-10.jpg', alt: 'Ningbo session crowd', tall: false },
  { src: 'google-photos/1yr-anniversary-7th-10.jpg', alt: 'Anniversary celebration', tall: true },
  { src: 'google-photos/1-3-edition-09.jpg', alt: 'Slow Jamz atmosphere', tall: false },
  { src: 'google-photos/10th-edition-ningbo-11.jpg', alt: 'Fashion at the session', tall: false },
  { src: 'google-photos/1yr-anniversary-7th-11.jpg', alt: 'Dance floor energy', tall: false },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    );

    if (gridRef.current) {
      const items = gridRef.current.querySelectorAll('.gallery-item');
      items.forEach((item) => {
        const randomDelay = Math.random() * 0.3;
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: randomDelay,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-off-black section-pad"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-10" style={{ opacity: 0 }}>
          <p className="font-caption text-blood-red tracking-[0.2em] mb-4">
            GALLERY
          </p>
          <h2 className="font-h2 text-pure-white">
            Moments in Motion
          </h2>
        </div>

        {/* Masonry Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px] sm:auto-rows-[250px]"
        >
          {galleryImages.map((img, i) => (
            <div
              key={img.src}
              className={`gallery-item group relative overflow-hidden rounded-lg cursor-pointer ${
                i === 0 ? 'sm:row-span-2' : ''
              } ${i === 2 ? 'sm:row-span-2' : ''}
              ${i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              style={{ opacity: 0 }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-blood-red/0 group-hover:bg-blood-red/15 transition-colors duration-300" />

              {/* VHS Glitch Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200">
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, rgba(255,0,0,0.05) 0%, transparent 33%, rgba(0,255,255,0.05) 66%, transparent 100%)',
                    animation: 'vhs-glitch 0.2s steps(2) infinite',
                  }}
                />
              </div>

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-caption text-pure-white">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link to="/gallery" className="btn-secondary inline-block">
            View Full Gallery &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
