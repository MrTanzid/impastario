'use client';

import {useState, useEffect, useRef} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Logo} from '@/components/Logo';
import {Menu, X, Calculator, BookOpen, Layers, Bookmark, Utensils, Heart, Home} from 'lucide-react';

const navItems = [
  {href: '/', label: 'Home'},
  {href: '/calcolatori', label: 'Calcolatori'},
  {href: '/blog', label: 'Blog'},
  {href: '/guide', label: 'Guide'},
  {href: '/glossario', label: 'Glossario'},
  {href: '/ricette', label: 'Ricette'},
  {href: '/preferiti', label: 'Preferiti'},
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close drawer on Escape key and manage focus
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      firstDrawerLinkRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleRef.current?.focus();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function isActiveLink(href: string) {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-row" aria-label="Navigazione principale">
          <Logo href="/" />

          <div className="nav-links nav-links-desktop">
            {navItems.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <Link
                  key={item.href}
                  className={`nav-link ${active ? 'is-active' : ''}`}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <button
            ref={toggleRef}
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

        {isOpen && (
          <div
            id="mobile-nav-drawer"
            className="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigazione mobile"
          >
            <div className="mobile-nav-list">
              <Link ref={firstDrawerLinkRef} className="mobile-nav-item" href="/" onClick={() => setIsOpen(false)}>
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
