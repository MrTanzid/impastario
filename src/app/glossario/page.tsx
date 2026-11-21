import type {Metadata} from 'next';
import {glossaryTerms} from '@/data/glossary';
import {GlossaryClient} from './GlossaryClient';

export const metadata: Metadata = {
  title: 'Glossario della Pizza e Panificazione: Termini Tecnici e Definizioni',
  description: 'Dizionario enciclopedico del pizzaiolo: definizioni scientifiche e pratiche di alveolatura, appretto, autolisi, biga, farina W, incordatura, Li.Co.Li e staglio.',
  alternates: {
    canonical: '/glossario',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'Impastario',
    title: 'Glossario Tecnico della Pizza · Impastario',
    description: 'Tutti i termini scientifici e tradizionali della pizza spiegati da fornai professionisti: Baker’s Math, forza W, fermentazione e cottura.',
    url: 'https://impastario.bond/glossario',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Glossario della Pizza · Impastario',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glossario Tecnico della Pizza · Impastario',
    description: 'Dizionario scientifico per pizzaioli: definizioni, parametri e formule operative.',
    images: ['/og-image.svg'],
  },
};

export default function GlossaryPage() {
  const definedTermSetSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': 'https://impastario.bond/glossario#terms',
    name: 'Glossario Tecnico della Pizza e Panificazione Italiana',
    description: 'Terminologia scientifica e tradizionale per impasti di pizza, lievitazione, farine e gestione del forno.',
    url: 'https://impastario.bond/glossario',
    hasDefinedTerm: glossaryTerms.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.definition,
      url: `https://impastario.bond/glossario#${t.slug}`,
      inDefinedTermSet: 'https://impastario.bond/glossario#terms',
    })),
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
        name: 'Glossario',
        item: 'https://impastario.bond/glossario',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(definedTermSetSchema)}}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbSchema)}}
      />
      <main className="container page-section">
        <div className="section-masthead">
          <div>
            <h2>Glossario Tecnico della Pizza</h2>
            <p className="section-desc">
              Dizionario scientifico ed enciclopedia pratica per pizzaioli e appassionati dell’arte bianca.
            </p>
          </div>
        </div>

        <aside className="aeo-answer-capsule" aria-label="Introduzione al glossario tecnico">
          <div className="capsule-badge">Enciclopedia Operativa dell’Arte Bianca</div>
          <p className="capsule-text">
            La panificazione professionale richiede precisione chimica e terminologica. Questo glossario raccoglie i concetti fondamentali su forza delle farine (W), idratazione, preimpasti (biga, poolish, Li.Co.Li), cinetica enzimatica e gestione delle temperature di cottura nel forno.
          </p>
        </aside>

        <GlossaryClient terms={glossaryTerms} />
      </main>
    </>
  );
}
