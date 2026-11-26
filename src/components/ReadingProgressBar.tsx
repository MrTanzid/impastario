'use client';

import {useEffect, useRef} from 'react';

export function ReadingProgressBar() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      rafId = 0;
      const el = fillRef.current;
      if (!el) return;
      const totalScroll = document.documentElement.scrollTop || window.scrollY;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = windowHeight > 0 ? Math.min(1, Math.max(0, totalScroll / windowHeight)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    }

    function handleScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    }

    window.addEventListener('scroll', handleScroll, {passive: true});
    updateProgress();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="reading-progress-track" aria-hidden="true">
      <div
        ref={fillRef}
        className="reading-progress-fill"
        style={{transform: 'scaleX(0)', transformOrigin: 'left'}}
      />
    </div>
  );
}
