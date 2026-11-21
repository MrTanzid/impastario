'use client';

import {useState, useMemo} from 'react';
import Link from 'next/link';
import type {GlossaryTerm} from '@/data/glossary';
import {Search, Calculator, BookOpen} from 'lucide-react';

const categories = [
  'Tutti',
  'Chimica & Farina',
  'Tecnica di Impasto',
  'Fermentazione',
  'Cottura & Forno',
] as const;

export function GlossaryClient({terms}: {terms: GlossaryTerm[]}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tutti');

  const filtered = useMemo(() => {
    return terms.filter((item) => {
      const matchCat = selectedCategory === 'Tutti' || item.category === selectedCategory;
      const q = search.toLowerCase().trim();
      const matchText =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.bakerTip.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [terms, search, selectedCategory]);

  return (
    <div className="glossary-container">
      {/* Search and Category Filters */}
      <div className="directory-controls" style={{marginBottom: 'var(--space-xl)'}}>
        <div className="search-bar-wrap">
          <label htmlFor="glossary-search" className="visually-hidden">
            Cerca nel glossario
          </label>
          <Search size={16} className="search-bar-icon" aria-hidden="true" />
          <input
            id="glossary-search"
            type="search"
            className="search-input"
            placeholder="Cerca termine (es. autolisi, biga, alveolatura, forza W)…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-chips-row" role="tablist" aria-label="Categorie glossario">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div style={{marginBottom: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--color-muted)'}}>
        Trovati {filtered.length} termini tecnici su {terms.length}
      </div>

      {/* Terms Grid */}
      <div className="glossary-grid">
        {filtered.map((item) => (
          <article id={item.slug} key={item.slug} className="glossary-card">
            <div className="glossary-card-header">
              <span className="tool-category-tag">{item.category}</span>
            </div>
            <h3 className="glossary-term-title">{item.term}</h3>
            <p className="glossary-term-def">{item.definition}</p>
            <aside className="glossary-tip-box" role="note">
              <strong>Consiglio del fornaio:</strong> {item.bakerTip}
            </aside>
            {item.relatedToolSlug && (
              <div className="glossary-card-footer">
                <Link href={`/${item.relatedToolSlug}`} className="btn btn-secondary btn-small">
                  <Calculator size={13} aria-hidden="true" />
                  <span>Apri calcolatore associato</span>
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="ledger-box" style={{textAlign: 'center', padding: 'var(--space-2xl)'}}>
          <h3>Nessun termine trovato</h3>
          <p style={{marginTop: 'var(--space-xs)', color: 'var(--color-muted)'}}>
            Nessun lemma corrisponde alla ricerca &ldquo;{search}&rdquo;. Prova con un termine differente.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            style={{marginTop: 'var(--space-md)'}}
            onClick={() => {
              setSearch('');
              setSelectedCategory('Tutti');
            }}
          >
            Mostra tutti i termini
          </button>
        </div>
      )}
    </div>
  );
}
