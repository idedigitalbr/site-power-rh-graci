import type { APIRoute } from 'astro';
import { entryPageAddresses } from '@velocity-astro/cms-astro';
import { siteOrigin } from '../lib/siteOrigin';

export const prerender = false;

const publicRoutes = [
  '/',
  '/sobre/',
  '/servicos/',
  '/servicos/advisory-negocios-cultura/',
  '/servicos/pessoas-lideranca-performance/',
  '/servicos/processos-estrutura-organizacional/',
  '/contato/',
  '/privacidade/',
];

export const GET: APIRoute = async ({ url }) => {
  const origin = siteOrigin(url);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const lastmod = new Date().toISOString().split('T')[0];

  const routes = [...new Set([...publicRoutes, ...await entryPageAddresses(['pages'])])];
  const urlsXml = routes
    .map((route) => {
      const loc = `${origin}${base}${route}`.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
