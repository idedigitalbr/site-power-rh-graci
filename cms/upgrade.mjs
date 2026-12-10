/**
 * Completa os campos e seções que faltam nas páginas já publicadas, sem
 * sobrescrever nada que a editora já tenha alterado. Também cria as páginas
 * de Privacidade e do hub de Soluções quando ainda não existem.
 *
 * Uso: bun cms/upgrade.mjs
 */
import { sharedConnection } from '@velocity-astro/cms-astro';
import { hasUnpublishedChanges, toStoredData } from '@velocity-astro/cms-core';
import { randomUUID } from 'node:crypto';
import { siteContent } from '../src/data/siteContent.ts';
import { sobrePropostaOficial, servicosHubOficial } from '../src/data/servicosOficiais.ts';
import { model } from './model.mjs';

const actor = { kind: 'cli', id: 'upgrade', role: 'owner' };
const connection = await sharedConnection({});
try {
  const { cms } = connection;
  const types = new Map();
  for (const type of model) types.set(type.key, await cms.schema.define(actor, type));
  const pages = types.get('pages');

  const isFilled = (value) => typeof value === 'string' && value.trim().length > 0;
  const fill = (data, defaults) => {
    let changed = false;
    for (const [key, value] of Object.entries(defaults)) {
      if (value === undefined || value === null) continue;
      if (isFilled(data[key])) continue;
      data[key] = value;
      changed = true;
    }
    return changed;
  };

  const proposal = { eyebrow: sobrePropostaOficial.eyebrow, title: sobrePropostaOficial.title, tagline: 'Advisory de Negócios e Consultoria em Desenvolvimento Humano e Organizacional (DHO).' };
  sobrePropostaOficial.paragraphs.forEach((value, index) => { proposal[`paragraph${index + 1}`] = value; });

  const sobre = siteContent.sobrePage;
  const sobreHero = {
    eyebrow: sobre.hero.eyebrow, titleFirst: 'Uma gestão mais estratégica', titleHighlight: 'negócios preparados.',
    motto: 'Honrar o passado. Estruturar o futuro.', lead: sobre.hero.lead, ctaText: 'Conheça nossa trajetória', ctaUrl: '#sobre-historia', photoAlt: 'PowerRH — Sobre Nós',
    badge1Line1: '+30 ANOS', badge1Line2: 'DE EXPERIÊNCIA', badge2Line1: 'ADVISORY', badge2Line2: 'E DHO',
    badge3Line1: 'VISÃO', badge3Line2: 'SISTÊMICA', badge4Line1: 'ATUAÇÃO', badge4Line2: 'EM TODO BRASIL',
  };
  const sobreHistoria = { eyebrow: sobre.historia.eyebrow, founderName: sobre.historia.founderName, founderRole: sobre.historia.founderRole, subtitle: '+30 ANOS DE EXPERIÊNCIA E TRANSFORMAÇÃO CORPORATIVA', quote: sobre.historia.quote };
  sobre.historia.paragraphs.forEach((value, index) => { sobreHistoria[`paragraph${index + 1}`] = value; });
  sobre.historia.credentials.forEach((item, index) => { sobreHistoria[`credential${index + 1}`] = item.text; });
  [['+30', 'ANOS DE EXPERIÊNCIA EXECUTIVA'], ['2.000+', 'COLABORADORES SOB GESTÃO'], ['2', 'OPERAÇÕES DE M&A ESTRUTURADAS']].forEach(([number, label], index) => {
    sobreHistoria[`indicatorNumber${index + 1}`] = number;
    sobreHistoria[`indicatorLabel${index + 1}`] = label;
  });
  const sobreGaleria = { eyebrow: 'NOSSA ATUAÇÃO', title: 'Três pilares. Uma visão integrada do negócio.', photoAlt1: 'Graciete Corrêa conduzindo alinhamento estratégico com lideranças', photoAlt2: 'Mentoria executiva e aconselhamento de liderança', photoAlt3: 'Reunião executiva de governança e fechamento de projetos' };
  const fundamentos = { eyebrow: sobre.fundamentos.eyebrow, subtitle: sobre.fundamentos.subtitle };
  sobre.fundamentos.items.forEach((item, index) => {
    const n = index + 1;
    fundamentos[`itemTitle${n}`] = item.title;
    fundamentos[`itemDesc${n}`] = item.desc;
    fundamentos[`accordionLabel${n}`] = item.accordionLabel;
    fundamentos[`accordionLabelOpen${n}`] = item.accordionLabelOpen;
    item.highlights.forEach((highlight, h) => { fundamentos[`highlight${n}x${h + 1}`] = highlight; });
  });

  const solucoes = { eyebrow: siteContent.solucoes.eyebrow, headingFirst: 'Três pilares integrados para', headingSecond: 'fortalecer a gestão e os resultados.' };
  siteContent.solucoes.items.forEach((item, index) => {
    const n = index + 1;
    solucoes[`solutionTitle${n}`] = item.title;
    solucoes[`solutionUrl${n}`] = `/servicos/${item.slug}`;
    solucoes[`solutionAlt${n}`] = item.alt;
    item.subitems.forEach((value, d) => { solucoes[`solutionSub${n}x${d + 1}`] = value; });
  });

  const cta = siteContent.ctaBanner;
  const ctaDefaults = { headingFirst: 'Vamos conversar sobre', headingHighlight: 'futuro da sua empresa?', desc: cta.desc, ctaText: cta.ctaText, ctaUrl: cta.ctaHref, photoAlt: 'Graciete Corrêa em reunião executiva estratégica com líderes empresariais' };
  cta.checklist.forEach((value, index) => { ctaDefaults[`check${index + 1}`] = value; });

  const contato = {
    eyebrow: 'AGENDAMENTO EXECUTIVO', title: 'Solicite uma Reunião de Diagnóstico',
    description: 'Preencha os dados abaixo para contextualizar o momento da sua empresa antes da nossa conversa inicial.',
    button: 'SOLICITAR REUNIÃO DE DIAGNÓSTICO →', privacyTitle: 'Sigilo e discrição executiva desde o primeiro contato.',
    privacyDescription: 'Todas as informações compartilhadas sobre estrutura societária, liderança, sucessão e momento do negócio são tratadas com ética, reserva e respeito absoluto pela Advisor Graciete Corrêa.',
    channelsTitle: 'Canais oficiais da PowerRH', labelName: 'Nome do Proprietário / Diretor', labelEmail: 'E-mail Corporativo',
    labelPhone: 'Telefone / WhatsApp Direto', labelCompany: 'Nome da Empresa', labelCollaborators: 'Número de Colaboradores',
    labelChallenge: 'Maior desafio atual da empresa', consentText: 'Concordo com o tratamento dos meus dados para retorno deste contato, conforme a',
    collaboratorsPlaceholder: 'Selecione a faixa de colaboradores', challengePlaceholder: 'Selecione o desafio principal',
    collaboratorOption1: 'Até 30', collaboratorOption2: 'De 31 a 100', collaboratorOption3: 'De 101 a 500', collaboratorOption4: 'Mais de 500',
    challengeOption1: 'Reduzir a sobrecarga operacional do fundador', challengeOption2: 'Desenvolver lideranças intermediárias',
    challengeOption3: 'Iniciar ou organizar a sucessão familiar', challengeOption4: 'Compreender e modelar a cultura organizacional',
    challengeOption5: 'Melhorar o design organizacional, os processos ou o modelo de gestão', challengeOption6: 'Outro desafio estratégico',
    privacyLinkText: 'Política de Privacidade', whatsappLabel: 'WhatsApp', whatsappValue: siteContent.footer.contact.phone,    whatsappUrl: 'https://wa.me/5591992992091?text=Ol%C3%A1%2C%20gostaria%20de+agendar+uma+reuni%C3%A3o+de+diagn%C3%B3stico+com+a+PowerRH.',
    emailLabel: 'E-mail', emailValue: siteContent.footer.contact.email, addressLabel: 'Sede', addressValue: siteContent.footer.contact.address,
  };
  siteContent.footer.socialLinks.forEach((item) => {
    if (item.name === 'LinkedIn') contato.linkedinUrl = item.href;
    if (item.name === 'Instagram') contato.instagramUrl = item.href;
  });

  const privacidade = {
    eyebrow: 'PRIVACIDADE E CONFIDENCIALIDADE', title: 'Política de Privacidade',
    lead: 'A PowerRH trata com seriedade, ética e discrição todas as informações compartilhadas em nossos canais digitais, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).',
    sectionTitle1: '1. Compromisso de sigilo e confidencialidade',
    sectionText1: 'Por atuarmos com Advisory de Negócios, governança, sucessão familiar e desenvolvimento humano, a confidencialidade é um princípio inegociável da PowerRH. Nenhuma informação estratégica, societária ou pessoal compartilhada em diagnósticos ou reuniões é divulgada a terceiros.',
    sectionTitle2: '2. Quais dados coletamos nos formulários',
    sectionText2: 'Nos formulários de solicitação de diagnóstico ou reunião estratégica, coletamos apenas os dados necessários para identificar o solicitante e contextualizar o atendimento: nome do proprietário ou diretor, e-mail corporativo, telefone/WhatsApp, nome da empresa, porte (faixa de colaboradores) e desafio principal informado.',
    sectionTitle3: '3. Finalidade do tratamento',
    sectionText3: 'As informações fornecidas são utilizadas exclusivamente para responder à sua solicitação, preparar o diagnóstico inicial e dar andamento ao atendimento solicitado junto à Advisor Graciete Corrêa e à equipe PowerRH. Não vendemos, alugamos ou cedemos dados para listas comerciais de terceiros.',
    sectionTitle4: '4. Armazenamento e segurança',
    sectionText4: 'Os dados encaminhados por meio dos formulários são direcionados aos canais oficiais de atendimento da PowerRH e mantidos apenas pelo período necessário ao relacionamento comercial ou ao cumprimento de obrigações legais.',
    sectionTitle5: '5. Direitos do titular dos dados',
    sectionText5: 'Você pode solicitar, a qualquer momento, a confirmação, atualização, correção ou exclusão dos seus dados pessoais, bem como esclarecer dúvidas sobre esta Política de Privacidade.',
    sectionTitle6: '6. Canal oficial para solicitações',
    sectionText6: `Para exercer seus direitos ou tratar de assuntos relacionados à privacidade e confidencialidade, entre em contato pelo e-mail <strong>${siteContent.footer.contact.email}</strong> ou pelo WhatsApp <strong>${siteContent.footer.contact.phone}</strong>.`,
    ctaText: 'IR PARA CONTATO E DIAGNÓSTICO →', ctaUrl: '/contato', backText: 'Voltar para a Home', backUrl: '/',
  };

  const hub = servicosHubOficial;
  const hubHero = { eyebrow: hub.hero.eyebrow, titlePrefix: hub.hero.titlePrefix, titleHighlight: hub.hero.titleHighlight, titleSuffix: hub.hero.titleSuffix, lead: hub.hero.lead, ctaText: hub.hero.ctaText, ctaUrl: hub.hero.ctaHref, exploreText: 'Explorar as três soluções ↓', photoAlt: 'PowerRH — Portfólio de Soluções e Advisory Executivo' };
  hub.hero.pills.forEach((value, index) => { hubHero[`pill${index + 1}`] = value; });
  const hubCards = { introEyebrow: hub.intro.eyebrow, introTitle: hub.intro.title, introSubtitle: hub.intro.subtitle };
  hub.cards.forEach((card, index) => {
    const n = index + 1;
    hubCards[`cardTitle${n}`] = card.title;
    hubCards[`cardCategory${n}`] = card.category;
    hubCards[`cardDesc${n}`] = card.desc;
    hubCards[`cardCta${n}`] = 'Conhecer esta solução →';
    card.highlights.forEach((highlight, h) => { hubCards[`cardHighlight${n}x${h + 1}`] = highlight; });
  });

  const diagnostico = { helpPlaceholder: 'Qual é o maior desafio atual da sua empresa?' };
  [
    'Reduzir a sobrecarga operacional do fundador',
    'Desenvolver lideranças intermediárias',
    'Iniciar ou organizar a sucessão familiar',
    'Compreender e modelar a cultura organizacional',
    'Melhorar o design organizacional, os processos ou o modelo de gestão',
    'Outro desafio estratégico',
  ].forEach((value, index) => { diagnostico[`helpOption${index + 1}`] = value; });

  const defaultsByBlock = {
    'home-hero': { ctaUrl: siteContent.hero.ctaHref },
    'home-diagnostico': diagnostico,
    'home-faq': { ctaUrl: siteContent.faq.ctaHref },
    'home-fundadora': { ctaUrl: siteContent.sobre.ctaHref },
    'home-solucoes': solucoes,
    'home-cta': ctaDefaults,
    'sobre-hero': sobreHero,
    'sobre-proposta': proposal,
    'sobre-historia': sobreHistoria,
    'sobre-fundamentos': fundamentos,
    'sobre-galeria': sobreGaleria,
    'contato-hero': { photoAlt: 'Reunião estratégica de diagnóstico com a PowerRH' },
    'contato-formulario': contato,
    'privacidade-conteudo': privacidade,
    'servicos-hub-hero': hubHero,
    'servicos-hub-cards': hubCards,
    'servico-cta': ctaDefaults,
  };

  const testimonialDefaults = (slug) => {
    const item = siteContent.depoimentos.items.find((testimonial) => testimonial.serviceSlug === slug) ?? siteContent.depoimentos.items[0];
    return { singleEyebrow: 'RECOMENDAÇÃO EM DESTAQUE', title: siteContent.depoimentos.title, quote: item.quote, author: item.author, role: item.role, serviceTag: item.serviceTag };
  };

  const updatePage = async (entry, mutate, label) => {
    if (!entry.published || hasUnpublishedChanges(entry)) {
      console.warn(`Ignorado (${label}): existem alterações não publicadas. Publique ou descarte no painel e rode novamente.`);
      return false;
    }
    const values = cms.content.toPublic(pages, entry, 'draft').data;
    const body = Array.isArray(values.body) ? values.body.map(({ block, data }) => ({ block, data: { ...data } })) : [];
    const changed = mutate({ values, body });
    if (!changed) return false;
    const updated = await cms.content.update(actor, entry.id, { expectedRevision: entry.revision, data: toStoredData(pages.fields, { ...values, body }, randomUUID) });
    await cms.content.publish(actor, updated.id);
    console.log(`Atualizado: ${label}`);
    return true;
  };

  // Páginas existentes: completa campos vazios seção por seção.
  for (const slug of ['index', 'sobre', 'contato', 'servicos/advisory-negocios-cultura', 'servicos/pessoas-lideranca-performance', 'servicos/processos-estrutura-organizacional']) {
    const entry = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug });
    if (!entry) continue;
    await updatePage(entry, ({ body }) => {
      let changed = false;
      for (const section of body) {
        const defaults = section.block === 'servico-depoimentos' ? testimonialDefaults(slug.replace('servicos/', '')) : defaultsByBlock[section.block];
        if (defaults) changed = fill(section.data, defaults) || changed;
      }
      return changed;
    }, `página ${slug}`);
  }

  // Página do hub de soluções.
  if (!(await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'servicos' }))) {
    const home = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
    const homeBody = home ? cms.content.toPublic(pages, home, 'published').data.body : [];
    const reused = (block) => ({ block, data: homeBody.find((section) => section.block === block)?.data ?? {} });
    const values = { title: hub.meta.title, body: [
      { block: 'servicos-hub-hero', data: hubHero },
      { block: 'servicos-hub-cards', data: hubCards },
      reused('home-depoimentos'),
      reused('home-cta'),
    ] };
    const created = await cms.content.create(actor, { typeId: pages.id, locale: 'en', slug: 'servicos', data: toStoredData(pages.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log('Página servicos criada no CMS.');
  }

  // Página de Privacidade.
  if (!(await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'privacidade' }))) {
    const values = { title: 'Política de Privacidade — PowerRH | Graciete Corrêa', body: [{ block: 'privacidade-conteudo', data: privacidade }] };
    const created = await cms.content.create(actor, { typeId: pages.id, locale: 'en', slug: 'privacidade', data: toStoredData(pages.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log('Página privacidade criada no CMS.');
  }

  // Partes do site: preenche apenas rótulos vazios.
  for (const [key, defaults] of [
    ['site-navigation', { logoAlt: 'PowerRH — Pessoas que transformam negócios', solutionsKicker: 'NOSSAS SOLUÇÕES', allSolutionsText: 'Ver todas as soluções' }],
    ['site-footer', { logoAlt: 'PowerRH — Pessoas que transformam negócios', aboutLabel: 'Sobre Nós', solutionsLabel: 'Nossas Soluções', contactLabel: 'Contato', privacyLabel: 'Política de Privacidade' }],
  ]) {
    const type = types.get(key);
    const entry = (await cms.content.find(actor, { typeId: type.id })).items[0];
    if (!entry) continue;
    if (!entry.published || hasUnpublishedChanges(entry)) { console.warn(`Ignorado (${key}): alterações não publicadas.`); continue; }
    const values = cms.content.toPublic(type, entry, 'draft').data;
    if (fill(values, defaults)) {
      const updated = await cms.content.update(actor, entry.id, { expectedRevision: entry.revision, data: toStoredData(type.fields, values, randomUUID) });
      await cms.content.publish(actor, updated.id);
      console.log(`Atualizado: ${key}`);
    }
  }
  console.log('Upgrade concluído.');
} finally {
  connection.close();
}
