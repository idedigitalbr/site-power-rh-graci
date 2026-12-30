// Coloca as fotos novas da Home na biblioteca de mídia e nos campos do editor,
// num site que já foi configurado. Só preenche campos vazios.
// Uso, com o site rodando: npm run fotos-home   (EMDASH_URL e EMDASH_TOKEN para outro endereço)
import { readFile } from 'node:fs/promises';
import { EmDashClient } from 'emdash/client';

const baseUrl = process.env.EMDASH_URL ?? 'http://localhost:4321';
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient(token ? { baseUrl, token } : { baseUrl, devBypass: true });
const folder = new URL('../public/assets/imagens-diversas/home-graciete-2026/', import.meta.url);

const slots = [
  ['home_hero', 'photo', 'S01-Topo-Hero', '1920x800', '1080x1920'],
  ['home_solucoes', 'solution_image1', 'S04-A-Advisory-de-Negocios-e-Cultura', '1600x960', '1080x810'],
  ['home_solucoes', 'solution_image2', 'S04-B-Pessoas-Lideranca-e-Performance', '1200x1600', '1080x720'],
  ['home_solucoes', 'solution_image3', 'S04-C-Processos-e-Estrutura-Organizacional', '1440x1200', '1080x810'],
  ['home_fundadora', 'photo', 'S06-Fundadora', '1600x900', '1280x720'],
  ['home_diferenciais', 'photo', 'S07-Diferenciais', '1600x800', '1080x720'],
  ['home_cta', 'photo', 'S10-Chamada-Final', '1200x900', '1080x720'],
];

async function upload(path, name) {
  const item = await client.mediaUpload(await readFile(new URL(path, folder)), name, { contentType: 'image/webp' });
  return { provider: 'local', id: item.id, filename: name, mimeType: 'image/webp', meta: { storageKey: item.storageKey } };
}

for (const collection of new Set(slots.map(([c]) => c))) {
  const schema = await client.collection(collection);
  const mine = slots.filter(([c]) => c === collection);
  for (const [, field] of mine) {
    if (schema.fields.some((f) => f.slug === `${field}_mobile`)) continue;
    const desktop = schema.fields.find((f) => f.slug === field);
    await client.createField(collection, { slug: `${field}_mobile`, type: 'image', label: `${desktop.label.replace(' opcional', '')} (celular)` });
    console.log(`${collection}: campo ${field}_mobile criado`);
  }

  const { items } = await client.list(collection);
  const entry = await client.get(collection, items.find((i) => i.slug === 'principal').id, { raw: true });
  const data = {};
  for (const [, field, file, desktopSize, mobileSize] of mine) {
    if (entry.data[field]) {
      console.log(`${collection}.${field}: já tem foto, não mexi`);
      continue;
    }
    data[field] = await upload(`desktop/${file}-desktop-${desktopSize}.webp`, `${file}-desktop.webp`);
    data[`${field}_mobile`] = await upload(`mobile/${file}-mobile-${mobileSize}.webp`, `${file}-celular.webp`);
  }
  if (!Object.keys(data).length) continue;
  await client.update(collection, entry.id, { data, _rev: entry._rev });
  await client.publish(collection, entry.id);
  console.log(`${collection}: ${Object.keys(data).join(', ')} publicados`);
}
