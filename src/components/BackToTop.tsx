'use client';

import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function toggleVisibility() {
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }

    window.addEventListener('scroll', toggleVisibility, {passive: true});
    toggleVisibility();
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  if (!visible) return null;

  return (
    <button
      type="button"
      className="back-to-top-btn"
      onClick={scrollToTop}
      aria-label="Torna in cima alla pagina"
      title="Torna in cima"
    >
      <ArrowUp size={18} aria-hidden="true" />
      <span>In cima</span>
    </button>
  );
}
