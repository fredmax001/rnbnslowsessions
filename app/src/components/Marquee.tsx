import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Marquee() {
  const [text, setText] = useState('');

  useEffect(() => {
    api.getSiteContent()
      .then((content) => {
        if (content?.announcement_banner) {
          setText(content.announcement_banner);
        }
      })
      .catch(() => {});
  }, []);

  if (!text.trim()) return null;

  // Duplicate the text multiple times to ensure seamless scrolling
  const repeatedText = Array(8).fill(text).join('  ·  ');

  return (
    <div className="relative bg-blood-red/10 border-b border-blood-red/10 overflow-hidden z-50">
      <div className="py-2 flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        <span className="font-caption text-blood-red text-xs uppercase tracking-[0.2em] px-4">
          {repeatedText}
        </span>
        <span className="font-caption text-blood-red text-xs uppercase tracking-[0.2em] px-4">
          {repeatedText}
        </span>
      </div>
    </div>
  );
}
