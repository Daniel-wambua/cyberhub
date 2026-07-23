import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

export const GET: APIRoute = async () => {
  try {
    // Read resources
    const resourcesPath = path.join(process.cwd(), 'src/data/resources.json');
    const resources = JSON.parse(fs.readFileSync(resourcesPath, 'utf-8'));
    
    const baseUrl = 'https://cyberhub.havocsec.dev';
    const currentDate = new Date().toISOString();
    
    // Generate sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  ${resources.map((resource: any) => `
  <url>
    <loc>${baseUrl}/resource/${resource.id}</loc>
    <lastmod>${resource.lastUpdated || currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`;

    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error) {
    return new Response('Error generating sitemap', { status: 500 });
  }
};
