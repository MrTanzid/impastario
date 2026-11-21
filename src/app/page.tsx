import Link from 'next/link';
import {HeroWorkbench} from '@/components/HeroWorkbench';
import {BookOpen, Clock, Scale, ShieldCheck, Flame, Bookmark} from 'lucide-react';

export default function Home() {
  return (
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
              <Link href="/calcolo-pizza-in-teglia" className="ribbon-chip ribbon-chip-secondary">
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

              <div style={{marginTop: 'var(--space-md)'}}>
                <Link href="/calcolo-idratazione-impasto-pizza" className="btn btn-secondary btn-small" style={{width: '100%', justifyContent: 'center'}}>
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
                <Link href="/calcolo-pizza-in-teglia" className="dense-ledger-row">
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

      {/* SECTION 4: Reologia delle Farine & Scala Chopin (Tactile Technical Matrix Board) */}
      <section className="page-section">
        <div className="container">
          <div className="reology-matrix-panel">
            <div className="section-masthead" style={{borderTop: 'none', paddingTop: 0}}>
              <div>
                <h2>Reologia e classificazione farine (Scala W)</h2>
                <p className="section-desc">
                  La matrice scientifica per prevedere assorbimento d’acqua, stabilità meccanica e tempi di fermentazione ottimali.
                </p>
              </div>
              <Link className="btn btn-secondary btn-small" href="/glossario">
                <Bookmark size={14} aria-hidden="true" />
                <span>Glossario completo</span>
              </Link>
            </div>

            <p className="mobile-scroll-hint" aria-hidden="true">
              ← Scorri la tabella per visualizzare tutti i parametri di forza W →
            </p>

            <div className="reology-table-wrapper" tabIndex={0} role="region" aria-label="Matrice reologica e classificazione farine">
              <table className="reology-table">
                <thead>
                  <tr>
                    <th>Classificazione Farina</th>
                    <th>Forza Alveografica W</th>
                    <th>Rapporto P/L</th>
                    <th>Assorbimento H2O</th>
                    <th>Tempo Maturazione</th>
                    <th>Destinazione Consigliata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Farina Debole</strong></td>
                    <td className="num">W 160 / 200</td>
                    <td className="num">0.40 / 0.50</td>
                    <td className="num">50% / 55%</td>
                    <td>da 2 a 6 ore a temperatura ambiente</td>
                    <td>Biscotti, crostate e rinfreschi rapidi</td>
                  </tr>
                  <tr>
                    <td><strong>Farina Media</strong></td>
                    <td className="num">W 220 / 260</td>
                    <td className="num">0.50 / 0.60</td>
                    <td className="num">58% / 62%</td>
                    <td>da 8 a 12 ore a giornata</td>
                    <td>Pizza tonda classica e focaccia semplice</td>
                  </tr>
                  <tr>
                    <td><strong>Farina di Forza</strong></td>
                    <td className="num">W 280 / 320</td>
                    <td className="num">0.55 / 0.70</td>
                    <td className="num">65% / 72%</td>
                    <td>da 24 a 48 ore in frigo a 4°C</td>
                    <td>Pizza napoletana contemporanea e biga</td>
                  </tr>
                  <tr>
                    <td><strong>Farina Forte / Manitoba</strong></td>
                    <td className="num">W 340 / 400</td>
                    <td className="num">0.65 / 0.80</td>
                    <td className="num">75% / 85%</td>
                    <td>da 48 a 72 ore in frigo a 4°C</td>
                    <td>Pizza in teglia alla romana e grandi lievitati</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="glossary-quick-strip">
              <span className="glossary-quick-label">Termini dal glossario:</span>
              <Link href="/glossario#alveolatura" className="glossary-pill-link">Alveolatura</Link>
              <Link href="/glossario#appretto" className="glossary-pill-link">Appretto</Link>
              <Link href="/glossario#autolisi" className="glossary-pill-link">Autolisi</Link>
              <Link href="/glossario#biga" className="glossary-pill-link">Biga</Link>
              <Link href="/glossario#biscotto-di-casapulla" className="glossary-pill-link">Biscotto di Casapulla</Link>
              <Link href="/glossario#rapporto-pl" className="glossary-pill-link">Rapporto P/L</Link>
            </div>
          </div>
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
              Tutti i 6 articoli
            </Link>
          </div>

          <div className="editorial-magazine-grid">
            {/* Left 60%: Major Lead Feature Article */}
            <article className="magazine-lead-story">
              <h3 className="magazine-lead-title">
                <Link href="/blog/maturazione-in-frigorifero-4-gradi" style={{textDecoration: 'none', color: 'inherit'}}>
                  La maturazione a 4°C: differenze enzimatiche e tempi
                </Link>
              </h3>
              <p className="magazine-lead-subtitle">
                Perché la fermentazione e la maturazione viaggiano a velocità differenti al freddo e come sfruttare la quiescenza dei saccaromiceti per sviluppare zuccheri e profumi.
              </p>

              <aside className="article-callout-box" style={{marginBlock: 'var(--space-md)'}}>
                <strong>Punto chiave:</strong> A 4°C i lieviti riducono drasticamente l’emissione di gas, mentre le amilasi e le proteasi continuano a predigerire amidi complessi e glutine.
              </aside>

              <div className="article-meta-row" style={{marginTop: 'auto', paddingTop: 'var(--space-md)'}}>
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
              <Link href="/blog/guida-idratazioni-alte-oltre-75" className="magazine-dossier-card">
                <h4 className="magazine-dossier-title">Guida alle idratazioni alte oltre il 75%</h4>
                <p className="magazine-dossier-desc">
                  Incordatura progressiva, laminazione sul banco e pieghe di rinforzo per evitare che l’impasto collassi.
                </p>
              </Link>

              <Link href="/blog/biga-vs-poolish-guida-completa" className="magazine-dossier-card">
                <h4 className="magazine-dossier-title">Biga contro Poolish: guida comparativa</h4>
                <p className="magazine-dossier-desc">
                  Preimpasto solido o liquido: acidità acetica contro acidità lattica nella spinta del cornicione.
                </p>
              </Link>

              <Link href="/blog/temperatura-acqua-regola-del-55" className="magazine-dossier-card">
                <h4 className="magazine-dossier-title">La Regola del 55 e la temperatura dell’acqua</h4>
                <p className="magazine-dossier-desc">
                  La formula dei tre fattori per chiudere la massa da 23 a 24°C considerando ambiente, farina e attrito della spirale.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Matrice Benchmark degli Stili di Pizza (High-Density Comparative Matrix) */}
      <section className="page-section" style={{borderBottom: 'none'}}>
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Matrice benchmark degli stili di pizza italiani</h2>
              <p className="section-desc">
                Parametri standard di idratazione, peso panetto, tempi di maturazione e temperatura di cottura per ciascuna specialità.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/ricette">
              Tutte le ricette benchmark
            </Link>
          </div>

          <p className="mobile-scroll-hint" aria-hidden="true">
            ← Scorri la tabella per confrontare tutti gli stili e parametri →
          </p>

          <div className="benchmark-table-wrapper" tabIndex={0} role="region" aria-label="Tabella comparativa stili di pizza">
            <table className="benchmark-table">
              <thead>
                <tr>
                  <th>Stile di Pizza</th>
                  <th>Idratazione Media</th>
                  <th>Peso Panetto</th>
                  <th>Fermentazione</th>
                  <th>Temperatura Forno</th>
                  <th>Caratteristica Principale</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Pizza Napoletana STG</strong></td>
                  <td className="num">dal 62% al 68%</td>
                  <td className="num">da 250 a 280 g</td>
                  <td>da 18 a 24 ore (mista frigo e ambiente)</td>
                  <td className="num">da 450 a 485°C (in 60 / 90 secondi)</td>
                  <td>Cornicione soffice a canotto, disco sottilissimo e morbido</td>
                </tr>
                <tr>
                  <td><strong>Pizza in Teglia alla Romana</strong></td>
                  <td className="num">dal 75% all’85%</td>
                  <td className="num">550 g per teglia 30 per 40 cm</td>
                  <td>da 24 a 48 ore in frigo a 4°C</td>
                  <td className="num">da 280 a 300°C (in 10 / 12 minuti)</td>
                  <td>Fondo dorato e croccante con mollica fortemente alveolata</td>
                </tr>
                <tr>
                  <td><strong>Pizza Tonda Tradizionale</strong></td>
                  <td className="num">dal 58% al 62%</td>
                  <td className="num">da 180 a 220 g</td>
                  <td>da 8 a 12 ore a temperatura ambiente</td>
                  <td className="num">da 320 a 350°C (in 3 / 4 minuti)</td>
                  <td>Stesura uniforme, friabilità marcata e croccantezza diffusa</td>
                </tr>
                <tr>
                  <td><strong>Pinsa Romana Moderna</strong></td>
                  <td className="num">dal 75% all’80%</td>
                  <td className="num">da 300 a 350 g</td>
                  <td>da 48 a 72 ore con prefermento</td>
                  <td className="num">300°C (in 5 / 6 minuti)</td>
                  <td>Forma ovale, mix frumento, soia e riso con crosta friabile e interno vuoto</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
