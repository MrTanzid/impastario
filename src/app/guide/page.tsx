import Link from 'next/link';
import {tools} from '@/data/tools';

const guides = [
  [
    'Come calcolare l’idratazione della pizza',
    'Con 700 g d’acqua per 1.000 g di farina, il calcolo è 700 ÷ 1.000 × 100 = 70%. Un valore più alto richiede attenzione a farina, impastamento e gestione.',
    'idratazione',
  ],
  [
    'Quanta acqua serve per 1 kg di farina',
    'Al 60% servono 600 g; al 70% servono 700 g. Parti da una percentuale che riesci a gestire e annota le variazioni.',
    'idratazione',
  ],
  [
    'Come preparare la biga per la pizza',
    'La biga è un preimpasto a idratazione contenuta. Calcola la quota di farina e acqua e considera tempo e temperatura come variabili.',
    'biga',
  ],
  [
    'Differenza tra biga e poolish',
    'Sono due preimpasti con idratazioni diverse e comportamenti distinti. Imposta quote e quantità e confronta le ricette nelle condizioni reali.',
    'poolish',
  ],
  [
    'Quanto lievito usare per 24 ore',
    'Non esiste una dose valida per ogni farina e temperatura. Il tempo da solo non basta: osserva l’impasto e considera l’ambiente.',
    'lievitazione',
  ],
  [
    'Come calcolare il peso del panetto',
    'La superficie cresce con il quadrato del raggio. Stile, stesura e spessore aiutano a definire il peso adatto.',
    'peso-panetto',
  ],
  [
    'Quale temperatura usare per la pizza napoletana',
    'Il forno e la superficie di cottura influenzano il calore effettivo. Osserva fondo, cornicione e tempi del tuo forno.',
    'forno',
  ],
  [
    'Come scegliere la farina per pizza',
    'La forza W è utile, ma non descrive da sola assorbimento e comportamento. Considera le indicazioni del produttore e prova la farina.',
    'farine',
  ],
  [
    'Come calcolare il food cost di una pizza',
    'Calcola il costo della porzione da prezzo e quantità acquistata. L’incidenza ingredienti è distinta dal margine; valuta gli altri costi separatamente.',
    'food-cost',
  ],
  [
    'Come preparare l’impasto per pizza in teglia',
    'Misura la superficie della teglia e scegli una densità come riferimento. Idratazione e stesura cambiano la resa.',
    'teglia',
  ],
];

export const metadata = {
  title: 'Guide pratiche sulla pizza e panificazione',
  description: 'Guide tecniche e calcoli di esempio per impasti, idratazione, lievitazione, biga e cottura nel forno.',
  alternates: {
    canonical: '/guide',
  },
  openGraph: {
    title: 'Guide pratiche sulla pizza · Impastario',
    description: 'Manuali tecnici e formule applicate per impasti di precisione.',
    url: 'https://impastario.bond/guide',
    images: ['/og-image.svg'],
  },
};

export default function GuidePage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h2>Guide pratiche di panificazione</h2>
          <p className="section-desc">
            Manuali tecnici, formule applicate ed esempi di calcolo per guidare i tuoi impasti.
          </p>
        </div>
        <div className="ledger-label">{guides.length} guide disponibili</div>
      </div>

      <div className="tools-grid">
        {guides.map(([title, body, id], i) => (
          <article className="tool-entry" key={title}>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
            <div className="tool-entry-footer">
              <span className="tool-category-tag">Manuale {String(i + 1).padStart(2, '0')}</span>
              <Link className="footer-link" href={'/' + tools.find((t) => t.id === id)!.slug}>
                Apri calcolatore
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
