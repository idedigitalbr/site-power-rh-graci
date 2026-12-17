import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import velocityCms from '@velocity-astro/cms-astro';

const cmsCacheRule = { maxAge: 86400, tags: ['cms'] };

// https://astro.build/config
export default defineConfig({
  // Sem domínio fixo: as páginas usam a origem da requisição (src/lib/siteOrigin.ts).
  // PUBLIC_SITE_URL continua disponível como override para proxy/CDN.
  site: process.env.PUBLIC_SITE_URL?.trim() || undefined,
  security: {
    // Sem PUBLIC_SITE_URL, o Host da requisição define a origem canônica
    // (qualquer domínio/porta/túnel). Com a variável definida, nada é confiado
    // ao Host e o site fica travado no domínio configurado.
    allowedDomains: process.env.PUBLIC_SITE_URL?.trim() ? [] : [{}],
  },
  base: '/',
  devToolbar: { enabled: true, placement: 'bottom-left' },
  adapter: node({ mode: 'standalone' }),
  // O publish do CMS limpa o cache das páginas; sem um provedor, o Astro recusa
  // a chamada e a publicação falha com CacheNotEnabled.
  cache: { provider: { entrypoint: 'astro/cache/memory' } },
  // The shared layout reads CMS settings on every public page. Match those
  // routes explicitly as well as pages created through the CMS catch-all.
  routeRules: {
    '/': cmsCacheRule,
    '/sobre': cmsCacheRule,
    '/contato': cmsCacheRule,
    '/privacidade': cmsCacheRule,
    '/servicos': cmsCacheRule,
    '/servicos/advisory-negocios-cultura': cmsCacheRule,
    '/servicos/pessoas-lideranca-performance': cmsCacheRule,
    '/servicos/processos-estrutura-organizacional': cmsCacheRule,
    '/design-system': cmsCacheRule,
    '/[...path]': cmsCacheRule,
  },
  integrations: [velocityCms({ entryPages: ['pages'] }), {
    name: 'powerrh-editor-toolbar',
    hooks: {
      'astro:config:setup': ({ addDevToolbarApp }) => addDevToolbarApp({
        id: 'powerrh-editor',
        name: 'Editar página',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg>',
        entrypoint: './src/editor/toolbar-app.js',
      }),
    },
  }],
  vite: {
    plugins: [tailwindcss()],
    server: { watch: { ignored: ['**/cms/data.db*', '**/cms/media/**', '**/cms/backups/**'] } },
  },
});
