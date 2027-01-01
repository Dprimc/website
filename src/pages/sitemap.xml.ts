import type { APIRoute } from 'astro';
import { site } from '../data/site';

// The password tool is left out on purpose: that page is marked noindex.
const paths = ['/', '/start-online/', '/it-foundations/', '/home-lab/', '/privacy/'];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
