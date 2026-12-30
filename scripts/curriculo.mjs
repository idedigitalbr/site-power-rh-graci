// Completa o currículo na página Sobre de um site já configurado.
// Só troca campos vazios ou com o texto anterior: o que foi editado no painel fica como está.
// Uso, com o site rodando: npm run curriculo   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });

const novo = {
  "founder_role": "Advisor de Negócios · CEO da PowerRH",
  "paragraph1": "Graciete Corrêa é Advisor de Negócios, CEO da PowerRH Consultoria e Coaching Empresarial e estrategista em Desenvolvimento Humano, com mais de 30 anos de carreira executiva. Foi Diretora de RH da Extrafarma/Imifarma, com passagens por Souza Cruz, Compar, Amazônia/Telemig Celular e Hospital Porto Dias, e é Presidente do Conselho Deliberativo da ABRH-Pará.",
  "paragraph3": "Possui formação em Psicologia e Administração de Empresas, MBAs pela FGV, formação de Conselheira de Administração e diversas formações em desenvolvimento humano organizacional. Apoia empresas familiares no planejamento estratégico, na gestão de indicadores, na gestão estratégica de pessoas, no fortalecimento e na evolução da cultura, em programas de sucessão e no desenvolvimento de equipes e líderes de alta performance.",
  "credential1": "Psicologia e Administração, MBAs pela FGV e Conselheira de Administração",
  "credential3": "Presidente do Conselho Deliberativo da ABRH-Pará"
};
const anterior = {
  "founder_role": [
    "Fundadora da PowerRH · Advisor de Negócios"
  ],
  "paragraph1": [
    "Ao longo de mais de 30 anos de experiência executiva, Graciete liderou áreas de Recursos Humanos e Desenvolvimento Organizacional em grandes companhias, gerindo diretamente mais de 2.000 profissionais e conduzindo projetos de alta complexidade estrutural."
  ],
  "paragraph3": [
    "A PowerRH é a consolidação de todo esse aprendizado corporativo colocado a serviço de empresários que buscam estruturar suas empresas para o próximo ciclo de crescimento, sucessão familiar sólida e perenidade."
  ],
  "credential1": [
    "Especialista em Desenvolvimento Organizacional, Liderança e Cultura"
  ],
  "credential3": [
    "Mentoria executiva para fundadores, herdeiros e conselhos familiares"
  ]
};

const page = await client.list('sobre_historia', { limit: 10 });
const item = page.items.find((i) => i.slug === 'principal');
if (!item) throw new Error('Entrada sobre_historia/principal não encontrada.');
const entry = await client.get('sobre_historia', item.id, { raw: true });
const data = {};
for (const [campo, valor] of Object.entries(novo)) {
  const atual = entry.data[campo];
  if (atual === valor) continue;
  if (!atual || anterior[campo].includes(atual)) data[campo] = valor;
  else console.log(`${campo}: editado no painel, mantido.`);
}
if (Object.keys(data).length) {
  const rascunho = entry.draftRevisionId && entry.draftRevisionId !== entry.liveRevisionId;
  await client.update('sobre_historia', item.id, { data, _rev: entry._rev });
  if (entry.status === 'published' && !rascunho) await client.publish('sobre_historia', item.id);
  else console.log('Salvo como rascunho.');
}
console.log(`${Object.keys(data).length} campo(s) alterado(s).`);
