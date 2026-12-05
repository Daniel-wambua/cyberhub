import type { APIRoute } from 'astro';
import resources from '../data/resources.json';
import health from '../data/link-health.json';
import { SITE, categorySlug, resourceHref } from '../lib/site';

export const GET: APIRoute = async () => {
  const currentDate = health.lastChecked || new Date().toISOString();
  const categories = [...new Set(resources.map((r) => r.category))];
  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/start-here', priority: '0.9', changefreq: 'weekly' },
    { path: '/stats', priority: '0.6', changefreq: 'weekly' },
    { path: '/submit', priority: '0.6', changefreq: 'monthly' },
  ];

  const urls = [
    ...staticPages.map((page) => ({ loc: `${SITE.url}${page.path}`, priority: page.priority, changefreq: page.changefreq })),
    ...categories.map((category) => ({
      loc: `${SITE.url}/category/${categorySlug(category)}`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
    ...resources.map((resource) => ({
      loc: `${SITE.url}${resourceHref(resource.slug)}`,
      priority: resource.featured ? '0.9' : '0.7',
      changefreq: 'monthly',
    })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
