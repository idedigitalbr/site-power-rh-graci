import { sharedConnection } from '@velocity-astro/cms-astro';
import { hasUnpublishedChanges, toStoredData } from '@velocity-astro/cms-core';
import { randomUUID } from 'node:crypto';
import { siteContent } from '../src/data/siteContent.ts';
import { sobrePropostaOficial } from '../src/data/servicosOficiais.ts';
import { model } from './model.mjs';

const actor = { kind: 'cli', id: 'seed', role: 'owner' };
const label = (value) => ({ en: value });
const field = (key, type, title, required = false) => ({ key, type, label: label(title), required });
const common = [field('nome', 'text', 'Nome', true), field('email', 'email', 'E-mail', true), field('telefone', 'phone', 'Telefone', true), field('empresa', 'text', 'Empresa', true)];
const forms = [
  { key: 'diagnostico-home', label: label('Diagnóstico — página inicial'), fields: [...common, field('ajuda', 'text', 'Desafio', true)], contact: { name: 'nome', email: 'email', phone: 'telefone' }, startsDeal: true },
  { key: 'diagnostico-contato', label: label('Diagnóstico — contato'), fields: [...common, field('colaboradores', 'text', 'Número de colaboradores', true), field('desafio', 'text', 'Desafio', true), field('consentimento', 'boolean', 'Consentimento', true)], contact: { name: 'nome', email: 'email', phone: 'telefone' }, startsDeal: true },
];
// A leitura pública devolve o texto formatado em outro formato, que o CMS não aceita de volta.
// Estas seções só são regravadas numa Home recém-criada, então o subtítulo original é reaplicado.
const asSeedSection = ({ block, data }) => ({ block, data: block === 'home-hero' ? { ...data, subtitle: siteContent.hero.subtitle } : data });
const connection = await sharedConnection({});
try {
  const { cms } = connection;
  let addedSections = false;
  let createdHome = false;
  const types = new Map();
  for (const type of model) types.set(type.key, await cms.schema.define(actor, type));
  const pages = types.get('pages');
  for (const [key, values] of [
    ['site-navigation', { home: 'Home', about: 'Sobre', solutions: 'Soluções', contact: 'Contato', ctaText: siteContent.navigation.cta.text, ctaMobile: 'Entrar em contato', ctaUrl: siteContent.navigation.cta.href }],
    ['site-footer', { copyright: siteContent.footer.copyright, instagram: siteContent.footer.socialLinks.find((item) => item.name === 'Instagram')?.href, linkedin: siteContent.footer.socialLinks.find((item) => item.name === 'LinkedIn')?.href, whatsapp: siteContent.footer.socialLinks.find((item) => item.name === 'WhatsApp')?.href }],
    ['metodo-servicos', { eyebrow: 'MÉTODO & CREDENCIAIS', title: 'Experiência executiva para decisões que não cabem em fórmulas prontas.', description: 'A PowerRH alia +30 anos de experiência executiva nas corporações a uma atuação discreta e sob medida ao lado do empresário.', processEyebrow: 'NOSSO PROCESSO', processTitle: 'Como o trabalho acontece:', metricNumber1: '+30', metricLabel1: 'Anos de experiência executiva em Gente e Gestão', metricNumber2: '2', metricLabel2: 'Grandes operações de M&A estruturadas e integradas', metricNumber3: '2', metricLabel3: 'Certificações GPTW conquistadas sob sua liderança', metricNumber4: '100%', metricLabel4: 'Compromisso ético de sigilo e confidencialidade (NDA)', phase1: 'Diagnóstico & Escuta', phase2: 'Desenho Sob Medida', phase3: 'Implantação Lado a Lado', phase4: 'Sustentação & Governança' }],
  ]) {
    const type = types.get(key);
    if ((await cms.content.find(actor, { typeId: type.id })).items.length) continue;
    const created = await cms.content.create(actor, { typeId: type.id, locale: 'en', slug: key, data: toStoredData(type.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log(`Conteúdo ${key} criado no CMS.`);
  }
  const serviceTypes = [
    ['servico-advisory', 'advisory-negocios-cultura'],
    ['servico-pessoas', 'pessoas-lideranca-performance'],
    ['servico-processos', 'processos-estrutura-organizacional'],
  ];
  for (const [key, slug] of serviceTypes) {
    const type = types.get(key);
    const held = await cms.content.find(actor, { typeId: type.id });
    if (held.items.length) continue;
    const service = siteContent.servicos[slug];
    const values = { eyebrow: service.eyebrow, heroPrefix: service.hero.titlePrefix, heroHighlight: service.hero.titleHighlight, heroSuffix: service.hero.titleSuffix, heroLead: service.hero.lead, heroCta: service.hero.ctaText, scenarioEyebrow: service.scenarios.eyebrow, scenarioTitle: service.scenarios.title, scenarioSubtitle: service.scenarios.subtitle, quote: service.differential.quote };
    service.scenarios.items.slice(0, 3).forEach((item, index) => { values[`scenarioTitle${index + 1}`] = item.title; values[`scenarioDesc${index + 1}`] = item.desc; });
    const created = await cms.content.create(actor, { typeId: type.id, locale: 'en', slug: key, data: toStoredData(type.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log(`Conteúdo ${key} criado no CMS.`);
  }
  for (const [key, slug] of [['detalhes-advisory', 'advisory-negocios-cultura'], ['detalhes-pessoas', 'pessoas-lideranca-performance'], ['detalhes-processos', 'processos-estrutura-organizacional']]) {
    const type = types.get(key);
    if ((await cms.content.find(actor, { typeId: type.id })).items.length) continue;
    const modules = siteContent.servicos[slug].modules;
    const values = { eyebrow: modules.eyebrow, title: modules.title, subtitle: modules.subtitle };
    modules.items.forEach((item, index) => { const n = index + 1; values[`title${n}`] = item.title; values[`subtitle${n}`] = item.subtitle; values[`desc${n}`] = item.desc; item.deliverables.forEach((value, d) => { values[`delivery${n}x${d + 1}`] = value; }); });
    const created = await cms.content.create(actor, { typeId: type.id, locale: 'en', slug: key, data: toStoredData(type.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log(`Conteúdo ${key} criado no CMS.`);
  }
  const existingPages = await cms.content.find(actor, { typeId: pages.id });
  if (!existingPages.items.some((entry) => entry.slug === 'index')) {
    const hero = siteContent.hero;
    const values = { title: siteContent.meta.title, body: [{ block: 'home-hero', data: {
      eyebrow: hero.eyebrow, headlinePrefix: hero.headlinePrefix, headlineHighlight: hero.headlineHighlight,
      headlineSuffix: hero.headlineSuffix, subtitle: hero.subtitle, ctaText: hero.ctaText,
    } }] };
    const entry = await cms.content.create(actor, { typeId: pages.id, locale: 'en', slug: 'index', data: toStoredData(pages.fields, values, randomUUID) });
    await cms.content.publish(actor, entry.id);
    createdHome = true;
    console.log('Página inicial criada no CMS.');
  }
  const home = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
  if (createdHome && home) {
    const publicHome = cms.content.toPublic(pages, home, 'draft');
    const body = Array.isArray(publicHome.data.body) ? publicHome.data.body : [];
    if (!body.some((section) => section.block === 'home-cenarios')) {
      if (!home.published || hasUnpublishedChanges(home)) throw new Error('A página inicial tem alterações pendentes; revise-as antes de adicionar cenários.');
      const scenario = siteContent.quandoHora;
      const data = { eyebrow: scenario.eyebrow, title: scenario.title };
      scenario.items.forEach((item, index) => { data[`card${index + 1}`] = item.text; });
      const sections = body.map(asSeedSection);
      const updated = await cms.content.update(actor, home.id, { expectedRevision: home.revision, data: toStoredData(pages.fields, { ...publicHome.data, body: [...sections, { block: 'home-cenarios', data }] }, randomUUID) });
      await cms.content.publish(actor, updated.id);
      addedSections = true;
      console.log('Cenários da página inicial adicionados ao CMS.');
    }
  }
  const homeForFaq = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
  if (createdHome && homeForFaq) {
    const publicHome = cms.content.toPublic(pages, homeForFaq, 'draft');
    const body = Array.isArray(publicHome.data.body) ? publicHome.data.body : [];
    if (!body.some((section) => section.block === 'home-faq')) {
      if (!homeForFaq.published || hasUnpublishedChanges(homeForFaq)) throw new Error('A página inicial tem alterações pendentes; revise-as antes de adicionar o FAQ.');
      const faq = siteContent.faq;
      const data = { eyebrow: faq.eyebrow, title: faq.title, desc: faq.desc, ctaText: faq.ctaText };
      faq.items.forEach((item, index) => { data[`question${index + 1}`] = item.question; data[`answer${index + 1}`] = item.answer; });
      const sections = body.map(asSeedSection);
      const updated = await cms.content.update(actor, homeForFaq.id, { expectedRevision: homeForFaq.revision, data: toStoredData(pages.fields, { ...publicHome.data, body: [...sections, { block: 'home-faq', data }] }, randomUUID) });
      await cms.content.publish(actor, updated.id);
      addedSections = true;
      console.log('Perguntas frequentes adicionadas ao CMS.');
    }
  }
  const homeForDiagnosis = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
  if (createdHome && homeForDiagnosis) {
    const publicHome = cms.content.toPublic(pages, homeForDiagnosis, 'draft');
    const body = Array.isArray(publicHome.data.body) ? publicHome.data.body : [];
    if (!body.some((section) => section.block === 'home-diagnostico')) {
      if (!homeForDiagnosis.published || hasUnpublishedChanges(homeForDiagnosis)) throw new Error('A página inicial tem alterações pendentes; revise-as antes de adicionar diagnóstico.');
      const content = siteContent.s2Consultoria;
      const data = { eyebrow: content.eyebrow, headlinePrefix: content.headlinePrefix, headlineMiddle: content.headlineMiddle, headlineHighlight: content.headlineHighlight, description: content.description, formTitle: content.form.title, formDesc: content.form.desc, buttonText: content.form.buttonText, securityText: content.form.securityText };
      siteContent.metrics.forEach((item, index) => { data[`metricNumber${index + 1}`] = item.number; data[`metricLabel${index + 1}`] = item.label; });
      const sections = body.map(asSeedSection);
      const updated = await cms.content.update(actor, homeForDiagnosis.id, { expectedRevision: homeForDiagnosis.revision, data: toStoredData(pages.fields, { ...publicHome.data, body: [...sections, { block: 'home-diagnostico', data }] }, randomUUID) });
      await cms.content.publish(actor, updated.id);
      addedSections = true;
      console.log('Resultados e diagnóstico adicionados ao CMS.');
    }
  }
  const homeForProcess = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
  if (createdHome && homeForProcess) {
    const publicHome = cms.content.toPublic(pages, homeForProcess, 'draft');
    const body = Array.isArray(publicHome.data.body) ? publicHome.data.body : [];
    if (!body.some((section) => section.block === 'home-processo')) {
      if (!homeForProcess.published || hasUnpublishedChanges(homeForProcess)) throw new Error('A página inicial tem alterações pendentes; revise-as antes de adicionar o processo.');
      const process = siteContent.processo;
      const data = { eyebrow: process.eyebrow, title: process.title };
      process.steps.forEach((step, index) => { data[`stepTitle${index + 1}`] = step.title; data[`stepDesc${index + 1}`] = step.desc; });
      const sections = body.map(asSeedSection);
      const updated = await cms.content.update(actor, homeForProcess.id, { expectedRevision: homeForProcess.revision, data: toStoredData(pages.fields, { ...publicHome.data, body: [...sections, { block: 'home-processo', data }] }, randomUUID) });
      await cms.content.publish(actor, updated.id);
      addedSections = true;
      console.log('Processo da página inicial adicionado ao CMS.');
    }
  }
  const sectionsToAdd = [
    ['home-fundadora', () => {
      const s = siteContent.sobre;
      const data = { eyebrow: s.eyebrow, name: s.name, title: s.title, bio: s.bio, ctaText: s.ctaText };
      s.credentials.forEach((item, index) => { data[`credential${index + 1}`] = item.text; });
      return data;
    }],
    ['home-diferenciais', () => {
      const s = siteContent.diferenciais;
      const data = { eyebrow: s.eyebrow, title: s.title, highlightTitle: s.destaque.title, highlightDesc: s.destaque.desc };
      s.items.forEach((item, index) => { data[`itemName${index + 1}`] = item.name; data[`itemDesc${index + 1}`] = item.desc; });
      return data;
    }],
    ['home-depoimentos', () => {
      const s = siteContent.depoimentos;
      const data = { eyebrow: s.eyebrow, title: s.title };
      s.items.forEach((item, index) => { data[`quote${index + 1}`] = item.quote; data[`author${index + 1}`] = item.author; data[`role${index + 1}`] = item.role; });
      return data;
    }],
    ['home-solucoes', () => {
      const s = siteContent.solucoes;
      const data = { eyebrow: s.eyebrow, headingFirst: 'Três pilares integrados para', headingSecond: 'fortalecer a gestão e os resultados.' };
      s.items.forEach((item, index) => { data[`solutionTitle${index + 1}`] = item.title; });
      return data;
    }],
    ['home-cta', () => {
      const s = siteContent.ctaBanner;
      const data = { desc: s.desc, ctaText: s.ctaText };
      s.checklist.forEach((item, index) => { data[`check${index + 1}`] = item; });
      return data;
    }],
  ];
  for (const [block, makeData] of (createdHome ? sectionsToAdd : [])) {
    const current = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
    if (!current) continue;
    const values = cms.content.toPublic(pages, current, 'draft').data;
    const body = Array.isArray(values.body) ? values.body : [];
    if (body.some((section) => section.block === block)) continue;
    if (!current.published || hasUnpublishedChanges(current)) throw new Error('A página inicial tem alterações pendentes; revise-as antes de adicionar seções.');
    const sections = body.map(asSeedSection);
    const updated = await cms.content.update(actor, current.id, { expectedRevision: current.revision, data: toStoredData(pages.fields, { ...values, body: [...sections, { block, data: makeData() }] }, randomUUID) });
    await cms.content.publish(actor, updated.id);
    addedSections = true;
    console.log(`Seção ${block} adicionada ao CMS.`);
  }
  if (createdHome && addedSections) {
    const current = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
    if (current && !hasUnpublishedChanges(current)) {
      const order = ['home-hero', 'home-diagnostico', 'home-cenarios', 'home-solucoes', 'home-processo', 'home-fundadora', 'home-diferenciais', 'home-depoimentos', 'home-faq', 'home-cta'];
      const publicSections = cms.content.toPublic(pages, current, 'draft').data.body;
      const fieldId = pages.fields.find((field) => field.key === 'body').id;
      const rank = new Map(publicSections.map((section) => [section.id, order.indexOf(section.block)]));
      const body = [...current.data[fieldId]].sort((left, right) => (rank.get(left.id) ?? 999) - (rank.get(right.id) ?? 999));
      const updated = await cms.content.update(actor, current.id, { expectedRevision: current.revision, data: { ...current.data, [fieldId]: body } });
      await cms.content.publish(actor, updated.id);
    }
  }
  const existingAbout = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'sobre' });
  if (!existingAbout) {
    const content = siteContent.sobrePage;
    const proposal = { eyebrow: sobrePropostaOficial.eyebrow, title: sobrePropostaOficial.title };
    sobrePropostaOficial.paragraphs.forEach((value, index) => { proposal[`paragraph${index + 1}`] = value; });
    const story = { eyebrow: content.historia.eyebrow, founderName: content.historia.founderName, quote: content.historia.quote };
    content.historia.paragraphs.forEach((value, index) => { story[`paragraph${index + 1}`] = value; });
    const foundations = { eyebrow: content.fundamentos.eyebrow, subtitle: content.fundamentos.subtitle };
    content.fundamentos.items.forEach((item, index) => { foundations[`itemTitle${index + 1}`] = item.title; foundations[`itemDesc${index + 1}`] = item.desc; });
    const homeEntry = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'index' });
    const homeSections = cms.content.toPublic(pages, homeEntry, 'published').data.body;
    const reused = (block) => ({ block, data: homeSections.find((section) => section.block === block)?.data ?? {} });
    const values = { title: content.meta.title, body: [
      { block: 'sobre-hero', data: { lead: content.hero.lead } },
      { block: 'sobre-proposta', data: proposal },
      { block: 'sobre-historia', data: story },
      { block: 'sobre-fundamentos', data: foundations },
      { block: 'sobre-galeria', data: {} }, reused('home-depoimentos'), reused('home-cta'),
    ] };
    const created = await cms.content.create(actor, { typeId: pages.id, locale: 'en', slug: 'sobre', data: toStoredData(pages.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log('Página Sobre adicionada ao CMS.');
  }
  const existingContact = await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: 'contato' });
  if (!existingContact) {
    const values = { title: 'Contato e Diagnóstico Estratégico — PowerRH | Graciete Corrêa', body: [
      { block: 'contato-hero', data: { eyebrow: 'DIAGNÓSTICO ESTRATÉGICO', titleFirst: 'Vamos conversar sobre', titleHighlight: 'próximo ciclo da sua empresa.', description: 'Solicite uma reunião estratégica confidencial para analisar desafios de cultura, liderança, estrutura e sucessão com uma visão sistêmica do negócio.' } },
      { block: 'contato-formulario', data: { eyebrow: 'AGENDAMENTO EXECUTIVO', title: 'Solicite uma Reunião de Diagnóstico', description: 'Preencha os dados abaixo para contextualizar o momento da sua empresa antes da nossa conversa inicial.', button: 'SOLICITAR REUNIÃO DE DIAGNÓSTICO →', privacyTitle: 'Sigilo e discrição executiva desde o primeiro contato.', privacyDescription: 'Todas as informações compartilhadas sobre estrutura societária, liderança, sucessão e momento do negócio são tratadas com ética, reserva e respeito absoluto pela Advisor Graciete Corrêa.', channelsTitle: 'Canais oficiais PowerRH' } },
    ] };
    const created = await cms.content.create(actor, { typeId: pages.id, locale: 'en', slug: 'contato', data: toStoredData(pages.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log('Página Contato adicionada ao CMS.');
  }
  for (const [, slug] of serviceTypes) {
    const pageSlug = `servicos/${slug}`;
    if (await cms.content.findBySlug(actor, { typeId: pages.id, locale: 'en', slug: pageSlug })) continue;
    const service = siteContent.servicos[slug];
    const sectionKeys = ['servico-hero', 'servico-nav', 'servico-historia', 'servico-pilares', 'servico-metodo', 'servico-depoimentos', 'servico-nav-fim', 'servico-cta'];
    const values = { title: service.meta.title, body: sectionKeys.map((block) => ({ block, data: {} })) };
    const created = await cms.content.create(actor, { typeId: pages.id, locale: 'en', slug: pageSlug, data: toStoredData(pages.fields, values, randomUUID) });
    await cms.content.publish(actor, created.id);
    console.log(`Página ${pageSlug} adicionada ao CMS.`);
  }
  let custom = await cms.customFields.get(actor);
  const wanted = [field('empresa', 'text', 'Empresa'), field('desafio', 'text', 'Desafio'), field('colaboradores', 'text', 'Número de colaboradores')];
  const present = new Set(custom.contact.map((item) => item.key));
  const missing = wanted.filter((item) => !present.has(item.key));
  if (missing.length) custom = await cms.customFields.save(actor, { contact: [...custom.contact, ...missing], expectedRevision: custom.revision });
  const customIds = Object.fromEntries(custom.contact.map((item) => [item.key, item.id]));
  const existing = new Set([...(await cms.forms.list(actor)), ...(await cms.forms.listTrashed(actor))].map((form) => form.key));
  for (const form of forms) {
    if (!existing.has(form.key)) {
      const fills = form.key === 'diagnostico-home' ? { empresa: customIds.empresa, ajuda: customIds.desafio } : { empresa: customIds.empresa, desafio: customIds.desafio, colaboradores: customIds.colaboradores };
      await cms.forms.create(actor, { ...form, fills });
      console.log(`Formulário criado: ${form.key}`);
    }
  }
  const pipeline = await cms.pipeline.get(actor);
  if (pipeline.revision === 0) {
    await cms.pipeline.save(actor, {
      expectedRevision: pipeline.revision,
      currency: 'BRL',
      stages: [
        { id: 'new', label: 'Lead (Interessado)', kind: 'open', chance: 10 },
        { id: 'contacted', label: 'Primeiro contato', kind: 'open', chance: 20 },
        { label: 'Sem resposta', kind: 'open', chance: 10 },
        { label: 'Reunião agendada', kind: 'open', chance: 30 },
        { id: 'qualified', label: 'Diagnóstico estratégico', kind: 'open', chance: 40 },
        { label: 'Proposta enviada', kind: 'open', chance: 60 },
        { label: 'Em negociação', kind: 'open', chance: 80 },
        { id: 'won', label: 'Contrato fechado', kind: 'won' },
        { id: 'lost', label: 'Perdido', kind: 'lost' },
      ],
    });
    console.log('Funil comercial inicial configurado.');
  }
} finally {
  connection.close();
}
