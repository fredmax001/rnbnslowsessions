import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PhotoAlbum {
  title: string;
  subtitle: string;
  cover: string;
  url: string;
}

const albums: PhotoAlbum[] = [
  {
    title: '1/3 Edition',
    subtitle: 'Early Sessions',
    cover: 'google-photos/1-3-edition-01.jpg',
    url: 'https://photos.app.goo.gl/xTV6d4FUkZJ4tCgAA',
  },
  {
    title: '10th Edition Ningbo',
    subtitle: 'Ningbo Takeover',
    cover: 'google-photos/10th-edition-ningbo-01.jpg',
    url: 'https://photos.app.goo.gl/NnrfNcv2TXxgy2K19',
  },
  {
    title: '1yr Anniversary',
    subtitle: '7th Session Celebration',
    cover: 'google-photos/1yr-anniversary-7th-01.jpg',
    url: 'https://photos.app.goo.gl/UYR3fz1Eph6q5hwB6',
  },
  {
    title: 'Lovers & Friends',
    subtitle: 'Signature Session',
    cover: 'event-lovers-friends.jpg',
    url: 'https://photos.app.goo.gl/mLHDuGMdK8TLWprF6',
  },
  {
    title: 'NYE Celebration',
    subtitle: 'New Years Eve',
    cover: 'event-nye.jpg',
    url: 'https://photos.app.goo.gl/KqaWyTm57mWJap38A',
  },
  {
    title: 'City Edition',
    subtitle: 'Urban Experience',
    cover: 'event-city-edition.jpg',
    url: 'https://photos.app.goo.gl/mbLrBgJ5rWTArJQC9',
  },
  {
    title: 'All White Nights',
    subtitle: 'Themed Experience',
    cover: 'themed-all-white.jpg',
    url: 'https://photos.app.goo.gl/AD4HN7DphgQR4D65A',
  },
  {
    title: 'Slow Dance Sessions',
    subtitle: 'Intimate Vibes',
    cover: 'themed-slow-dance.jpg',
    url: 'https://photos.app.goo.gl/Z2Try8o3gBMetHK67',
  },
  {
    title: 'Red Room Edition',
    subtitle: 'Themed Night',
    cover: 'themed-red-room.jpg',
    url: 'https://photos.app.goo.gl/DHQygvZvYbpn3E7cA',
  },
];

export default function EventPhotoAlbumsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.album-card');

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-pad bg-true-black relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="font-caption text-blood-red tracking-[0.2em] uppercase text-xs md:text-sm">
            Full Recaps
          </span>
          <h2 className="font-h2 text-pure-white mt-3 md:mt-4">
            Event Photo Albums
          </h2>
          <p className="font-body-lg text-pure-white/60 mt-3 max-w-xl mx-auto">
            Browse complete galleries from every session. Click any album to view the full collection on Google Photos.
          </p>
        </div>

        {/* Album Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {albums.map((album) => (
            <a
              key={album.url}
              href={album.url}
              target="_blank"
              rel="noopener noreferrer"
              className="album-card group relative block overflow-hidden rounded-sm bg-warm-white/5 border border-pure-white/10 hover:border-blood-red/40 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={album.cover}
                  alt={album.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-true-black via-true-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                {/* External Link Icon */}
                <div className="absolute top-3 right-3 p-2 bg-true-black/60 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink size={14} className="text-pure-white" />
                </div>

                {/* Title Block */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <span className="font-caption text-blood-red text-xs tracking-wider uppercase">
                    {album.subtitle}
                  </span>
                  <h3 className="font-h3 text-pure-white mt-1 group-hover:text-blood-red transition-colors duration-300">
                    {album.title}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
