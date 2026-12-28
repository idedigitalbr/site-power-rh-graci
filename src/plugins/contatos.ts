// Recebe os formulários de diagnóstico e grava cada um como um item em "Contatos",
// visível só no painel (fica como rascunho, nunca é publicado no site).
import { definePlugin, PluginRouteError } from 'emdash';
import type { PluginDescriptor } from 'emdash';

const ID = 'powerrh-contatos';
const VERSION = '1.0.0';

export function contatosPlugin(): PluginDescriptor {
  return { id: ID, version: VERSION, format: 'native', entrypoint: '/src/plugins/contatos.ts', options: {} };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function createPlugin() {
  return definePlugin({
    id: ID,
    version: VERSION,
    capabilities: ['content:write'],
    routes: {
      enviar: {
        public: true,
        handler: async (ctx) => {
          const input = (ctx.input ?? {}) as Record<string, unknown>;
          const get = (key: string, max = 200) => (typeof input[key] === 'string' ? (input[key] as string).trim().slice(0, max) : '');
          // Campo escondido: só robôs preenchem. Responde como sucesso e não grava.
          if (get('website')) return { ok: true };

          const data = {
            nome: get('nome'),
            email: get('email'),
            telefone: get('telefone', 40),
            empresa: get('empresa'),
            colaboradores: get('colaboradores', 60),
            desafio: get('desafio') || get('ajuda'),
            origem: get('origem', 40),
            etapa: 'Novo contato',
          };
          if (data.nome.length < 2 || !EMAIL.test(data.email) || data.telefone.replace(/\D/g, '').length < 10) {
            throw PluginRouteError.badRequest('Confira nome, e-mail e telefone.');
          }
          if (!ctx.content?.create) throw PluginRouteError.internal('Gravação indisponível.');
          await ctx.content.create('contatos', data);
          return { ok: true };
        },
      },
    },
  });
}

export default createPlugin;
