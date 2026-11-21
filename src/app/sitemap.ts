import type {MetadataRoute} from 'next';
import {tools} from '@/data/tools';
import {blogArticles} from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://impastario.bond';
  const now = new Date();
  const staticRoutes = [
    '',
    '/calcolatori',
    '/glossario',
    '/blog',
    '/guide',
    '/ricette',
    '/preferiti',
    '/chi-siamo',
    '/contatti',
    '/privacy-policy',
    '/cookie-policy',
    '/termini',
    '/disclaimer',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const toolRoutes = tools.map((t) => ({
    url: `${base}/${t.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const blogRoutes = blogArticles.map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...toolRoutes, ...blogRoutes];
}
