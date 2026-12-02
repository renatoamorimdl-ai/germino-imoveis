import type { APIRoute } from 'astro';
import { getImoveis } from '../lib/imoveis';

export const GET: APIRoute = async ({ site }) => {
  const imoveis = await getImoveis();
  const urls = ['/', '/imoveis', ...imoveis.map((i) => `/imoveis/${i.id}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
