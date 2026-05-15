import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StoryHeroSection from '../sections/story/StoryHeroSection';
import StoryOriginSection from '../sections/story/StoryOriginSection';
import StoryTimelineSection from '../sections/story/StoryTimelineSection';
import StoryEvolutionSection from '../sections/story/StoryEvolutionSection';
import StoryFounderSection from '../sections/story/StoryFounderSection';
import StoryCollaborationsSection from '../sections/story/StoryCollaborationsSection';
import StoryCTASection from '../sections/story/StoryCTASection';

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <StoryHeroSection />
      <StoryOriginSection />
      <StoryTimelineSection />
      <StoryEvolutionSection />
      <StoryFounderSection />
      <StoryCollaborationsSection />
      <StoryCTASection />
    </div>
  );
}
