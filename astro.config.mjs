import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import emdash from 'emdash/astro';
import { d1, r2 } from '@emdash-cms/cloudflare';
import { contatosPlugin } from './src/plugins/contatos.ts';

// https://astro.build/config
export default defineConfig({
  redirects: { '/contato': '/', '/servicos': '/' },
  // Sem domínio fixo: as páginas usam a origem da requisição (src/lib/siteOrigin.ts).
  site: process.env.PUBLIC_SITE_URL?.trim() || undefined,
  output: 'server',
  adapter: cloudflare(),
  integrations: [
    react(), // exigido pelo painel do EmDash
    emdash({
      database: d1({ binding: 'DB', session: 'auto', coalesce: true }),
      storage: r2({ binding: 'MEDIA' }),
      plugins: [contatosPlugin()],
    }),
  ],
  devToolbar: { enabled: false },
  server: { port: 4321 },
  vite: { plugins: [tailwindcss()] },
});
