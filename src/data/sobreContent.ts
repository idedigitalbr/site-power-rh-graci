// Textos padrão da página Sobre (31/12/2026), por seção do CMS.
// Valem só enquanto o campo do painel estiver vazio; as chaves são os campos do seed em camelCase.
// Datas, cargos e formações conferidos no currículo e no material enviado pela Graciete.
import type { Section } from '../lib/cms';

export const sobreContent = {
  hero: {
    eyebrow: 'NOSSA HISTÓRIA · A FUNDADORA',
    titleFirst: 'Graciete',
    titleHighlight: 'Corrêa',
    role: 'Advisor de Negócios e CEO da PowerRH',
    lead: 'Executiva de Gente e Gestão, com mais de 30 anos de carreira em telecomunicações, varejo farmacêutico e saúde.',
    lead2: 'À frente da PowerRH, apoia empresários, sócios e lideranças em estratégia, cultura, sucessão e desenvolvimento de equipes.',
    ctaText: 'Falar com a especialista',
    ctaUrl: 'https://wa.me/5591998081949',
    statNumber1: '30+',
    statLabel1: 'anos de experiência em Gente e Gestão',
    statNumber2: '2.000+',
    statLabel2: 'colaboradores em uma operação sob sua gestão',
    statNumber3: '2015',
    statLabel3: 'início da atuação na PowerRH',
  },
  proposta: {
    eyebrow: 'SOBRE A POWERRH',
    title: 'Uma visão sistêmica para',
    titleHighlight: 'decisões mais consistentes.',
    paragraph1: 'A PowerRH atua com Advisory de Negócios e Consultoria em Desenvolvimento Humano e Organizacional (DHO). Apoia empresários, sócios e executivos a desenvolver uma visão estratégica a partir do pensamento sistêmico, compreendendo como as decisões sobre pessoas, cultura, processos e estrutura afetam os resultados da empresa.',
    paragraph2: 'Na prática, ajudamos a liderança a construir um modelo de gestão a partir do pensamento estratégico para definir os resultados que deseja alcançar, identificar o que favorece ou limita essas entregas, estabelecer prioridades e acompanhar a execução. A partir dessa direção, apoiamos a empresa a estruturar seus processos, desenvolver pessoas e capacitar líderes para assumir responsabilidades e tomar decisões com mais autonomia.',
    paragraph3: 'Atuamos especialmente com empresas familiares e negócios liderados por seus proprietários que desejam profissionalizar a gestão, preparar sucessores e preservar seu legado. Nosso trabalho ajuda a criar as condições para que a empresa cresça de forma sustentável, mantenha a consistência dos resultados e esteja preparada para dar continuidade ao negócio ao longo das gerações.',
  },
  historia: {
    eyebrow: 'NOSSA TRAJETÓRIA',
    title: 'Uma trajetória construída',
    titleHighlight: 'dentro das empresas.',
    lead: 'A PowerRH carrega a experiência de Graciete em empresas de diferentes setores, com passagens também por Souza Cruz, Compar e Amazônia/Telemig Celular, e o seu conhecimento de como as decisões sobre pessoas impactam a gestão.',
    photoAlt: 'Graciete Corrêa conduz uma reunião com lideranças',
    milestoneDate1: '2009 – 2015',
    milestoneTitle1: 'Extrafarma / Imifarma',
    milestoneDesc1: 'Diretora de RH, incluindo a integração de culturas com o Grupo Ultrapar.',
    milestoneDate2: 'Desde 2015',
    milestoneTitle2: 'PowerRH',
    milestoneDesc2: 'Advisory de Negócios e consultoria em Desenvolvimento Humano e Organizacional.',
    milestoneDate3: '2020 – 2025',
    milestoneTitle3: 'Hospital Porto Dias',
    milestoneDesc3: 'Liderança de Gente e Gestão no setor hospitalar.',
    milestoneDate4: 'Atuação institucional',
    milestoneTitle4: 'ABRH-Pará',
    milestoneDesc4: 'Presidente do Conselho Deliberativo.',
    trainingTitle: 'Formação e desenvolvimento profissional',
    trainingName1: 'Psicologia e Administração',
    trainingDesc1: 'Formações de graduação.',
    trainingName2: 'MBAs pela FGV',
    trainingDesc2: 'Gestão Estratégica de Pessoas e Gestão Empresarial.',
    trainingName3: 'Conselheira de Administração',
    trainingDesc3: 'Formação para atuar em conselhos e governança.',
    trainingName4: 'Advisor e Mentoria Executiva',
    trainingDesc4: 'Formações em aconselhamento, comportamento e mentoria.',
  },
  fundamentos: {
    eyebrow: 'NOSSO PROPÓSITO',
    title: 'Honrar o passado.',
    titleHighlight: 'Estruturar o futuro.',
    subtitle: 'Respeitamos a história de cada empresa e unimos sensibilidade humana e firmeza técnica para que ela siga crescendo.',
    itemTitle1: 'Missão',
    itemDesc1: 'Potencializar os resultados e o legado de empresas familiares, profissionalizando a gestão, desenvolvendo lideranças e preparando sucessores.',
    itemTitle2: 'Visão',
    itemDesc2: 'Ser a consultoria de referência em Desenvolvimento Humano e Organizacional, reconhecida pela senioridade, pelo pragmatismo e pela discrição.',
    itemTitle3: 'Valores',
    value1: 'Transparência e pragmatismo',
    value2: 'Foco em resultados',
    value3: 'Senioridade e autoridade',
    value4: 'Confidencialidade e discrição',
    value5: 'Conexão humana',
    value6: 'Perenidade e foco no futuro',
  },
  triade: {
    eyebrow: 'NOSSA FORMA DE ATUAR',
    title: 'A tríade estratégica',
    titleHighlight: 'da PowerRH.',
    lead: 'O pensamento sistêmico orienta a atuação de Graciete: estratégia, pessoas e resultados são trabalhados em conjunto.',
    itemName1: 'Estratégia',
    itemDesc1: 'Apoio a empresários e líderes na definição de prioridades e na tomada de decisões.',
    itemName2: 'Pessoas',
    itemDesc2: 'Desenvolvimento humano, cultura e preparação de lideranças.',
    itemName3: 'Resultados',
    itemDesc3: 'Alinhamento dos processos e do trabalho das equipes aos objetivos do negócio.',
  },
};

/** `t('title')` devolve o texto do painel ou, com o campo vazio, o texto padrão. */
export const textosSobre = (secao: keyof typeof sobreContent, dados: Section) => (campo: string): string =>
  dados.values[campo] ?? (sobreContent[secao] as Record<string, string>)[campo] ?? '';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Foto enviada no painel ou, com o campo vazio, a foto original do site. */
export const fotoSobre = (enviada: string | undefined, arquivo: string) => enviada ?? `${base}/assets/imagens-diversas/nova-sobre/${arquivo}.webp`;
