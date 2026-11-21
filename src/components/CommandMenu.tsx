'use client';

import {useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Search, Calculator, BookOpen, Bookmark, X, CornerDownLeft} from 'lucide-react';
import {tools} from '@/data/tools';
import {blogArticles} from '@/data/blog';
import {glossaryTerms} from '@/data/glossary';

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
        ...blogArticles.map((b) => ({
          title: b.title,
          category: b.category,
          href: `/blog/${b.slug}`,
          type: 'articolo' as const,
        })),
        {
          title: 'Glossario Tecnico Panificazione (23+ lemmi)',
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

  function handleSelect(href: string) {
    setOpen(false);
    setQuery('');
    router.push(href);
  }

  if (!open) {
    return null;
  }

  return (
    <div className="cmd-dialog-backdrop" onClick={() => setOpen(false)}>
      <div
        className="cmd-dialog-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Cerca calcolatore o articolo"
      >
        <div className="cmd-input-bar">
          <Search size={18} className="cmd-search-icon" aria-hidden="true" />
          <input
            type="text"
            className="cmd-input-field"
            placeholder="Cerca calcolatore, farina, idratazione o guida…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={() => setOpen(false)}
            aria-label="Chiudi menu"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-results-list" role="listbox">
          {results.length > 0 ? (
            results.map((item) => (
              <button
                type="button"
                key={item.href}
                className="cmd-result-item"
                onClick={() => handleSelect(item.href)}
                role="option"
                aria-selected="false"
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
            ))
          ) : (
            <div className="cmd-empty-state">
              Nessun calcolatore o articolo trovato per &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        <div className="cmd-footer-bar">
          <span>Usa i tasti freccia per scorrere</span>
          <span>Premi ESC per chiudere</span>
        </div>
      </div>
    </div>
  );
}
