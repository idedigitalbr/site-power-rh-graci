// Leva a nova Home (30/12/2026) para um site já configurado: cria os campos que faltam,
// envia as fotos e troca os textos. Campo de texto editado no painel fica como está, e nada
// é apagado (as fotos trocadas continuam na biblioteca de mídia).
// Antes: cópia de segurança do banco e da mídia. Pode rodar de novo sem repetir nada.
// Uso, com o site rodando: npm run nova-home   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { readFile } from 'node:fs/promises';
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });
const ler = async (caminho) => JSON.parse(await readFile(new URL(caminho, import.meta.url), 'utf8'));
const seed = await ler('../seed/seed.json');
const anteriores = await ler('./nova-home-anteriores.json');

const fotos = {
  home_hero: { photo: 'topo-claro', photo_mobile: 'topo-claro-celular', photo2: 'topo-escuro', photo2_mobile: 'topo-escuro-celular' },
  home_conversa: { photo: 'conversa' },
  home_solucoes: { solution_image1: 'solucao-advisory', solution_image2: 'solucao-pessoas', solution_image2_mobile: 'solucao-pessoas-celular' },
  home_cenarios: { photo1: 'cenario-1', photo2: 'cenario-2' },
  home_fundadora: { photo1: 'fundadora-1', photo2: 'fundadora-2', photo3: 'fundadora-3', photo4: 'fundadora-4', photo1_dark: 'fundadora-1-escuro' },
  home_cta: { photo: 'chamada-final', photo_mobile: 'chamada-final' },
  site_navigation: { logo_light: 'logo-claro' },
};
// Fotos da Home anterior, que podem ser trocadas. Qualquer outra foi escolhida no painel.
const fotoAnterior = /^S(01|04|10)-.*\.webp$/;

async function enviar(nome) {
  const arquivo = await readFile(new URL(`../public/assets/imagens-diversas/nova-home/${nome}.webp`, import.meta.url));
  const item = await client.mediaUpload(arquivo, `nova-home-${nome}.webp`, { contentType: 'image/webp' });
  return { provider: 'local', id: item.id, filename: `nova-home-${nome}.webp`, mimeType: 'image/webp', meta: { storageKey: item.storageKey } };
}

const existentes = new Set((await client.collections()).map((c) => c.slug));
for (const colecao of seed.collections.filter((c) => /^(home|site)_/.test(c.slug))) {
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
  for (const [campo, nome] of Object.entries(fotos[slug] ?? {})) {
    const atual = entrada.data[campo];
    if (atual && !fotoAnterior.test(atual.filename ?? '')) continue;
    data[campo] = await enviar(nome);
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
