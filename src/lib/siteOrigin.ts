/**
 * Origem canônica usada em canônicas, Open Graph, robots e sitemap.
 *
 * `PUBLIC_SITE_URL` é um override opcional para quando o site roda atrás de um
 * proxy/CDN que não repassa o Host público. Sem ele, a origem vem da própria
 * requisição, então qualquer domínio, porta ou túnel funciona sem reconfigurar
 * nem reconstruir o site.
 */
export function siteOrigin(url: URL): string {
  const configured = (import.meta.env.PUBLIC_SITE_URL ?? '').trim();
  return (configured || url.origin).replace(/\/$/, '');
}
