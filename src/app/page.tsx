import Link from 'next/link';
import {getSortedTools} from '@/data/tools';
import {getSortedBlogArticles} from '@/data/blog';
import {ToolCard} from '@/components/Site';
import {HeroWorkbench} from '@/components/HeroWorkbench';
import {BookOpen, Clock, Scale, ShieldCheck, Flame} from 'lucide-react';

export default function Home() {
  const sortedTools = getSortedTools();
  const featured = sortedTools.slice(0, 6);
  const latestArticles = getSortedBlogArticles().slice(0, 3);

  return (
    <main>
      {/* Hero Ledge Section - Full screen viewport height on entry */}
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
              <Link href="/calcolo-peso-panetto-pizza" className="ribbon-chip ribbon-chip-tertiary">
                <span>Peso panetto</span>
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

      {/* Core Calculators Section */}
      <section className="page-section" id="calcolatori">
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>I calcolatori principali</h2>
              <p className="section-desc">
                Rapporti esatti tra farina, liquidi, preimpasti e temperature per risultati ripetibili.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/calcolatori">
              Tutti i 17 calcolatori
            </Link>
          </div>

          <div className="tools-grid">
            {featured.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blog Section */}
      <section className="page-section">
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Dal nostro Blog di panificazione</h2>
              <p className="section-desc">
                Approfondimenti tecnici, chimica della maturazione, gestione delle alte idratazioni e matrici comparative.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/blog">
              Tutti gli articoli
            </Link>
          </div>

          <div className="blog-articles-grid">
            {latestArticles.map((article) => {
              const categoryVariant =
                article.category === 'Fermentazione'
                  ? 'is-secondary'
                  : article.category === 'Preimpasti'
                  ? 'is-tertiary'
                  : 'is-accent';

              return (
                <article className={`blog-card ${categoryVariant}`} key={article.slug}>
                  <div className="blog-card-meta">
                    <span className={`blog-category-badge ${categoryVariant}`}>{article.category}</span>
                    <div className="blog-time-info">
                      <span className="blog-meta-item">
                        <Clock size={13} aria-hidden="true" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>
                  </div>

                  <h3 className="blog-card-title">
                    <Link href={`/blog/${article.slug}`} className="blog-title-link">
                      {article.title}
                    </Link>
                  </h3>

                  <p className="blog-card-summary">{article.subtitle}</p>

                  <div className="blog-card-footer">
                    <Link href={`/blog/${article.slug}`} className="btn btn-secondary btn-small">
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Leggi articolo</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section className="page-section">
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Metodo di lavorazione in tre fasi</h2>
              <p className="section-desc">
                Tre parametri controllabili per portare qualsiasi impasto dalla madia al forno.
              </p>
            </div>
          </div>

          <div className="tools-grid">
            <div className="ledger-box method-card-accent">
              <div className="ledger-header">
                <h3>01. Farina e idratazione</h3>
                <span className="ledger-label label-accent">Fase 1</span>
              </div>
              <p className="section-desc">
                Scegli la percentuale di assorbimento in base alla forza W della farina e al tipo di stesura desiderato.
              </p>
            </div>
            <div className="ledger-box method-card-secondary">
              <div className="ledger-header">
                <h3>02. Lievitazione programmata</h3>
                <span className="ledger-label label-secondary">Fase 2</span>
              </div>
              <p className="section-desc">
                Dosa il lievito in relazione alla temperatura ambiente e alle ore di maturazione a temperatura controllata.
              </p>
            </div>
            <div className="ledger-box method-card-tertiary">
              <div className="ledger-header">
                <h3>03. Bilanciamento forno</h3>
                <span className="ledger-label label-tertiary">Fase 3</span>
              </div>
              <p className="section-desc">
                Adatta il peso del panetto e lo spessore della stesura alla temperatura massima del tuo piano refrattario.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Field Guides Section */}
      <section className="page-section" style={{borderBottom: 'none'}}>
        <div className="container">
          <div className="section-masthead">
            <div>
              <h2>Guide pratiche di panificazione</h2>
              <p className="section-desc">
                Approfondimenti tecnici per gestire impasti ad alta idratazione, preimpasti e costi.
              </p>
            </div>
            <Link className="btn btn-secondary btn-small" href="/guide">
              Tutte le guide
            </Link>
          </div>

          <div className="tools-grid">
            {[
              {
                title: 'Come calcolare l’idratazione della pizza',
                desc: 'Formula matematica, percentuale del panettiere e impatto dell’assorbimento sulla stesura.',
                slug: 'calcolo-idratazione-impasto-pizza',
              },
              {
                title: 'Quanta acqua serve per 1 kg di farina',
                desc: 'Dosi consigliate dal 60% all’80% e tempi di incordatura con diverse tipologie di grano.',
                slug: 'calcolo-farina-acqua-pizza',
              },
              {
                title: 'Differenza pratica tra biga e poolish',
                desc: 'Preimpasto asciutto o liquido: confronto su profumo, croccantezza e tempi di gestione.',
                slug: 'calcolo-poolish-pizza',
              },
            ].map((g) => (
              <Link className="tool-entry" href={`/${g.slug}`} key={g.title}>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                </div>
                <div className="tool-entry-footer">
                  <span>Leggi guida e calcola</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
