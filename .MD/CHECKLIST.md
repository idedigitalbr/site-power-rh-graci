# CHECKLIST DE DESENVOLVIMENTO — SITE POWERRH | GRACIETE CORRÊA

**Padrão:** IDE Digital — 5 Etapas  
**Cliente:** Graciete Corrêa / PowerRH Consultoria  
**Projeto:** Website institucional e páginas de soluções  
**Tecnologia:** Astro 7 + Tailwind CSS 4  
**Repositório:** https://github.com/idedigitalbr/site-power-rh-graci  
**Prévia atual:** http://localhost:4321/ (ambiente local com Velocity CMS).  
**Status anterior (10/12/2026):** Validação local avançada — site, CMS/CRM, formulários, SEO e passkey validados; 10 rascunhos publicados no banco local (0 restantes) e 33 correções de texto aplicadas. Os registros mais recentes deste checklist atualizam o estado do editor e dos testes.
**Atualização:** 10/12/2026 — editor inline ampliado, conflito 409 testado na API local e conteúdo restaurado com backup prévio (`cms/backups/2026-12-10T18-21-16-008Z`). Alterações locais commitadas na `main`; sem push. Consulte `.MD/CHECKLIST-VELOCITY.md`, `.MD/AUDITORIA-TRIAGEM.md`, `.MD/RESPOSTAS-TEXTO.md` e `.MD/EDITOR-INLINE-PLANO.md`.
**Referências:** Minuta original da Graciete, estudo estratégico do Edmundo e auditoria técnica do repositório.
**Atualização 28/12/2026:** site migrado para EmDash (branch `claude/project-thread-uu8v55`), rodando em http://localhost:4321/. Reaplicadas no código e no seed as correções de texto de 10/12 que não estavam no site novo (IDs 23, 27, 33, 43, 44, 53, 57, 68, 70, 78, 79, 82, 84, 87 e 90). Falta: decisões C/D de Edmundo/Graciete, incluindo revisar o texto de Privacidade sobre onde os dados são armazenados; 13 avisos do `npm audit` sem correção compatível.

**Revisão 28/12/2026:** corrigidos o card “Processos e Estrutura” da Home (a foto cobria o fundo azul e o texto ficava ilegível) e o link “Login” do rodapé (apontava para `/admin`, que não existe no EmDash). A pedido da cliente, o endereço saiu da página de Contato. “Consultora” virou “Advisor” na assinatura do Sobre, e foi corrigido o “noLinkedIn”.

**Ajustes da reunião de 19/11 (28/12/2026):** nova chamada “apoio de uma advisor estratégica”; “Mais de 30 anos transformando organizações”; categoria “Advisory de Negócios”; ícones no lugar de 01/02/03; frase do LinkedIn e “100% NDA” retirados; aviso dos formulários corrigido. Conferida a gravação: “Ver mais” na apresentação do Sobre, biografia da fundadora justificada, cards da Home sem o ícone principal e selo “Atuação em todo o Brasil” retirado. O formulário continua.

## Atualização — 31/12/2026: ajustes nas soluções, na fundadora e na trajetória

- [x] Home: item "Gestão de Pessoas" no card Advisory de Negócios e botão "Saiba mais" (leva a /sobre) na seção da fundadora.
- [x] Sobre: logotipos da Extrafarma, da PowerRH, do Hospital Porto Dias e da ABRH-Pará na linha do tempo, tirados dos sites oficiais e trocáveis no painel. A pedido, ficam embaixo do período de cada item.
- [x] "Para quem é" passou a ser a terceira seção das três páginas de soluções, sempre em cards. Em Pessoas, o público saiu do card de lideranças e ganhou seção própria.
- [x] Advisory: card novo "Líderes seniores de RH".
- [x] Menu: setas retiradas dos itens do submenu "Soluções", no computador e no celular, porque pareciam link externo.
- [x] Conferido de 320 a 1920 px, sem rolagem lateral nem erro no console.
- [ ] **Edmundo:** validar a frase do card novo ("Precisam conectar as práticas de RH às prioridades do negócio."), escrita a partir do texto já aprovado de Processos.
- [ ] **Edmundo/Graciete:** confirmar com as empresas a autorização de uso dos logotipos.
- [x] Site publicado: workflow "Atualizar conteúdo do site" rodado em 31/12; campos novos criados e nenhum texto do painel trocado. Ponto de restauração do banco (Time Travel do D1): 2026-12-31T14:54:38Z.

## Atualização — 31/12/2026: três páginas de soluções novas

- [x] Advisory, Pessoas e Processos refeitas a partir das referências do Will, cada uma com composição própria: topo, desafios, frentes de atuação, para quem é, como trabalhamos, dúvidas e chamada final.
- [x] Sem formulário no fim da página. Os botões “Falar com a especialista” abrem o pré-formulário.
- [x] Textos só do que já estava confirmado no projeto. Títulos e frases que existiam apenas nas imagens de referência ficaram de fora.
- [x] Textos e fotos editáveis no EmDash; os componentes antigos dessas páginas foram removidos.
- [x] Testadas de 320 a 1920 px, sem rolagem lateral nem erro no console; botões, menu, dúvidas e “menos movimento” conferidos; build aprovado.
- [ ] Site publicado: copiar o banco e rodar, nesta ordem, `npm run rotulos-cta`, `nova-home`, `nova-sobre` e `nova-solucoes`.
- [ ] **Edmundo:** validar os títulos novos do topo das três páginas.

## Atualização — 31/12/2026: revisão de carrosséis, animações, tipografia e desempenho

- [x] Os dois carrosséis do site (topo e recomendações, ambos na Home) trocam sozinhos, dão a volta sem salto, pausam durante a interação e retomam depois. Setas, indicadores, teclado, arraste, toque e botão de pausa testados um a um, inclusive ao navegar e voltar.
- [x] Microinterações iguais no site todo: cards, botões, imagens, ícones, links, menu, sanfonas, janela e formulário.
- [x] Entrada pela rolagem, contadores, linhas, profundidade nas fotos e troca suave de página. Com "menos movimento" no sistema, tudo vira aparição simples.
- [x] Pesos e tamanhos da tipografia revistos; fontes que não eram usadas deixaram de ser carregadas.
- [x] Cinco fotos pesadas recomprimidas (de cerca de 170 KB para menos de 100 KB cada).
- [x] Testado de 320 a 1920 px no Chrome, com teclado, foco visível e formulário.
- [x] Menu do topo (31/12): item “Dúvidas” removido; o cabeçalho some ao rolar para baixo e volta ao rolar para cima.
- [ ] **Will:** conferir em um celular de verdade e no Safari; os testes foram no Chrome, com celular simulado.
- [ ] **Will:** entrar no painel e editar um texto da Home; o modo de edição para as animações, mas falta conferir com login.

## Atualização — 30/12/2026: nova Home e design system versão 3

- [x] Home refeita a partir das duas referências do Will (topo claro e topo escuro), seção por seção: topo, números com formulário, conversa, soluções, cenários, diferenciais e processo, fundadora, recomendações, dúvidas, chamada final e rodapé.
- [x] Carrossel no topo: o 1º slide é a versão clara e o 2º a escura; a troca muda a página inteira. `/?tema=escuro` abre direto na escura.
- [x] Fontes Lora e DM Sans, novas cores, botões, cabeçalho, rodapé e formulário no site inteiro (`.MD/DESIGN-SYSTEM.md`).
- [x] Textos e fotos da nova Home editáveis no EmDash; `npm run nova-home` leva os campos, fotos e textos para um site já configurado.
- [x] Comparação lado a lado com as referências em 1920 px, nas duas versões; larguras de 320 a 1920 px sem rolagem lateral; menu, carrosséis, dúvidas, botões e formulário testados (envio simulado).
- [x] **Will:** decidido em 30/12/2026: ficam as duas versões no carrossel do topo.

## Atualização — 30/12/2026: imagens responsivas da Home

- [x] Integrar na Home as sete composições ilustrativas elaboradas a partir do novo ensaio da Graciete (14 WebP: desktop e mobile); preservar paleta, estrutura e campos de imagem EmDash, dando prioridade às mídias enviadas pelo editor.
- [x] Substituir apenas as imagens-padrão da Home, com variantes responsivas via `picture/source`; manter outras páginas e arquivos antigos intactos.
- [ ] Homologar visualmente desktop/mobile, confirmar semelhança facial com a Graciete e aprovar as cenas ilustrativas antes de publicar. São composições editoriais editadas por IA, não registros documentais de reuniões; não equivale à aprovação das fotos das páginas internas.
- [x] 30/12: build e conferência no EmDash em desktop, tablet e celular. Cada espaço ganhou campo “(celular)” no editor; `npm run fotos-home` envia as fotos para a biblioteca e preenche campos vazios. No celular a foto do topo passou a aparecer abaixo do texto; o card Processos deixa a foto visível sob o azul.

## PAINEL ATUAL PARA CONCLUSÃO — 17/12/2026

Resumo executivo com base na pasta local e nas validações registradas até 15/12. Este é o estado de homologação local; não confirma publicação nem aprovação final da cliente. O detalhamento e o histórico abaixo continuam valendo quando não forem substituídos por uma atualização mais recente.

### Pronto e verificado localmente

- [x] Nove rotas públicas renderizadas no clone; Home, Design System e editor conferidos em tamanhos desktop, tablet e móvel, sem overflow horizontal nas medidas registradas.
- [x] Velocity CMS/CRM e os dois formulários integrados e validados localmente com dados fictícios; sem teste de recebimento em produção.
- [x] Editor da Home com 10 seções e 129 campos explicitamente marcados. Campos de texto/links globais e os sete URLs da Home passaram por ciclos de teste no clone e foram restaurados.
- [x] Cabeçalho e rodapé ligados ao CMS; textos e links testados no clone. Campos legados sem uso foram aposentados pelo Velocity no esquema isolado.
- [x] Build, `velocity-cms check` e `git diff --check` passaram na última validação registrada em 15/12. A checagem estrutural básica das nove rotas também passou; não equivale a auditoria WCAG completa.
- [x] Testes de conteúdo ficaram no clone isolado. O banco/mídias de origem não foram usados; o código foi sincronizado com `origin/main` em 17/12, sem publicação do site.

### Falta antes da homologação final

- [ ] **Responsável pelo lançamento:** decidir e providenciar a auditoria externa de segurança do Velocity CMS beta antes de usar dados reais, conforme pendência registrada no projeto.

### Falta para publicar e entregar

- [ ] **Will:** aplicar somente as aprovações recebidas e revisar as alterações locais pendentes antes de fechar uma versão de entrega.
- [ ] **Will:** configurar produção no host escolhido; revisar domínio, DNS/HTTPS, rotas, SEO, sitemap, robots e compartilhamento social.
- [ ] **Will:** rodar build final e testes de tablet/outros navegadores; completar cenários de rede dos formulários. Após publicação autorizada, confirmar recebimento real dos formulários e percorrer as rotas públicas.
- [ ] **Edmundo + Will:** organizar backup, acessos e instruções de atualização; acompanhar lançamento e formalizar a entrega.

### Pendências técnicas que podem ficar para depois do lançamento

- [ ] Resolver os três avisos moderados registrados em `css-what@7.0.0` quando houver atualização compatível na cadeia de dependências.
- [ ] Fazer auditoria formal de segurança, Lighthouse/Core Web Vitals e avaliação completa de acessibilidade. Os resultados anteriores são parciais e não substituem essas auditorias.
- [ ] Completar ciclo de imagem do logo/favicon global; o controle atual não deixa claro como limpar uma imagem já publicada.
- [ ] Se ainda for requisito, avançar paridade opcional do editor: histórico/restauração de revisões, crop/reposicionamento, reordenação de seções, fundos e cobertura completa das páginas internas. O EndControl não foi executado em ambiente isolado.

### Frente paralela — flyer do congresso

- [ ] Graciete define a foto; Edmundo escolhe os serviços e cota a impressão; Will monta o flyer e vincula o QR Code ao formulário depois que existir uma URL pública.

**Estado do Git:** `main` está sincronizada com `origin/main` em 17/12/2026 após revisão, build e `git diff --check`. O site não foi publicado; aprovação final de conteúdo e decisão de hospedagem continuam pendentes.

## SITUAÇÃO EM 10/12/2026

Esta seção separa o que já foi verificado do que depende de aprovação ou de terceiros. As etapas abaixo mantêm o histórico e o detalhe de cada item.

### Feito e verificado (sem depender de terceiros)
- **Build e servidor de produção locais:** `bun run build` concluiu; as 8 rotas públicas, `/admin`, `/sitemap.xml`, `/robots.txt` e `/media` responderam 200; rota inexistente em 404 e API sem sessão em 401.
- **Autenticação:** login por link e ciclo completo de passkey validados em 09/12/2026 com o autenticador virtual do Chrome (cadastro, logout, login e remoção). A tabela de passkeys ficou com 0 credenciais (conferido no banco em 10/12/2026); cada pessoa cadastra a própria passkey no dispositivo que usa.
- **Formulários e CRM:** os dois formulários registram envio, contato e oportunidade no Velocity, com validação, máscara, honeypot, cooldown e limite de envios; testes feitos com dados fictícios no ambiente local.
- **Endereço canônico dinâmico:** `src/lib/siteOrigin.ts` usa `PUBLIC_SITE_URL` quando definida e, sem ela, a origem da requisição. O domínio definitivo é decisão externa e não bloqueia a validação local.
- **Design System:** overflow horizontal em 390 px e 360 px corrigido nesta sessão (tabelas com rolagem interna e cabeçalho móvel ajustado).
- **SEO e acessibilidade locais:** títulos, descrições, canônicas, Open Graph, sitemap, robots e um H1 por rota; Lighthouse da Home em 96/100/100. O aviso de contraste em textos dourados permanece como decisão externa, pois a paleta está aprovada.
- **GitHub Pages e Git:** despublicado em 09/12/2026 e não deve ser republicado. A branch `codex/velocity-cms-local` foi apagada; a política é main-only. A `main` local contém o commit desta execução (dois commits à frente de `origin/main` em `e67ae49`); o envio ao GitHub aguarda ordem do CEO.
- **10 entradas do CMS publicadas:** os rascunhos de `index`, `sobre`, `contato`, `privacidade`, `servicos`, `servico-advisory`, `servico-pessoas` e das três páginas de detalhe foram publicados no banco local em 10/12/2026, com autorização do CEO e backup prévio; consulta de 10/12 confirma 0 rascunhos restantes.
- **Resíduo de teste do CRM removido:** em 10/12/2026, o contato, a oportunidade e o envio fictícios foram apagados; o banco local tem 0 contatos, 0 oportunidades e 0 envios.

### Feito, aguardando aprovação ou publicação
- **107 apontamentos textuais:** 33 correções foram aplicadas e publicadas no CMS em 10/12/2026; a triagem ainda registra decisões editoriais, confirmações factuais/jurídicas e conflitos com o padrão em aberto. A triagem segue com o Edmundo (texto, metodologia e negócio) e com a Graciete (fatos, credenciais e depoimentos).
- **Páginas PG 01–PG 06:** implementadas e navegáveis na prévia local, mas nenhuma pode ser marcada como concluída enquanto o texto e/ou as fotos não forem aprovados.
- **Editor inline:** carrega nas oito rotas CMS; marcas explícitas cobrem 17 campos da Home e o relatório apresenta atalho para o painel quando rich text não é editável inline. Falta validar a interface autenticada e seus estados visuais.

### Pendente por responsável

| Responsável | Itens abertos | Frentes principais |
|---|---:|---|
| Will (código) | 27 | completar o editor inline, deploy e testes em produção, tablet/navegadores |
| Edmundo (texto, metodologia, negócio) | 18 | concluir a triagem dos 107 IDs, copy final, metodologia, números, depoimentos e canais |
| Graciete (foto, vídeo, material pessoal e fatos) | 9 | fotos reais, vídeo/depoimentos, validação de credenciais e números ⏳ |
| Edmundo + Graciete | 22 | aprovações conjuntas de textos, posicionamento, FAQ, páginas e homologação |
| Externo | 2 | auditoria de segurança do CMS beta e contraste da paleta aprovada |

Contagem por linha `[ ]` do checklist; a mesma tarefa pode aparecer em mais de uma etapa, por isso o total supera o número de tarefas únicas. Itens compartilhados aparecem na linha “Edmundo + Graciete”.

## EDITOR INLINE — ESTADO EM 10/12/2026

- [x] Editor visual: integrar abertura e chamada final da Home e registrar a seção reutilizável Texto e imagem. Ver [editor visual](EDITOR-VISUAL.md).
- [x] Home: oferecer atalho de edição para usuários autenticados.
- [ ] Completar e validar a edição inline da Home, usando Comercial do Norte e End Control como referência. O protótipo local atual abre pela barra Astro e salva/publica pelo Velocity; ainda não atende toda a experiência nem todos os elementos solicitados — Falta o Will: completar e validar com o usuário.

### Retomada do editor inline (10/12/2026)

**Branch:** `main` (linha única de trabalho desde 10/12/2026; a branch `codex/velocity-cms-local` foi apagada). Plano detalhado em `.MD/EDITOR-INLINE-PLANO.md`. **Sem commit, deploy ou alteração no site online.** A pasta de trabalho já continha muitas alterações anteriores; não descartar nem reverter mudanças alheias a esta tarefa.

- [x] Protótipo local conectado à sessão e API do Velocity: identifica texto simples na Home, oferece edição inline, rascunho e publicação; dois pontos de imagem têm controle de upload.
- [x] Validação isolada em cópia temporária do banco: salvamento de rascunho, recarga, publicação e persistência de mídia passaram. Nenhuma alteração de conteúdo foi publicada no banco real.
- [ ] Comparar e adaptar as implementações reais de `idedigitalbr/loja-comercial-do-norte` e `idedigitalbr/site-end-controll`; o protótipo atual não equivale ainda ao editor desses projetos — Falta o Will.
- [ ] Corrigir a edição de texto: há campos não editáveis, correspondência por texto pode falhar em conteúdo duplicado/fragmentado e falta toolbar rich text (título, seleção, cor, tamanho, negrito/itálico etc.) — Falta o Will.
- [ ] Ampliar para imagens da Home e biblioteca de mídia; acrescentar substituição, remoção, enquadramento/alt e edição contextual de ícones, botões, backgrounds, seções, slides e listas — Falta o Will.
- [ ] Adicionar desfazer/refazer, conflito de revisão, acessibilidade e cobrir salvamento/preview/publicação sem publicar acidentalmente o rascunho inteiro preexistente — Falta o Will.
- [x] Verificar dados expostos nos atributos `data-inline-values` do HTML público; limitar ao conteúdo necessário ou usar outra forma segura de carregar dados — Verificado em 21/12: o HTML gerado (`dist`) não contém `data-inline-values`; o termo aparece apenas em documentos de planejamento..
- [x] Inconsistência de esquema do subtítulo da Home resolvida: `cms/model.mjs` declara `hero.subtitle` como richtext, o rascunho usa objeto richtext, a Home renderiza o parágrafo e o publish foi testado em cópia do banco (10/12/2026).
- [ ] Validar fluxo visual com o usuário em `http://localhost:4321/`, desktop e mobile, e rodar `bun run build` e `bunx velocity-cms check` após correções — Falta o Will.

**Arquivos centrais do protótipo:** `public/velocity-inline-editor.js`, `public/velocity-inline-launcher.js`, `src/editor/toolbar-app.js`, `src/pages/index.astro`, `src/components/home/S1Hero.astro`, `src/components/home/S10CtaBanner.astro`, `src/layouts/Layout.astro`, `cms/model.mjs`. O CSS/ponte do Velocity deve ser revisado antes de ampliar.

### Atualização desta execução — 10/12/2026

- [x] Carregar o editor inline e o ID da entrada pelo `Layout` em todas as oito rotas CMS; adicionar `data-inline-section` aos wrappers conectados.
- [x] Marcar 17 campos da Home: texto, rich text, URL, imagem, alt pareado da chamada final e lista de benefícios.
- [x] Expor “Abrir no painel” quando a conversão de rich text é bloqueada.
- [x] Testar concorrência na API local com duas sessões independentes: a gravação inicial foi aceita, a revisão antiga recebeu 409; o conteúdo original foi restaurado e conferido. Backup prévio: `cms/backups/2026-12-10T18-21-16-008Z`.
- [x] Verificar a Home em 1440×900 e 390×844: 10 seções, 17 marcas, sem `data-inline-values` e sem overflow horizontal.
- [x] `bun run build`: Complete. `bunx velocity-cms check`: 0 erros, 1 aviso preexistente sobre tag de cache `cms`.
- [ ] Validar a barra, toolbar, foco, acessibilidade e link ao painel na interface autenticada; o navegador da execução estava sem sessão CMS. O teste 409 foi feito com clientes API, não duas abas visuais.
- [ ] Revisão/publicação/merge por campo, presença por campo, crop/focal point e alt na biblioteca de mídia aguardam suporte na API beta.34.

**Atenção ao retomar:** seguir `AGENTS.md` e `.agents/cms.md`; preservar o banco e seus backups existentes (`cms/backups/`, incluindo `2026-12-10T14-21-10-688Z`); verificar os servidores locais que já podem estar rodando antes de iniciar outros. Não fazer deploy nem republicar o GitHub Pages; a política é trabalhar na `main` (main-only), sem criar branches.

> **Critério das marcações**  
> `[x]` = atividade identificada como produzida/implementada; não significa aprovação final.  
> `[ ]` = atividade pendente, incompleta ou ainda não validada.  
> `N/A` = não se aplica ao escopo.  
> `⏳` no fim do item = só a Graciete resolve (só ela pode mandar/aprovar aquilo).  
> **Uma página só pode ser marcada como concluída quando todas as suas pendências estiverem resolvidas.**

## CMS — RASCUNHOS PUBLICADOS (10/12/2026)

**Atualização:** os 10 rascunhos foram publicados no banco local em 10/12/2026 pelo orquestrador, com autorização do CEO e backup prévio (`2026-12-10T14-21-10-688Z`). Consulta somente leitura de 10/12: 17 entradas ativas, todas com `status=published` e **0 com `data` diferente de `published_data`** (`index`, `sobre`, `contato`, `privacidade`, `servicos`, `servico-advisory`, `servico-pessoas` e as três páginas de detalhe). O publish da Home havia sido testado antes numa cópia do banco.

- [x] Confirmar no banco local as 10 entradas com rascunho pendente de publicação.
- [x] Testar o publish da Home em cópia do banco, incluindo o subtítulo richtext; a entrada ficou sem diferença pendente na cópia.
- [x] Publicar os 10 rascunhos no banco local em 10/12/2026, com autorização do CEO e backup prévio; consulta de 10/12 confirma 0 rascunhos restantes.
- [x] Remover o contato, a oportunidade e o envio fictícios `test@gmail.com` (10/12/2026) do banco local; consulta de 10/12 confirma 0 contatos, 0 oportunidades e 0 envios.
- [ ] Validar o texto final das entradas publicadas com o Edmundo (texto) e a Graciete (fatos, fotos e depoimentos) ⏳. A publicação foi autorizada pelo CEO; não há registro de aprovação final de conteúdo.

## MAPA DE PÁGINAS — ESCOPO ATUAL

| Código | Página pública | Etapa | Situação |
|---|---|---|---|
| PG 01 | Home | 02 — Core | Prévia local; publicado no CMS; copy final em revisão |
| PG 02 | A PowerRH / Sobre | 02 — Core | Prévia local; publicado no CMS; texto e foto pendentes |
| PG 03 | Advisory de Negócios e Cultura | 03 — Complementar | Prévia local; publicado no CMS; textos em validação |
| PG 04 | Pessoas, Liderança e Performance | 03 — Complementar | Prévia local; publicado no CMS; textos em validação |
| PG 05 | Processos e Estrutura Organizacional | 03 — Complementar | Prévia local; publicado no CMS; textos em validação |
| PG 06 | Contato / Diagnóstico Estratégico | 03 — Complementar | Prévia local; formulário/CRM validados; publicado no CMS |

**Rotas atuais:** 8 públicas (as 6 páginas do mapa + índice de Serviços + Política de Privacidade) e a rota técnica `/design-system` (`noindex`). O GitHub Pages está despublicado; “prévia local” significa `http://localhost:4321/`.

**Decisão de arquitetura:** a minuta original reunia as três especialidades na aba “Soluções”. Para o escopo operacional atual, **cada solução terá uma página própria**. O item “Soluções” do menu servirá para acessar essas três páginas; **não há uma PG Soluções genérica prevista neste checklist**. As rotas definitivas serão definidas na implementação.

---

# ETAPA 01 — PRÉ-PROJETO E PLANEJAMENTO

**Objetivo:** Pesquisa, levantamento de requisitos, arquitetura, wireframes, identidade visual, Design System e preparação técnica.

### 1.1 — Pesquisa e levantamento
- [x] Levantamento do briefing e das informações fornecidas pela cliente
- [x] Análise da minuta original “Estrutura para Site”
- [x] Análise do contexto estratégico preparado pelo Edmundo
- [x] Auditoria de posicionamento e presença digital de Graciete/PowerRH
- [x] Pesquisa de referências de consultoria, advisory e governança
- [x] Identificação dos três pilares de atuação
- [x] Definição inicial do público e da proposta de valor
- [x] Levantamento inicial das páginas e conteúdos
- [x] Consolidar a arquitetura final de **seis páginas públicas** com as soluções individualizadas
- [ ] Validar a abordagem comercial e o posicionamento final (empresas em crescimento, liderança, cultura e sucessão) — Falta o Edmundo: validar com a Graciete (os dois podem resolver)
- [ ] Confirmar textos, serviços, credenciais e entregáveis autorizados para publicação — Falta a Graciete/Edmundo: confirmar os itens que ainda não foram validados

### 1.2 — UX/UI, wireframes e Design System
- [x] Pesquisa de referências visuais e direção editorial corporativa
- [x] Definição da paleta: azul-marinho, grafite, off-white e dourado/champanhe discreto
- [x] Definição de tipografia e princípios visuais
- [x] Criação da base do Design System e componentes visuais
- [x] Definição da estrutura inicial de Home e Sobre
- [x] Consolidar o sitemap final e os fluxos entre as seis páginas
- [x] Consolidar/validar wireframes das páginas individuais de soluções e Contato (páginas implementadas)
- [x] Padronizar modelos de Hero, conteúdo, CTA e rodapé para as novas páginas
- [ ] Selecionar, tratar e aprovar fotografias reais da Graciete — Falta a Graciete: enviar as fotografias reais ⏳
- [x] Validar a direção visual definitiva — paleta RESOLVIDA em 02/12/2026: não se muda mais, as cores atuais do site estão aprovadas

### 1.3 — Pré-configurações técnicas
- [x] Definição da stack tecnológica (Astro + Tailwind CSS)
- [x] Criação do repositório GitHub
- [x] Instalação e configuração inicial do projeto
- [x] Estruturação de páginas, componentes e arquivos estáticos
- [x] Configuração dos estilos globais e tokens visuais
- [x] Configuração da base de rotas públicas
- [x] Configuração de prévia no GitHub Pages (histórico: prévia publicada em 27/11/2026 e despublicada em 09/12/2026; não republicar)
- [x] Criação de rotina de build/deploy da prévia (histórico: `deploy.yml` removido; o CI atual só valida o build com Bun, sem publicar)
- [x] Definir o serviço/fluxo de recebimento dos formulários de diagnóstico — endpoint nativo do Velocity CMS configurado e validado localmente; falta confirmar em produção depois do deploy

**Entrega da Etapa 01:** escopo e arquitetura de seis páginas definidos, Design System alinhado e projeto tecnicamente preparado; a aprovação dos materiais-base continua com o Edmundo e a Graciete.

---

# ETAPA 02 — DESENVOLVIMENTO CORE

**Objetivo:** Desenvolver e concluir as páginas fundamentais, a navegação e os componentes-base do website.

## 2.1 — PÁGINAS PÚBLICAS

### [ ] PG 01 — HOME

**S1 — Hero / Topo**
- [x] Estrutura visual principal do Hero
- [x] Rotação de imagens do topo e correção do ícone SVG de "Visão Estratégica"
- [x] Headline, texto de apoio e botão CTA (`ADVISOR ESTRATÉGICO`)
- [ ] Definir e aplicar a copy final do topo — Falta o Edmundo: aprovar a copy final
- [ ] Selecionar imagens definitivas (substituir fotos de IA pelas fotos reais da Graciete) — Falta a Graciete: enviar as fotos reais ⏳
- [x] Revisar enquadramentos, legibilidade e experiência mobile
- [x] Conferir CTA para o diagnóstico estratégico

**S2 — Autoridade, Indicadores e Diagnóstico**
> **S2 A** = autoridade e números (validação: Graciete/Edmundo) · **S2 B** = formulário de diagnóstico (já validado localmente pelo Will, não depende deles)
- [x] Estrutura visual dos indicadores
- [x] Interface do formulário de diagnóstico na Home com validação, máscara, anti-spam (honeypot + cooldown) e estados de erro/sucesso/loading
- [ ] Validar números, métricas e resultados mencionados (+30 anos, 2.000+ colaboradores, 2 M&A, 2 GPTW) — Falta a Graciete/Edmundo: validar os números
- [x] Revisar os campos para alinhar ao briefing
- [x] Preparar o formulário para envio ao endpoint nativo do Velocity, mantendo WhatsApp/e-mail como confirmação (validado localmente; produção pendente)

**S3 — Desafios / Quando Buscar Apoio Estratégico**
- [x] Estrutura dos cards de identificação dos desafios
- [x] Ícones e organização inicial do conteúdo
- [x] Alinhar o texto à dor real do empresário e da média liderança
- [x] Contemplar a mensagem do briefing sobre crescimento e dependência do fundador, sem excesso de apelo comercial
- [x] Refinar espaçamentos e adaptação mobile

**S4 — Nossas Soluções**
- [x] Estrutura visual dos três pilares na Home
- [x] Cards com imagens e descrições resumidas
- [ ] Validar textos dos três pilares — Falta o Edmundo: validar os textos (as imagens reais dependem da Graciete, ver S1)
- [x] Vincular os três cards às respectivas páginas individuais de soluções
- [x] Conferir CTA, estados interativos e mobile

**S5 — Como Trabalhamos / Advisory**
- [x] Estrutura das etapas de trabalho: diagnóstico, planejamento, implementação e evolução
- [x] Revisar a metodologia com base no briefing
- [x] Explicar a atuação próxima, sênior e discreta do Advisor
- [ ] Validar nomenclaturas e conteúdo final — Falta a Graciete/Edmundo: validar (os dois podem resolver)

**S6 — Sobre a Graciete / Fundadora**
- [x] Estrutura da apresentação da fundadora
- [x] Texto biográfico inicial e credenciais
- [x] Corrigir inconsistências de tempo de experiência no conteúdo (+30 anos de experiência padronizado)
- [x] Título da fundadora atualizado para **Advisor especialista em estratégia de negócios e pessoas** (pedido da reunião de 19/11, conferido na prévia); a nomenclatura segue em validação no ID 14 da auditoria textual
- [ ] Revisar a trajetória executiva e as qualificações com o material original — Falta a Graciete/Edmundo: aprovar a revisão da trajetória
- [ ] Substituir/validar imagem definitiva — Falta a Graciete: enviar a foto real definitiva ⏳
- [x] Confirmar o link de apresentação para PG 02 — Sobre

**S7 — Diferenciais PowerRH**
- [x] Estrutura visual dos diferenciais
- [x] Cards e imagem de destaque
- [x] Refinar diferenciais: Senioridade Executiva, Pragmatismo e Método, Atuação Próxima e Confidencialidade
- [x] Evitar informações não comprovadas ou promessas excessivas (revisão de redação aplicada; a validação final do conteúdo continua no item abaixo)
- [ ] Validar conteúdo final dos diferenciais — Falta o Edmundo: validar o conteúdo

**S8 — Prova Social / Depoimentos**
- [x] Componente reutilizável de depoimentos desenvolvido no projeto
- [x] Incluir a seção na Home
- [x] Substituir os depoimentos provisórios/não verificados por recomendações públicas do LinkedIn
- [ ] Selecionar referências profissionais reais disponibilizadas pela cliente — Falta a Graciete: enviar depoimentos completos novos ⏳
- [ ] Validar nomes, cargos e recortes dos depoimentos — Falta o Edmundo: validar recortes e cargos dos que já estão na prévia
- [x] Preservar o posicionamento de discrição e confidencialidade

**S9 — Perguntas Frequentes**
- [x] Estrutura e interação de FAQ implementadas
- [ ] Revisar perguntas e respostas — Falta a Graciete/Edmundo: revisar e aprovar (os dois podem resolver)
- [x] Revisar acessibilidade, teclado e comportamento no mobile

**S10 — CTA Final**
- [x] Estrutura visual do banner final
- [x] Botão de conversão (`ADVISOR ESTRATÉGICO →`)
- [x] Revisar imagem e texto de fechamento
- [x] Direcionar o botão ao fluxo definitivo de diagnóstico (`/contato`)

### [ ] PG 02 — A POWERRH / SOBRE

**S1 — Hero / Manifesto**
- [x] Estrutura visual da abertura
- [x] Revisar apresentação institucional
- [x] Incorporar/validar o conceito **“Honrar o passado. Estruturar o futuro.”**
- [ ] Definir imagem e CTA aprovados — Falta o Edmundo: aprovar o CTA; Falta a Graciete: enviar a imagem real ⏳

**S2 — História, Trajetória e Autoridade**
- [x] Estrutura de apresentação biográfica e indicadores
- [x] Revisar a trajetória executiva e a experiência de mais de 30 anos
- [ ] Validar credenciais, experiências e indicadores mencionados — Falta a Graciete/Edmundo: validar
- [x] Revisar referências a governança, transformação organizacional e M&A
- [ ] Validar fotografia real da Graciete — Falta a Graciete: enviar a foto real definitiva ⏳
- [x] Reforçar autoridade com linguagem profissional, humana e objetiva (com citação e botão "Ver mais")

**S3 — Missão, Visão e Valores**
- [x] Estrutura visual dos fundamentos institucionais (formato sanfona)
- [x] Revisar missão e visão conforme texto original
- [ ] Validar os valores: pragmatismo, resultados, senioridade, confidencialidade, humanismo e perenidade — Falta o Edmundo: confirmar se os valores e a redação estão aprovados (IDs 33 e 34 da auditoria)
- [x] Refinar apresentação e hierarquia de conteúdo

**S4 — Metodologia / Áreas de Atuação / Galeria**
- [x] Estrutura inicial de galeria e frentes de atuação
- [x] Conferir aderência ao método do Advisor descrito pela cliente
- [x] Revisar conteúdos de diagnóstico de campo, análise comportamental e aconselhamento ativo
- [ ] Selecionar e substituir imagens provisórias por fotografias autorizadas — Falta a Graciete: enviar as fotografias autorizadas ⏳
- [x] Validar legendas, descrições e versões responsivas

**S5 — Prova Social**
- [x] Componente de depoimentos incluído na página Sobre (em formato carrossel)
- [x] Retirar depoimentos não comprovados atualmente cadastrados
- [x] Selecionar depoimentos reais do material da cliente/LinkedIn
- [ ] Validar autoria e cargo dos depoimentos — Falta o Edmundo: validar os que já estão na prévia

**S6 — CTA Final**
- [x] Estrutura do CTA de fechamento
- [x] Revisar texto e imagem
- [x] Vincular à página Contato / Diagnóstico Estratégico

## 2.2 — TELA DE LOGIN

**N/A no site público — O website institucional não prevê autenticação ou login para visitantes. O login do Velocity fica em `/admin` e é ferramenta de edição, não área do cliente.**

## 2.3 — PÁGINAS DASHBOARD (INTERNAS)

**N/A no escopo do site institucional — O Velocity CMS tem painel administrativo próprio (`/admin`), validado localmente, mas ele é a ferramenta de edição e não uma dashboard pública ou área do cliente.**

## 2.4 — COMPONENTES E FUNCIONALIDADES CORE

**Header / Navegação**
- [x] Logo e estrutura de navegação desktop
- [x] CTA de WhatsApp no cabeçalho
- [x] Implementar **menu mobile funcional**
- [x] Atualizar menu para Home, Sobre, as três Soluções e Contato
- [x] Definir “Soluções” como item de navegação para as três páginas individuais
- [x] Revisar estados ativos, âncoras e comportamento sticky

**Footer / Rodapé**
- [x] Atualizar faixa inferior com Termos & Privacidade, login do CMS e crédito com logo e link da IDE Digital.
- [x] Estrutura visual do rodapé
- [x] Identidade visual e ícones sociais
- [x] Substituir URLs genéricas de Instagram/LinkedIn pelos perfis oficiais (LinkedIn verificado em 02/12: o correto é `linkedin.com/in/gracietecorreacoach`; o `/in/gracietecoach` dá página não encontrada)
- [x] Validar WhatsApp, e-mail e demais informações de contato
- [x] Corrigir link de Termos/Privacidade (apontando para `/privacidade`)
- [x] Remover link público do Design System do rodapé de produção

**Base de navegação e componentes**
- [x] Rotas atuais Home e Sobre
- [x] Componentes reutilizáveis de interface
- [x] Design System aplicado à base existente (paleta preservada conforme solicitação)
- [x] Navegação e templates reutilizáveis para as páginas de Soluções e Contato (incluindo seletor superior/inferior e destaque no menu)
- [x] Revisar consistência de botões (`.btn-secondary`, `.btn-outline`, `.btn-navy`), CTAs e `scroll-margin-top` das âncoras

**Entrega da Etapa 02:** Home e Sobre com implementação concluída e componentes/navegação preparados. A validação de texto, as fotos reais e a homologação continuam pendentes; os testes finais ocorrem nas Etapas 04 e 05.

---

# ETAPA 03 — DESENVOLVIMENTO COMPLEMENTAR

**Objetivo:** Desenvolver **cada uma das três soluções em uma página independente**, além da página de Contato/Diagnóstico.

## 3.1 — DEMAIS PÁGINAS PÚBLICAS

### [ ] PG 03 — ADVISORY DE NEGÓCIOS E CULTURA

**S1 — Hero / Apresentação da Solução**
- [x] Layout e composição de abertura
- [x] Headline e texto objetivo da especialidade
- [x] Elemento visual da página

**S2 — Desafios e Objetivos**
- [x] Desafios apresentados (decisões concentradas, crescimento sem direção, transição familiar)
- [x] Objetivo do trabalho explicado na página

**S3 — Serviços da Página**
- [x] Planejamento estratégico (direção, metas e indicadores)
- [x] Governança e sucessão familiar (papéis, preparação de herdeiros, transição)
- [x] Cultura organizacional (diagnóstico, valores em comportamentos, práticas de liderança)

**S4 — Processo de Trabalho**
- [x] Etapas do processo: Diagnóstico & Escuta, Desenho Sob Medida, Implantação Lado a Lado, Sustentação & Governança

**S5 — Depoimento Específico**
- [x] Depoimento da página com nome e cargo visíveis (Walter Garcia, CFO; avatar de iniciais, sem foto)

**S6 — CTA Final**
- [x] Chamada para reunião/diagnóstico vinculada à PG 06 — Contato

**Validação**
- [ ] Validar textos e limites das promessas comerciais — Falta o Edmundo: validar os textos finais da página

### [ ] PG 04 — PESSOAS, LIDERANÇA E PERFORMANCE

**S1 — Hero / Apresentação da Solução**
- [x] Layout e composição de abertura
- [x] Headline, descrição e imagem

**S2 — Desafios da Liderança**
- [x] Desafios apresentados (liderança sem autonomia, potenciais desalinhados, avaliação sem desenvolvimento)

**S3 — Serviços da Página**
- [x] Engenharia de equipes (assessment e perfis comportamentais)
- [x] Desenvolvimento de lideranças e líderes de líderes (formação e mentorias)
- [x] Performance (avaliação, feedbacks e PDI)

**S4 — Processo de Trabalho**
- [x] Etapas do processo: Diagnóstico & Escuta, Desenho Sob Medida, Implantação Lado a Lado, Sustentação & Governança

**S5 — Depoimento Específico**
- [x] Depoimento da página com nome e cargo visíveis (Gilbert Hernández, Executivo comercial)

**S6 — CTA Final**
- [x] Chamada para reunião/diagnóstico vinculada à PG 06 — Contato

**Validação**
- [ ] Validar linguagem, escopo e entregáveis — Falta o Edmundo: validar os textos finais da página

### [ ] PG 05 — PROCESSOS E ESTRUTURA ORGANIZACIONAL

**S1 — Hero / Apresentação da Solução**
- [x] Layout e composição de abertura
- [x] Headline, descrição e imagem

**S2 — Desafios de Processos e Estrutura**
- [x] Desafios apresentados (responsabilidades pouco claras, retrabalho e dependência de pessoas-chave, RH desconectado)

**S3 — Serviços da Página**
- [x] Design organizacional (organogramas, responsabilidades, níveis de decisão)
- [x] Mapeamento e melhoria de processos de Pessoas
- [x] Plano de Cargos, Carreiras e Salários (PCCS)
- [x] RH estratégico e sistemas de gestão de pessoas

**S4 — Processo de Trabalho**
- [x] Etapas do processo: Diagnóstico & Escuta, Desenho Sob Medida, Implantação Lado a Lado, Sustentação & Governança

**S5 — Depoimento Específico**
- [x] Depoimento da página com nome e cargo visíveis (Robson Lodi, Gestor de Remuneração e Benefícios)

**S6 — CTA Final**
- [x] Chamada para reunião/diagnóstico vinculada à PG 06 — Contato

**Validação**
- [ ] Validar promessas, limites da atuação e linguagem comercial — Falta o Edmundo: validar os textos finais da página

### [ ] PG 06 — CONTATO / DIAGNÓSTICO ESTRATÉGICO

**S1 — Hero / Introdução ao Agendamento**
- [x] Layout de abertura
- [x] Proposta do briefing aplicada: convite para reunião estratégica ("Solicite uma Reunião de Diagnóstico")
- [x] Texto, CTA e elementos de confiança

**S2 — Formulário de Diagnóstico**
- [x] Layout completo do formulário
- [x] Campo: Nome do Proprietário / Diretor
- [x] Campo: E-mail Corporativo
- [x] Campo: Telefone / WhatsApp Direto
- [x] Campo: Nome da Empresa
- [x] Campo: Número de Colaboradores (faixas)
- [x] Campo: Maior desafio atual da empresa (opções)
- [x] Botão: Solicitar Reunião de Diagnóstico
- [x] Validação, máscara, anti-spam e feedback de erro/sucesso implementados
- [x] Recebimento real das solicitações em backend/painel — Velocity CMS registra envio, contato e oportunidade; WhatsApp/e-mail seguem como confirmação (validado localmente)

**S3 — Compromisso de Confidencialidade**
- [x] Compromisso de sigilo apresentado
- [x] Informação e link de privacidade (página `/privacidade` na prévia local); o texto jurídico ainda depende de validação (IDs 83 e 86 da auditoria)

**S4 — Contato Direto**
- [x] WhatsApp e e-mail oficiais exibidos
- [x] Canais sociais exibidos
- [ ] Confirmar os canais oficiais — Falta o Edmundo: confirmar os canais

## 3.2 — DEMAIS PÁGINAS DASHBOARD (INTERNAS)

**N/A no escopo do site institucional — o painel do Velocity CMS (`/admin`) cobre a edição de conteúdo, mas não há dashboard ou módulos internos para o cliente.**

## 3.3 — FUNCIONALIDADES COMPLEMENTARES

- [x] Criar as rotas definitivas das três soluções e do Contato (e removidas as 4 rotas legadas de redirecionamento)
- [x] Vincular os cards da Home às páginas individuais
- [x] Implementar acesso às três soluções pelo menu principal (com destaque ativo por página)
- [x] Padronizar componentes reutilizados nas novas páginas (incluindo autoria com nome/cargo em `ServicoEditorialStory` (avatar de iniciais, sem foto))
- [x] Integrar os CTAs das soluções ao diagnóstico
- [x] Revisar as relações de navegação entre as seis páginas (barra superior e inferior nas 3 páginas de serviço)

**Entrega da Etapa 03:** páginas PG 03, PG 04, PG 05 e PG 06 implementadas, com conteúdo, seções, CTAs e navegação estruturados; os textos ainda dependem de validação do Edmundo e as fotos, da Graciete.

---

# ETAPA 04 — REFINAMENTO, INTEGRAÇÕES E QA

**Objetivo:** Finalizar UI/UX, validar os inputs, integrar o formulário, corrigir bugs e testar a experiência completa.

### 4.1 — Refinamento UI/UX
- [x] Revisão visual da Home (PG 01) — paleta de cores mantida intencionalmente
- [x] Revisão visual da Sobre (PG 02) — indicadores padronizados (`+30`, `2.000+`, `2`)
- [x] Revisão visual de Advisory (PG 03) — autoria com nome/cargo na citação
- [x] Revisão visual de Lideranças (PG 04)
- [x] Revisão visual de Governança e Sucessão (PG 05)
- [x] Revisão visual de Contato (PG 06)
- [x] Revisão da consistência do Design System nas seis páginas
- [x] Ajustar tipografia, contraste, alinhamentos, espaçamentos e hierarquia visual
- [x] Ajustar botões (`.btn-secondary`), hover, focus, loading e estados de interação
- [x] Refinar animações e transições, respeitando preferência de movimento reduzido (`prefers-reduced-motion`)
- [x] Revisar acessibilidade dos componentes, menus, formulários e FAQ (`aria-controls`, `role="group"`, `aria-current`)
- [ ] Validar responsividade completa em tablet e múltiplos navegadores — Falta o Will: a revisão em 390 × 844 foi feita nas 9 rotas e o overflow do Design System foi corrigido em 390/360; falta tablet e outros navegadores. Verificado em 21/12 com viewport 375 × 812: nenhuma das 8 rotas públicas (e `/design-system`) tem overflow horizontal
- [ ] Otimizar dimensões, formatos e carregamento de fotografias reais — Falta a Graciete: enviar as fotografias reais ⏳
- [ ] Confirmar que nenhuma imagem provisória/artificial seja apresentada como fotografia real — Falta a Graciete: enviar as fotos reais pra troca ⏳

### 4.2 — Integrações e Inputs
- [x] Definir integração de formulário com backend: endpoint nativo do Velocity CMS configurado e validado localmente (produção depende do deploy; o domínio é decisão externa e não altera o endpoint)
- [x] **Remover envio fictício da Home:** validação real em JS + envio formatado via WhatsApp/e-mail
- [x] Implementar recebimento real em backend/painel das solicitações do formulário da Home — envio, contato e oportunidade validados no Velocity CMS local
- [x] Implementar recebimento real em backend/painel das solicitações da PG 06 — envio, contato e oportunidade com empresa/desafio/colaboradores validados no Velocity CMS local
- [x] Validar campos obrigatórios, e-mail, telefone (máscara BR) e seleção das opções
- [x] Garantir feedback real de sucesso, erro e carregamento
- [ ] Confirmar recebimento real das mensagens no ambiente publicado — Falta o Will: testar depois do deploy (não depende de domínio próprio)
- [x] Implementar medidas adequadas contra spam (honeypot + tempo mínimo + cooldown) e envios repetidos
- [x] Revisar tratamento de dados e informações de privacidade do formulário
- [x] Testar botões e links de WhatsApp
- [x] Validar links externos, redes sociais e canais oficiais (links verificados; a confirmação dos canais segue no item da PG 06)

### 4.3 — Revisão de Conteúdo e SEO
- [ ] Revisar todos os textos com o briefing original e as aprovações finais — Falta o Edmundo: concluir a triagem dos 107 IDs (33 correções já aplicadas e publicadas no CMS em 10/12; restam decisões editoriais, confirmações factuais/jurídicas e conflitos com o padrão)
- [x] Validar a narrativa do Advisor Estratégico e a apresentação dos três pilares
- [x] Padronizar o tempo de experiência (`+30 anos`) e demais dados profissionais
- [ ] Verificar resultados, números, certificações e credenciais — Falta a Graciete/Edmundo: verificar
- [ ] Conferir autoria dos depoimentos exibidos na prévia — Falta o Edmundo: conferir; Falta a Graciete: enviar o vídeo da cliente recente pra incluir ⏳
- [x] Padronizar nomes da marca, serviços, botões e chamadas (`ADVISOR ESTRATÉGICO`)
- [ ] Revisar ortografia, pontuação e legibilidade — Falta o Edmundo: a auditoria de 10/12/2026 ainda registra itens pendentes de decisão editorial, confirmação factual/jurídica e conflitos com o padrão
- [x] Definir título e meta description exclusivos por página
- [x] Configurar URLs canônicas, Open Graph, Twitter Cards e `noindex` em `/design-system`
- [x] Configurar/verificar `sitemap.xml` e `robots.txt`
- [x] Validar hierarquia semântica dos títulos e textos alternativos das imagens
- [x] Criar a Política de Privacidade e corrigir os links do Footer; o texto jurídico segue pendente de validação (IDs 83 e 86 da auditoria)

### 4.4 — Testes, Correções e QA
- [x] Executar build e validar ausência de erros (`9` páginas + `sitemap.xml`)
- [x] Testar navegação entre todas as rotas públicas (8)
- [x] Testar menu, teclado e estados de foco no desktop
- [x] Testar todos os CTAs e links internos/externos
- [x] Testar ambos os formulários com validação, erro, máscara e envio ao CRM local
- [x] Testar mensagens de erro, sucesso e campos inválidos
- [x] Testar FAQ, sanfonas, carrossel de depoimentos e demais interações
- [ ] Testar layout em tablet, múltiplos navegadores e interações móveis — Falta o Will: a varredura em 390 × 844 foi feita nas 9 rotas e o overflow do Design System foi corrigido em 390/360; falta tablet e outros navegadores
- [x] Verificar imagens, caminhos estáticos e rotas de assets (0 falhas no QA desktop)
- [x] Executar revisão de desempenho e otimização básica
- [x] Verificar acessibilidade básica e privacidade
- [x] Corrigir bugs, inconsistências e regressões
- [x] Realizar checklist final de QA desktop (02/12/2026)

**Entrega da Etapa 04:** site funcional no desktop, com build limpo, validações e SEO configurados; o restante depende da aprovação de texto, dos materiais da cliente, do editor inline e de decisões externas (hospedagem, segurança e contraste).

---

# ETAPA 05 — GO-LIVE, ENTREGA E LANÇAMENTO

**Objetivo:** Homologar o site, publicar a versão definitiva, validar produção e formalizar a entrega.

### 5.1 — Homologação

**Pré-requisito:** concluir a triagem dos 107 IDs da auditoria textual e validar o conteúdo das 10 entradas já publicadas no CMS antes de marcar qualquer página como homologada.

- [x] Apresentar versão final à cliente (prévia lançada em 27/11/2026; hoje despublicada)
- [ ] Validar PG 01 — Home — Falta a Graciete/Edmundo: validar na homologação final
- [ ] Validar PG 02 — A PowerRH / Sobre — Falta a Graciete/Edmundo: validar na homologação final
- [ ] Validar PG 03 — Advisory de Negócios e Cultura — Falta a Graciete/Edmundo: validar na homologação final
- [ ] Validar PG 04 — Pessoas, Liderança e Performance — Falta a Graciete/Edmundo: validar na homologação final
- [ ] Validar PG 05 — Processos e Estrutura Organizacional — Falta a Graciete/Edmundo: validar na homologação final
- [ ] Validar PG 06 — Contato / Diagnóstico Estratégico — Falta a Graciete/Edmundo: validar na homologação final
- [ ] Validar fotografias, textos e depoimentos — Falta a Graciete: fotografias e depoimentos dela; Falta o Edmundo: textos ⏳
- [ ] Consolidar solicitações e aplicar ajustes aprovados — Falta o Will: aplicar os ajustes depois da homologação
- [ ] Obter aprovação final para publicação — Falta a Graciete/Edmundo: aprovar a versão final

### 5.2 — Deploy / Publicação

> **Estado do Git em 10/12/2026:** a `main` local contém o commit desta execução e está dois commits à frente de `origin/main` (`e67ae49`). O envio ao GitHub não foi feito e aguarda ordem do CEO. A branch `codex/velocity-cms-local` foi apagada (política main-only).

- [ ] Configurar DNS, SSL/HTTPS e ambiente de produção — Falta o Will: configurar depois da definição da hospedagem
- [ ] Ajustar base path/rotas somente se a hospedagem usar subpasta — Falta o Will: com domínio próprio na raiz `/`, a origem dinâmica já cobre canônicas, OG, sitemap e robots
- [ ] Revisar arquivos e links que não devem ficar públicos (ex.: Design System) — Falta o Will: decidir se `/design-system` fica acessível em produção (hoje com `noindex`). Decisão em 21/12: manter `noindex` e não publicar `/design-system` por enquanto
- [x] Executar build final de produção — Executado em 21/12: `bun run build` passou e `velocity-cms check` retornou sem problemas
- [ ] Realizar deploy da versão homologada — Falta o Will: fazer o deploy
- [ ] Testar todas as rotas públicas (8) no ambiente publicado — Falta o Will: testar
- [ ] Confirmar recebimento real dos formulários em produção — Falta o Will: confirmar (depende do deploy, não do domínio)
- [ ] Verificar SEO, robots, sitemap e compartilhamento social no ambiente publicado — Falta o Will: verificar
- [ ] Verificar HTTPS, redirecionamentos e links externos — Falta o Will: verificar

### 5.3 — Entrega e Lançamento
- [ ] Atualizar README e documentação para refletir a estrutura real do site — Falta o Will: o README local já descreve o ambiente e a origem dinâmica; falta a versão de entrega
- [ ] Revisar organização do repositório e registrar a versão entregue — Falta o Will: registrar na entrega
- [ ] Documentar domínio, hospedagem e serviço de formulários — Falta o Will: documentar
- [ ] Organizar backup e acessos de manutenção — Falta o Edmundo: organizar os acessos com a equipe
- [ ] Fornecer orientações de atualização de conteúdo e imagens — Falta o Edmundo: passar as orientações pra cliente
- [ ] Realizar lançamento oficial do site no endereço definitivo — Falta o Edmundo: conduzir o lançamento com a Graciete
- [ ] Acompanhar o funcionamento inicial e corrigir eventuais incidentes — Falta o Will: acompanhar
- [ ] Formalizar a entrega ao cliente — Falta o Edmundo: formalizar a entrega
- [ ] Registrar encerramento e aprovação do projeto — Falta o Edmundo: registrar o encerramento

**Entrega da Etapa 05:** site público no endereço definitivo, homologado, documentado e entregue.

---

## PENDÊNCIAS EXTERNAS (NÃO DEPENDEM DO CÓDIGO)

- [ ] Contratar auditoria externa de segurança do Velocity CMS (beta) antes de publicar dados reais — Externo.
- [ ] Decidir se o texto dourado sobre fundo claro é legível o bastante. A paleta já está aprovada, então a equipe deve confirmar se o dourado atual é aceitável ou escolher um tom mais escuro (o Lighthouse marcou acessibilidade 96).

---

## FORA DO SITE — FLYER DO CONGRESSO (pedido da reunião de 19/11)

- [ ] Definir a foto final do flyer — Falta a Graciete: enviar/definir a foto dela ⏳
- [ ] Montar o flyer com QR Code pro formulário de captura de leads — Falta o Will: montar o flyer e vincular o QR à URL pública do formulário depois do deploy

---

## PENDÊNCIAS CRÍTICAS PARA CONCLUIR O PROJETO

1. [x] **Criar as páginas individuais das três soluções e a página de Contato (`/contato`) + Política de Privacidade (`/privacidade`), com limpeza das 4 rotas legadas.**
2. [x] **Integrar painel/backend de leads nos formulários** — Velocity CMS registra envio, contato e oportunidade, com validação, anti-spam e feedback; validado localmente, falta publicar e confirmar em produção.
3. [x] **Corrigir a navegação mobile, menu dropdown de Soluções, estados ativos, sticky header e navegação cruzada entre serviços.**
4. [ ] **Validar provas de autoridade e novos depoimentos com foto/vídeo junto à cliente** (base atual com recomendações reais do LinkedIn) — Falta a Graciete e o Edmundo.
5. [x] **Padronizar a biografia, diferenciais, CTA `ADVISOR ESTRATÉGICO` e os números (`+30`, `2.000+`, `2`) em todo o site** (padronização aplicada; a verificação factual dos números segue pendente).
6. [ ] **Validar fotografias reais da Graciete** e substituir imagens de `fotos_graci_ia` assim que a cliente enviar o material — Falta a Graciete ⏳.
7. [x] **Corrigir o Footer, redes sociais, SEO (`noindex` no Design System, OG/Twitter, sitemap), acessibilidade e botões globais.**
8. [ ] **Homologar e publicar** — depende da validação de textos e materiais (Graciete/Edmundo), da decisão de hospedagem/domínio (externo), da confirmação dos formulários em produção (Will) e do flyer do congresso (Edmundo/Will/Graciete). Paleta mantida sem alterações conforme instrução de 02/12.

**Observação de auditoria:** as marcações foram conferidas no código local, no banco (somente leitura) e na prévia em 10/12/2026; não substituem aprovação de texto, homologação da cliente, auditoria externa de segurança/contraste nem teste no ambiente publicado. Itens implementados podem continuar pendentes de validação.

## Revisão textual e QA local — 10/12/2026

- [x] Registro dos 107 apontamentos em `.MD/AUDITORIA-TEXTUAL-2026-12-10.md`, com status por ID.
- [x] Correções seguras aplicadas no código e no Design System (14 IDs) e 32 alterações preparadas em rascunho no CMS (histórico; os rascunhos foram publicados em 10/12/2026); detalhes e evidências constam no relatório.
- [x] Nove rotas locais inspecionadas em 1440 × 900 e 390 × 844; menu de soluções e validação de campo obrigatório do Contato observados sem envio.
- [x] Overflow horizontal do Design System em 390 px corrigido (tabelas com rolagem interna e cabeçalho móvel); capturas em `.tmp-ds-390-fix*.png`.
- [x] Incompatibilidade do subtítulo richtext da Home resolvida e publish testado em cópia do banco; build e `velocity-cms check` sem erros (1 aviso de cache).
- [x] 33 correções de texto aplicadas e publicadas no CMS em 10/12/2026 (0 rascunhos restantes no banco local).
- [ ] Concluir a classificação e a validação dos 107 IDs — Falta o Edmundo (texto, fatos e negócio).
- [ ] Aplicar no código as correções restantes aprovadas na triagem dos 107 IDs (33 já foram aplicadas e publicadas no CMS em 10/12/2026) — Falta o Will.
- [ ] Validar e aprovar o conteúdo das 10 entradas já publicadas no CMS (a publicação de 10/12 foi autorizada pelo CEO) — Falta o Edmundo/Graciete.
- [ ] Concluir os testes de formulários com rede interceptada (sucesso, erro, carregamento e lentidão), sem enviar dados reais — Falta o Will: a falha de rede já foi testada no formulário de Contato em 10/12; faltam os demais cenários.

> Itens repetidos da primeira passagem foram consolidados nesta seção; o histórico permanece no relatório de auditoria e no `.MD/CHECKLIST-VELOCITY.md`.

## Cobertura de campos do editor inline da Home — 15/12/2026

- [x] Revisar os 10 modelos/seções existentes e associar os campos aplicáveis por `data-inline-field`; a cobertura ativa mostra 129 campos marcados, zero associações por texto e zero bloqueados.
- [x] Remover do modelo ativo `solutionSub1x4` e `solutionSub2x4`, campos legados sem elemento correspondente na Home. A primeira e a segunda solução renderizam três itens; a terceira renderiza quatro.
- [x] Preservar os diálogos especializados de imagem e opções de seleção; validar a edição de texto/rich text em lote, alteração de alt/imagem e rótulos das opções no clone autenticado, com salvamento, publicação, recarga e restauração.
- [x] Conferir identificadores HTML e marcações repetidas: nenhuma duplicidade observada na Home durante a validação.
- [x] Validar build de produção (`bun run build`) e `bunx velocity-cms check --json` sem achados; responsividade conferida em desktop e 375 px sem overflow horizontal.
- [x] Os campos `solutionSub1x4` e `solutionSub2x4` foram aposentados oficialmente no esquema isolado pelo Velocity. A leitura de `cms.schema.list` confirma `deletedAt` nos dois registros; os dados foram preservados e nenhuma exclusão direta foi feita.
- [x] Concluir o ciclo individual de salvamento/publicação dos sete campos URL da Home, com recarga, verificação do valor na entrada/revisão publicada e restauração do original no clone.
- [x] Testes feitos apenas no clone isolado `cms/backups/2026-12-15T00-23-25-310Z/runtime-validation`; banco e mídias de origem preservados e clone restaurado ao snapshot anterior. Sem push ou deploy.

## Evolução do editor inline PowerRH — 15/12/2026

- [x] Corrigir geração dos ícones SVG da barra: classes SVG passam por atributo SVG, evitando exceção ao abrir a interface.
- [x] Carregar CSS e JavaScript do editor somente após sessão administrativa válida e ação de iniciar; conferir que recursos do editor não carregam na navegação pública anônima (verificação anterior desta fase).
- [x] Validar no clone autenticado a abertura do editor, edição direta de texto, toolbar contextual de rich text, modo prévia sem publicação e retorno à edição. Campos permaneceram sem alteração neste ensaio visual.
- [x] Validar a barra e a página em desktop, tablet e viewport móvel; sem overflow horizontal medido. Capturas pós-correção salvas em browser-screenshots (desktop, tablet e mobile/rich text).
- [x] Concluir testes individuais dos sete campos de URL da Home pela interface: alteração fictícia, salvar, publicar, recarregar, verificar destino na página e valor sincronizado na entrada/revisão publicada do CMS; restaurar e publicar valores originais. Testes apenas no clone isolado.
- [x] bun run build, bunx velocity-cms check --json (sem achados) e git diff --check aprovados após o ajuste final.
- [x] Confirmar aposentadoria suportada dos dois campos legados no esquema do clone (campo `deletedAt` presente), com preservação dos dados e sem escrita direta no banco.
- [ ] A entrega desta fase não implementa toda a paridade com EndControl: sem histórico/restauração de revisões na barra, crop/reposicionamento, reordenação de seções, cobertura completa das páginas internas, edição de fundo, nem ciclo de imagem global concluído. Cabeçalho e rodapé já têm marcações estáveis e seus campos de texto/link foram testados no clone. Não foram adicionados controles que aparentem suportar funções ainda inexistentes.
- [ ] O projeto de referência EndControl foi analisado pelo código local, sem execução autenticada; não havia banco de teste isolado confirmado para iniciar essa aplicação. A captura de baseline antes da alteração não foi registrada. Esta documentação não equivale a auditoria formal de segurança, acessibilidade ou Core Web Vitals.
- [x] Preservados o banco/mídias originais, os arquivos já modificados e a arquitetura do Velocity. Sem push ou deploy.

## Continuação autônoma — cobertura global e verificação — 15/12/2026

- [x] Remover do modelo ativo os três campos de `site-footer` que o componente não renderiza (`aboutLabel`, `solutionsLabel`, `contactLabel`) e aposentá-los pelo método documentado `cms.schema.removeField` no clone. O painel confirma os sete campos ativos e lista os três aposentados com seus dados preservados.
- [x] Adicionar marcações estáveis do Velocity ao cabeçalho e rodapé globais; a prévia administrativa renderizada confirma `site-navigation` e `site-footer` com os valores de campos presentes no modelo.
- [x] Conferir duplicidade de IDs no DOM da Home em prévia autenticada: zero IDs repetidos. Marcas `data-cms-field` repetidas correspondem a cópias responsivas desktop/mobile e a chaves reutilizadas dentro de seções distintas; não são IDs duplicados. Campos da mesma seção mantêm o escopo do `data-cms-section`.
- [x] Criar snapshot de segurança do clone e mídias em `cms/backups/2026-12-15T1645-autonomy-before/`; não usar o banco nem as mídias de origem nos testes.
- [x] Build de produção repetido após as alterações: `bun run build` aprovado. `git diff --check` sem erros (avisos existentes de conversão LF/CRLF).
- [x] Comprovar na interface global alteração, salvar rascunho, publicar, recarregar e sincronizar com o painel para o rótulo Home e URL do CTA, copyright, demais textos/alt do cabeçalho, rótulo de privacidade e links sociais do rodapé; restaurar e publicar todos os valores originais.
- [x] Confirmar que os formulários de cabeçalho e rodapé oferecem `Save draft` e `Publish changes`; ambos foram usados nos ciclos de teste desta continuação.
- [ ] Não executar o app EndControl porque o único arquivo de ambiente encontrado pode apontar ao banco externo/produção; não há clone isolado confirmado. Nenhum valor de ambiente foi lido.
- [ ] Auditoria formal de segurança, Lighthouse/Core Web Vitals e acessibilidade completa permanecem fora da validação feita nesta continuação.

## Correção de renderização e teste global no clone — 15/12/2026

- [x] Corrigir falha de renderização pública causada pelos helpers do Velocity devolverem um objeto vazio congelado, que o Astro tentava alterar ao adicionar classes CSS escopadas. `src/lib/cmsMarks.ts` só chama as marcações em preview administrativo e devolve objeto novo no site público.
- [x] Rebuild e navegação autenticada/pública confirmam a Home carregando sem erro; os marcadores `site-navigation` e `site-footer` continuam presentes no preview da administração.
- [x] Testar rótulo da navegação e URL do CTA com valores temporários no CMS; salvar rascunho, publicar, recarregar a Home e confirmar atualização no DOM. Restaurar e republicar os valores originais. No CTA, desktop e celular mostraram o link temporário do clone durante o teste e o WhatsApp original após restauração.
- [x] Testar copyright do rodapé pela interface, publicar, recarregar e confirmar na rota pública; restaurar/publicar o texto original.
- [x] Abrir nove rotas públicas no clone (Home, Sobre, Contato, Privacidade, hub e três páginas de solução, Design System): todas renderizaram e nenhuma teve overflow horizontal no viewport desktop de 1440 px. Home também conferida em viewport móvel de 375 px sem overflow.
- [x] `bun run build`, `bunx velocity-cms check --json` (`findings: []`, `skipped: []`) e `git diff --check` aprovados após a correção.
- [x] Testes e alterações de conteúdo ficaram no clone isolado; os valores fictícios foram restaurados e publicados. Sem alteração no banco original, sem push e sem deploy.
- [x] Repetir `bun run build` e `bunx velocity-cms check --json` com a configuração apontada ao clone: build aprovado, `findings: []`, `skipped: []`; `git diff --check` sem erros.
- [ ] `bun audit` continua apontando três advisories moderados em `css-what@7.0.0`, dependência transitiva `Astro > SVGO > css-select`. A versão em uso exige `css-what ^7`; não apliquei override incompatível nem forcei atualização major. A correção depende de atualização compatível na cadeia.
- [ ] Auditoria formal da aplicação, Lighthouse/Core Web Vitals e avaliação completa de acessibilidade ainda não executados; não há evidência suficiente para marcá-los como concluídos.

## Cobertura adicional de campos globais — 15/12/2026

- [x] No clone, testar os campos textuais restantes do cabeçalho (Sobre, Soluções, Contato, CTA desktop/mobile, alt do logo, título do menu e texto “ver todas”): alteração fictícia, salvar rascunho, publicar, recarregar a Home e confirmar; restaurar e publicar os valores originais.
- [x] No clone, testar alt do logo do rodapé, rótulo de privacidade e URLs de Instagram, LinkedIn e WhatsApp: alterar, salvar rascunho, publicar, recarregar a Home e confirmar valores/links no DOM; restaurar e publicar originais.
- [x] Recarregar a Home após a restauração e confirmar os rótulos originais, links de navegação, CTA de WhatsApp, copyright, privacidade e três links sociais originais.
- [x] A seleção do favicon no campo de logo do rodapé foi desfeita com Undo antes de salvar/publicar; o campo voltou a “No image chosen”. Não foi alterada mídia nem publicada imagem temporária.
- [x] Após o Undo, o editor manteve temporariamente o rótulo `Unpublished changes`; confirmei no histórico que os valores originais eram a versão publicada e republiquei a entrada restaurada no clone. O editor voltou a `Published`, sem rascunho pendente.
- [ ] Permanecem sem ciclo individual os controles de imagem do cabeçalho/rodapé; o editor não oferece uma ação clara para limpar um valor publicado depois de selecionar imagem. A mídia da Home foi validada nas fases anteriores.
- [x] Checagem estrutural rápida das nove rotas: sem overflow desktop, imagens sem `alt` ou controles/links sem nome acessível; todas as nove agora têm um `<main>` e um H1. O Design System recebeu apenas correção semântica: wrapper `<main>` e demonstração visual de H1 convertida para `<div>` sem mudar estilos. Em viewport móvel de 375 px, Design System sem overflow. Esta checagem não substitui axe/WCAG ou navegação assistiva.

## Revisão visual Impeccable (crítica e ajustes) — 21/12/2026

- [x] Auditoria Impeccable (detector) em src: 4 ocorrências de barra lateral colorida em caixas arredondadas (ServicoDiferencial, ServicoDores, ServicoEditorialStory, SobreSplitStory). Substituídas por borda completa em tom dourado suave ou efeito de hover sem faixa lateral. Cores da paleta aprovada mantidas.
- [x] un run build aprovado após os ajustes.
- [ ] Pendente: o texto justificado em vários blocos (ex.: global.css, SobreProposta, ServicoFaq) pode gerar espaçamentos irregulares. Não alterado nesta rodada por ser decisão visual do site inteiro; a equipe deve decidir.
## Página Sobre no design da Home — 31/12/2026

- [x] Refeita no design system 3: fundadora com mosaico, números, a PowerRH, trajetória em linha do tempo, missão/visão/valores em cards, tríade e chamada final. Textos e fotos editáveis no painel.
- [x] Galeria antiga removida; depoimentos seguem só na Home.
- [x] Testada de 320 a 1920 px, sem rolagem lateral; build aprovado.
- [ ] Site já configurado: copiar o banco e rodar `npm run nova-sobre` com o site ligado.
