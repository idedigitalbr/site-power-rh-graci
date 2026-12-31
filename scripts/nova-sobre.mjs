// Leva a página Sobre nova (31/12/2026) para um site já configurado: cria a seção e os campos
// que faltam e troca os textos. Campo editado no painel fica como está, e nada é apagado
// (os campos antigos continuam no banco, sem uso). Pode rodar de novo sem repetir nada.
// Antes: cópia de segurança do banco.
// Uso, com o site rodando: npm run nova-sobre   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { readFile } from 'node:fs/promises';
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });
const ler = async (caminho) => JSON.parse(await readFile(new URL(caminho, import.meta.url), 'utf8'));
const seed = await ler('../seed/seed.json');
const anteriores = await ler('./sobre-anteriores.json');

const existentes = new Set((await client.collections()).map((c) => c.slug));
for (const colecao of seed.collections.filter((c) => /^sobre_/.test(c.slug))) {
  const { slug, label, labelSingular, supports, fields } = colecao;
  if (!existentes.has(slug)) {
    await client.createCollection({ slug, label, labelSingular, supports });
    console.log(`${slug}: seção criada`);
  }
  const atuais = new Set((await client.collection(slug)).fields.map((f) => f.slug));
  for (const campo of fields.filter((f) => !atuais.has(f.slug))) {
    await client.createField(slug, campo);
    console.log(`${slug}: campo ${campo.slug} criado`);
  }

  const { items } = await client.list(slug);
  const principal = items.find((i) => i.slug === 'principal');
  const entrada = principal ? await client.get(slug, principal.id, { raw: true }) : { data: {} };
  const data = {};
  for (const [campo, novo] of Object.entries(seed.content[slug]?.[0].data ?? {})) {
    const atual = entrada.data[campo];
    if (atual === novo || (!atual && !novo)) continue;
    if (!atual || atual === anteriores[slug]?.[campo]) data[campo] = novo;
    else console.log(`${slug}.${campo}: editado no painel, não mexi`);
  }
  if (!Object.keys(data).length) continue;
  let rascunho = false;
  if (principal) {
    // Rascunho aberto no painel continua rascunho: publicar levaria junto o que a pessoa ainda edita.
    rascunho = entrada.draftRevisionId && entrada.draftRevisionId !== entrada.liveRevisionId;
    await client.update(slug, entrada.id, { data, _rev: entrada._rev });
    if (!rascunho) await client.publish(slug, entrada.id);
  } else {
    const criada = await client.create(slug, { slug: 'principal', data });
    await client.publish(slug, criada.id);
  }
  console.log(`${slug}: ${Object.keys(data).join(', ')}${rascunho ? ' (salvos como rascunho)' : ''}`);
}
