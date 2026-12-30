# PowerRH

Site institucional da PowerRH / Graciete Corrêa: Astro + EmDash CMS, rodando como na Cloudflare (Workers, D1 para o banco, R2 para as imagens).

## Rodar no computador

Precisa de Node.js 24.

```powershell
npm ci
npm run dev
```

1. Abra http://localhost:4321/_emdash/admin
2. Na primeira vez, o assistente pede o nome do site (mantenha a opção de incluir o conteúdo), o e-mail do administrador e cria uma passkey (Windows Hello). Não há senha.
3. Depois de logado, abra o site e ligue o **Edit mode** na barra inferior para editar textos e imagens na própria página. **Publish** coloca no ar.

O banco e as imagens locais ficam em `.cloudflare/` (fora do Git). Apagar essa pasta zera o conteúdo.

## Fotos da Home

Cada foto tem um campo para computador e outro “(celular)”, no editor. Num site novo, ou já configurado, `npm run fotos-home` (com o site rodando) envia as fotos atuais para a biblioteca e preenche os campos vazios.

## Onde fica cada coisa

- `seed/seed.json`: campos editáveis e conteúdo inicial (um grupo por página).
- `src/lib/cms.ts`: leitura do conteúdo pelos componentes.
- `src/plugins/contatos.ts`: recebe os formulários; os envios aparecem em **Contatos** no painel, com o campo **Etapa**.
- `cloudflare.config.ts`: banco, imagens e demais recursos da Cloudflare.
- `src/pages/` e `src/components/`: páginas e seções.

## O que mudou em relação ao Velocity

- Não há mais funil de vendas: os contatos ficam numa lista.
- A ordem das seções e a criação de páginas novas são feitas no código.
- Os documentos em `.MD/` que citam Velocity são histórico.

## Publicar na Cloudflare

Ainda não foi feito. Use o plano Workers pago.
