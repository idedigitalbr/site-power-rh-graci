// Revisão de 30/12 num site já configurado: depoimentos, sem M&A/GPTW, missão e visão.
// Só troca campos vazios ou com o texto anterior: o que foi editado no painel fica como está.
// Uso, com o site rodando: npm run revisao-conteudo   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { readFile } from 'node:fs/promises';
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });
const fotos = [
  "walter-garcia",
  "robson-lodi",
  "gilbert-hernandez",
  "rani-gressi-campos",
  "omar-sallas",
  "kaue-serra",
  "wagner-campos",
  "lena-vasconcelos",
  "ari-girotto"
];
const campos = [{"slug": "eyebrow", "label": "Chamada", "type": "string"}, {"slug": "title", "label": "Título", "type": "string"}, {"slug": "quote1", "label": "Depoimento 1", "type": "text"}, {"slug": "author1", "label": "Autor 1", "type": "string"}, {"slug": "role1", "label": "Cargo 1", "type": "string"}, {"slug": "quote2", "label": "Depoimento 2", "type": "text"}, {"slug": "author2", "label": "Autor 2", "type": "string"}, {"slug": "role2", "label": "Cargo 2", "type": "string"}, {"slug": "quote3", "label": "Depoimento 3", "type": "text"}, {"slug": "author3", "label": "Autor 3", "type": "string"}, {"slug": "role3", "label": "Cargo 3", "type": "string"}, {"slug": "photo1", "label": "Foto 1", "type": "image"}, {"slug": "photo2", "label": "Foto 2", "type": "image"}, {"slug": "photo3", "label": "Foto 3", "type": "image"}, {"slug": "quote4", "label": "Depoimento 4", "type": "text"}, {"slug": "author4", "label": "Autor 4", "type": "string"}, {"slug": "role4", "label": "Cargo 4", "type": "string"}, {"slug": "photo4", "label": "Foto 4", "type": "image"}, {"slug": "quote5", "label": "Depoimento 5", "type": "text"}, {"slug": "author5", "label": "Autor 5", "type": "string"}, {"slug": "role5", "label": "Cargo 5", "type": "string"}, {"slug": "photo5", "label": "Foto 5", "type": "image"}, {"slug": "quote6", "label": "Depoimento 6", "type": "text"}, {"slug": "author6", "label": "Autor 6", "type": "string"}, {"slug": "role6", "label": "Cargo 6", "type": "string"}, {"slug": "photo6", "label": "Foto 6", "type": "image"}, {"slug": "quote7", "label": "Depoimento 7", "type": "text"}, {"slug": "author7", "label": "Autor 7", "type": "string"}, {"slug": "role7", "label": "Cargo 7", "type": "string"}, {"slug": "photo7", "label": "Foto 7", "type": "image"}, {"slug": "quote8", "label": "Depoimento 8", "type": "text"}, {"slug": "author8", "label": "Autor 8", "type": "string"}, {"slug": "role8", "label": "Cargo 8", "type": "string"}, {"slug": "photo8", "label": "Foto 8", "type": "image"}, {"slug": "quote9", "label": "Depoimento 9", "type": "text"}, {"slug": "author9", "label": "Autor 9", "type": "string"}, {"slug": "role9", "label": "Cargo 9", "type": "string"}, {"slug": "photo9", "label": "Foto 9", "type": "image"}];
// [coleção, campo, texto anterior (null = só preenche se vazio), texto novo]
const trocas = [
 [
  "home_diagnostico",
  "metric_label2",
  "colaboradores sob gestão",
  "colaboradores em operação sob sua gestão de pessoas"
 ],
 [
  "home_diagnostico",
  "metric_number3",
  "2",
  ""
 ],
 [
  "home_diagnostico",
  "metric_label3",
  "operações de fusões e aquisições (M&A) na trajetória",
  ""
 ],
 [
  "home_diagnostico",
  "metric_number4",
  "2",
  ""
 ],
 [
  "home_diagnostico",
  "metric_label4",
  "certificações GPTW em operações lideradas",
  ""
 ],
 [
  "home_cta",
  "check1",
  "Diagnóstico inicial sem compromisso",
  "Atendimento confidencial"
 ],
 [
  "home_depoimentos",
  "title",
  "O que dizem os profissionais que trabalharam com Graciete",
  "O que dizem profissionais sobre o trabalho de Graciete"
 ],
 [
  "sobre_historia",
  "paragraph2",
  "Sua trajetória inclui a condução de 2 operações de Fusões e Aquisições (M&A), integrando culturas e processos de forma harmoniosa, e a conquista de 2 certificações GPTW (Great Place to Work) em operações sob sua liderança direta.",
  "Possui formação em Psicologia e Administração de Empresas, MBAs pela FGV, formação de Conselheira de Administração e diversas formações em desenvolvimento humano organizacional. Apoia empresas familiares no planejamento estratégico, na gestão de indicadores, na gestão estratégica de pessoas, no fortalecimento e na evolução da cultura, em programas de sucessão e no desenvolvimento de equipes e líderes de alta performance."
 ],
 [
  "sobre_historia",
  "paragraph3",
  "Possui formação em Psicologia e Administração de Empresas, MBAs pela FGV, formação de Conselheira de Administração e diversas formações em desenvolvimento humano organizacional. Apoia empresas familiares no planejamento estratégico, na gestão de indicadores, na gestão estratégica de pessoas, no fortalecimento e na evolução da cultura, em programas de sucessão e no desenvolvimento de equipes e líderes de alta performance.",
  ""
 ],
 [
  "sobre_historia",
  "quote",
  "Empresas não são feitas apenas de processos e números. São feitas de gente com sonhos, dores e potenciais. Quando você cuida com estratégia de quem faz acontecer, o resultado é uma consequência inevitável.",
  ""
 ],
 [
  "sobre_historia",
  "credential2",
  null,
  "Diretora de RH da Extrafarma/Imifarma"
 ],
 [
  "sobre_historia",
  "credential4",
  null,
  "Apoio a empresas familiares em estratégia, pessoas e sucessão"
 ],
 [
  "sobre_historia",
  "indicator_label2",
  "COLABORADORES SOB GESTÃO",
  "COLABORADORES EM OPERAÇÃO SOB SUA GESTÃO"
 ],
 [
  "sobre_historia",
  "indicator_number3",
  "2",
  ""
 ],
 [
  "sobre_historia",
  "indicator_label3",
  "OPERAÇÕES DE M&A ESTRUTURADAS",
  ""
 ],
 [
  "sobre_fundamentos",
  "item_desc1",
  "Despertar e estruturar o potencial humano nas empresas, alinhando cultura, liderança e processos para que os negócios prosperem com solidez, lucratividade e significado duradouro.",
  "Potencializar o legado comportamental e os resultados de empresas familiares através da profissionalização da gestão, do desenvolvimento estratégico das lideranças e da preparação segura de herdeiros e sucessores, equilibrando a racionalidade do negócio com a preservação da harmonia familiar."
 ],
 [
  "sobre_fundamentos",
  "item_desc2",
  "Ser a consultoria estratégica de referência na profissionalização da gestão, governança e desenvolvimento de lideranças para empresas em expansão e grupos familiares no Brasil.",
  "Ser a consultoria de referência em Desenvolvimento Humano e Organizacional (Cultura, Design Organizacional e Sucessão Estratégica), reconhecida pela senioridade na atuação, pelo pragmatismo nos resultados e pela discrição na blindagem do legado de nossos clientes."
 ],
 [
  "metodo_servicos",
  "metric_number2",
  "2",
  "2.000+"
 ],
 [
  "metodo_servicos",
  "metric_label2",
  "Grandes operações de M&A estruturadas e integradas",
  "Colaboradores em operação sob sua gestão de pessoas"
 ],
 [
  "metodo_servicos",
  "metric_number3",
  "2",
  ""
 ],
 [
  "metodo_servicos",
  "metric_label3",
  "Certificações GPTW conquistadas sob sua liderança",
  ""
 ],
 [
  "home_depoimentos",
  "quote1",
  null,
  "Especialista em implantação de governança corporativa e em processos de sucessão"
 ],
 [
  "home_depoimentos",
  "author1",
  null,
  "Walter Garcia"
 ],
 [
  "home_depoimentos",
  "role1",
  null,
  "CFO · Recomendação profissional no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote2",
  null,
  "Voltaria a tê-la em meu time sem qualquer tipo de hesitação."
 ],
 [
  "home_depoimentos",
  "author2",
  null,
  "Robson Lodi"
 ],
 [
  "home_depoimentos",
  "role2",
  null,
  "Gestor de Remuneração e Benefícios · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote3",
  null,
  "Sempre se destacou pela sua visão estratégica transformada em execução com excelência."
 ],
 [
  "home_depoimentos",
  "author3",
  null,
  "Gilbert Asdrúbal Hernández Lourenço"
 ],
 [
  "home_depoimentos",
  "role3",
  null,
  "Executivo comercial · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote4",
  null,
  "Mantém sempre o olhar atento às necessidades do cliente mas igualmente se faz guardiã da estratégia do negócio."
 ],
 [
  "home_depoimentos",
  "author4",
  null,
  "Rani Gressi Campos"
 ],
 [
  "home_depoimentos",
  "role4",
  null,
  "Diretora de Recursos Humanos (CHRO) · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote5",
  null,
  "Excelente profissional, muito competente, criativa e excepcional negociadora."
 ],
 [
  "home_depoimentos",
  "author5",
  null,
  "Omar Juarez Fayet Sallas"
 ],
 [
  "home_depoimentos",
  "role5",
  null,
  "Diretor executivo · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote6",
  null,
  "Ela foi uma supervisora que me ensinou tudo que eu sei sobre RH, e mais especificamente sobre DHO, Avaliação de Desempenho e Gestão de Cargos e Salários."
 ],
 [
  "home_depoimentos",
  "author6",
  null,
  "Kauê Barros Serra"
 ],
 [
  "home_depoimentos",
  "role6",
  null,
  "Psicólogo e profissional de RH · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote7",
  null,
  "Graciete é uma profissional excelente. Possui várias formações que a diferenciam no mercado. Grande profissional, ética e comprometida."
 ],
 [
  "home_depoimentos",
  "author7",
  null,
  "Wagner Campos"
 ],
 [
  "home_depoimentos",
  "role7",
  null,
  "Diretor comercial · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote8",
  null,
  "Graciete é um ser que vive em busca de aperfeiçoamento e quem está ao seu lado recebe toda a energia de conhecimento que ela faz questão de compartilhar."
 ],
 [
  "home_depoimentos",
  "author8",
  null,
  "Lena Vasconcelos"
 ],
 [
  "home_depoimentos",
  "role8",
  null,
  "DHO e Recursos Humanos · Recomendação no LinkedIn"
 ],
 [
  "home_depoimentos",
  "quote9",
  null,
  "Capacidade de mudança e de transformação organizacional na área de gestão de pessoas. Foco em pessoas visando desenvolvimento e performance em resultados."
 ],
 [
  "home_depoimentos",
  "author9",
  null,
  "Ari Girotto"
 ],
 [
  "home_depoimentos",
  "role9",
  null,
  "Desenvolvimento de negócios · Recomendação no LinkedIn"
 ]
];

const schema = await client.collection('home_depoimentos');
for (const campo of campos) {
  if (schema.fields.some((f) => f.slug === campo.slug)) continue;
  await client.createField('home_depoimentos', campo);
  console.log(`campo ${campo.slug} criado`);
}

for (const colecao of new Set(trocas.map(([c]) => c))) {
  const { items } = await client.list(colecao);
  const entry = await client.get(colecao, items.find((i) => i.slug === 'principal').id, { raw: true });
  const data = {};
  for (const [c, campo, antes, depois] of trocas) {
    if (c !== colecao) continue;
    const atual = entry.data[campo] ?? null;
    if (atual === depois) continue;
    if (atual === null || atual === antes) data[campo] = depois;
    else console.log(`${colecao}.${campo}: editado no painel, mantido.`);
  }
  if (colecao === 'home_depoimentos') {
    for (const [i, nome] of fotos.entries()) {
      const campo = `photo${i + 1}`;
      if (entry.data[campo]) continue;
      const arquivo = `${nome}.webp`;
      const item = await client.mediaUpload(await readFile(new URL(`../public/assets/depoimentos/${arquivo}`, import.meta.url)), arquivo, { contentType: 'image/webp' });
      data[campo] = { provider: 'local', id: item.id, filename: arquivo, mimeType: 'image/webp', meta: { storageKey: item.storageKey } };
    }
  }
  if (!Object.keys(data).length) continue;
  const rascunho = entry.draftRevisionId && entry.draftRevisionId !== entry.liveRevisionId;
  await client.update(colecao, entry.id, { data, _rev: entry._rev });
  if (entry.status === 'published' && !rascunho) await client.publish(colecao, entry.id);
  console.log(`${colecao}: ${Object.keys(data).length} campo(s)${rascunho ? ' (salvo como rascunho)' : ''}`);
}
