'use client';

import {useState, useMemo} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {Flame, Scale, Minus, Plus} from 'lucide-react';

interface Preset {
  id: string;
  name: string;
  hydration: number; // percentage e.g. 68
  panettoWeight: number; // grams e.g. 280
  saltPct: number; // percentage e.g. 2.8
  yeastPct: number; // percentage e.g. 0.2
  wStrength: string;
  tempOven: string;
  hours: string;
}

const presets: Preset[] = [
  {
    id: 'napoletana',
    name: 'Napoletana 68%',
    hydration: 68,
    panettoWeight: 280,
    saltPct: 2.8,
    yeastPct: 0.18,
    wStrength: 'W 280 - 320',
    tempOven: '430°C - 485°C',
    hours: '24h (18h frigo + 6h T.A.)',
  },
  {
    id: 'teglia',
    name: 'Teglia Romana 75%',
    hydration: 75,
    panettoWeight: 600,
    saltPct: 2.5,
    yeastPct: 0.35,
    wStrength: 'W 320 - 360',
    tempOven: '250°C - 280°C',
    hours: '48h frigo a 4°C',
  },
  {
    id: 'romana',
    name: 'Tonda Bassa 60%',
    hydration: 60,
    panettoWeight: 200,
    saltPct: 2.5,
    yeastPct: 0.3,
    wStrength: 'W 220 - 250',
    tempOven: '320°C - 350°C',
    hours: '12h a T.A.',
  },
  {
    id: 'canotto',
    name: 'Canotto 72%',
    hydration: 72,
    panettoWeight: 270,
    saltPct: 2.8,
    yeastPct: 0.2,
    wStrength: 'W 300 - 340',
    tempOven: '450°C - 480°C',
    hours: '36h maturazione',
  },
];

export function HeroWorkbench() {
  const [selectedId, setSelectedId] = useState('napoletana');
  const [count, setCount] = useState(6);

  const current = useMemo(
    () => presets.find((p) => p.id === selectedId) || presets[0],
    [selectedId]
  );

  const calc = useMemo(() => {
    const totalDough = count * current.panettoWeight;
    // Total dough = flour * (1 + hyd + salt + yeast)
    const factor = 1 + current.hydration / 100 + current.saltPct / 100 + current.yeastPct / 100;
    const flour = Math.round(totalDough / factor);
    const water = Math.round((flour * current.hydration) / 100);
    const salt = Math.round(((flour * current.saltPct) / 100) * 10) / 10;
    const yeast = Math.round(((flour * current.yeastPct) / 100) * 10) / 10;

    return {
      totalDough,
      flour,
      water,
      salt,
      yeast,
    };
  }, [current, count]);

  return (
    <div className="ledger-box hero-workbench-card">
      <div className="ledger-header">
        <div>
          <h2>Banco di prova interattivo</h2>
          <span className="ledger-label">Seleziona lo stile e varia i panetti</span>
        </div>
        <div className="workbench-panetti-stepper">
          <button
            type="button"
            className="stepper-btn"
            onClick={() => setCount((c) => Math.max(1, c - 1))}
            aria-label="Riduci numero di panetti"
          >
            <Minus size={13} aria-hidden="true" />
          </button>
          <span className="stepper-val">
            <strong>{count}</strong> {count === 1 ? 'panetto' : 'panetti'}
          </span>
          <button
            type="button"
            className="stepper-btn"
            onClick={() => setCount((c) => Math.min(50, c + 1))}
            aria-label="Aumenta numero di panetti"
          >
            <Plus size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Preset Style Selectors */}
      <div className="workbench-styles-strip" role="tablist" aria-label="Stili di pizza preimpostati">
        {presets.map((p, idx) => {
          const isSelected = p.id === selectedId;
          const styleFlavor =
            p.id === 'teglia' ? 'tab-secondary' : p.id === 'romana' ? 'tab-tertiary' : 'tab-accent';
          return (
            <button
              key={p.id}
              id={`workbench-tab-${p.id}`}
              type="button"
              className={`workbench-style-tab ${styleFlavor} ${isSelected ? 'is-active' : ''}`}
              onClick={() => setSelectedId(p.id)}
              onKeyDown={(e) => {
                let nextIdx: number | null = null;
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % presets.length;
                else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + presets.length) % presets.length;
                else if (e.key === 'Home') nextIdx = 0;
                else if (e.key === 'End') nextIdx = presets.length - 1;
                if (nextIdx !== null) {
                  e.preventDefault();
                  const next = presets[nextIdx];
                  setSelectedId(next.id);
                  document.getElementById(`workbench-tab-${next.id}`)?.focus();
                }
              }}
              role="tab"
              tabIndex={isSelected ? 0 : -1}
              aria-selected={isSelected}
              aria-controls="workbench-dough-panel"
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Live Calculated Ingredient Rows */}
      <div
        id="workbench-dough-panel"
        className="workbench-rows-wrap"
        role="tabpanel"
        aria-labelledby={`workbench-tab-${current.id}`}
      >
        <div className="ledger-row">
          <span className="ledger-row-title">
            Farina ({current.wStrength})
            <span className="row-badge badge-tertiary">Grano</span>
          </span>
          <span className="ledger-row-val">{calc.flour.toLocaleString('it-IT')} g</span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-title">Acqua ({current.hydration}%)</span>
          <span className="ledger-row-val">{calc.water.toLocaleString('it-IT')} g</span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-title">Sale marino fine ({current.saltPct}%)</span>
          <span className="ledger-row-val">{calc.salt.toLocaleString('it-IT')} g</span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-title">
            Lievito di birra fresco
            <span className="row-badge badge-secondary">Fermento</span>
          </span>
          <span className="ledger-row-val">{calc.yeast.toLocaleString('it-IT')} g</span>
        </div>
        <div className="ledger-row highlight-row">
          <span className="ledger-row-title">
            <strong>Impasto totale ({count} × {current.panettoWeight}g)</strong>
          </span>
          <span className="ledger-row-val highlight-val">
            {calc.totalDough.toLocaleString('it-IT')} g
          </span>
        </div>
      </div>

      {/* Baker Parameters Bar */}
      <div className="workbench-params-grid">
        <div className="param-item param-secondary">
          <span className="param-label">Maturazione</span>
          <span className="param-val">{current.hours}</span>
        </div>
        <div className="param-item param-tertiary">
          <span className="param-label">Cottura piano</span>
          <span className="param-val">{current.tempOven}</span>
        </div>
      </div>

      {/* Local high-speed editorial dough photography for optimal LCP */}
      <div>
        <div
          className="ledger-slot-photo workbench-slot-photo"
          data-slot="kneading"
          data-alt="Mani che impastano su banco infarinato"
        >
          <Image
            src="/images/kneading-dough.jpg"
            width={1280}
            height={853}
            priority
            sizes="(max-width: 60rem) 100vw, 520px"
            alt="Mani di panificatore che impastano l’impasto per pizza su banco infarinato"
          />
        </div>
        <div className="photo-caption">
          Laboratorio Impastario · Impastamento manuale e incordatura su banco di lavoro
        </div>
      </div>
    </div>
  );
}
