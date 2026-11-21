'use client';

import {useMemo, useState} from 'react';
import {ArrowUpDown} from 'lucide-react';
import {flourTableData, TableRow} from '@/data/blog';

type SortKey = 'farina' | 'forzaW' | 'idratazioneConsigliata' | 'tempoMaturazione';

export function InteractiveTable() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortKey>('forzaW');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  function handleSort(key: SortKey) {
    if (sortField === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(key);
      setSortDirection('asc');
    }
  }

  const filteredAndSorted = useMemo(() => {
    let rows = flourTableData.filter(
      (r) =>
        r.farina.toLowerCase().includes(search.toLowerCase()) ||
        r.stilePizza.toLowerCase().includes(search.toLowerCase()) ||
        r.idratazioneConsigliata.toLowerCase().includes(search.toLowerCase())
    );

    rows.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'forzaW') {
        comparison = a.forzaW - b.forzaW;
      } else {
        comparison = String(a[sortField]).localeCompare(String(b[sortField]));
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return rows;
  }, [search, sortField, sortDirection]);

  return (
    <div className="interactive-table-card">
      <div className="table-controls-bar">
        <div className="table-search-wrap">
          <label htmlFor="table-filter" className="visually-hidden">
            Filtra farine o stili
          </label>
          <input
            id="table-filter"
            type="search"
            className="search-input table-search-input"
            placeholder="Filtra per farina, idratazione o stile…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="table-meta-count">
          <span>{filteredAndSorted.length} farine classificate</span>
        </div>
      </div>

      <p className="mobile-scroll-hint" aria-hidden="true">
        ← Scorri orizzontalmente per vedere tutti i parametri →
      </p>

      <div className="table-scroll-wrapper" tabIndex={0} aria-label="Tabella comparativa farine e idratazioni">
        <table className="baker-table">
          <thead>
            <tr>
              <th scope="col">
                <button
                  type="button"
                  className="table-sort-trigger"
                  onClick={() => handleSort('farina')}
                  aria-label="Ordina per tipo farina"
                >
                  <span>Tipo farina</span>
                  <ArrowUpDown size={12} aria-hidden="true" />
                </button>
              </th>
              <th scope="col">
                <button
                  type="button"
                  className="table-sort-trigger"
                  onClick={() => handleSort('forzaW')}
                  aria-label="Ordina per forza W"
                >
                  <span>Forza (W)</span>
                  <ArrowUpDown size={12} aria-hidden="true" />
                </button>
              </th>
              <th scope="col">P/L indicativo</th>
              <th scope="col">
                <button
                  type="button"
                  className="table-sort-trigger"
                  onClick={() => handleSort('idratazioneConsigliata')}
                  aria-label="Ordina per idratazione consigliata"
                >
                  <span>Idratazione ottimale</span>
                  <ArrowUpDown size={12} aria-hidden="true" />
                </button>
              </th>
              <th scope="col">Maturazione consigliata</th>
              <th scope="col">Stile di pizza ideale</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((r) => (
              <tr key={r.farina}>
                <td className="table-cell-lead">{r.farina}</td>
                <td className="table-cell-num">
                  <strong>W {r.forzaW}</strong>
                </td>
                <td className="table-cell-num">{r.pl}</td>
                <td className="table-cell-accent">{r.idratazioneConsigliata}</td>
                <td>{r.tempoMaturazione}</td>
                <td>{r.stilePizza}</td>
              </tr>
            ))}
            {!filteredAndSorted.length && (
              <tr>
                <td colSpan={6} className="table-cell-empty">
                  Nessuna farina trovata per il filtro inserito.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-scroll-hint">
        Scorri in orizzontale su schermi compatti per visualizzare tutte le colonne.
      </div>
    </div>
  );
}
