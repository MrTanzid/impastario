import Link from 'next/link';
import {getSortedBlogArticles} from '@/data/blog';
import type {Metadata} from 'next';
import {Clock, Calendar, BookOpen} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog di Panificazione: Guide Tecniche e Scienza della Pizza',
  description: 'Articoli tecnici su chimica della fermentazione, maturazione a 4°C, biga contro poolish, alte idratazioni e gestione del forno per pizza.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog di Panificazione e Tecnica Pizza · Impastario',
    description: 'Articoli tecnici e manuali di panificazione scientifica per la pizza.',
    url: 'https://impastario.bond/blog',
    images: [{url: '/og-image.png', width: 1200, height: 630, alt: 'Blog di Panificazione Impastario'}],
  },
};

export default function BlogIndexPage() {
  const articles = getSortedBlogArticles();

  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Articoli tecnici e panificazione</h1>
          <p className="section-desc">
            Manuali operativi, chimica degli enzimi, curve di maturazione e confronto tra farine e preimpasti.
          </p>
        </div>
        <div className="ledger-label">{articles.length} articoli pubblicati</div>
      </div>

      <div className="blog-articles-grid">
        {articles.map((article) => {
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
                    <Calendar size={13} aria-hidden="true" />
                    <span>{article.date}</span>
                  </span>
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
                  <span>Leggi articolo completo</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
