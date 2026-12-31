// Páginas de solução (31/12/2026): textos padrão por seção do CMS e fotos.
// Os textos vêm do conteúdo aprovado (servicosOficiais.ts); aqui ficam só os títulos curtos,
// com o destaque separado, e as fotos. O campo preenchido no painel vale mais que tudo.
import type { Ed, Section } from '../lib/cms';
import { servicosDetalhadosOficiais as oficiais } from './servicosOficiais';

export type SlugSolucao = keyof typeof oficiais;
interface Foto { arquivo: string; w: number; h: number; alt: string }

export const solucoes = {
  'advisory-negocios-cultura': {
    chave: 'advisory',
    tema: 'escuro',
    titulo: ['Decisões consistentes exigem', 'visão sistêmica.', ''],
    cenarios: 'advisory e cultura?',
    duvidas: 'Advisory de Negócios',
    altTopo: 'Graciete Corrêa conversa com uma empresária em um escritório',
  },
  'pessoas-lideranca-performance': {
    chave: 'pessoas',
    tema: 'claro',
    titulo: ['', 'Lideranças preparadas', 'e equipes que evoluem.'],
    cenarios: 'liderança e performance?',
    duvidas: 'liderança e performance',
    altTopo: 'Graciete Corrêa fala a uma equipe diante de um quadro',
  },
  'processos-estrutura-organizacional': {
    chave: 'processos',
    tema: 'escuro',
    titulo: ['Estrutura e processos claros', 'fortalecem a execução.', ''],
    cenarios: 'processos e estrutura?',
    duvidas: 'processos e estrutura',
    altTopo: 'Graciete Corrêa em uma mesa de reunião',
  },
} as const;

/** Fotos do miolo das páginas; o campo é o do painel. */
export const fotos = {
  planejamento: { arquivo: 'planejamento', w: 1100, h: 733, alt: 'Graciete Corrêa conduz uma reunião com quatro pessoas' },
  governanca: { arquivo: 'governanca', w: 1100, h: 660, alt: 'Graciete Corrêa conversa com um empresário e uma gestora' },
  cultura: { arquivo: 'cultura', w: 920, h: 793, alt: 'Graciete Corrêa conversa com um executivo em uma área externa' },
  metodoAdvisory: { arquivo: 'metodo-advisory', w: 1100, h: 409, alt: 'Graciete Corrêa em seu escritório, de camisa branca' },
  cenariosPessoas: { arquivo: 'cenarios-pessoas', w: 900, h: 900, alt: 'Graciete Corrêa ouve uma profissional em uma conversa' },
  engenharia: { arquivo: 'engenharia', w: 1000, h: 827, alt: 'Graciete Corrêa, de pé, conversa com dois profissionais' },
  metodoPessoas: { arquivo: 'metodo-pessoas', w: 900, h: 810, alt: 'Retrato de Graciete Corrêa de camisa branca' },
  cenariosProcessos: { arquivo: 'cenarios-processos', w: 1100, h: 527, alt: 'Graciete Corrêa revisa documentos em uma mesa de trabalho' },
  mapeamento: { arquivo: 'mapeamento', w: 1000, h: 833, alt: 'Graciete Corrêa em uma mesa com computador e gráficos' },
} satisfies Record<string, Foto>;

function padroes(slug: SlugSolucao) {
  const o = oficiais[slug];
  const p = solucoes[slug];
  const servico: Record<string, string> = {
    eyebrow: o.shortTitle,
    heroPrefix: p.titulo[0], heroHighlight: p.titulo[1], heroSuffix: p.titulo[2],
    heroLead: o.hero.lead,
    heroCta: 'Falar com a especialista',
    scenarioEyebrow: o.scenarios.eyebrow, scenarioHeading: 'Quando investir em', scenarioHeadingHighlight: p.cenarios,
    audienceEyebrow: o.targetAudience.eyebrow, audienceHeading: 'Quem pode', audienceHeadingHighlight: 'se beneficiar?', audienceSubtitle: o.targetAudience.subtitle,
    faqEyebrow: o.faq.eyebrow, faqTitle: 'Perguntas sobre', faqTitleHighlight: p.duvidas,
  };
  o.scenarios.items.forEach((item, i) => Object.assign(servico, { [`scenarioTitle${i + 1}`]: item.title, [`scenarioDesc${i + 1}`]: item.desc }));
  o.targetAudience.profiles.forEach((item, i) => Object.assign(servico, { [`audienceRole${i + 1}`]: item.role, [`audienceDesc${i + 1}`]: item.challenge }));
  o.faq.items.forEach((item, i) => Object.assign(servico, { [`question${i + 1}`]: item.question, [`answer${i + 1}`]: item.answer }));

  const detalhes: Record<string, string> = { eyebrow: o.modules.eyebrow, heading: 'Nossas frentes de atuação', headingHighlight: 'na prática', subtitle: o.modules.subtitle };
  o.modules.items.forEach((item, i) => {
    Object.assign(detalhes, { [`title${i + 1}`]: item.title, [`subtitle${i + 1}`]: item.subtitle, [`desc${i + 1}`]: item.desc });
    item.deliverables.forEach((entrega, e) => { detalhes[`delivery${i + 1}x${e + 1}`] = entrega; });
  });

  const metodo: Record<string, string> = {
    methodEyebrow: o.method.eyebrow, methodHeading: 'Da análise à execução', methodHeadingHighlight: 'acompanhada', methodLead: o.method.subtitle,
    founderName: o.differential.founderName, founderLead: 'Graciete Corrêa reúne mais de 30 anos de experiência executiva em Gente e Gestão e uma abordagem que conecta estratégia, cultura, pessoas e estrutura.',
  };
  o.method.steps.forEach((passo, i) => Object.assign(metodo, { [`stepTitle${i + 1}`]: passo.title, [`stepDesc${i + 1}`]: passo.desc }));
  return { servico, detalhes, metodo };
}

/** Texto e marcação de edição de uma seção: `s.t('heading')` e `{...s.ed('heading')}`. */
export interface Textos { t: (campo: string) => string; ed: Ed; values: Record<string, string> }

export function textosSolucao(slug: SlugSolucao, dados: Record<'servico' | 'detalhes' | 'metodo', Section>) {
  const padrao = padroes(slug);
  const ler = (secao: keyof typeof padrao): Textos => ({
    t: (campo) => dados[secao].values[campo] ?? padrao[secao][campo] ?? '',
    ed: dados[secao].ed,
    values: dados[secao].values,
  });
  return { servico: ler('servico'), detalhes: ler('detalhes'), metodo: ler('metodo') };
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Foto enviada no painel ou, com o campo vazio, a foto original do site. */
export const fotoSolucao = (enviada: string | undefined, arquivo: string) => enviada ?? `${base}/assets/imagens-diversas/nova-solucoes/${arquivo}.webp`;
