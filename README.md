# PowerRH — ambiente local

Site institucional da PowerRH / Graciete Corrêa. A migração para o Velocity CMS está concluída em validação local na branch `codex/velocity-cms-local`. O GitHub Pages foi despublicado; esta branch não deve ser publicada automaticamente.

## Executar no computador

Requisitos testados: Windows, Bun 1.4.4, Astro 7.4.0, Vite 8.3.4 e Tailwind CSS 4.3.3. O runtime dos scripts abaixo é o Bun. A integração usa Velocity CMS 0.1.0-beta.34 e o adaptador `@astrojs/node` 11.1.15; Node.js 24.16.0 está instalado, mas não é o runtime dos comandos principais.

```powershell
bun install --frozen-lockfile
bun run seed
bun run dev
```

Acesse o site em http://localhost:4321/ e o painel em http://localhost:4321/admin. O seed inicializa conteúdo e formulários ausentes; não recria seções removidas de páginas já existentes. Para configurar uma nova instalação, copie `.env.example` para `.env` e use o inicializador oficial do Velocity para gerar um segredo privado e criar o primeiro administrador. Nunca envie `.env` ao Git.

Para obter um link de acesso temporário para um administrador já cadastrado:

```powershell
bun node_modules/@velocity-astro/cms-astro/bin/velocity-cms.mjs link SEU_EMAIL
```

O Velocity utiliza link de acesso ou passkey; não usa a senha informada para outros serviços. O link é temporário e deve ser tratado como credencial.

## Build e backup

```powershell
bun run build
# Executar o build com Bun após configurar .env:
bun --env-file=.env ./dist/server/entry.mjs
bun run backup
```

O banco local padrão é `cms/data.db`, e as mídias enviadas ficam em `cms/media/`. Os backups são salvos em `cms/backups/`, excluídos do Git. Consulte [.MD/BACKUP-LOCAL.md](.MD/BACKUP-LOCAL.md) para backup e restauração. O `.env`, banco, mídias e backups podem conter informações privadas e não devem ser compartilhados sem cuidado. As imagens enviadas ao CMS são públicas pela rota `/media`; não use essa biblioteca para documentos privados.

## Situação da migração

O CMS possui painel, autenticação, páginas, mídia, formulários e CRM. Os dois formulários locais registram contatos e oportunidades; empresa, desafio e número de colaboradores são associados ao contato quando fornecidos. O funil inicial contém as nove etapas solicitadas. A home, Sobre, Contato, Privacidade, o índice de Serviços e as três páginas de detalhe estão conectados ao editor: textos, imagens, links e listas são editáveis, e seções repetidas recebem IDs próprios para não duplicar âncoras.

Foram testados login por link, logout, proteção da API sem sessão, edição e publicação visual, upload e exclusão de imagem, criação, reordenação e remoção de seções, criação e exclusão de página, validação dos dois formulários, honeypot, limite de envios, criação de contatos e oportunidades com campos personalizados, importação e exportação restritas, movimentação no funil, persistência após reinício, build com Bun e servidor de produção. O ciclo de passkey também foi validado no Chrome com autenticador virtual (cadastro, saída, entrada e remoção); cada pessoa cadastra a própria passkey no dispositivo que usa. As 8 rotas foram comparadas com a versão anterior em 1440×900 e 390×844: seis ficaram idênticas e as diferenças restantes são textos novos editados no CMS. Na home, o Lighthouse marcou 96 em acessibilidade, 100 em boas práticas e 100 em SEO; o único aviso é contraste de textos dourados, mantido porque a paleta está aprovada.

O estado detalhado dos testes está em [.MD/CHECKLIST-VELOCITY.md](.MD/CHECKLIST-VELOCITY.md). Restam decisões externas: revisar o contraste da paleta aprovada e contratar uma auditoria externa de segurança. O CMS é uma versão beta e não passou por auditoria externa, conforme documentação oficial. O `package-lock.json` foi removido e o antigo workflow de publicação no GitHub Pages foi substituído por `.github/workflows/ci.yml`, que apenas instala com Bun e valida o build; não há publicação automática. As canônicas, o Open Graph, o sitemap e o robots usam a origem da requisição, então funcionam em qualquer domínio; `PUBLIC_SITE_URL` é um override opcional para proxy/CDN que não repasse o Host público e, quando preenchida, também trava o site no domínio configurado.

## Estrutura

- `src/pages/` — páginas e rotas públicas; `src/components/` — seções e componentes.
- `src/data/` — conteúdo original e adaptação dos serviços ao CMS.
- `cms/model.mjs` e `cms/seed.mjs` — modelo e inicialização local do Velocity.
- `public/assets/` e `public/fonts/` — estilos, imagens originais e fontes locais com licenças.
- `.MD/DESIGN-SYSTEM.md` — regras visuais existentes.
