'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';

const CONSENT_KEY = 'impastario_consent_v1';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
        document.body.dataset.consentOpen = 'true';
      } else if (saved === 'granted' && typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted',
        });
      }
    } catch {}
    return () => {
      delete document.body.dataset.consentOpen;
    };
  }, []);

  function respond(choice: 'granted' | 'denied') {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: choice,
        });
      }
    } catch {}
    delete document.body.dataset.consentOpen;
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Preferenze statistiche e privacy"
      className="consent-banner"
    >
      <p className="consent-banner-text">
        <strong>Privacy e statistiche aggregate:</strong> i calcoli restano nel tuo browser. Puoi scegliere se attivare la misurazione anonima delle visite.{' '}
        <Link href="/cookie-policy">Cookie policy</Link>.
      </p>
      <div className="consent-banner-actions">
        <button type="button" className="btn btn-small" onClick={() => respond('granted')}>
          Accetta statistiche
        </button>
        <button type="button" className="btn btn-secondary btn-small" onClick={() => respond('denied')}>
          Solo essenziali
        </button>
      </div>
    </aside>
  );
}
