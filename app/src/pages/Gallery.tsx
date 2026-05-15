import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GalleryHeroSection from '../sections/gallery/GalleryHeroSection';
import GalleryFeaturedRecap from '../sections/gallery/GalleryFeaturedRecap';
import GalleryMasonryGrid from '../sections/gallery/GalleryMasonryGrid';
import GalleryPolaroidWall from '../sections/gallery/GalleryPolaroidWall';

import GalleryCTA from '../sections/gallery/GalleryCTA';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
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
      <GalleryHeroSection />
      <GalleryFeaturedRecap />
      <GalleryMasonryGrid />
      <GalleryPolaroidWall />
      <GalleryCTA />
    </div>
  );
}
