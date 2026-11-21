'use client';

import {useState} from 'react';
import {Share2, Copy, Check, MessageSquare, Send} from 'lucide-react';

interface ShareProps {
  title: string;
  url?: string;
  text?: string;
}

export function ShareButtons({title, url, text}: ShareProps) {
  const [copied, setCopied] = useState(false);

  function getShareUrl() {
    if (typeof window !== 'undefined') {
      return url || window.location.href;
    }
    return url || '';
  }

  async function handleNativeShare() {
    const currentUrl = getShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: text || title,
          url: currentUrl,
        });
      } catch {
        // User dismissed native share sheet
      }
    } else {
      copyToClipboard();
    }
  }

  function copyToClipboard() {
    const currentUrl = getShareUrl();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      });
    }
  }

  const currentUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="share-panel" aria-label="Condividi articolo">
      <div className="share-label">
        <Share2 size={15} aria-hidden="true" />
        <span>Condividi questo articolo</span>
      </div>
      <div className="share-buttons-row">
        <button
          type="button"
          className="btn btn-secondary btn-small"
          onClick={handleNativeShare}
          title="Condividi tramite dispositivo"
        >
          <Share2 size={14} aria-hidden="true" />
          <span>Condividi</span>
        </button>

        <button
          type="button"
          className={`btn btn-secondary btn-small ${copied ? 'confirm-pulse' : ''}`}
          onClick={copyToClipboard}
          title="Copia link negli appunti"
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? 'Link copiato' : 'Copia link'}</span>
        </button>

        <a
          className="btn btn-secondary btn-small"
          href={`https://wa.me/?text=${encodedTitle}%20${currentUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Invia su WhatsApp"
        >
          <MessageSquare size={14} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          className="btn btn-secondary btn-small"
          href={`https://t.me/share/url?url=${currentUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Invia su Telegram"
        >
          <Send size={14} aria-hidden="true" />
          <span>Telegram</span>
        </a>
      </div>
    </div>
  );
}
