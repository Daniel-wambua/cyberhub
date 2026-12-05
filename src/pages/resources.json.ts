import type { APIRoute } from 'astro';
import resources from '../data/resources.json';
import { SITE, resourceHref } from '../lib/site';

export const GET: APIRoute = async () => {
  const data = resources.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    url: r.url,
    description: r.description,
    category: r.category,
    tags: r.tags,
    featured: !!r.featured,
    lastUpdated: r.lastUpdated,
    permalink: `${SITE.url}${resourceHref(r.slug)}`,
  }));

  return new Response(JSON.stringify({ generatedAt: new Date().toISOString(), count: data.length, resources: data }, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
