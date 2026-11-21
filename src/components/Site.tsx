'use client';

import Link from 'next/link';
import {useEffect, useMemo, useState} from 'react';
import {
  Scale,
  Timer,
  Flame,
  Heart,
  Calculator as CalcIcon,
  Wheat,
  Layers,
  Utensils,
  Store,
  RotateCcw,
  Printer,
  Copy,
  Check,
  Undo2,
  Loader2,
  Share2,
} from 'lucide-react';
import {tools, getSortedTools, categories, Tool} from '@/data/tools';
import {calculate, Values} from '@/lib/calculate';

const toolIcons = [
  Wheat,
  Scale,
  Scale,
  Layers,
  Layers,
  Utensils,
  Scale,
  Utensils,
  Scale,
  Flame,
  Timer,
  Store,
  Store,
  Store,
  Scale,
];

export function ToolCard({tool}: {tool: Tool}) {
  const idx = tools.indexOf(tool);
  const IconComponent = toolIcons[idx] || CalcIcon;
  const categoryVariant =
    tool.category === 'Lievitazione'
      ? 'is-secondary'
      : tool.category === 'Farine' || tool.category === 'Forno' || tool.category === 'Pizzeria'
      ? 'is-tertiary'
      : 'is-accent';

  return (
    <Link className={`tool-entry ${categoryVariant}`} href={`/${tool.slug}`}>
      <div>
        <h3>{tool.name}</h3>
        <p>{tool.short}</p>
      </div>
      <div className="tool-entry-footer">
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2xs)'}}>
          <span className={`tool-category-tag ${categoryVariant}`}>{tool.category}</span>
          {tool.isNew && <span className="tool-new-badge">Nuovo</span>}
        </div>
        <IconComponent size={16} aria-hidden="true" />
      </div>
    </Link>
  );
}

export function Directory() {
  const [q, setQ] = useState('');
  const [c, setC] = useState('Tutti');

  const sortedTools = useMemo(() => getSortedTools(), []);

  const list = useMemo(
    () =>
      sortedTools.filter(
        (t) =>
          (c === 'Tutti' || t.category === c) &&
          `${t.name} ${t.category} ${t.keywords} ${t.short}`.toLowerCase().includes(q.toLowerCase())
      ),
    [sortedTools, q, c]
  );

  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h2>Registro calcolatori</h2>
          <p className="section-desc">
            Diciassette strumenti di calcolo per impasti, idratazione, lievitazione e servizio.
          </p>
        </div>
        <div className="ledger-label">{list.length} calcolatori pronti</div>
      </div>

      <div className="search-controls">
        <label htmlFor="search-tools" className="visually-hidden">
          Cerca calcolatore
        </label>
        <input
          id="search-tools"
          className="search-input"
          placeholder="Cerca per termine: idratazione, biga, teglia, panetto…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="filter-chips">
          {categories.map((x) => (
            <button
              key={x}
              type="button"
              className={`filter-chip ${c === x ? 'active' : ''}`}
              onClick={() => setC(x)}
            >
              {x}
            </button>
          ))}
        </div>
      </div>

      <div className="tools-grid">
        {list.map((t) => (
          <ToolCard key={t.id} tool={t} />
        ))}
      </div>

      {!list.length && (
        <div className="ledger-box" style={{marginTop: 'var(--space-xl)'}}>
          <h3>Nessun calcolatore corrispondente</h3>
          <p className="section-desc">Prova con un altro termine o ripristina la categoria Tutti.</p>
          <div>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => {
                setQ('');
                setC('Tutti');
              }}
            >
              Ripristina filtri
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

const key = 'pizza_tools_saved_recipes';

function load() {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed?.data) ? parsed.data : [];
  } catch {
    return [];
  }
}

function save(items: any[]) {
  try {
    localStorage.setItem(key, JSON.stringify({schemaVersion: 1, data: items}));
    return true;
  } catch {
    return false;
  }
}

function noteRecent(toolId: string) {
  try {
    const raw = localStorage.getItem('pizza_tools_recent_tools');
    const parsed = raw ? JSON.parse(raw) : {data: []};
    const data = [
      {toolId, lastUsedAt: new Date().toISOString()},
      ...(Array.isArray(parsed.data) ? parsed.data.filter((x: any) => x.toolId !== toolId) : []),
    ].slice(0, 10);
    localStorage.setItem('pizza_tools_recent_tools', JSON.stringify({schemaVersion: 1, data}));
    localStorage.setItem(
      'pizza_tools_preferences',
      JSON.stringify({schemaVersion: 1, data: {language: 'it', preferredUnit: 'metric'}})
    );
  } catch {}
}

export function Calculator({tool}: {tool: Tool}) {
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(tool.fields.map((f) => [f.key, String(f.initial ?? '')]))
  );
  const [result, setResult] = useState<string[] | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Restore values from deep-link URL query params on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const newVals: Record<string, string> = {};
      let hasCustom = false;
      for (const f of tool.fields) {
        const val = params.get(f.key);
        if (val !== null) {
          newVals[f.key] = val;
          hasCustom = true;
        }
      }
      if (hasCustom) {
        const merged = {...Object.fromEntries(tool.fields.map((f) => [f.key, String(f.initial ?? '')])), ...newVals};
        setValues(merged);
        try {
          setResult(calculate(tool, merged));
        } catch {}
      }
    }
  }, [tool]);

  function shareLink() {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams();
      for (const [k, v] of Object.entries(values)) {
        if (v !== undefined && v !== '') params.set(k, v);
      }
      const shareUrl = `${window.location.origin}/${tool.slug}?${params.toString()}`;
      navigator.clipboard
        ?.writeText(shareUrl)
        .then(() => {
          setLinkCopied(true);
          setMessage('Link ricetta con le tue quantità esatte copiato!');
          setTimeout(() => setLinkCopied(false), 2500);
        })
        .catch(() => setMessage('Copia link non supportata nel browser.'));
    }
  }

  function run() {
    try {
      for (const f of tool.fields) {
        if (f.type === 'text' || f.type === 'datetime-local') continue;
        if (!values[f.key]?.trim()) throw Error(`${f.label}: inserisci un valore.`);
        const n = Number(values[f.key]);
        if (!Number.isFinite(n) || n < (f.min ?? 0) || n > (f.max ?? Infinity)) {
          throw Error(`${f.label}: controlla il valore inserito.`);
        }
      }
      setIsCalculating(true);
      setTimeout(() => {
        const r = calculate(tool, values);
        setResult(r);
        setError('');
        setMessage('');
        setIsCalculating(false);
        noteRecent(tool.id);
      }, 100);
    } catch (e) {
      setIsCalculating(false);
      setError(e instanceof Error ? e.message : 'Controlla i dati inseriti.');
    }
  }

  function copy() {
    if (result) {
      navigator.clipboard
        ?.writeText(`${tool.name}\n${result.join('\n')}`)
        .then(() => {
          setCopied(true);
          setMessage('Risultato copiato negli appunti.');
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => setMessage('Copia non supportata nel browser.'));
    }
  }

  function recipe() {
    if (!result) {
      setError('Calcola prima i risultati per salvare la ricetta.');
      return;
    }
    const name = window.prompt('Nome della ricetta (facoltativo):') || tool.name;
    const items = load();
    items.unshift({
      id: crypto.randomUUID(),
      name,
      toolId: tool.id,
      inputs: values,
      results: result,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setMessage(save(items) ? 'Ricetta salvata nel browser.' : 'Memoria locale non disponibile.');
  }

  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h2>{tool.name}</h2>
          <p className="section-desc">{tool.intro}</p>
          <div className="tool-category-tag">{tool.category} · Calcolatore</div>
        </div>
        <Link className="btn btn-secondary btn-small" href="/calcolatori">
          Tutti i calcolatori
        </Link>
      </div>

      {tool.aeoCapsule && (
        <aside className="aeo-answer-capsule" aria-label="Definizione e risposta rapida">
          <div className="capsule-badge">Sintesi tecnica per panificazione</div>
          <p className="capsule-text">{tool.aeoCapsule}</p>
        </aside>
      )}

      <div className="calc-workspace">
        <section className="calc-inputs-pane">
          <h2>Parametri di input</h2>
          <div className="calc-fields-grid">
            {tool.fields.map((f) => (
              <div className="calc-field" key={f.key}>
                <label htmlFor={f.key}>
                  {f.label}
                  {f.unit && <span> ({f.unit})</span>}
                </label>
                {f.type === 'select' ? (
                  <select
                    id={f.key}
                    value={values[f.key]}
                    onChange={(e) => setValues({...values, [f.key]: e.target.value})}
                  >
                    {f.options?.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={f.key}
                    type={f.type === 'text' ? 'text' : f.type === 'datetime-local' ? 'datetime-local' : 'number'}
                    inputMode={f.type === 'text' || f.type === 'datetime-local' ? undefined : 'decimal'}
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={values[f.key]}
                    onChange={(e) => setValues({...values, [f.key]: e.target.value})}
                  />
                )}
              </div>
            ))}
          </div>

          {error && (
            <div className="calc-alert" role="alert">
              {error}
            </div>
          )}

          <div className="hero-actions" style={{marginTop: 'var(--space-lg)'}}>
            <button
              type="button"
              className="btn"
              onClick={run}
              disabled={isCalculating}
              style={{whiteSpace: 'nowrap'}}
            >
              {isCalculating ? (
                <>
                  <Loader2 size={15} className="cmd-spin" aria-hidden="true" />
                  <span>Calcolo…</span>
                </>
              ) : (
                <span>Calcola</span>
              )}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => {
                setResult(null);
                setError('');
                setMessage('');
                setValues(Object.fromEntries(tool.fields.map((f) => [f.key, String(f.initial ?? '')])));
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Azzera</span>
            </button>
            <button type="button" className="btn btn-secondary btn-small" onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" />
              <span>Stampa</span>
            </button>
          </div>
        </section>

        <section className="calc-results-pane" aria-live="polite">
          <h2>Prospetto risultati</h2>
          {result ? (
            <>
              <div className="calc-result-primary">{result[0]}</div>
              <div>
                {result.slice(1).map((r, i) => (
                  <div className="calc-result-row" key={i}>
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              <div className="hero-actions" style={{marginTop: 'var(--space-lg)'}}>
                <button type="button" className="btn btn-secondary btn-small" onClick={copy}>
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? 'Copiato' : 'Copia'}</span>
                </button>
                <button type="button" className="btn btn-secondary btn-small" onClick={shareLink} title="Copia link con i tuoi dati preimpostati">
                  {linkCopied ? <Check size={14} aria-hidden="true" /> : <Share2 size={14} aria-hidden="true" />}
                  <span>{linkCopied ? 'Link copiato' : 'Condividi link'}</span>
                </button>
                <button type="button" className="btn btn-secondary btn-small" onClick={recipe}>
                  <Heart size={14} aria-hidden="true" />
                  <span>Salva ricetta</span>
                </button>
                <button type="button" className="btn btn-secondary btn-small" onClick={() => window.print()} title="Stampa scheda di produzione da banco">
                  <Printer size={14} aria-hidden="true" />
                  <span>Stampa scheda</span>
                </button>
              </div>

              {/* Printable Production Sheet (Enhanced in Print Mode) */}
              <div className="printable-baker-sheet">
                <div className="sheet-header">
                  <span className="sheet-brand notranslate" translate="no">IMPASTARIO · REGISTRO DELL’IMPASTO</span>
                  <span className="sheet-date">{new Date().toLocaleDateString('it-IT')}</span>
                </div>
                <div className="sheet-title">{tool.name}</div>
                <table className="baker-table" style={{marginTop: 'var(--space-xs)'}}>
                  <thead>
                    <tr>
                      <th>Parametro / Ingrediente</th>
                      <th>Valore Inserito</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tool.fields.map((f) => (
                      <tr key={f.key}>
                        <td>{f.label}</td>
                        <td className="num">{values[f.key]} {f.unit || ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="section-desc">
              Imposta le quantità nei campi a sinistra e premi <strong>Calcola risultato</strong> per visualizzare le percentuali e i pesi.
            </p>
          )}

          {message && <div className="calc-alert">{message}</div>}

          <div className="calc-alert" style={{marginTop: 'var(--space-md)'}}>
            Nota metodologica: le stime dipendono da forza della farina, umidità dell’ambiente e tipologia di forno.
          </div>
        </section>
      </div>

      <div className="tool-details-grid">
        <div className="tool-details-main">
          <h2>Formula scientifica e criterio di calcolo</h2>
          <p>{tool.formula}</p>

          <h2>Procedimento raccomandato</h2>
          <ol>
            <li>Imposta il peso della farina o il numero di panetti previsto per il servizio.</li>
            <li>Calcola le dosi di acqua, sale e lievito proporzionate alla temperatura di lavoro.</li>
            <li>Verifica la tenuta in stesura e correggi l’idratazione in base alla farina scelta.</li>
          </ol>

          {tool.bakerTips && tool.bakerTips.length > 0 && (
            <>
              <h2>Consigli tecnici del maestro panificatore</h2>
              <ul className="baker-tips-list">
                {tool.bakerTips.map((tip, idx) => (
                  <li key={idx} className="baker-tip-item">
                    {tip}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="tool-details-sidebar">
          {tool.relatedBlogSlug && (
            <div className="tool-blog-link-card">
              <h3>Manuale pratico per l’impasto</h3>
              <p>
                I parametri chimici, la cinetica enzimatica e i consigli pratici di cottura nella nostra guida dedicata.
              </p>
              <Link href={`/blog/${tool.relatedBlogSlug}`} className="btn btn-secondary btn-small" style={{width: '100%', justifyContent: 'center'}}>
                Consulta la guida completa
              </Link>
            </div>
          )}

          <div className="tool-method-card">
            <h3>Standard Baker&apos;s Math</h3>
            <p>
              Ogni calcolo viene normalizzato sul 100% della farina, garantendo la riproducibilità sia per uso domestico che professionale in pizzeria.
            </p>
          </div>

          <div className="ad-editorial-container" aria-label="Spazio editoriale">
            <span className="ad-editorial-label">Spazio informativo editoriale</span>
          </div>
        </aside>
      </div>

      <section className="tool-faqs-section">
        <div className="section-masthead">
          <div>
            <h2>Domande frequenti e risoluzione dubbi</h2>
            <p className="section-desc">Chiarimenti tecnici e risposte immediate sui dosaggi di questo calcolatore.</p>
          </div>
        </div>
        <div className="faq-grid">
          {tool.faqs && tool.faqs.length > 0 ? (
            tool.faqs.map((faq, idx) => (
              <div key={idx} className="faq-card-item">
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))
          ) : (
            <>
              <div className="faq-card-item">
                <h3>Il risultato è vincolante per l’impasto?</h3>
                <p>No. Fornisce una base di calcolo precisa da adattare al comportamento della farina e alla cottura reale.</p>
              </div>
              <div className="faq-card-item">
                <h3>Le ricette salvate sono private?</h3>
                <p>Sì, rimangono memorizzate esclusivamente nella memoria locale del tuo browser senza alcun invio di dati.</p>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="page-section" style={{borderBottom: 'none'}}>
        <div className="section-masthead">
          <div>
            <h2>Calcolatori correlati</h2>
            <p className="section-desc">Strumenti complementari per completare la formula del tuo impasto.</p>
          </div>
        </div>
        <div className="tools-grid">
          {tools
            .filter((t) => t.id !== tool.id)
            .slice(0, 3)
            .map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
        </div>
      </section>
    </main>
  );
}

export function Favorites() {
  const [items, setItems] = useState<any[]>([]);
  const [undoItem, setUndoItem] = useState<any | null>(null);

  useEffect(() => {
    setItems(load());
  }, []);

  function update(a: any[]) {
    setItems(a);
    save(a);
  }

  function deleteWithUndo(id: string) {
    const toRemove = items.find((x) => x.id === id);
    if (!toRemove) return;
    const remaining = items.filter((x) => x.id !== id);
    update(remaining);
    setUndoItem(toRemove);
  }

  function handleUndo() {
    if (!undoItem) return;
    const restored = [undoItem, ...items];
    update(restored);
    setUndoItem(null);
  }

  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h2>Ricette salvate</h2>
          <p className="section-desc">
            Le schede restano memorizzate nel tuo browser e non richiedono connessione o account.
          </p>
        </div>
        <div className="ledger-label">{items.length} ricette nel dispositivo</div>
      </div>

      {/* Undo Toast Banner */}
      {undoItem && (
        <aside className="undo-toast-strip" role="status" aria-live="polite">
          <div className="undo-toast-message">
            <span>Ricetta &ldquo;{undoItem.name}&rdquo; rimossa dai salvati.</span>
          </div>
          <button type="button" className="btn btn-small" onClick={handleUndo}>
            <Undo2 size={13} aria-hidden="true" />
            <span>Annulla eliminazione</span>
          </button>
        </aside>
      )}

      {items.length ? (
        <div className="tools-grid">
          {items.map((it) => (
            <div className="ledger-box" key={it.id}>
              <div className="ledger-header">
                <h3>{it.name}</h3>
                <span className="ledger-label">{tools.find((t) => t.id === it.toolId)?.name || 'Ricetta'}</span>
              </div>
              <div className="ledger-label">{new Date(it.createdAt).toLocaleDateString('it-IT')}</div>
              <div>
                {(it.results || []).map((r: string, i: number) => (
                  <div className="ledger-row" key={i}>
                    <span className="ledger-row-title">{r}</span>
                  </div>
                ))}
              </div>
              <div className="hero-actions" style={{marginTop: 'var(--space-sm)'}}>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => {
                    const next = window.prompt('Nuovo nome per la ricetta', it.name);
                    if (next) {
                      update(
                        items.map((x) =>
                          x.id === it.id ? {...x, name: next, updatedAt: new Date().toISOString()} : x
                        )
                      );
                    }
                  }}
                >
                  Rinomina
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => deleteWithUndo(it.id)}
                >
                  Elimina
                </button>
                <Link
                  className="btn btn-small"
                  href={`/${tools.find((t) => t.id === it.toolId)?.slug || 'calcolatori'}`}
                >
                  Ricalcola
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="ledger-box" style={{maxWidth: '600px', marginInline: 'auto'}}>
          <h3>Nessuna ricetta salvata</h3>
          <p className="section-desc">
            Compila uno dei 17 calcolatori e premi <strong>Salva ricetta</strong> per ritrovarla in questa sezione.
          </p>
          <div style={{marginTop: 'var(--space-md)'}}>
            <Link className="btn" href="/calcolatori">
              Esplora i calcolatori
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
