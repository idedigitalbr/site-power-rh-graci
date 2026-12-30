// Troca os textos dos botões por "Falar com a especialista" num site já configurado.
// Uso, com o site rodando: npm run rotulos-cta   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });

// Só valores iguais por inteiro: textos corridos que citam estas palavras não mudam.
const trocas = new Map([
  ['ADVISOR ESTRATÉGICO', 'FALAR COM A ESPECIALISTA'],
  ['ADVISOR ESTRATÉGICO →', 'FALAR COM A ESPECIALISTA →'],
  ['ENTRAR EM CONTATO', 'FALAR COM A ESPECIALISTA'],
  ['Entrar em contato', 'Falar com a especialista'],
  ['CONVERSAR SOBRE ESTA SOLUÇÃO', 'FALAR COM A ESPECIALISTA'],
  ['FALAR COM A POWERRH', 'FALAR COM A ESPECIALISTA'],
  ['Fale com a nossa especialista', 'Falar com a especialista'],
  ['SOLICITAR DIAGNÓSTICO →', 'FALAR COM A ESPECIALISTA →'],
  ['SOLICITAR REUNIÃO DE DIAGNÓSTICO →', 'FALAR COM A ESPECIALISTA →'],
  ['Solicite uma Reunião de Diagnóstico', 'Falar com a especialista'],
  ['AGENDAMENTO EXECUTIVO', 'ATENDIMENTO ESTRATÉGICO'],
  ['IR PARA CONTATO E DIAGNÓSTICO →', 'FALAR COM A ESPECIALISTA →'],
]);
let total = 0;
for (const { slug } of await client.collections()) {
  let cursor;
  do {
    const page = await client.list(slug, { limit: 100, cursor });
    cursor = page.nextCursor;
    for (const item of page.items) {
      const entry = await client.get(slug, item.id, { raw: true });
      const data = {};
      for (const [campo, valor] of Object.entries(entry.data)) {
        if (trocas.has(valor)) data[campo] = trocas.get(valor);
      }
      if (!Object.keys(data).length) continue;
      const rascunho = entry.draftRevisionId && entry.draftRevisionId !== entry.liveRevisionId;
      await client.update(slug, item.id, { data, _rev: entry._rev });
      if (entry.status === 'published' && !rascunho) await client.publish(slug, item.id);
      console.log(`${slug}/${entry.slug}: ${Object.keys(data).join(', ')}${entry.status === 'published' && !rascunho ? '' : ' (salvo como rascunho)'}`);
      total += 1;
    }
  } while (cursor);
}
console.log(`${total} item(ns) alterado(s).`);
