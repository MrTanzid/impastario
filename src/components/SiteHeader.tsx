'use client';

import {useState, useEffect} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Logo} from '@/components/Logo';
import {Menu, X, Calculator, BookOpen, Layers, Bookmark, Utensils, Heart, Home} from 'lucide-react';

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close drawer on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-row" aria-label="Navigazione principale">
          <Logo href="/" />

          {/* Desktop Navigation Links */}
          <div className="nav-links nav-links-desktop">
            <Link className="nav-link" href="/">Home</Link>
            <Link className="nav-link" href="/calcolatori">Calcolatori</Link>
            <Link className="nav-link" href="/blog">Blog</Link>
            <Link className="nav-link" href="/guide">Guide</Link>
            <Link className="nav-link" href="/glossario">Glossario</Link>
            <Link className="nav-link" href="/ricette">Ricette</Link>
            <Link className="nav-link" href="/preferiti">Preferiti</Link>
          </div>

          {/* Mobile Navigation Toggle Button */}
          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
          >
            {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{isOpen ? 'Chiudi' : 'Menu'}</span>
          </button>
        </nav>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div id="mobile-nav-drawer" className="mobile-nav-drawer" role="dialog" aria-label="Menu navigazione mobile">
            <div className="mobile-nav-list">
              <Link className="mobile-nav-item" href="/" onClick={() => setIsOpen(false)}>
                <Home size={16} aria-hidden="true" />
                <span>Home</span>
              </Link>
              <Link className="mobile-nav-item" href="/calcolatori" onClick={() => setIsOpen(false)}>
                <Calculator size={16} aria-hidden="true" />
                <span>Calcolatori (17 formule)</span>
              </Link>
              <Link className="mobile-nav-item" href="/blog" onClick={() => setIsOpen(false)}>
                <BookOpen size={16} aria-hidden="true" />
                <span>Blog e manuali</span>
              </Link>
              <Link className="mobile-nav-item" href="/guide" onClick={() => setIsOpen(false)}>
                <Layers size={16} aria-hidden="true" />
                <span>Guide pratiche</span>
              </Link>
              <Link className="mobile-nav-item" href="/glossario" onClick={() => setIsOpen(false)}>
                <Bookmark size={16} aria-hidden="true" />
                <span>Glossario della pizza</span>
              </Link>
              <Link className="mobile-nav-item" href="/ricette" onClick={() => setIsOpen(false)}>
                <Utensils size={16} aria-hidden="true" />
                <span>Ricette benchmark</span>
              </Link>
              <Link className="mobile-nav-item" href="/preferiti" onClick={() => setIsOpen(false)}>
                <Heart size={16} aria-hidden="true" />
                <span>Preferiti e ricettario</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
