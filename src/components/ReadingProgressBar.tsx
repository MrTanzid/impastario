'use client';

import {useEffect, useState} from 'react';

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        const currentProgress = totalScroll / windowHeight;
        setProgress(Math.min(1, Math.max(0, currentProgress)));
      }
    }

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="reading-progress-track" aria-hidden="true">
      <div
        className="reading-progress-fill"
        style={{transform: `scaleX(${progress})`, transformOrigin: 'left'}}
      />
    </div>
  );
}
