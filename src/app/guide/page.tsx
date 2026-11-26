import Link from 'next/link';
import type {Metadata} from 'next';
import {tools} from '@/data/tools';

interface GuideItem {
  title: string;
  formula: string;
  body: string;
  example: string;
  toolId: string;
  blogSlug?: string;
}

const guides: GuideItem[] = [
  {
    title: 'Come calcolare l’idratazione della pizza',
    formula: 'Idratazione (%) = (Acqua ÷ Farina) × 100',
    body: 'Nella percentuale del panettiere (Baker’s Math) la farina rappresenta sempre la base 100%. Con 700 g d’acqua su 1.000 g di farina ottieni un impasto al 70%. Salire oltre il 68% richiede farine con forza W 280–340 e inserimento progressivo dell’acqua a filo.',
    example: 'Esempio 1 kg farina al 65%: 650 g acqua · 25 g sale · 1,5 g lievito fresco.',
    toolId: 'idratazione',
    blogSlug: 'guida-idratazioni-alte-oltre-75',
  },
  {
    title: 'Quanta acqua serve per 1 kg di farina',
    formula: 'Acqua (g) = 1.000 × (Target % ÷ 100)',
    body: 'Per la tonda classica servono 580–620 g d’acqua (58–62%); per la napoletana verace o contemporanea 620–700 g (62–70%); per la teglia alla romana 750–850 g (75–85%). Se l’impasto risulta appiccicoso, non aggiungere farina sul banco ma esegui due serie di pieghe dopo 20 minuti di riposo.',
    example: 'Forno domestico 250°C: mantieniti tra 630 g e 670 g per evitare di seccare la pasta.',
    toolId: 'idratazione',
    blogSlug: 'impasto-pizza-forno-domestico-250-gradi',
  },
  {
    title: 'Come preparare la biga per la pizza',
    formula: 'Acqua biga = Farina in biga × 0,45 | Lievito = 1%',
    body: 'La biga è un preimpasto asciutto al 44–45% di idratazione lasciato maturare 16–24 ore a 16–18°C. La farina va appena intrisa senza formare una maglia liscia; sviluppa acido acetico che regala tenacità, alveoli aperti e cornicione croccante.',
    example: 'Biga 50% su 1 kg: 500 g farina + 225 g acqua + 5 g lievito fresco; chiusura con 500 g farina e 455 g acqua (68%).',
    toolId: 'biga',
    blogSlug: 'biga-vs-poolish-guida-completa',
  },
  {
    title: 'Differenza tra biga e poolish',
    formula: 'Poolish = 100% acqua (1:1) | Biga = 45% acqua',
    body: 'La biga (solida) produce acidità acetica, maggiore spinta verticale e tenuta su lunghe maturazioni; il poolish (liquido 1:1 con 0,1–0,5% lievito) produce acidità lattica, stesura facilissima senza effetto molla e mollica scioglievole.',
    example: 'Poolish 30% per 12h a 20°C: 300 g farina + 300 g acqua + 0,3 g lievito fresco.',
    toolId: 'poolish',
    blogSlug: 'biga-vs-poolish-guida-completa',
  },
  {
    title: 'Quanto lievito usare per 24 ore',
    formula: 'Curva termica Q10: ogni +10°C dimezza il lievito necessario',
    body: 'Su 1 kg di farina per 24 ore a temperatura ambiente (20–22°C) bastano 0,8–1,2 g di lievito fresco. Se maturi 18–20 ore in frigorifero a 4°C più 4–6 ore di appretto a T.A., usa circa 2–2,5 g di lievito fresco per compensare la fase fredda.',
    example: 'Conversione rapida: 3 g lievito fresco = 1 g lievito secco attivo.',
    toolId: 'lievitazione',
    blogSlug: 'quanto-lievito-usare-impasto-pizza-24-ore',
  },
  {
    title: 'Come calcolare il peso del panetto',
    formula: 'Area (cm²) = π × (Diametro ÷ 2)² × Densità stile',
    body: 'La superficie del disco cresce col quadrato del raggio: passare da 30 cm (706 cm²) a 34 cm (908 cm²) aumenta l’impasto necessario di quasi il 29%. Per la napoletana da 30–32 cm usa panetti da 260–280 g; per la romana sottile scendi a 170–190 g.',
    example: 'Aumenta il panetto di 15 g se superi il 70% di idratazione in forni molto caldi.',
    toolId: 'peso-panetto',
  },
  {
    title: 'Quale temperatura usare per la pizza',
    formula: 'Napoletana 450–485°C · Tonda 320°C · Teglia 250–280°C',
    body: 'Il tempo di cottura è inversamente proporzionale alla temperatura: 60–90 secondi su biscotto refrattario per la napoletana; 12–15 minuti in teglia di ferro blu a 280°C; 4–6 minuti nel forno di casa preriscaldato 45 minuti su piastra d’acciaio con grill finale.',
    example: 'Forno di casa: primi 8 min sul fondo per la teglia, poi ripiano alto senza mozzarella bruciata.',
    toolId: 'forno',
    blogSlug: 'guida-forno-pizza-temperature-e-piani',
  },
  {
    title: 'Come scegliere la farina (Forza W e P/L)',
    formula: 'W medio = (Peso₁ × W₁ + Peso₂ × W₂) ÷ Peso totale',
    body: 'La forza W misura l’energia della farina a trattenere gas durante la lievitazione: W 200–240 per impasti in giornata, W 280–320 per 24 ore a 4°C, W 340+ per 48–72 ore o biga. Tagliando una Tipo 00 debole con Manitoba si ottiene la forza esatta desiderata.',
    example: '700 g farina W 280 + 300 g W 180 = miscela equilibrata a W 250.',
    toolId: 'farine',
    blogSlug: 'guida-idratazioni-alte-oltre-75',
  },
  {
    title: 'Come calcolare il food cost della pizza',
    formula: 'Food Cost (%) = (Costo materie prime ÷ Prezzo netto IVA) × 100',
    body: 'In pizzeria una Margherita sana mantiene un’incidenza materie prime tra il 14% e il 18% sul prezzo netto IVA, mentre pizze farcite o gourmet oscillano tra il 22% e il 28%. Ricorda di pesare sempre il condimento (80 g pomodoro, 90–100 g fiordilatte) e includere il cartone d’asporto.',
    example: 'Costo materie prime € 1,80 con target 20% = prezzo obiettivo € 9,00 IVA esclusa.',
    toolId: 'food-cost',
  },
  {
    title: 'Come calcolare l’impasto per pizza in teglia',
    formula: 'Impasto (g) = Base (cm) × Altezza (cm) × 0,55 g/cm²',
    body: 'Per la pizza in teglia alla romana croccante e alveolata moltiplica l’area della teglia in cm² per 0,55 (oppure 0,60 per una base più alta e soffice). Con idratazione all’80%, farina W 330–350 e 48 ore a 4°C ottieni la classica struttura a nido d’ape.',
    example: 'Teglia 30×40 cm (1.200 cm²) × 0,55 = 660 g di impasto (361 g farina + 289 g acqua).',
    toolId: 'teglia',
    blogSlug: 'guida-pizza-in-teglia-alla-romana',
  },
];

export const metadata: Metadata = {
  title: 'Guide Pratiche sulla Pizza: Formule, Dosi e Cottura',
  description: 'Manuali pratici passo passo con formule Baker’s Math, esempi al grammo per idratazione, biga, poolish, temperatura forno e pizza in teglia.',
  alternates: {
    canonical: '/guide',
  },
  openGraph: {
    title: 'Guide Pratiche sulla Pizza · Impastario',
    description: 'Manuali tecnici, formule applicate ed esempi di calcolo per impasti di precisione.',
    url: 'https://impastario.bond/guide',
    images: [{url: '/og-image.png', width: 1200, height: 630, alt: 'Guide Pratiche Pizza Impastario'}],
  },
};

export default function GuidePage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Guide pratiche di panificazione</h1>
          <p className="section-desc">
            Manuali tecnici con formule matematiche, parametri reologici ed esempi svolti al grammo per ogni fase dell’impasto.
          </p>
        </div>
        <div className="ledger-label">{guides.length} guide tecniche</div>
      </div>

      <div className="tools-grid">
        {guides.map((g, i) => {
          const targetTool = tools.find((t) => t.id === g.toolId)!;
          return (
            <article className="tool-entry" key={g.title}>
              <div>
                <div style={{marginBottom: 'var(--space-2xs)'}}>
                  <span className="tool-category-tag">Manuale {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2>{g.title}</h2>
                <p style={{fontWeight: 700, fontSize: 'var(--text-xs)', marginTop: 'var(--space-xs)', color: 'var(--color-ink)'}}>
                  {g.formula}
                </p>
                <p style={{marginTop: 'var(--space-xs)'}}>{g.body}</p>
                <p style={{marginTop: 'var(--space-xs)', fontSize: 'var(--text-xs)', color: 'var(--color-muted)'}}>
                  {g.example}
                </p>
              </div>
              <div className="tool-entry-footer" style={{gap: 'var(--space-xs)', flexWrap: 'wrap'}}>
                <Link className="btn btn-secondary btn-small" href={`/${targetTool.slug}`}>
                  Apri {targetTool.name}
                </Link>
                {g.blogSlug && (
                  <Link className="footer-link" href={`/blog/${g.blogSlug}`}>
                    Approfondisci
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
