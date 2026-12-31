import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import emdash from 'emdash/astro';
import { d1 } from '@emdash-cms/cloudflare';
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
      // Em produção o Worker só confere o banco; quem migra é o workflow (`emdash migrate`).
      migrations: { runtime: 'check', dev: 'auto' },
      // R2 com trava de gasto (custo zero): ver src/storage/r2Guard.ts
      storage: { entrypoint: '/src/storage/r2Guard.ts', config: { binding: 'MEDIA' } },
      maxUploadSize: 10 * 1000 * 1000,
      plugins: [contatosPlugin()],
    }),
  ],
  devToolbar: { enabled: false },
  server: { port: 4321 },
  vite: { plugins: [tailwindcss()] },
});
