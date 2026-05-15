import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, ChevronDown, FolderOpen } from 'lucide-react';
import { api } from '../../lib/api';

gsap.registerPlugin(ScrollTrigger);

interface AlbumPhoto {
  src: string;
  caption: string;
  aspect: 'tall' | 'wide' | 'square';
}

interface ApiAlbum {
  id: number;
  title: string;
  subtitle: string;
  cover_image: string;
  external_url: string;
}

// Local photo grids mapped by album title
const localPhotoGrids: Record<string, AlbumPhoto[]> = {
  '1/3 Edition': [
    { src: 'google-photos/1-3-edition-01.jpg', caption: 'Opening Night', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-02.jpg', caption: 'The Energy', aspect: 'tall' },
    { src: 'google-photos/1-3-edition-03.jpg', caption: 'Slow Jamz Session', aspect: 'tall' },
    { src: 'google-photos/1-3-edition-04.jpg', caption: 'Behind the Decks', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-05.jpg', caption: 'Under the Lights', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-06.jpg', caption: 'Live Performance', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-07.jpg', caption: 'Vibes Check', aspect: 'tall' },
    { src: 'google-photos/1-3-edition-08.jpg', caption: 'Pure Emotion', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-09.jpg', caption: 'Golden Moments', aspect: 'square' },
    { src: 'google-photos/1-3-edition-10.jpg', caption: 'Soul Connections', aspect: 'tall' },
    { src: 'google-photos/1-3-edition-11.jpg', caption: 'Rhythm & Flow', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-12.jpg', caption: 'Night Moves', aspect: 'tall' },
    { src: 'google-photos/1-3-edition-13.jpg', caption: 'In the Mix', aspect: 'wide' },
    { src: 'google-photos/1-3-edition-14.jpg', caption: 'Last Call', aspect: 'square' },
    { src: 'google-photos/1-3-edition-15.jpg', caption: 'Closing Out', aspect: 'tall' },
  ],
  '10th Edition (Ningbo)': [
    { src: 'google-photos/10th-edition-ningbo-01.jpg', caption: 'Ningbo Arrival', aspect: 'wide' },
    { src: 'google-photos/10th-edition-ningbo-02.jpg', caption: 'Ningbo Crowd Vibes', aspect: 'wide' },
    { src: 'google-photos/10th-edition-ningbo-03.jpg', caption: 'Fashion & Culture', aspect: 'wide' },
    { src: 'google-photos/10th-edition-ningbo-04.jpg', caption: 'The Room Was Electric', aspect: 'wide' },
    { src: 'google-photos/10th-edition-ningbo-05.jpg', caption: 'Full House', aspect: 'tall' },
    { src: 'google-photos/10th-edition-ningbo-06.jpg', caption: 'DJ Energy', aspect: 'tall' },
    { src: 'google-photos/10th-edition-ningbo-07.jpg', caption: 'Singing Every Word', aspect: 'tall' },
    { src: 'google-photos/10th-edition-ningbo-08.jpg', caption: 'Crowd Energy', aspect: 'square' },
    { src: 'google-photos/10th-edition-ningbo-09.jpg', caption: 'The Fashion Was Real', aspect: 'tall' },
    { src: 'google-photos/10th-edition-ningbo-10.jpg', caption: 'Style Points', aspect: 'wide' },
    { src: 'google-photos/10th-edition-ningbo-11.jpg', caption: 'Midnight Glow', aspect: 'tall' },
    { src: 'google-photos/10th-edition-ningbo-12.jpg', caption: 'Together', aspect: 'wide' },
    { src: 'google-photos/10th-edition-ningbo-13.jpg', caption: 'All Night', aspect: 'square' },
    { src: 'google-photos/10th-edition-ningbo-14.jpg', caption: 'Finale', aspect: 'tall' },
    { src: 'google-photos/10th-edition-ningbo-15.jpg', caption: 'Until Next Time', aspect: 'wide' },
  ],
  '1yr Anniversary (7th Edition)': [
    { src: 'google-photos/1yr-anniversary-7th-01.jpg', caption: 'Anniversary Night', aspect: 'wide' },
    { src: 'google-photos/1yr-anniversary-7th-02.jpg', caption: '1yr Anniversary Celebration', aspect: 'wide' },
    { src: 'google-photos/1yr-anniversary-7th-03.jpg', caption: 'The Build Up', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-04.jpg', caption: 'Anniversary Night', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-05.jpg', caption: 'Dance Floor Magic', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-06.jpg', caption: 'Real Connections', aspect: 'square' },
    { src: 'google-photos/1yr-anniversary-7th-07.jpg', caption: 'Session Style', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-08.jpg', caption: 'Starry Night Session', aspect: 'wide' },
    { src: 'google-photos/1yr-anniversary-7th-09.jpg', caption: '1yr Anniversary Crowd', aspect: 'wide' },
    { src: 'google-photos/1yr-anniversary-7th-10.jpg', caption: 'Anniversary Celebration', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-11.jpg', caption: 'Dance Floor Energy', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-12.jpg', caption: 'Fashion & Soul', aspect: 'square' },
    { src: 'google-photos/1yr-anniversary-7th-13.jpg', caption: 'The Moment', aspect: 'wide' },
    { src: 'google-photos/1yr-anniversary-7th-14.jpg', caption: 'Celebration', aspect: 'tall' },
    { src: 'google-photos/1yr-anniversary-7th-15.jpg', caption: 'One Year Strong', aspect: 'wide' },
  ],
};

function resolveCoverImage(cover: string | null): string {
  if (!cover) return '';
  if (cover.startsWith('http') || cover.startsWith('/uploads/')) return cover;
  return cover;
}

export default function GalleryMasonryGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const [albums, setAlbums] = useState<ApiAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedAlbum, setExpandedAlbum] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxCaption, setLightboxCaption] = useState('');

  useEffect(() => {
    api.getGalleryAlbums()
      .then((data) => {
        setAlbums(data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const toggleAlbum = (id: string) => {
    setExpandedAlbum((prev) => (prev === id ? null : id));
  };

  const openLightbox = (src: string, caption: string) => {
    setLightboxImage(src);
    setLightboxCaption(caption);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    setLightboxCaption('');
    document.body.style.overflow = '';
  };

  useGSAP(() => {
    if (!sectionRef.current) return;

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

    const cards = sectionRef.current.querySelectorAll('.album-folder');
    if (cards.length > 0) {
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
            trigger: cards[0],
            start: 'top 85%',
            once: true,
          },
        }
      );
    }
  }, { scope: sectionRef, dependencies: [albums] });

  if (loading) {
    return (
      <section ref={sectionRef} className="relative w-full section-pad bg-true-black">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-caption text-pure-white/40">Loading albums...</p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full section-pad bg-true-black"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="section-header font-caption text-blood-red mb-4" style={{ opacity: 0 }}>
            VISUAL ARCHIVE
          </p>
          <h2 className="section-header font-h2 text-pure-white" style={{ opacity: 0 }}>
            Captured Moments
          </h2>
          <p className="section-header font-body-lg text-pure-white/50 mt-3 max-w-xl mx-auto" style={{ opacity: 0 }}>
            Browse photos from each session. Click any album folder to explore.
          </p>
        </div>

        {/* Album Folders */}
        <div className="space-y-4">
          {albums.map((album) => {
            const albumId = String(album.id);
            const isExpanded = expandedAlbum === albumId;
            const localPhotos = localPhotoGrids[album.title] || [];
            const hasMultiplePhotos = localPhotos.length > 1;
            const coverSrc = resolveCoverImage(album.cover_image);

            return (
              <div
                key={album.id}
                className="album-folder border border-pure-white/10 rounded-lg overflow-hidden hover:border-pure-white/20 transition-colors duration-300"
                style={{ opacity: 0 }}
              >
                {/* Album Header / Folder Bar */}
                <button
                  onClick={() => toggleAlbum(albumId)}
                  className="w-full flex items-center gap-4 p-4 sm:p-5 bg-[#0d0d0d] hover:bg-[#111111] transition-colors duration-300 text-left"
                >
                  {/* Folder Thumbnail */}
                  <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border border-pure-white/10">
                    {coverSrc ? (
                      <img src={coverSrc} alt={album.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-warm-white/5 flex items-center justify-center">
                        <FolderOpen size={24} className="text-pure-white/20" />
                      </div>
                    )}
                  </div>

                  {/* Title & Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <FolderOpen size={16} className="text-blood-red flex-shrink-0" />
                      <h3 className="font-h3 text-pure-white text-base sm:text-lg truncate">
                        {album.title}
                      </h3>
                    </div>
                    <p className="font-caption text-pure-white/40 text-xs sm:text-sm">
                      {album.subtitle}
                      {hasMultiplePhotos && (
                        <span> &middot; {localPhotos.length} photos</span>
                      )}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {album.external_url && (
                      <a
                        href={album.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-caption text-xs text-blood-red border border-blood-red/20 hover:bg-blood-red/10 transition-colors duration-300"
                      >
                        <ExternalLink size={12} />
                        Open in Google Photos
                      </a>
                    )}
                    <div
                      className={`w-8 h-8 flex items-center justify-center rounded-full border border-pure-white/10 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    >
                      <ChevronDown size={16} className="text-pure-white/60" />
                    </div>
                  </div>
                </button>

                {/* Expanded Photo Grid */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 bg-true-black">
                    {/* Mobile Google Photos link */}
                    {album.external_url && (
                      <a
                        href={album.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm:hidden inline-flex items-center gap-1.5 mb-4 px-3 py-1.5 rounded font-caption text-xs text-blood-red border border-blood-red/20 hover:bg-blood-red/10 transition-colors duration-300"
                      >
                        <ExternalLink size={12} />
                        Open full album on Google Photos
                      </a>
                    )}

                    {hasMultiplePhotos ? (
                      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
                        {localPhotos.map((photo, idx) => (
                          <div
                            key={`${album.id}-${idx}`}
                            className="break-inside-avoid mb-4 relative group cursor-pointer overflow-hidden rounded-lg"
                            onClick={() => openLightbox(photo.src, photo.caption)}
                          >
                            <div className="relative overflow-hidden">
                              <img
                                src={photo.src}
                                alt={photo.caption}
                                className="w-full h-auto object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
                                style={{
                                  aspectRatio: photo.aspect === 'tall' ? '3/4' : photo.aspect === 'square' ? '1/1' : '4/3',
                                }}
                                loading="lazy"
                              />

                              {/* Red tint overlay on hover */}
                              <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ backgroundColor: 'rgba(210,31,31,0.15)' }}
                              />

                              {/* Caption overlay */}
                              <div
                                className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                                style={{
                                  background: 'linear-gradient(to top, rgba(5,5,5,0.7), transparent)',
                                }}
                              >
                                <p className="font-caption text-pure-white text-sm">{photo.caption}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : coverSrc ? (
                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div
                          className="relative w-full sm:w-1/2 max-w-md group cursor-pointer overflow-hidden rounded-lg"
                          onClick={() => openLightbox(coverSrc, album.title)}
                        >
                          <img
                            src={coverSrc}
                            alt={album.title}
                            className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            style={{ aspectRatio: '4/3' }}
                          />
                          <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ backgroundColor: 'rgba(210,31,31,0.15)' }}
                          />
                        </div>
                        <div className="text-center sm:text-left">
                          <p className="font-body-lg text-pure-white/60 mb-4">
                            View the full album on Google Photos for all the moments from {album.title}.
                          </p>
                          {album.external_url && (
                            <a
                              href={album.external_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded font-caption text-sm text-blood-red border border-blood-red/20 hover:bg-blood-red/10 transition-colors duration-300"
                            >
                              <ExternalLink size={14} />
                              Open Full Album
                            </a>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="font-body-lg text-pure-white/60 mb-4">
                          Photos for {album.title} will be available soon.
                        </p>
                        {album.external_url && (
                          <a
                            href={album.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded font-caption text-sm text-blood-red border border-blood-red/20 hover:bg-blood-red/10 transition-colors duration-300"
                          >
                            <ExternalLink size={14} />
                            View on Google Photos
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {albums.length === 0 && (
          <div className="text-center py-12">
            <p className="font-caption text-pure-white/40">No albums available yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-true-black/95 cursor-pointer"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-6 right-6 text-pure-white hover:text-blood-red transition-colors font-h3 text-2xl"
            onClick={closeLightbox}
          >
            &#10005;
          </button>
          <div className="max-w-[90vw] max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImage}
              alt={lightboxCaption}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="font-caption text-pure-white text-center mt-4">{lightboxCaption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
