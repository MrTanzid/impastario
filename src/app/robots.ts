import type {MetadataRoute} from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://impastario.bond';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Googlebot-Image',
        allow: [
          '/',
          '/icon.svg',
          '/favicon.ico',
          '/favicon-48x48.png',
          '/apple-touch-icon.png',
          '/icon-192x192.png',
          '/icon-512x512.png',
          '/logo-512x512.png',
          '/og-image.png',
          '/images/',
        ],
      },
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Applebot'],
        allow: '/',
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: 'https://impastario.bond',
  };
}
