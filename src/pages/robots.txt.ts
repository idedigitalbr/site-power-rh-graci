import type { APIRoute } from 'astro';
import { siteOrigin } from '../lib/siteOrigin';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const origin = siteOrigin(url);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
