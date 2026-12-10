# Checklist — migração local Velocity CMS

Política atual: **main-only**; não criar branches. Não há push, deploy ou publicação externa; o GitHub Pages segue despublicado. Em 10/12/2026, o editor inline recebeu marcas nos campos da Home, ativação nas oito rotas CMS, atalho ao `/admin` para rich text bloqueado e teste local de conflito com restauração do conteúdo.

**Atualização final (10/12/2026, main-only):** o banco local tem 17 entradas ativas (8 páginas e 9 registros de apoio), todas publicadas; 0 têm rascunho pendente e 0 têm `publish_problem` (os 10 rascunhos foram publicados no banco local em 10/12, com backup prévio). `home-hero.subtitle` é `richtext` na definição salva do tipo `pages` em `content_types.definition`; o publish da Home foi antes testado numa cópia do banco (r75→r76) e o subtítulo foi aceito como documento richtext, sem `publish_problem`. O endereço canônico é dinâmico em `src/lib/siteOrigin.ts`; `PUBLIC_SITE_URL` é opcional. Passkey: ciclo validado em 09/12 e, em 10/12, 1 usuário e 0 credenciais em `auth_passkey`. Design System em 390 px mede 390/390 (e 360/360), sem overflow; o formulário de Contato foi testado com a rede interceptada. `bunx velocity-cms check`: 0 erros e 1 aviso (rota sem tag `cms` no cache); o build de produção foi reexecutado em 10/12 e terminou com “Complete!”. Resíduo de teste do CRM: removido em 10/12 (0 contatos, 0 oportunidades, 0 envios). Retrato anterior, hoje superado: 10 rascunhos não publicados e 1 contato “test”, 1 oportunidade e 1 envio de 10/12 12:33Z no banco.

**Registro histórico (09/12/2026):** migração concluída e validada localmente, com alterações sem commit. O banco tinha 8 páginas e 17 publicadas, 0 rascunhos e 0 alterações não publicadas; os dados fictícios de teste foram removidos. As 8 rotas públicas estavam ligadas ao editor, sem IDs duplicados. O GitHub Pages foi despublicado pelo usuário: não republicar. O último build registrado terminou com “Complete!” e o servidor compilado foi testado. Esse retrato foi superado pelos rascunhos de 10/12, depois publicados no banco local.

## Quadro de status (10/12/2026)

### Feito e verificado
- Base, administração, conteúdo, CRM e qualidade: os itens `[x]` abaixo mantêm a evidência original.
- Publicação dos 10 rascunhos no banco local e 33 correções de texto publicadas; 0 rascunhos e 0 `publish_problem` restantes.
- Resíduo de teste do CRM removido: 0 contatos, 0 oportunidades e 0 envios no banco local.
- Git main-only: commit desta execução na `main`, branch `codex/velocity-cms-local` apagada e sem push; `origin/main` permanece em `e67ae49`.
- Passkey: cadastro, logout, login e remoção em 09/12; `auth_passkey` com 0 linhas e 1 usuário em 10/12.
- Endereço canônico dinâmico: `src/lib/siteOrigin.ts` usa `PUBLIC_SITE_URL` quando definida e, sem ela, a origem da própria requisição; não há domínio fixo bloqueando a hospedagem.
- Subtítulo da Home: `home-hero.subtitle` é `richtext` na definição salva; publish testado em cópia do banco (r75→r76), sem `publish_problem`.
- Design System em 390 px: 390/390 (e 360/360), zero elementos estourando; as duas tabelas largas estão em `.ds-table-scroll` e o cabeçalho móvel foi ajustado.
- Formulário de Contato com rede interceptada (`Fetch.failRequest` em `/api/cms/submit/diagnostico-contato`): erro em `role="alert"`, classe `is-error`, botão reabilitado e campos preservados.

### Publicado em 10/12/2026 (banco local)
- Os 10 rascunhos foram PUBLICADOS no banco local em 10/12/2026 pelo orquestrador, com autorização do CEO e backup prévio (`2026-12-10T14-21-10-688Z`); 0 entradas com rascunho restante (conferido em 10/12 em modo somente leitura).
- A publicação da Home foi antes validada em cópia do banco (r75→r76); depois, os 10 rascunhos, incluindo a Home, foram publicados no banco local real. Nada foi enviado a produção nem ao GitHub.
- As 33 correções de texto da auditoria foram aplicadas e publicadas no CMS; `velocity-cms check`: 0 erros e 1 aviso de cache.
- Edmundo/Graciete seguem revisando os textos; ajustes posteriores usam as revisões do CMS.

### Pendente
- Concluir a validação visual autenticada da barra/toolbar e acessibilidade; o conflito foi verificado com dois clientes de API locais, não duas abas visuais autenticadas.
- Concluir a revisão ID a ID dos 107 apontamentos e confirmar as pendências comerciais e jurídicas (14 decisões editoriais e 20 confirmações factuais da triagem).
- Repetir o teste de rede interceptada no formulário da Home; o teste de 10/12 cobriu o Contato.
- Produzir o relatório final completo da migração.
- Decisões externas: contraste da paleta aprovada, auditoria externa de segurança e hospedagem/domínio definitivo; o envio do commit a `origin/main` aguarda ordem do CEO.

## Base e ambiente
- [x] Identificar stack e estado Git; criar branch isolada para a migração (consolidada na `main` em 10/12/2026; a branch foi apagada depois).
- [x] Gerar `bun.lock` e executar Astro e build diretamente no Bun.
- [x] Instalar Velocity e adaptador de servidor; preservar versões existentes.
- [x] Verificar instalação limpa com `bun install --frozen-lockfile`, preservando as versões.
- [x] Remover o lockfile npm e substituir o fluxo de publicação: `package-lock.json` e `deploy.yml` saíram; `.github/workflows/ci.yml` só valida o build com Bun 1.4.4, sem publicar.
- [x] Iniciar build de produção com Bun e verificar home, contato, painel e API protegida.
- [x] Validar execução offline integral.
- [x] Com conexões externas bloqueadas no navegador, carregar home, contato e painel autenticado; nenhuma requisição externa foi necessária nesses fluxos.
- [x] Hospedar fontes oficiais localmente com licenças; verificar acesso aos 16 arquivos sem Google Fonts.

## Administração, dados e segurança
- [x] Inicializar Velocity e criar administrador local.
- [x] Criar banco SQLite local e excluir banco e segredo do Git.
- [x] Validar login por link, sessão, saída e proteção da API sem autenticação.
- [x] Validar passkeys pelo navegador. Com o autenticador virtual do Chrome (WebAuthn real, CTAP2), o painel cadastrou a passkey, a sessão foi encerrada e o login foi feito escolhendo “Sign in with a passkey”; a credencial de teste foi removida ao final e a tabela ficou vazia. Conferido novamente em 10/12/2026 no banco local: 1 usuário em `auth_user` e 0 linhas em `auth_passkey`; não há pendência de passkey. Cada pessoa continua cadastrando a própria passkey no dispositivo que usa.
- [x] Testar upload, leitura e exclusão de imagem local e rejeição de conteúdo inválido pela API do CMS.
- [x] Confirmar persistência e acesso HTTP de imagem após reiniciar o servidor.
- [x] Validar rejeição de upload acima do limite nativo de 4.000.000 bytes.
- [x] Validar upload de imagem pelo painel usando arquivo fictício, removido após o teste.
- [x] Documentar que o Velocity publica imagens enviadas em `/media` e não é um repositório de documentos privados.
- [x] Criar snapshot SQLite consistente e copiar mídias para pasta local ignorada pelo Git.
- [x] Restaurar cópia do banco em pasta temporária e conferir integridade SQLite.
- [x] Testar restauração isolada de banco e mídia e documentar procedimento com servidor parado.
- [x] Revisar variáveis, segredos, permissões e validação de servidor: segredo com 32+ caracteres e sem placeholder, `.env`/banco/mídias/backups ignorados, zero arquivos privados rastreados, API sem sessão em 401, POST de formulário com origem estrangeira em 403 e sem CORS.
- [x] Testar no navegador que HTML malicioso em título editável é exibido como texto, sem criar elemento executável.

## Conteúdo e editor
- [x] Conectar a abertura da home ao CMS e testar publicação e restauração por API.
- [x] Conectar títulos e quatro textos da seção de cenários e testar publicação e restauração por API.
- [x] Conectar o título e as três perguntas e respostas do FAQ da home; testar publicação e restauração por API.
- [x] Conectar indicadores e textos da seção de diagnóstico; testar publicação e presença do formulário.
- [x] Conectar os títulos e descrições das etapas do processo; testar publicação e restauração.
- [x] Conectar os textos da fundadora e dos diferenciais na home; testar publicação e restauração.
- [x] Testar troca e restauração de imagem da fundadora, diferenciais e chamada final pelo CMS.
- [x] Adicionar imagem de abertura opcional e testá-la em página fictícia sem alterar a home.
- [x] Conectar os textos dos depoimentos da home; testar publicação e restauração por API.
- [x] Conectar os títulos dos pilares, descrição e benefícios da chamada final; testar publicação e restauração.
- [x] Testar reordenação e remoção de seções da home por API, restaurando a ordem original.
- [x] Verificar prévia oficial do editor: dez marcações de seção e script de edição carregados.
- [x] Verificar alteração não salva exibida apenas na prévia, sem modificar o site publicado local.
- [x] Testar clique, digitação e publicação no editor visual em página fictícia, removida ao final.
- [x] Adicionar e publicar uma seção pelo painel em página fictícia, removida ao final.
- [x] Criar, publicar e acessar uma nova página fictícia por API; removê-la depois do teste.
- [x] Conectar a página Sobre a seções do CMS e testar publicação da proposta e manutenção do carrossel.
- [x] Conectar textos principais e imagem da página Contato ao CMS; testar a prévia sem salvar e o formulário com oportunidade fictícia.
- [x] Conectar apresentação, cenários e citação das três páginas de serviço a conteúdo do CMS; testar publicação em uma e respostas HTTP nas demais.
- [x] Adicionar as três páginas de serviço ao editor e confirmar oito seções e marcações de conteúdo na prévia de cada uma.
- [x] Abrir uma página de serviço no editor visual e confirmar que o clique na abertura mostra campos.
- [x] Conectar títulos, descrições e entregas dos pilares das três páginas de serviço; testar a prévia de um deles sem salvar.
- [x] Adicionar campos de imagem das páginas de serviço e testar uploads recém-feitos na prévia sem salvar.
- [x] Conectar método, indicadores e etapas compartilhados dos serviços; testar a prévia sem salvar.
- [x] Mapear os blocos de Contato e Serviços para renderização nas páginas do CMS.
- [x] Conectar rótulos do menu, botão principal, direitos e links sociais ao CMS; testar publicação em páginas diferentes.
- [x] Restringir ou adaptar duplicações: `sectionInstances` deriva IDs das seções do CMS, mantém a primeira ocorrência canônica e dá sufixo `-<id8>` às demais; IDs internos de formulários, FAQ, accordion e gradientes também são isolados. As 8 rotas foram verificadas com zero IDs duplicados.
- [x] Inventariar as rotas e os componentes principais: home (10 seções), sobre, contato, privacidade, serviços (índice e três detalhes) e design system.
- [x] Inventariar todos os campos, imagens, links e listas de cada seção.
- [x] Gerar inventário estrutural de 448 campos/listas de `siteContent`; conferir separadamente textos fixos nos componentes.
- [x] Home: conectar os textos de soluções e o título da chamada final; imagens, links e listas editáveis.
- [x] Sobre: conectar os textos restantes, imagens e listas da abertura, história, fundamentos e galeria.
- [x] Serviços: índice e conteúdo restante das três páginas de detalhe; campos e edição visual testados.
- [x] Textos e campos restantes de Contato e Privacidade; demais links, logo e navegação compartilhados.
- [x] Modelar páginas, seções, menus, configurações e mídia no Velocity.
- [x] Migrar conteúdo preservando textos, imagens, URLs e layout.
- [x] Integrar componentes existentes ao editor e validar edição e publicação.
- [x] Validar adicionar, remover e reordenar seções e criar páginas.
- [x] Extrair os blocos de Contato e testar adição e reordenação em página fictícia.
- [x] Marcar a Home (17 campos) e os wrappers das páginas conectadas; carregar o ID da entrada e o editor inline no layout nas oito rotas CMS.
- [x] Ligar o `photoAlt` da chamada final à imagem com `data-inline-alt`; o hero não possui campo `photoAlt` no modelo e conserva o alt existente.
- [x] Oferecer “Abrir no painel” para rich text bloqueado pelo conversor inline.
- [x] Testar conflito na entrada local `index`: uma gravação foi aceita, a segunda com revisão antiga recebeu 409; conteúdo original restaurado e conferido, sem rascunho divergente nem publicação.
- [ ] Validar barra, toolbar, foco, atalho ao painel e acessibilidade com sessão CMS real em desktop e celular. O navegador desta execução não tinha sessão autenticada.
- [ ] Ampliar biblioteca de mídia, crop/focal point e alt na biblioteca; revisão/publicação/merge e presença por campo não existem no beta.34.

## Formulários e CRM
- [x] Criar formulários nativos e conectar formulários existentes.
- [x] Confirmar que envios fictícios criam contatos e persistem após reinício.
- [x] Confirmar que o servidor rejeita um e-mail inválido com resposta 422.
- [x] Configurar as nove etapas comerciais e confirmar persistência.
- [x] Criar e movimentar contato e oportunidade fictícios pela API interna e remover os dados de teste.
- [x] Confirmar que um contato fictício aparece no painel e removê-lo após o teste.
- [x] Confirmar que os dois formulários criam automaticamente contato e oportunidade pelo mecanismo nativo.
- [x] Testar os dois envios no navegador com dados fictícios e verificar a confirmação visual.
- [x] Mapear empresa, desafio e número de colaboradores aos campos do contato; testar com dados fictícios.
- [x] Testar importação e exportação de um contato fictício pela API interna; removê-lo ao final.
- [x] Testar campos vazios e honeypot nas duas interfaces; verificar antispam do servidor com envio fictício. O honeypot grava o envio como `spam` sem criar contato; 5 envios extras passaram e o 6º recebeu 429 `too_many`.
- [x] Arrastar um card de contato fictício no Kanban pelo painel e confirmar a nova etapa.
- [x] Arrastar uma oportunidade fictícia no painel, confirmar a etapa e remover os dados de teste.
- [x] Configurar e validar os campos comerciais solicitados: empresa, desafio e número de colaboradores existem nos dois formulários, nos campos personalizados do contato e são preenchidos no envio.
- [x] Validar importação/exportação e acesso restrito aos dados: operações autenticadas funcionaram; sem sessão, contatos, exportação, importação, formulários, entradas e lixeira respondem 401.
- [x] Remover o resíduo do teste de formulário: 1 contato “test”, 1 oportunidade e 1 envio criados em 10/12/2026 12:33Z. Removidos em 10/12/2026; conferência em modo somente leitura: 0 contatos, 0 oportunidades e 0 envios.

## Auditoria textual — 10/12/2026
- [x] Registrar os 107 apontamentos e o estado por ID em `.MD/AUDITORIA-TEXTUAL-2026-12-10.md`.
- [x] Revisar localmente as nove rotas em desktop e celular; confirmar abertura do menu e mensagem para campo obrigatório vazio.
- [x] Corrigir a incompatibilidade do subtítulo richtext da Home: `home-hero.subtitle` é `richtext` na definição salva do tipo `pages` em `content_types.definition`; o rascunho guarda um documento richtext e o banco real não tem `publish_problem`. O publish foi testado em cópia do banco em 10/12 (r75→r76, subtítulo aceito como richtext); o rascunho foi publicado no banco local em 10/12 junto com os demais, e a Home publicada já é a versão nova.
- Os 10 rascunhos foram PUBLICADOS no banco local em 10/12/2026 pelo orquestrador, com autorização do CEO e backup prévio; 0 entradas com rascunho restante.
- [x] Rever o overflow horizontal do Design System em 390 px: medição por Chrome DevTools Protocol em 390/390 e 360/360, zero elementos estourando; `type-specimen-table` e `btn-specimen-table` estão em `.ds-table-scroll` com `overflow-x: auto` e o cabeçalho móvel troca o rótulo para “← Site”. O formulário de Contato foi testado com a rede interceptada (`Fetch.failRequest`): erro em `role="alert"`, `is-error`, botão reabilitado e campos preservados.
- [ ] Repetir o teste de rede interceptada no formulário da Home; o teste de 10/12 cobriu o formulário de Contato.
- [ ] Concluir revisão ID a ID e atualizar relatório/checklist após confirmação das pendências comerciais e jurídicas.

## Decisões externas (10/12/2026)
- [ ] Revisar o contraste dos textos dourados sobre fundo claro; a paleta está aprovada e o aviso do Lighthouse foi mantido.
- [ ] Contratar auditoria externa de segurança do CMS beta; não há auditoria independente.
- [ ] Definir hospedagem e domínio definitivo e publicar em produção; o endereço canônico dinâmico não bloqueia mais esta decisão. O GitHub Pages segue despublicado (não republicar) e `origin/main` está em `e67ae49`, sem o commit local desta execução.

## Qualidade e entrega
- [x] Corrigir cinco campos sem nome acessível na home e verificar rótulos, `alt` e um H1 nas oito rotas principais.
- [x] Verificar em 390 px que as oito rotas públicas principais não apresentam rolagem horizontal.
- [x] Validar respostas HTTP das rotas públicas existentes e 404 para caminho inexistente.
- [x] Conferir canônicas da home e sobre e endereços do sitemap após ajuste da base local.
- [x] Incluir páginas publicadas pelo CMS no sitemap e testar com página fictícia.
- [x] Validar links internos e comportamento das páginas com e sem sessão. As 8 rotas e todos os links internos responderam 200; HTML público com sessão não expõe e-mail do owner, prévia, links de admin ou `data-cms`.
- [x] Comparar frontend desktop e mobile com a versão anterior.
- [x] Comparar o primeiro viewport de Contato em 1440×900 e 390×844 com o último build estático local. Após corrigir o `compactTop` do rodapé e a margem do parágrafo do formulário, as capturas ficaram idênticas (diferença média 0 em ambos os tamanhos).
- [x] Comparar o primeiro viewport da home em desktop e celular com o último build estático local: capturas iguais nesses tamanhos e condições.
- [x] Comparação de página inteira em 1440×900 e 390×844 nas 8 rotas: Privacidade, índice de Serviços e as três páginas de detalhe ficaram idênticas; home e Sobre diferem apenas nos textos novos editados no CMS (títulos de soluções, “Quem somos”, assinatura da fundadora), sem regressão de layout; Contato ficou idêntico após as correções.
- [x] Validar metadados, sitemap, robots, acessibilidade e performance. As 8 rotas têm `lang="pt-BR"`, um H1, títulos/descrições/canônicas/Open Graph, todas as imagens com `alt`; `robots.txt` e `sitemap.xml` listam as 8 rotas; Lighthouse na home: acessibilidade 96, boas práticas 100, SEO 100. O único aviso restante é contraste de cor em textos dourados sobre fundo claro, mantido porque a paleta está aprovada.
- [x] Retirar GitHub Pages dos metadados e robots locais; testar URLs locais no build isolado.
- [x] Endereço canônico sem domínio fixo: `src/lib/siteOrigin.ts` usa `PUBLIC_SITE_URL` quando definida e, sem ela, a origem da própria requisição; `security.allowedDomains` só confia no Host enquanto não há domínio configurado. Testado no servidor de produção com `Host: www.powerrh-teste.com.br` (canônica, Open Graph, sitemap e robots acompanharam) e com `X-Forwarded-Proto: https` (URLs em https). Para travar num domínio, basta preencher `PUBLIC_SITE_URL`; não é mais requisito para hospedar.
- [x] Executar testes de integração, build e servidor de produção em 09/12/2026: `bun run build` concluiu com “Complete!”; `bun --env-file=.env ./dist/server/entry.mjs` respondeu 200 nas 8 rotas, `/admin`, seus assets, `/sitemap.xml`, `/robots.txt` e `/media`; rota inexistente em 404; API sem sessão em 401.
- [x] Reexecutar o build de produção após as correções de 10/12: `bun run build` terminou com “Complete!” e os artefatos em `dist/` são de 10/12 11:49. O servidor compilado foi conferido em 10/12 rodando contra uma cópia do banco em pasta temporária: 200 em `/`, `/sobre/`, `/contato/`, `/privacidade/`, `/servicos/`, nos três detalhes de serviço, `/admin`, `/sitemap.xml` e `/robots.txt`; 404 em rota inexistente.
- [x] Atualizar README, `.env.example`, instruções de acesso e limitações.
- [x] Atualizar instruções locais, acesso por link, backup e limitações atuais.
- [ ] Produzir o relatório final completo da migração.
- [x] Revisar estado Git para garantir que não há dados privados: o commit `aeff72b` não tem `.env`, banco, mídias, backups nem `.tmp-*`; `.gitignore` cobre `.env`, `/cms/data.db*`, `/cms/media/` e `/cms/backups/`; os artefatos temporários de teste foram removidos antes do commit único.

## O que falta de verdade (10/12/2026)

- Concluir e validar o editor inline da Home (rich text, mídia, desfazer/refazer, desktop e mobile) — **Will**.
- Repetir o teste de rede interceptada no formulário da Home — **Will**.
- Revisão ID a ID dos 107 apontamentos: 14 decisões editoriais e 20 confirmações factuais/comerciais/jurídicas; aplicar e publicar o que for aprovado — **Edmundo** (texto e metodologia), **Graciete** (fatos, credenciais, fotos e depoimentos), **Will** (aplicar no CMS).
- Produzir o relatório final completo da migração — **Will**.
- Decidir sobre o contraste dos textos dourados (paleta aprovada; aviso do Lighthouse mantido) — **externo** (decisão do CEO/design).
- Contratar auditoria externa de segurança do CMS beta — **externo**.
- Definir hospedagem e domínio definitivos, publicar em produção e enviar o commit local desta execução a `origin/main` quando o CEO autorizar (hoje `origin/main` está em `e67ae49`) — **externo** (ordem do CEO).
