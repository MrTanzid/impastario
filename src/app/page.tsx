import Link from 'next/link';
import { HeroWorkbench } from '@/components/HeroWorkbench';
import { DoughTroubleshooter } from '@/components/DoughTroubleshooter';
import { tools } from '@/data/tools';
import { BookOpen, Clock, Scale, ArrowRight, Flame, Layers, Sparkles, ChefHat, ShieldCheck } from 'lucide-react';

export default function Home() {
  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Come risolvere il cornicione gommoso o pallido nella pizza?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Il cornicione gommoso o pallido deriva dall’esaurimento degli zuccheri semplici durante fermentazioni eccessive o da temperature inferiori a 430°C. Si corregge riducendo l’appretto a temperatura ambiente, allungando la maturazione a 4°C, oppure aggiungendo l’1% di malto diastasico nei forni elettrici domestici.',
        },
      },
      {
        '@type': 'Question',
        name: 'Perché l’impasto della pizza si ritira o si strappa in stesura?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'L’impasto che si ritira o si fora presenta una maglia glutinica contratta dovuta a un rapporto P/L elevato della farina o a un appretto troppo breve. Si risolve lasciando riposare i panetti per almeno 3 o 4 ore dopo lo staglio o incrementando l’idratazione di 3 o 4 punti percentuali.',
        },
      },
      {
        '@type': 'Question',
        name: 'Come evitare il fondo bagnato e crudo nella pizza in teglia?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Il fondo crudo in teglia è causato da scarsa trasmissione del calore (teglia non bruciata) o dal rilascio acquoso precoce del latticino. Si corregge infornando a 280°C direttamente sul fondo del forno per i primi 8 / 10 minuti con solo pomodoro, aggiungendo il fior di latte asciugato solo negli ultimi 3 minuti sul ripiano superiore.',
        },
      },
      {
        '@type': 'Question',
        name: 'Come ottenere alveoli grandi e mollica aperta nella pizza?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Alveoli fitti e mollica compatta indicano un reticolo glutinico debole o farina con forza insufficiente sopra il 70% di idratazione. Si corregge impiegando farina di forza tra W 280 e W 320, eseguendo tre serie di pieghe a tre sul banco ogni 20 minuti e chiudendo la massa tra 23 e 24°C.',
        },
      },
    ],
  };

  const homeHowToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Come gestire la cinetica dell’impasto pizza in tre fasi',
    description: 'Metodologia scientifica dalla madia al forno: calcolo termico dell’acqua, maturazione enzimatica a 4°C e cottura rapida sul piano refrattario.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Idratazione e autolisi',
        text: 'Tarare la temperatura dell’acqua con la formula T_acqua = 55 - (T_ambiente + T_farina) per chiudere l’impasto da 23 a 24°C favorendo la corretta formazione del reticolo glutinico.',
        position: 1,
      },
      {
        '@type': 'HowToStep',
        name: 'Maturazione enzimatica',
        text: 'Riporre la massa a 4°C per un periodo da 24 a 48 ore. Al freddo i lieviti rallentano la produzione di gas mentre amilasi e proteasi scindono amidi e glutine in composti digeribili.',
        position: 2,
      },
      {
        '@type': 'HowToStep',
        name: 'Shock termico e spinta',
        text: 'Staglio a tensione bilanciata e cottura su biscotto refrattario da 450 a 485°C per 60 / 90 secondi. L’evaporazione immediata dell’acqua genera la massima espansione del cornicione.',
        position: 3,
      },
    ],
  };

  const homeToolsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Calcolatori per Impasti Pizza e Panificazione',
    description: 'Suite di 17 calcolatori gratuiti per Baker’s Math, idratazione, lievitazione, preimpasti e gestione del forno.',
    itemListElement: tools.map((t, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: t.name,
      url: `https://impastario.bond/${t.slug}`,
      description: t.aeoCapsule || t.intro,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeHowToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeToolsSchema) }}
      />
      <main>
      {/* SECTION 1: Hero Ledge Posture (Split screen with live interactive dough workbench) */}
      <section className="hero-ledge">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-head-block">
              <h1 className="hero-title">
                Impasto pizza,
                <br />
                calcolato al grammo
              </h1>
              <p className="hero-subtitle">
                Dosi esatte al grammo per panetti elastici e cornicione perfetto.
              </p>

              {/* 3 Value Props / Practical Highlights */}
              <div className="hero-value-props">
                <div className="hero-value-item">
                  <div className="value-item-icon icon-secondary">
                    <Scale size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="value-item-title">17 calcolatori dedicati</h3>
                    <p className="value-item-desc">Idratazione, lievito per temperatura, orari, lievito madre, biga, poolish e teglia.</p>
                  </div>
                </div>

                <div className="hero-value-item">
                  <div className="value-item-icon icon-accent">
                    <Flame size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="value-item-title">Precisione professionale</h3>
                    <p className="value-item-desc">Formule basate sulla percentuale del panettiere e curve termiche.</p>
                  </div>
                </div>

                <div className="hero-value-item">
                  <div className="value-item-icon icon-tertiary">
                    <ShieldCheck size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="value-item-title">Nessun account richiesto</h3>
                    <p className="value-item-desc">Calcoli istantanei nel browser con ricette salvate sul tuo dispositivo.</p>
                  </div>
                </div>
              </div>

              <div className="hero-actions">
                <Link className="btn" href="/calcolo-idratazione-impasto-pizza">
                  Calcola idratazione adesso
                </Link>
                <Link className="btn btn-secondary" href="/calcolatori">
                  Tutti i 17 calcolatori
                </Link>
              </div>

              <div className="hero-meta-strip">
                Nessuna registrazione. Calcoli eseguiti in locale nel tuo browser con unità metriche.
              </div>
            </div>

            {/* Right Column: Interactive Live Dough Workbench */}
            <HeroWorkbench />
          </div>

          {/* Quick-Jump Ribbon for Popular Calculators */}
          <div className="hero-quick-ribbon">
            <span className="ribbon-label">Accesso rapido:</span>
            <div className="ribbon-links">
              <Link href="/calcolo-idratazione-impasto-pizza" className="ribbon-chip ribbon-chip-accent">
                <span>Idratazione (68%)</span>
              </Link>
              <Link href="/calcolo-orari-impasto-lievitazione-pizza" className="ribbon-chip ribbon-chip-tertiary">
                <span>Pianificatore orari</span>
              </Link>
              <Link href="/calcolatore-lievito-madre-licoli-pizza" className="ribbon-chip ribbon-chip-tertiary">
                <span>Lievito madre & Li.Co.Li</span>
              </Link>
              <Link href="/calcolo-biga-pizza" className="ribbon-chip ribbon-chip-tertiary">
                <span>Biga 100%</span>
              </Link>
              <Link href="/calcolo-impasto-pizza-in-teglia" className="ribbon-chip ribbon-chip-secondary">
                <span>Pizza in teglia</span>
              </Link>
              <Link href="/calcolo-lievito-pizza" className="ribbon-chip ribbon-chip-secondary">
                <span>Lievito per 24 ore</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Banco di Lavoro & Registro Strumenti (Asymmetric Spotlight + Dense Categorized Ledger) */}
      <section className="page-section" id="calcolatori">
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Banco di lavoro e registro strumenti</h2>
              <p className="section-desc">
                Accesso immediato a 17 calcolatori divisi per area operativa: dalla gestione termica alle formule di miscela farine.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/calcolatori">
              Tutti i 17 calcolatori
            </Link>
          </div>

          <div className="home-tools-split">
            {/* Left Column: Flagship Spotlight Tool Card */}
            <div className="flagship-spotlight-card">
              <h3 className="spotlight-title">Calcolo idratazione e Baker’s Math</h3>
              <p className="spotlight-desc">
                La formula fondante dell’arte bianca. Inserisci la farina come riferimento base 100% e ottieni all’istante le dosi esatte di acqua, lievito fresco o secco e sale marino per qualsiasi quantitativo.
              </p>

              <div className="spotlight-formula-box">
                Idratazione (%) = (Peso Acqua / Peso Farina) × 100
              </div>

              <div className="spotlight-benchmarks">
                <span className="spotlight-chip">Napoletana: dal 62% al 68%</span>
                <span className="spotlight-chip">Teglia: dal 75% all’85%</span>
                <span className="spotlight-chip">Tonda classica: dal 58% al 62%</span>
                <span className="spotlight-chip">Pinsa: dal 75% all’80%</span>
              </div>

              <div style={{ marginTop: 'var(--space-md)' }}>
                <Link href="/calcolo-idratazione-impasto-pizza" className="btn btn-secondary btn-small" style={{ width: '100%', justifyContent: 'center' }}>
                  Apri calcolatore idratazione
                </Link>
              </div>
            </div>

            {/* Right Column: Dense Categorized Technical Switchboard */}
            <div className="dense-ledger-panel">
              <div className="dense-ledger-group">
                <span className="dense-group-title">Fermentazione e controllo orari</span>
                <Link href="/calcolo-orari-impasto-lievitazione-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Pianificatore orari impasto a ritroso</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
                <Link href="/calcolatore-lievito-madre-licoli-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Lievito Madre solido e Li.Co.Li con scorporo</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
                <Link href="/calcolo-lievito-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Dosaggio lievito per temperatura e ore</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
              </div>

              <div className="dense-ledger-group">
                <span className="dense-group-title">Farine e termica</span>
                <Link href="/calcolo-miscela-farine-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Miscela farine e media ponderata W</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
                <Link href="/calcolo-temperatura-acqua-impasto-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Temperatura acqua e Regola del 55</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
              </div>

              <div className="dense-ledger-group">
                <span className="dense-group-title">Preimpasti professionali</span>
                <Link href="/calcolo-biga-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Calcolo biga asciutta al 44% di acqua</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
                <Link href="/calcolo-poolish-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Calcolo poolish liquido al 100% di acqua</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
              </div>

              <div className="dense-ledger-group">
                <span className="dense-group-title">Banco, teglia e forno</span>
                <Link href="/calcolo-peso-panetto-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Peso panetto ideale per diametro</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
                <Link href="/calcolo-impasto-pizza-in-teglia" className="dense-ledger-row">
                  <span className="dense-row-title">Pizza in teglia per misure in centimetri</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
                <Link href="/temperatura-forno-pizza" className="dense-ledger-row">
                  <span className="dense-row-title">Calore forno e gestione piano refrattario</span>
                  <span className="dense-row-arrow">Apri</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: La Cinetica dell'Impasto in Tre Fasi (Horizontal Process Stepper Rail) */}
      <section className="page-section">
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>La cinetica dell’impasto in tre fasi</h2>
              <p className="section-desc">
                Dalla miscelazione iniziale alla spinta termica del forno: i tre momenti chiave della panificazione scientifica.
              </p>
            </div>
          </div>

          <div className="process-stepper-rail">
            {/* Step 1 */}
            <div className="process-step-node">
              <h3 className="step-title">01. Idratazione e autolisi</h3>
              <div className="step-badge-row">
                <span className="step-tag">Fase 1: La Madia</span>
              </div>
              <p className="step-desc">
                La formazione del reticolo glutinico avviene per idrolisi proteica. La temperatura dell’acqua viene tarata sulla farina e sull’attrito per chiudere da 23 a 24°C.
              </p>
              <span className="step-param-chip">Formula: T_acqua = 55 - (T_amb + T_farina)</span>
            </div>

            {/* Step 2 */}
            <div className="process-step-node">
              <h3 className="step-title">02. Maturazione enzimatica</h3>
              <div className="step-badge-row">
                <span className="step-tag">Fase 2: La Cella 4°C</span>
              </div>
              <p className="step-desc">
                A 4°C i lieviti riducono drasticamente la produzione di CO2, mentre le amilasi e le proteasi continuano a predigerire amidi e proteine in zuccheri semplici.
              </p>
              <span className="step-param-chip">Parametro: da 24 a 48 ore a temperatura controllata</span>
            </div>

            {/* Step 3 */}
            <div className="process-step-node">
              <h3 className="step-title">03. Shock termico e spinta</h3>
              <div className="step-badge-row">
                <span className="step-tag">Fase 3: Il Forno</span>
              </div>
              <p className="step-desc">
                Staglio a tensione bilanciata e cottura rapida sul biscotto refrattario. L’evaporazione istantanea genera la massima espansione degli alveoli nel cornicione.
              </p>
              <span className="step-param-chip">Parametro: da 450 a 485°C in 60 / 90 secondi</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Diagnostica Rapida dell'Impasto (Interactive Troubleshooting Workbench) */}
      <section className="page-section">
        <div className="container">
          <DoughTroubleshooter />
        </div>
      </section>

      {/* SECTION 5: Dal Nostro Giornale di Panificazione (Asymmetric Editorial Magazine Spread) */}
      <section className="page-section">
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Dal nostro giornale di panificazione</h2>
              <p className="section-desc">
                Inchieste tecniche, cinetica molecolare della fermentazione e guide pratiche di laboratorio.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/blog">
              Tutti i 13 articoli
            </Link>
          </div>

          <div className="editorial-magazine-grid">
            {/* Left 60%: Major Lead Feature Article */}
            <article className="magazine-lead-story">
              <h3 className="magazine-lead-title">
                <Link href="/blog/maturazione-in-frigorifero-4-gradi" style={{ textDecoration: 'none', color: 'inherit' }}>
                  La maturazione a 4°C: differenze enzimatiche e tempi
                </Link>
              </h3>
              <p className="magazine-lead-subtitle">
                Perché la fermentazione e la maturazione viaggiano a velocità differenti al freddo e come sfruttare la quiescenza dei saccaromiceti per sviluppare zuccheri e profumi.
              </p>

              <aside className="article-callout-box" style={{ marginBlock: 'var(--space-md)' }}>
                <strong>Punto chiave:</strong> A 4°C i lieviti riducono drasticamente l’emissione di gas, mentre le amilasi e le proteasi continuano a predigerire amidi complessi e glutine.
              </aside>

              <div className="article-meta-row" style={{ marginTop: 'auto', paddingTop: 'var(--space-md)' }}>
                <div className="blog-meta-item">
                  <Clock size={14} aria-hidden="true" />
                  <span>Tempo di lettura: 5 min</span>
                </div>
                <Link href="/blog/maturazione-in-frigorifero-4-gradi" className="btn btn-secondary btn-small">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Leggi l’articolo completo</span>
                </Link>
              </div>
            </article>

            {/* Right 40%: Vertical Stack of Compact Dossiers */}
            <div className="magazine-dossier-stack">
              <Link href="/blog/farina-0-o-00-per-pizza-differenze-forza-w" className="magazine-dossier-card">
                <h4 className="magazine-dossier-title">Farina 0 o 00 per pizza: differenze e forza W</h4>
                <p className="magazine-dossier-desc">
                  Cosa cambia tra raffinazione, proteine e tenuta alle lunghe lievitazioni in frigo.
                </p>
              </Link>

              <Link href="/blog/autolisi-pizza-cos-e-tempi-e-come-farla" className="magazine-dossier-card">
                <h4 className="magazine-dossier-title">Autolisi nella pizza: tempi e procedura</h4>
                <p className="magazine-dossier-desc">
                  Il riposo farina e acqua che abbatte i tempi di incordatura ed evita strappi in stesura.
                </p>
              </Link>

              <Link href="/blog/come-stendere-pizza-senza-bucarla-e-senza-farla-ritirare" className="magazine-dossier-card">
                <h4 className="magazine-dossier-title">Stendere la pizza senza bucarla o farla ritirare</h4>
                <p className="magazine-dossier-desc">
                  Come riconoscere il panetto pronto ed eliminare l’effetto elastico a molla sul banco.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Le 4 Scuole della Pizza Italiana: Anatomia e Formule (Tactile Style Archetypes) */}
      <section className="page-section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Le 4 scuole della pizza italiana: anatomia e formule</h2>
              <p className="section-desc">
                Quattro stili iconici decodificati: idratazione, cinetica termica, struttura della mollica e strumenti per replicarli.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/ricette">
              <ChefHat size={14} aria-hidden="true" />
              <span>Tutte le ricette benchmark</span>
            </Link>
          </div>

          <div className="styles-anatomy-grid">
            {/* School 1: Napoletana Contemporanea */}
            <article className="style-anatomy-card">
              <div className="style-card-header">
                <span className="tool-category-tag is-accent">Tradizione & Alta Idratazione</span>
                <span className="style-card-number">01</span>
              </div>
              <h3 className="style-card-title">Pizza Napoletana Contemporanea</h3>
              <p className="style-card-desc">
                Cornicione a canotto pronunciato con alveolatura esplosiva, disco sottile e fondente al centro. Fermentazione con prefermento per massima leggerezza.
              </p>

              <div className="style-metric-row">
                <div className="style-metric-item">
                  <span className="style-metric-label">Idratazione</span>
                  <span className="style-metric-val">68% / 72%</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Cottura</span>
                  <span className="style-metric-val">480°C in 60 / 90 sec</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Fermentazione</span>
                  <span className="style-metric-val">24h a 4°C o biga</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Panetto</span>
                  <span className="style-metric-val">da 260 a 280 g</span>
                </div>
              </div>

              <div className="style-card-footer">
                <Link href="/calcolo-idratazione-impasto-pizza" className="btn btn-secondary btn-small">
                  <span>Calcola impasto napoletana</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* School 2: Pizza in Teglia alla Romana */}
            <article className="style-anatomy-card">
              <div className="style-card-header">
                <span className="tool-category-tag is-secondary">Cottura Croccante & Nido d’Ape</span>
                <span className="style-card-number">02</span>
              </div>
              <h3 className="style-card-title">Pizza in Teglia alla Romana</h3>
              <p className="style-card-desc">
                Sviluppo verticale imponente con alveoli a nido d’ape, base scrocchiarella e superficie soffice. Ideale per forni domestici grazie alla teglia in ferro blu.
              </p>

              <div className="style-metric-row">
                <div className="style-metric-item">
                  <span className="style-metric-label">Idratazione</span>
                  <span className="style-metric-val">80% / 85%</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Cottura</span>
                  <span className="style-metric-val">280°C in 12 min</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Fermentazione</span>
                  <span className="style-metric-val">48h in frigo a 4°C</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Panetto</span>
                  <span className="style-metric-val">550 g per 30x40 cm</span>
                </div>
              </div>

              <div className="style-card-footer">
                <Link href="/calcolo-impasto-pizza-in-teglia" className="btn btn-secondary btn-small">
                  <span>Calcola dosi teglia</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* School 3: Pizza Tonda Tradizionale */}
            <article className="style-anatomy-card">
              <div className="style-card-header">
                <span className="tool-category-tag is-tertiary">Bassa Idratazione & Friabilità</span>
                <span className="style-card-number">03</span>
              </div>
              <h3 className="style-card-title">Pizza Tonda Tradizionale</h3>
              <p className="style-card-desc">
                Disco steso finissimo fino al bordo, cornicione basso e croccantezza uniforme su tutta la superficie. Impasto diretto a rapida digestione.
              </p>

              <div className="style-metric-row">
                <div className="style-metric-item">
                  <span className="style-metric-label">Idratazione</span>
                  <span className="style-metric-val">58% / 60%</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Cottura</span>
                  <span className="style-metric-val">320°C in 3 / 4 min</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Fermentazione</span>
                  <span className="style-metric-val">8 / 12h ambiente</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Panetto</span>
                  <span className="style-metric-val">da 180 a 200 g</span>
                </div>
              </div>

              <div className="style-card-footer">
                <Link href="/calcolo-peso-panetto-pizza" className="btn btn-secondary btn-small">
                  <span>Calcola grammatura</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* School 4: Pinsa Romana Moderna */}
            <article className="style-anatomy-card">
              <div className="style-card-header">
                <span className="tool-category-tag is-accent">Multicereali & Prefermento</span>
                <span className="style-card-number">04</span>
              </div>
              <h3 className="style-card-title">Pinsa Romana Moderna</h3>
              <p className="style-card-desc">
                Forma ovale allungata, farina di frumento unita a soia e riso. Crosta vitrea sottile all’esterno con cavità d’aria interne totalmente vuote.
              </p>

              <div className="style-metric-row">
                <div className="style-metric-item">
                  <span className="style-metric-label">Idratazione</span>
                  <span className="style-metric-val">75% / 80%</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Cottura</span>
                  <span className="style-metric-val">300°C in 5 min</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Fermentazione</span>
                  <span className="style-metric-val">da 48 a 72h con biga</span>
                </div>
                <div className="style-metric-item">
                  <span className="style-metric-label">Panetto</span>
                  <span className="style-metric-val">da 300 a 350 g</span>
                </div>
              </div>

              <div className="style-card-footer">
                <Link href="/calcolo-biga-pizza" className="btn btn-secondary btn-small">
                  <span>Calcola biga e rinfresco</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
