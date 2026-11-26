'use client';

import {useEffect, useMemo, useRef, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Search, Calculator, BookOpen, Bookmark, X, CornerDownLeft} from 'lucide-react';
import {tools} from '@/data/tools';
import {blogArticles} from '@/data/blog';
import {glossaryTerms} from '@/data/glossary';

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function openMenu() {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setActiveIndex(0);
      setOpen(true);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            previousFocusRef.current = document.activeElement as HTMLElement | null;
            setActiveIndex(0);
            return true;
          }
          return false;
        });
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('impastario:open-command-menu', openMenu);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('impastario:open-command-menu', openMenu);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) {
      return [
        ...tools.slice(0, 6).map((t) => ({
          title: t.name,
          category: t.category,
          href: `/${t.slug}`,
          type: 'calcolatore' as const,
        })),
        ...blogArticles.slice(0, 6).map((b) => ({
          title: b.title,
          category: b.category,
          href: `/blog/${b.slug}`,
          type: 'articolo' as const,
        })),
        {
          title: `Glossario Tecnico Panificazione (${glossaryTerms.length} lemmi)`,
          category: 'Glossario',
          href: '/glossario',
          type: 'glossario' as const,
        },
      ];
    }

    const matchedTools = tools
      .filter((t) => `${t.name} ${t.category} ${t.keywords}`.toLowerCase().includes(q))
      .map((t) => ({
        title: t.name,
        category: t.category,
        href: `/${t.slug}`,
        type: 'calcolatore' as const,
      }));

    const matchedArticles = blogArticles
      .filter((b) => `${b.title} ${b.category} ${b.subtitle}`.toLowerCase().includes(q))
      .map((b) => ({
        title: b.title,
        category: b.category,
        href: `/blog/${b.slug}`,
        type: 'articolo' as const,
      }));

    const matchedGlossary = glossaryTerms
      .filter((g) => `${g.term} ${g.category} ${g.definition}`.toLowerCase().includes(q))
      .slice(0, 4)
      .map((g) => ({
        title: `${g.term} (Glossario)`,
        category: g.category,
        href: `/glossario#${g.slug}`,
        type: 'glossario' as const,
      }));

    return [...matchedTools, ...matchedArticles, ...matchedGlossary];
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleSelect(href: string) {
    setOpen(false);
    setQuery('');
    router.push(href);
  }

  function handleDialogKeyDown(e: React.KeyboardEvent) {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex].href);
    }
  }

  if (!open) {
    return null;
  }

  const activeOptionId = results[activeIndex] ? `cmd-opt-${activeIndex}` : undefined;

  return (
    <div className="cmd-dialog-backdrop" onClick={() => setOpen(false)}>
      <div
        className="cmd-dialog-card"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleDialogKeyDown}
        role="dialog"
        aria-modal="true"
        aria-label="Cerca calcolatore o articolo"
      >
        <div className="cmd-input-bar">
          <Search size={18} className="cmd-search-icon" aria-hidden="true" />
          <label htmlFor="cmd-search-input" className="visually-hidden">
            Cerca calcolatore, farina, idratazione o guida
          </label>
          <input
            ref={inputRef}
            id="cmd-search-input"
            type="text"
            className="cmd-input-field"
            placeholder="Cerca calcolatore, farina, idratazione o guida…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-results-listbox"
            aria-activedescendant={activeOptionId}
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={() => setOpen(false)}
            aria-label="Chiudi ricerca"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div id="cmd-results-listbox" className="cmd-results-list" role="listbox">
          {results.length > 0 ? (
            results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  type="button"
                  id={`cmd-opt-${idx}`}
                  key={item.href}
                  className={`cmd-result-item ${isSelected ? 'is-selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item.href)}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="cmd-item-icon">
                    {item.type === 'calcolatore' ? (
                      <Calculator size={15} aria-hidden="true" />
                    ) : item.type === 'glossario' ? (
                      <Bookmark size={15} aria-hidden="true" />
                    ) : (
                      <BookOpen size={15} aria-hidden="true" />
                    )}
                  </div>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">{item.title}</span>
                    <span className="cmd-item-meta">{item.category}</span>
                  </div>
                  <div className="cmd-item-enter">
                    <span>Apri</span>
                    <CornerDownLeft size={12} aria-hidden="true" />
                  </div>
                </button>
              );
            })
          ) : (
            <div className="cmd-empty-state">
              Nessun calcolatore o articolo trovato per &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        <div className="cmd-footer-bar">
          <span>Frecce ↑↓ per scorrere · Invio per aprire</span>
          <span>ESC per chiudere</span>
        </div>
      </div>
    </div>
  );
}
