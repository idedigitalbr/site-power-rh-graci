import { defineMiddleware } from 'astro:middleware';
import { isEditorPreview, refreshUploadedImages } from '@velocity-astro/cms-astro';

// Accept links copied from the previous GitHub Pages preview in the local server.
export const onRequest = defineMiddleware(async (context, next) => {
  const prefix = '/site-power-rh-graci';
  const url = new URL(context.request.url);
  // O Velocity atualiza a biblioteca em GET; o editor envia a prévia por POST.
  // Recarregue as imagens antes da prévia para mostrar uploads recém-feitos.
  if (context.request.method === 'POST' && isEditorPreview()) {
    await refreshUploadedImages();
  }
  // Velocity uses the configured localhost origin for form and login CSRF checks.
  // Redirect browser navigations from the equivalent IPv4 name to that origin.
  if (url.hostname === '127.0.0.1' && ['GET', 'HEAD'].includes(context.request.method) && !url.pathname.startsWith('/api/')) {
    url.hostname = 'localhost';
    return context.redirect(url.toString(), 307);
  }
  if (url.pathname === prefix || url.pathname.startsWith(`${prefix}/`)) {
    const pathname = url.pathname.slice(prefix.length) || '/';
    return context.redirect(`${pathname}${url.search}`, 308);
  }
  const response = await next();
  if (url.pathname.startsWith('/admin') && response.headers.get('content-type')?.includes('text/html')) {
    const html = await response.text();
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    return new Response(html.replace('</body>', '<script src="/admin-outline-toggle.js" defer></script></body>'), {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  return response;
});
