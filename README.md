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

## Publicar na Cloudflare (pelo GitHub)

Cada push na `main` gera um novo deploy depois que o repositório estiver conectado.

1. No painel da Cloudflare, ative o **R2** (pede um cartão, mesmo no uso gratuito) e crie o bucket `powerrh-media`.
2. Crie o banco **D1** `powerrh` e coloque o ID dele em `cloudflare.config.ts` (`bindings.d1({ name: "powerrh", id: "..." })`).
3. Em **Workers & Pages > Create application**, importe este repositório com:
   - nome do projeto: `powerrh`
   - build command: `npm run build`
   - deploy command: `npx cf deploy --prebuilt`
4. Assim que o primeiro deploy terminar, abra `/_emdash/admin` no endereço publicado e crie o administrador. Enquanto isso não for feito, qualquer pessoa com o endereço pode criar.

O endereço publicado é público. O banco da Cloudflare começa vazio: o assistente carrega o conteúdo de `seed/seed.json`; edições feitas só no localhost não vão junto.

Plano gratuito: 10 ms de CPU por requisição. Se o site ou o assistente mostrar "Error 1102", é preciso o Workers Paid (US$ 5 por mês).
