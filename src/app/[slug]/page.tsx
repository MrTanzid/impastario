import {notFound} from 'next/navigation';
import {tools} from '@/data/tools';
import {Calculator} from '@/components/Site';
import type {Metadata} from 'next';

export function generateStaticParams() {
  return tools.map((t) => ({slug: t.slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) return {title: 'Pagina non trovata'};

  const title = t.seoTitle || `${t.name}: calcolatore pizza e dosi impasto`;
  const description = t.seoDescription || `${t.aeoCapsule} Calcolo immediato e gratuito su Impastario.`;

  return {
    title,
    description,
    alternates: {canonical: `/${t.slug}`},
    openGraph: {
      type: 'website',
      locale: 'it_IT',
      siteName: 'Impastario',
      title: `${title} · Impastario`,
      description,
      url: `https://impastario.bond/${t.slug}`,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${t.name} · Calcolatore Pizza Impastario`,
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

export default async function ToolPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) notFound();

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.seoTitle || `${tool.name} · Calcolatore Pizza`,
    alternateName: [tool.name, `${tool.name} Impastario`],
    url: `https://impastario.bond/${tool.slug}`,
    description: tool.seoDescription || tool.aeoCapsule || tool.intro,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    inLanguage: 'it-IT',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
    },
    author: {
      '@type': 'Organization',
      name: 'Impastario',
      url: 'https://impastario.bond',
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
        name: 'Calcolatori',
        item: 'https://impastario.bond/calcolatori',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: `https://impastario.bond/${tool.slug}`,
      },
    ],
  };

  const faqSchema =
    tool.faqs && tool.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: tool.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(webAppSchema)}}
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
      <Calculator tool={tool} />
    </>
  );
}
