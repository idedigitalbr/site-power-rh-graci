// Leitura do conteúdo no EmDash e marcação dos elementos editáveis no próprio site.
// Cada seção do site é uma coleção com uma única entrada ("principal"); cada texto ou
// imagem é um campo dela, por isso dá para clicar e editar direto na página.
import type { AstroGlobal } from 'astro';
import { getEmDashEntry } from 'emdash';

/** Atributos que ligam um elemento da página a um campo. Vazio para visitantes. */
export type Ed = (field: string) => Record<string, string>;

export interface Section {
  /** Valores preenchidos, com as chaves usadas pelos componentes (headlinePrefix, card1...). */
  values: Record<string, string>;
  ed: Ed;
}

const toSlug = (key: string) => key.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
const toKey = (slug: string) => slug.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());

/** Usado pelos componentes quando nenhuma marcação é passada. */
export const editor = (ed: unknown): Ed => (typeof ed === 'function' ? (ed as Ed) : () => ({}));

function imageUrl(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const image = value as { src?: string; id?: string; meta?: { storageKey?: string } };
  const key = image.meta?.storageKey;
  if (key) return `/_emdash/api/media/file/${key}`;
  return image.src || (image.id ? `/_emdash/api/media/file/${image.id}` : undefined);
}

/** Imagem enviada pelo painel; sem envio, o componente usa a foto original do site. */
export const uploadedImage = (url: string | undefined) => (url ? { url } : undefined);

export async function section(Astro: AstroGlobal, name: string): Promise<Section> {
  const { entry, error, cacheHint } = await getEmDashEntry(name.replaceAll('-', '_'), 'principal');
  if (error) throw error;
  if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
  if (!entry) return { values: {}, ed: () => ({}) };

  const values: Record<string, string> = {};
  for (const [slug, raw] of Object.entries(entry.data as Record<string, unknown>)) {
    const value = typeof raw === 'string' ? raw : imageUrl(raw);
    if (value) values[toKey(slug)] = value;
  }
  const ed: Ed = (field) => ({ ...(entry.edit[toSlug(field)] as Record<string, string> | undefined) });
  return { values, ed };
}
