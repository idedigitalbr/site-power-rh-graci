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

## Publicar na Cloudflare (pelo GitHub Actions)

O workflow `Validar site PowerRH` instala dependências, compila o site no runner hospedado do GitHub e valida a saída Cloudflare prebuilt sem publicar nos PRs.

A publicação em `main` exige configuração prévia na conta Cloudflare aprovada:

1. Confirme o Worker `powerrh`, o banco D1 `powerrh`, o bucket R2 `powerrh-media` e o domínio correto. Não crie recursos duplicados nem aponte um domínio de produção até confirmar a conta e os dados existentes.
2. Configure os secrets `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN` em Settings > Secrets and variables > Actions. Restrinja o token à conta aprovada e permissões necessárias para consultar D1/R2 e publicar o Worker. Nunca coloque o token no repositório.
3. Se houver integração de build/deploy direto do GitHub no painel Cloudflare, confirme que não haverá duas publicações concorrentes antes de habilitar este workflow.
4. Após verificar os recursos e preparar a inicialização segura do administrador, configure `POWERRH_D1_DATABASE_ID` (UUID exato do D1 aprovado), `POWERRH_PUBLIC_URL` (URL HTTPS do site) e, só então, `POWERRH_DEPLOY_ENABLED=true`. O workflow verifica D1 e R2 existentes antes de enviar o build pronto usando `cf deploy --prebuilt --no-provision`. PRs não fazem deploy. Se a variável não estiver habilitada, sucesso do workflow significa somente validação.
5. Dispare o workflow na main (ou envie um novo commit) e confirme o endereço publicado. Se o banco estiver vazio, a configuração inicial do administrador em `/_emdash/admin` exige cuidado para não deixar a criação de conta exposta ao público.

Não há migração da aplicação para VPS. O site usa Workers, D1 e R2; a publicação não leva edições do banco local.
