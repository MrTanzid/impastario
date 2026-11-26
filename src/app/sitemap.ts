import type {MetadataRoute} from 'next';
import {tools} from '@/data/tools';
import {blogArticles, parseBlogDate} from '@/data/blog';

const SITE_LAST_UPDATED = new Date('2026-11-26T00:00:00Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://impastario.bond';

  const coreRoutes = [
    {route: '', priority: 1, changeFrequency: 'weekly' as const},
    {route: '/calcolatori', priority: 0.95, changeFrequency: 'weekly' as const},
    {route: '/glossario', priority: 0.85, changeFrequency: 'monthly' as const},
    {route: '/blog', priority: 0.85, changeFrequency: 'weekly' as const},
    {route: '/guide', priority: 0.8, changeFrequency: 'monthly' as const},
    {route: '/ricette', priority: 0.8, changeFrequency: 'monthly' as const},
    {route: '/chi-siamo', priority: 0.5, changeFrequency: 'monthly' as const},
    {route: '/contatti', priority: 0.4, changeFrequency: 'yearly' as const},
    {route: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const},
    {route: '/cookie-policy', priority: 0.3, changeFrequency: 'yearly' as const},
    {route: '/termini', priority: 0.3, changeFrequency: 'yearly' as const},
    {route: '/disclaimer', priority: 0.3, changeFrequency: 'yearly' as const},
  ].map(({route, priority, changeFrequency}) => ({
    url: `${base}${route}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency,
    priority,
  }));

  const toolRoutes = tools.map((t) => ({
    url: `${base}/${t.slug}`,
    lastModified: t.dateAdded ? new Date(`${t.dateAdded}T00:00:00Z`) : SITE_LAST_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const blogRoutes = blogArticles.map((b) => {
    const ts = parseBlogDate(b.date);
    return {
      url: `${base}/blog/${b.slug}`,
      lastModified: ts ? new Date(ts) : SITE_LAST_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    };
  });

  return [...coreRoutes, ...toolRoutes, ...blogRoutes];
}
