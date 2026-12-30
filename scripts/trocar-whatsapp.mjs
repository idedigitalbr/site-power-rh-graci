// Troca o número de WhatsApp no conteúdo de um site já configurado (o que o editor mostra).
// Uso, com o site rodando: npm run trocar-whatsapp   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });

const trocas = [
  ['5591992992091', '5591998081949'],
  ['99299-2091', '99808-1949'],
  ['Advisory%20de%20Neg%C3%B3cios%20e%20Cultura', 'Advisory%20de%20Neg%C3%B3cios'],
];
const trocar = (texto) => trocas.reduce((t, [de, para]) => t.replaceAll(de, para), texto);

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
        if (valor == null) continue;
        const antes = JSON.stringify(valor);
        const depois = trocar(antes);
        if (depois !== antes) data[campo] = JSON.parse(depois);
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
