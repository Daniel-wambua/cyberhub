import type { APIRoute } from 'astro';
import resources from '../data/resources.json';
import { SITE, resourceHref } from '../lib/site';

export const GET: APIRoute = async () => {
  const items = [...resources]
    .sort((a, b) => new Date(b.lastUpdated || 0).getTime() - new Date(a.lastUpdated || 0).getTime())
    .slice(0, 100);

  const esc = (value: string) => value
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CyberHub</title>
    <link>${SITE.url}/</link>
    <description>${esc(SITE.description)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />
    ${items.map((r) => `<item>
      <title>${esc(r.title)}</title>
      <link>${SITE.url}${resourceHref(r.slug)}</link>
      <guid isPermaLink="true">${SITE.url}${resourceHref(r.slug)}</guid>
      <pubDate>${new Date(r.lastUpdated || Date.now()).toUTCString()}</pubDate>
      <category>${esc(r.category)}</category>
      <description>${esc(r.description || r.title)}</description>
    </item>`).join('\n    ')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
