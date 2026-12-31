// Apoio às seções da Home: texto do painel ou o padrão, links internos e fotos.
import type { Section } from './cms';
import { homeContent } from '../data/homeContent';

export type SecaoHome = keyof typeof homeContent;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** `t('ctaText')` devolve o texto do painel ou, com o campo vazio, o texto padrão. */
export const textos = (secao: SecaoHome, dados?: Section) => (campo: string): string =>
  dados?.values[campo] ?? (homeContent[secao] as Record<string, string>)[campo] ?? '';

/** Não deixa artigo ou conjunção sozinhos no fim da linha ("com o" / "apoio"). */
export const semSolto = (texto: string) => texto.replace(/ ([aeo]) /gi, ' $1\u00a0');

/** Aceita https://, #ancora ou caminho do próprio site. */
export const link = (url: string) => (/^(https?:|mailto:|#)/i.test(url) ? url : `${base}/${url.replace(/^\//, '')}`);

/** Foto enviada no painel ou, com o campo vazio, a foto original do site. */
export const foto = (enviada: string | undefined, arquivo: string) => enviada ?? `${base}/assets/imagens-diversas/nova-home/${arquivo}.webp`;
