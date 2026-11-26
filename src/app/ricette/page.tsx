import Link from 'next/link';
import type {Metadata} from 'next';
import {Favorites} from '@/components/Site';
import {Wheat, Layers, Flame, Utensils} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Ricette benchmark e formule impasto · Impastario',
  description: 'Ricette canoniche per pizza napoletana, teglia alla romana, tonda classica e focaccia ad alta idratazione con calcolo dosi al grammo.',
  alternates: {
    canonical: '/ricette',
  },
  openGraph: {
    title: 'Ricette benchmark per pizza · Impastario',
    description: 'Formule di riferimento per impasti professionali e domestici.',
    url: 'https://impastario.bond/ricette',
    images: [{url: '/og-image.png', width: 1200, height: 630, alt: 'Ricette benchmark per pizza · Impastario'}],
  },
};

const masterRecipes = [
  {
    title: 'Pizza Napoletana Contemporanea',
    badge: 'Biga al 100%',
    badgeClass: 'is-accent',
    icon: Flame,
    desc: 'Cornicione pronunciato e arioso, friabilità esterna e leggerezza con prefermento solido al 45% di idratazione e chiusura al 70%.',
    hydration: '70%',
    fermentation: '18h Biga + 24h Frigo',
    targetTool: '/calcolo-biga-pizza',
  },
  {
    title: 'Pizza in Teglia alla Romana',
    badge: 'Alta Idratazione',
    badgeClass: 'is-secondary',
    icon: Layers,
    desc: 'Fondo croccante in ferro blu, grandi alveoli e mollica fondente. Maturazione prolungata di 48 ore a 4°C per la massima digeribilità.',
    hydration: '80%',
    fermentation: '48h Frigo a 4°C',
    targetTool: '/calcolo-impasto-pizza-in-teglia',
  },
  {
    title: 'Pizza Tonda Classica al Piatto',
    badge: 'Impasto Diretto',
    badgeClass: 'is-tertiary',
    icon: Utensils,
    desc: 'Stesura uniforme a tutto piatto, cornicione contenuto e croccante. Ideale per forni elettrici tradizionali e pietra refrattaria.',
    hydration: '62%',
    fermentation: '24h Temperatura Ambiente',
    targetTool: '/calcolo-idratazione-impasto-pizza',
  },
  {
    title: 'Focaccia ad Alta Idratazione',
    badge: 'Emulsione & Pieghe',
    badgeClass: 'is-accent',
    icon: Wheat,
    desc: 'Superficie dorata con salamoia di acqua e olio EVO, interno soffice a nido d’ape lavorato con laminazione sul banco.',
    hydration: '75%',
    fermentation: '24h Frigo + 4h Appretto',
    targetTool: '/calcolo-idratazione-impasto-pizza',
  },
];

export default function RecipesPage() {
  return (
    <div className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Ricettario dell’impasto</h1>
          <p className="section-desc">
            Formule canoniche per gli stili cardine della panificazione italiana e registro delle tue preparazioni salvate.
          </p>
        </div>
        <div className="ledger-label">4 formule di riferimento</div>
      </div>

      <div className="tools-grid" style={{marginBottom: 'var(--space-2xl)'}}>
        {masterRecipes.map((r) => {
          const Icon = r.icon;
          return (
            <article className={`tool-entry ${r.badgeClass}`} key={r.title}>
              <div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xs)'}}>
                  <span className={`tool-category-tag ${r.badgeClass}`}>{r.badge}</span>
                  <Icon size={16} aria-hidden="true" />
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <div style={{marginTop: 'var(--space-sm)', fontSize: 'var(--text-xs)', color: 'var(--color-ink)', display: 'flex', gap: 'var(--space-md)'}}>
                  <span><strong>Idratazione:</strong> {r.hydration}</span>
                  <span><strong>Processo:</strong> {r.fermentation}</span>
                </div>
              </div>
              <div className="tool-entry-footer">
                <Link className="btn btn-secondary btn-small" href={r.targetTool}>
                  Apri formula nel calcolatore
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="section-masthead" style={{marginTop: 'var(--space-3xl)'}}>
        <div>
          <h2>Le tue ricette salvate nel browser</h2>
          <p className="section-desc">
            Registro personale memorizzato esclusivamente sul tuo dispositivo senza trasmissione di dati.
          </p>
        </div>
      </div>

      <Favorites headingLevel="h2" />
    </div>
  );
}
