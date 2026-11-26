import {notFound} from 'next/navigation';
import Link from 'next/link';
import type {Metadata} from 'next';
import {blogArticles, getSortedBlogArticles, parseBlogDate} from '@/data/blog';
import {ReadingProgressBar} from '@/components/ReadingProgressBar';
import {TableOfContents} from '@/components/TableOfContents';
import {ShareButtons} from '@/components/ShareButtons';
import {InteractiveTable} from '@/components/InteractiveTable';
import {Clock, Calendar, ArrowLeft, Calculator, BookOpen} from 'lucide-react';

export function generateStaticParams() {
  return blogArticles.map((a) => ({slug: a.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {title: 'Articolo non trovato'};

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.subtitle;

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: `${title} · Impastario`,
      description,
      type: 'article',
      locale: 'it_IT',
      url: `https://impastario.bond/blog/${article.slug}`,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${article.title} · Impastario`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · Impastario`,
      description,
      images: ['/og-image.png'],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const publishedIso = new Date(parseBlogDate(article.date) || Date.UTC(2026, 10, 18))
    .toISOString()
    .slice(0, 10);
  const modifiedIso = article.dateUpdated
    ? new Date(parseBlogDate(article.dateUpdated) || Date.UTC(2026, 10, 26)).toISOString().slice(0, 10)
    : '2026-11-26';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.seoDescription || article.subtitle,
    url: `https://impastario.bond/blog/${article.slug}`,
    inLanguage: 'it-IT',
    datePublished: publishedIso,
    dateModified: modifiedIso,
    image: 'https://impastario.bond/og-image.png',
    author: {
      '@type': 'Organization',
      name: 'Redazione Tecnica Impastario',
      url: 'https://impastario.bond/chi-siamo',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Impastario',
      logo: {
        '@type': 'ImageObject',
        url: 'https://impastario.bond/logo-512x512.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://impastario.bond/blog/${article.slug}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://impastario.bond',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://impastario.bond/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://impastario.bond/blog/${article.slug}`,
      },
    ],
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }
      : null;

  const categoryVariant =
    article.category === 'Fermentazione' || article.category === 'Lievitazione'
      ? 'is-secondary'
      : article.category === 'Preimpasti' || article.category === 'Farine e reologia'
      ? 'is-tertiary'
      : 'is-accent';

  const relatedArticles = getSortedBlogArticles()
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : b.category === article.category ? 1 : 0))
    .slice(0, 3);

  const primaryTool = article.relatedTools?.[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(articleSchema)}}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbSchema)}}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema)}}
        />
      )}
      <ReadingProgressBar />
      <main className="container page-section">
        <header className="article-hero-masthead">
          <div className="article-nav-strip">
            <Link href="/blog" className="article-back-link">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Tutti gli articoli</span>
            </Link>
            <span className={`article-category-tag ${categoryVariant}`}>{article.category}</span>
          </div>

          <h1 className="article-hero-title">{article.title}</h1>
          <p className="article-lead-text">{article.subtitle}</p>

          <div className="article-hero-meta-bar">
            <div className="article-meta-row">
              <div className="blog-meta-item">
                <Calendar size={14} aria-hidden="true" />
                <span>{article.dateUpdated ? `Aggiornato: ${article.dateUpdated}` : article.date}</span>
              </div>
              <div className="blog-meta-item">
                <Clock size={14} aria-hidden="true" />
                <span>Tempo di lettura: {article.readTime}</span>
              </div>
            </div>
            <ShareButtons title={article.title} />
          </div>
        </header>

        {/* Front-loaded Direct Answer Capsule for readers, Featured Snippets & AI Overviews */}
        {article.quickAnswer && (
          <aside className="aeo-answer-capsule" aria-label="Risposta diretta e sintesi operativa" style={{marginBottom: 'var(--space-xl)'}}>
            <div className="capsule-badge">Risposta rapida · Sintesi tecnica</div>
            <p className="capsule-text">{article.quickAnswer}</p>
          </aside>
        )}

        <div className="article-editorial-grid">
          <div className="article-main-column">
            <article className="article-content-layout">
              {article.sections.map((sec) => (
                <section id={sec.id} key={sec.id} className="article-section-block">
                  <h2 className="article-section-heading">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="article-paragraph">
                      {p}
                    </p>
                  ))}
                  {sec.callout && (
                    <aside className="article-callout-box" role="note">
                      <strong>Punto chiave:</strong> {sec.callout}
                    </aside>
                  )}
                </section>
              ))}

              {/* Article-specific Structured Comparison Table */}
              {article.comparisonTable && (
                <section className="article-section-block">
                  <h2 className="article-section-heading">{article.comparisonTable.caption}</h2>
                  <div className="interactive-table-card">
                    <div className="table-scroll-wrapper" tabIndex={0} aria-label={article.comparisonTable.caption}>
                      <table className="baker-table">
                        <thead>
                          <tr>
                            {article.comparisonTable.headers.map((h) => (
                              <th scope="col" key={h}>
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {article.comparisonTable.rows.map((row, idx) => (
                            <tr key={idx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? 'table-cell-lead' : undefined}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              )}

              {/* Interactive Flour Matrix */}
              {article.hasTable && (
                <section className="article-section-block">
                  <h2 className="article-section-heading">Matrice interattiva farine e parametri di assorbimento</h2>
                  <p className="article-paragraph">
                    Usa la tabella interattiva qui sotto per ordinare e filtrare le farine per forza W, rapporto P/L, idratazione consigliata e tempi di maturazione.
                  </p>
                  <InteractiveTable />
                </section>
              )}

              {/* Visible FAQs matching FAQPage JSON-LD */}
              {article.faqs && article.faqs.length > 0 && (
                <section className="article-section-block">
                  <h2 className="article-section-heading">Domande frequenti</h2>
                  <div className="faq-grid">
                    {article.faqs.map((faq, idx) => (
                      <div key={idx} className="faq-card-item">
                        <h3>{faq.q}</h3>
                        <p>{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Primary Sources & Editorial Verification */}
              {article.sources && article.sources.length > 0 && (
                <section className="article-section-block">
                  <h2 className="article-section-heading">Fonti e riferimenti tecnici</h2>
                  <ul>
                    {article.sources.map((src) => (
                      <li key={src.label}>
                        <strong>{src.label}:</strong> {src.note}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Contextual Bottom Calculator Callout */}
              <div className="article-footer-tools">
                <div className="article-calculator-callout">
                  <div className="calc-callout-text">
                    <h3>{primaryTool ? primaryTool.label : 'Applica i calcoli al tuo impasto'}</h3>
                    <p>
                      {primaryTool
                        ? primaryTool.reason
                        : 'Usa i nostri 17 calcolatori gratuiti per dosare farina, lievito e acqua al grammo.'}
                    </p>
                  </div>
                  <Link
                    href={primaryTool ? `/${primaryTool.slug}` : '/calcolatori'}
                    className="btn btn-secondary btn-small"
                  >
                    <Calculator size={14} aria-hidden="true" />
                    <span>{primaryTool ? 'Apri calcolatore' : 'Apri i calcolatori'}</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <aside className="article-sidebar-column">
            <div className="article-sidebar-sticky">
              <aside className="article-takeaway-card" aria-label="Scheda tecnica e strumenti correlati">
                <div className="summary-card-header">
                  <span className={`tool-category-tag ${categoryVariant}`}>{article.category}</span>
                  <span className="summary-card-label">Strumenti Correlati</span>
                </div>
                <h3 className="summary-card-title">Applica subito la formula</h3>
                {article.relatedTools && article.relatedTools.length > 0 ? (
                  <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)'}}>
                    {article.relatedTools.map((rt) => (
                      <Link
                        key={rt.slug}
                        href={`/${rt.slug}`}
                        className="btn btn-secondary btn-small"
                        style={{width: '100%', justifyContent: 'space-between'}}
                      >
                        <span>{rt.label}</span>
                        <Calculator size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link href="/calcolatori" className="btn btn-secondary btn-small" style={{width: '100%', justifyContent: 'center'}}>
                    Apri i 17 calcolatori dedicati
                  </Link>
                )}
              </aside>

              {article.tableOfContents && article.tableOfContents.length > 0 && (
                <TableOfContents items={article.tableOfContents} />
              )}

              <div className="sidebar-utility-box">
                <h4>Metodo e trasparenza</h4>
                <p>
                  Contenuto redatto dalla <Link href="/chi-siamo">Redazione Tecnica Impastario</Link> su parametri reologici e Baker&apos;s Math.
                </p>
                <Link href="/calcolatori" className="btn btn-secondary btn-small" style={{width: '100%', justifyContent: 'center'}}>
                  Tutti i 17 calcolatori
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <section className="article-related-section">
          <div className="section-masthead">
            <div>
              <h2>Articoli e manuali correlati</h2>
              <p className="section-desc">
                Approfondisci la tecnica con le nostre altre guide scientifiche sulla panificazione.
              </p>
            </div>
            <Link href="/blog" className="btn btn-secondary btn-small">
              Tutti i {blogArticles.length} articoli
            </Link>
          </div>

          <div className="blog-articles-grid">
            {relatedArticles.map((rel) => {
              const relCategoryVariant =
                rel.category === 'Fermentazione' || rel.category === 'Lievitazione'
                  ? 'is-secondary'
                  : rel.category === 'Preimpasti' || rel.category === 'Farine e reologia'
                  ? 'is-tertiary'
                  : 'is-accent';

              return (
                <article className={`blog-card ${relCategoryVariant}`} key={rel.slug}>
                  <div className="blog-card-meta">
                    <span className={`blog-category-badge ${relCategoryVariant}`}>{rel.category}</span>
                    <div className="blog-time-info">
                      <span className="blog-meta-item">
                        <Calendar size={13} aria-hidden="true" />
                        <span>{rel.date}</span>
                      </span>
                      <span className="blog-meta-item">
                        <Clock size={13} aria-hidden="true" />
                        <span>{rel.readTime}</span>
                      </span>
                    </div>
                  </div>

                  <h3 className="blog-card-title">
                    <Link href={`/blog/${rel.slug}`} className="blog-title-link">
                      {rel.title}
                    </Link>
                  </h3>

                  <p className="blog-card-summary">{rel.subtitle}</p>

                  <div className="blog-card-footer">
                    <Link href={`/blog/${rel.slug}`} className="btn btn-secondary btn-small">
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Leggi guida</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
