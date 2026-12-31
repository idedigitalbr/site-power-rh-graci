// Leva as páginas de solução novas (31/12/2026) para um site já configurado: cria os campos que
// faltam e troca os textos. Campo editado no painel fica como está, e nada é apagado (os campos
// antigos continuam no banco, sem uso). Pode rodar de novo sem repetir nada.
// Antes: cópia de segurança do banco.
// Uso, com o site rodando: npm run nova-solucoes   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { readFile } from 'node:fs/promises';
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });
const ler = async (caminho) => JSON.parse(await readFile(new URL(caminho, import.meta.url), 'utf8'));
const seed = await ler('../seed/seed.json');
const anteriores = await ler('./solucoes-anteriores.json');

for (const { slug, fields } of seed.collections.filter((c) => /^(servico|detalhes)_(advisory|pessoas|processos)$|^metodo_servicos$/.test(c.slug))) {
  const atuais = new Set((await client.collection(slug)).fields.map((f) => f.slug));
  const novos = fields.filter((f) => !atuais.has(f.slug));
  for (const campo of novos) await client.createField(slug, campo);
  if (novos.length) console.log(`${slug}: ${novos.length} campos criados`);

  const { items } = await client.list(slug);
  const principal = items.find((i) => i.slug === 'principal');
  const entrada = await client.get(slug, principal.id, { raw: true });
  const data = {};
  for (const [campo, novo] of Object.entries(seed.content[slug][0].data)) {
    const atual = entrada.data[campo];
    if (atual === novo || (!atual && !novo)) continue;
    if (!atual || atual === anteriores[slug]?.[campo]) data[campo] = novo;
    else console.log(`${slug}.${campo}: editado no painel, não mexi`);
  }
  if (!Object.keys(data).length) continue;
  const rascunho = entrada.draftRevisionId && entrada.draftRevisionId !== entrada.liveRevisionId;
  await client.update(slug, entrada.id, { data, _rev: entrada._rev });
  if (!rascunho) await client.publish(slug, entrada.id);
  console.log(`${slug}: ${Object.keys(data).length} textos${rascunho ? ' (salvos como rascunho)' : ''}`);
}
