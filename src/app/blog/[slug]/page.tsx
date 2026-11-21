import {notFound} from 'next/navigation';
import Link from 'next/link';
import type {Metadata} from 'next';
import {blogArticles, getSortedBlogArticles} from '@/data/blog';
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

  return {
    title: article.title,
    description: article.subtitle,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} · Impastario`,
      description: article.subtitle,
      type: 'article',
      url: `https://impastario.bond/blog/${article.slug}`,
      images: [
        {
          url: '/og-image.svg',
          width: 1200,
          height: 630,
          alt: `${article.title} · Impastario`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} · Impastario`,
      description: article.subtitle,
      images: ['/og-image.svg'],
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

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.subtitle,
    url: `https://impastario.bond/blog/${article.slug}`,
    datePublished: '2026-11-18',
    dateModified: '2026-11-21',
    author: {
      '@type': 'Organization',
      name: 'Impastario',
      url: 'https://impastario.bond',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Impastario',
      logo: {
        '@type': 'ImageObject',
        url: 'https://impastario.bond/icon.svg',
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

  const categoryVariant =
    article.category === 'Fermentazione'
      ? 'is-secondary'
      : article.category === 'Preimpasti'
      ? 'is-tertiary'
      : 'is-accent';

  const relatedArticles = getSortedBlogArticles()
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : b.category === article.category ? 1 : 0))
    .slice(0, 3);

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
      <ReadingProgressBar />
      <main className="container page-section">
        {/* Navigation Breadcrumb */}
        <div className="article-nav-strip">
          <Link href="/blog" className="article-back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Tutti gli articoli</span>
          </Link>
          <span className={`article-category-tag ${categoryVariant}`}>{article.category}</span>
        </div>

        {/* Integrated Editorial Grid: Header & Body aligned with Sticky Sidebar */}
        <div className="article-editorial-grid">
          <div className="article-main-column">
            {/* Masthead Header aligned with main reading column */}
            <header className="article-header-block">
              <h1 className="article-hero-title">{article.title}</h1>
              <p className="article-lead-text">{article.subtitle}</p>

              <div className="article-meta-row">
                <div className="blog-meta-item">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{article.date}</span>
                </div>
                <div className="blog-meta-item">
                  <Clock size={14} aria-hidden="true" />
                  <span>Tempo di lettura: {article.readTime}</span>
                </div>
              </div>
            </header>

            {/* Main Reading Content */}
            <article className="article-content-layout">
              {/* Sections */}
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

              {/* Interactive Table feature */}
              {article.hasTable && (
                <section className="article-section-block">
                  <h2 className="article-section-heading">Matrice interattiva farine e parametri di assorbimento</h2>
                  <p className="article-paragraph">
                    Usa la tabella interattiva qui sotto per ordinare e filtrare le farine per forza W, rapporto P/L, idratazione consigliata e tempi di maturazione.
                  </p>
                  <InteractiveTable />
                </section>
              )}

              {/* Bottom Share & Calculator Callout */}
              <div className="article-footer-tools">
                <ShareButtons title={article.title} />

                <div className="article-calculator-callout">
                  <div className="calc-callout-text">
                    <h3>Applica i calcoli al tuo impasto</h3>
                    <p>Usa i nostri 17 calcolatori gratuiti per dosare farina, lievito e acqua al grammo.</p>
                  </div>
                  <Link href="/calcolatori" className="btn btn-secondary btn-small">
                    <Calculator size={14} aria-hidden="true" />
                    <span>Apri i calcolatori</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Sticky Sidebar aligned alongside masthead and content */}
          <aside className="article-sidebar-column">
            <div className="article-sidebar-sticky">
              {/* Technical Brief & Key Takeaways Card */}
              <aside className="article-takeaway-card" aria-label="Scheda tecnica e sintesi operativa">
                <div className="summary-card-header">
                  <span className={`tool-category-tag ${categoryVariant}`}>{article.category}</span>
                  <span className="summary-card-label">Sintesi Tecnica</span>
                </div>
                <h3 className="summary-card-title">Parametri scientifici e sintesi operativa</h3>
                <ul className="summary-card-list">
                  <li>Formule basate sulla percentuale del panettiere (Baker’s Math)</li>
                  <li>Parametri calibrati su farina di forza e controllo termico</li>
                  <li>Calcolo immediato senza registrazione né cookie invasivi</li>
                </ul>
                <div style={{marginTop: 'var(--space-md)'}}>
                  <Link href="/calcolatori" className="btn btn-secondary btn-small" style={{width: '100%', justifyContent: 'center'}}>
                    Apri i 17 calcolatori dedicati
                  </Link>
                </div>
              </aside>

              {article.tableOfContents && article.tableOfContents.length > 0 && (
                <TableOfContents items={article.tableOfContents} />
              )}

              <div className="sidebar-utility-box">
                <h4>Calcolo istantaneo</h4>
                <p>Applica i parametri di questa guida direttamente sul tuo quantitativo di farina.</p>
                <Link href="/calcolatori" className="btn btn-secondary btn-small" style={{width: '100%', justifyContent: 'center'}}>
                  Tutti i 17 calcolatori
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles Section */}
        <section className="article-related-section">
          <div className="section-masthead">
            <div>
              <h2>Articoli e manuali correlati</h2>
              <p className="section-desc">
                Approfondisci la tecnica con le nostre altre guide scientifiche sulla panificazione.
              </p>
            </div>
            <Link href="/blog" className="btn btn-secondary btn-small">
              Tutti gli articoli
            </Link>
          </div>

          <div className="blog-articles-grid">
            {relatedArticles.map((rel) => {
              const relCategoryVariant =
                rel.category === 'Fermentazione'
                  ? 'is-secondary'
                  : rel.category === 'Preimpasti'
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
