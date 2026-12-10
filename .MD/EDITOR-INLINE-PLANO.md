# Plano do editor inline

**Data:** 10/12/2026 · **Branch:** `main` (linha única de trabalho) · **Deploy:** não
**Base:** protótipo local do editor inline do site PowerRH + Velocity CMS beta.34
**Documento dono:** `.MD/EDITOR-VISUAL.md` (plano detalhado aqui; estado e limitações lá)

## 1. Contexto e escopo

O objetivo é editar a página no próprio lugar, com segurança: abrir só para quem tem sessão, editar os campos que o modelo declara, guardar rascunho, conferir o que muda e publicar somente com intenção.

- Não muda a paleta aprovada (decisão de 02/12/2026), os termos oficiais (Advisor / Advisory / Advisor Estratégico) nem versões.
- O editor completo continua sendo o `/admin` do Velocity. O inline é a experiência rápida de ajuste no lugar.
- Nada aqui autoriza deploy, publicação ou alteração de banco. O banco real e os 10 rascunhos existentes ficam preservados.
- Referências de mercado: `idedigitalbr/loja-comercial-do-norte` (editor React da vitrine, composição de página) e `idedigitalbr/site-end-controll` (marcações na página, controles contextuais, versões de campo no servidor). As duas foram clonadas em `C:\Users\willi\AppData\Local\Temp\opencode\refs\`, fora do repositório, e lidas localmente.

**Documentação consultada:** `node_modules/@velocity-astro/cms-astro/agents/cms.md`, tipos em `node_modules/@velocity-astro/cms-core/dist`, `cms-admin/dist/page-bridge/preview-bridge.d.ts` e as rotas em `cms-api/dist/api.js` (beta.34 instalado).

## 2. Estado atual do protótipo (10/12/2026)

Arquivos centrais: `public/velocity-inline-editor.js`, `public/velocity-inline-launcher.js`, `src/editor/toolbar-app.js`, `src/layouts/Layout.astro`, `src/pages/index.astro`, `src/components/blocks.ts`, `src/lib/sectionInstances.ts`, `src/components/editor/EditableContent.astro`, `src/components/home/S1Hero.astro`, `src/components/home/S10CtaBanner.astro`.

**O que já funciona**

- O atalho aparece só com sessão (`/api/cms/session`), pela barra do Astro em desenvolvimento e pelo launcher flutuante no build.
- Carrega a entrada por `/api/cms/entries/:id`, edita texto simples com `contenteditable`, faz upload de imagem por `/api/cms/images` em dois pontos da Home, salva rascunho por `PATCH` com `expectedRevision` e publica por `/api/cms/entries/:id/publish`.
- A barra avisa “Rascunho existente carregado”, “Alterações não salvas”, “Rascunho salvo” e “Publicado”.
- O salvamento, a recarga, a publicação e a persistência de mídia foram validados em cópia temporária do banco (ver `.MD/CHECKLIST.md`, seção “Retomada do editor inline”).

**O que limita hoje**

- Só conecta `field.type === 'text'` e imagem com `data-inline-image-field`; richtext, URL, link, select, listas e alt ficam de fora.
- A correspondência é por texto exato (`matchText`): falha com texto duplicado, fragmentado, com markup interno ou vindo de fallback do componente.
- `data-inline-values` despeja o JSON inteiro de cada seção no HTML, para todo visitante, mesmo sem sessão.
- Publicar publica o rascunho inteiro da página, inclusive alterações anteriores de outras sessões.
- Conflito de revisão (409) só vira um alerta; não há presença, diff, backup local nem desfazer.

## 2.1 Estado da implementação P0 (10/12/2026)

Trabalho em `main`, sem deploy, sem publicação e sem escrita no banco. `bun run build` passa; `bunx velocity-cms check` = 0 erros, 1 aviso preexistente (route rule de cache). Testado em harness local no navegador com API simulada; o banco real não foi tocado.

| Fase | Estado | Feito | Falta |
|---|---|---|---|
| P0-A | Parcial | `data-inline-values` removido de `index.astro`; marcas explícitas (`data-inline-field`, `data-inline-alt`) em `EditableContent.astro`; resolução por marca com reserva por texto declarada; painel de cobertura | Extrair o wrapper compartilhado e marcar `S1Hero`, `S10CtaBanner` e demais seções (arquivos fora desta frente) |
| P0-B | Feito no editor | `expectedRevision` sempre; painel de 409 com diff, autor, cópia local, recarregar ou continuar; presença a cada 12 s; publicação bloqueada com revisão velha; backup local; diff antes de publicar; “Publicar também alterações anteriores” quando já havia rascunho | Teste de ponta a ponta com duas abas no banco real (não feito para não escrever) |
| P0-C | Parcial | Tipos `text`, `email`, `phone`, `richtext`, `image`, alt pareado, `url`, `link` de endereço, `select` e caminhos de lista; relatório de cobertura | Marcas nos componentes restantes; `select` não troca a variante visual sozinho |
| P0-D | Parcial | Toolbar de negrito, itálico, sublinhado, tachado e link conforme `formats`; conversão DOM ↔ `RichText`; validação com `richTextSchema` oficial (bundle sob demanda) e reserva local; conteúdo não mapeado fica bloqueado | Botão “Abrir no painel” para conteúdo bloqueado |

**Bloqueado por API (continua):** revisão/publicação/merge por campo, presença por campo, crop/focal point e alt na mídia, conversão HTML → RichText no servidor. O editor usa o que o beta.34 oferece (entrada inteira, `expectedRevision`, presença por entrada, histórico/revert).

**Não feito por escopo de arquivos:** marcas em `S1Hero`, `S10CtaBanner`, demais seções da Home e o wrapper compartilhado de seções em `[...slug].astro`; esses arquivos não pertencem a esta frente.

## 3. Tabela de lacunas

L = `loja-comercial-do-norte` (editor da vitrine em React) · E = `site-end-controll` (inline editor na página)

| Capacidade | O que a referência faz | O que temos hoje | Decisão |
|---|---|---|---|
| Marcação de campo no DOM | L marca widgets por id; E hidrata `data-ec-*` por campo (texto, imagem, link, fundo, lista) a partir do HTML da rota | Correspondência por texto + `data-inline-values` + `fieldMark` parcial em 3 componentes | **Adaptar:** marcas explícitas `data-inline-field="<caminho>"` geradas pelo componente; remover `data-inline-values` |
| Modelo de campos editáveis | E monta `EditablePageField[]` (chave, caminho, tipo, valor, seletor) e normaliza patches no servidor | `section.data` inteiro em memória; nenhum mapa de campos | **Adaptar:** derivar o mapa do modelo do bloco (`cms/model.mjs`) + índice de listas; guardar patches por caminho |
| Cobertura de tipos | E edita texto, rich text, imagem, link, fundo, indicadores, logos, cards, navegação | Só texto simples e 2 imagens | **Adaptar:** text, richtext, image, url, link, select e itens de lista; declarar exceções |
| Texto formatado (rich text) | L tem painel de propriedades; E tem popover de texto e `contenteditable` próprio | Richtext não editável (subtítulo da Home e `copy` do bloco reutilizável) | **Adaptar:** toolbar sobre o documento RichText validado; se a conversão não fechar, abrir no editor nativo |
| Rascunho local e no servidor | L e E guardam diff em `localStorage`, mostram banner de rascunho e descartam | `entry.data` só em memória; nada local | **Adaptar:** backup local por entrada, banner, descartar e reconciliar com o servidor |
| Revisão, presença e conflito | L tem checkpoints e restaura no editor para conferir; E tem modal de revisões e restaura direto no ar | 409 vira alerta; sem presença, histórico ou merge | **Adaptar:** presença via API, histórico/revert por entrada (sempre no rascunho), painel de conflito e cópia local |
| Publicação intencional | L publica a composição inteira com estado salvo; E publica patches permitidos por rota | Confirma e publica o rascunho inteiro, inclusive o que já existia | **Adaptar:** diff antes de publicar, ação separada para “publicar alterações anteriores”, bloqueio sem revisão |
| Imagens e biblioteca de mídia | L tem modal grande (upload, biblioteca, busca, preview); E tem upload/biblioteca/alt | `input[type=file]` + `POST /images` em 2 campos | **Adaptar:** modal com `GET/POST /images`, miniatura, busca, limite de tamanho e troca de referência |
| Alt e enquadramento | E edita alt no modal e reposiciona imagem; L tem overlay de imagem | Alt é campo de texto separado e não conectado; sem enquadramento | **Adaptar:** alt como campo de conteúdo; enquadramento por `select` nomeado. **Precisa API/plugin** para crop/focal point real |
| Ícones, botões e fundos | L expõe props livres (cor, tamanho, estilo); E edita ícones e fundos por campo | Botões/URLs não conectados; ícones e fundos fixos no componente | **Adaptar:** editar texto/URL e oferecer “looks” nomeados (`select`), nunca cor livre |
| Desfazer/refazer | L e E mantêm pilha de histórico (E: 40 passos) com Ctrl+Z/Y | Não existe | **Adaptar:** pilha local de patches com coalescência de digitação |
| Seções, slides e listas | L move/duplica/oculta/exclui/insere seções e edita slides e listas; E edita cards e listas | Nada; a ponte nativa do `/admin` já move/copia/remove/insere seção no preview | **Adaptar:** mover/duplicar/excluir seção e editar listas; slides exigem campo `list` no modelo |
| Navegação e partes do site | E edita menu, rodapé e textos globais | Só `partMark` no preview do `/admin`; o inline não alcança header/footer | **Não se aplica agora:** o editor nativo cobre; reavaliar depois |
| Acessibilidade e responsivo | L e E têm barra, modais com foco, atalhos e seletor desktop/tablet/mobile | Barra simples; sem foco gerenciado, atalhos ou viewport | **Adaptar:** foco, teclado, `aria-live`, alvos de 44 px, viewport e movimento reduzido |

## 4. Fases

### P0 — bloqueante (sem isso o editor não é seguro para uso real)

#### P0-A · Marcas explícitas e fim do `data-inline-values`

**Arquivos:** `src/pages/index.astro`, `src/components/home/S1Hero.astro`, `src/components/home/S10CtaBanner.astro`, `src/components/editor/EditableContent.astro`, `public/velocity-inline-editor.js`, `src/layouts/Layout.astro`.

**Mudanças concretas**
- Remover `data-inline-values={JSON.stringify(section.data)}` de `index.astro` e não repetir em nenhuma rota. O wrapper mantém só o id da seção (`data-inline-section={section.id}`), que não é sensível, além do `sectionMark` (que já só emite atributos no preview do editor).
- Marcar cada elemento editável com `data-inline-field="<caminho>"`, usando a mesma sintaxe do `fieldMark` (`title`, `items.0.text`, `photoAlt`).
- Manter `fieldMark(...)` nos componentes para a prévia do `/admin`; a marca `data-inline-field` é a equivalente fora do preview.
- No editor, resolver o elemento pela marca; a busca por texto deixa de ser caminho normal. Se uma marca faltar, registrar “campo não mapeado” em vez de ignorar em silêncio.
- Inicializar o controle com o valor efetivamente exibido quando a entrada não tiver o campo, para que o primeiro clique não apague o texto (sem gravar no `entry.data` antes da edição).
- Extrair o wrapper de seções para um componente compartilhado e usá-lo também em `[...slug].astro` e nas rotas explícitas, para o editor não ficar preso à Home (a generalização completa fica na P2-C).

**Critério de aceite**
- `data-inline-values` não aparece em HTML público nem em preview.
- Todos os campos de `home-hero`, `home-cta` e `editor-content` declarados em `cms/model.mjs` têm marca ou exceção documentada.
- Texto duplicado (mesmo CTA em duas seções) é editado de forma independente.
- Campo ausente na entrada, mas exibido por fallback, abre com o texto visível.
- `bun run build` e `bunx velocity-cms check` passam.

**Riscos:** muitas marcas espalhadas por componentes; divergência entre chave do modelo e marca. Mitigação: teste de cobertura que compara as chaves do modelo com as marcas renderizadas.

#### P0-B · Conflito de revisão, presença e publicação intencional

**Arquivos:** `public/velocity-inline-editor.js` (ou novo bundle `src/editor/inline-editor.ts`), `src/layouts/Layout.astro`.

**Mudanças concretas**
- Manter `entry.revision`; no `PATCH` enviar sempre `expectedRevision`.
- Em 409: não descartar o que foi digitado. Mostrar painel com “recarregar e perder locais”, “guardar cópia local”, “comparar” e o autor que salvou desde a revisão.
- Consultar `POST /api/cms/entries/:id/presence` a cada 10–15 s com a revisão atual; exibir quem mais está na página; desabilitar publicar quando a revisão estiver velha.
- Backup local (`localStorage`/`sessionStorage`) por entrada e por revisão, com banner “rascunho local” e ação de descartar.
- Antes de publicar, calcular o diff entre `entry.data` e `entry.published.data` (e o diff local). Mostrar contagem e lista de campos.
- Se já existia rascunho ao abrir, o botão principal é “Salvar rascunho”; publicar exige uma ação explícita “Publicar também alterações anteriores” com o diff aberto. Nunca publicar rascunho preexistente por um clique de rotina.
- Depois de publicar, atualizar `entry` e a barra com revisão publicada e “sem diferenças pendentes”.

**Critério de aceite**
- Duas abas: a segunda salva depois da primeira e recebe conflito claro, sem perder o texto local.
- Presença mostra a outra pessoa em até dois ciclos; publicar fica bloqueado com revisão velha.
- Abrir entrada com rascunho existente e tentar publicar sem alterações exige confirmação que lista as alterações anteriores.
- Nenhuma publicação usa revisão obsoleta.

**Riscos:** o merge é por entrada inteira; o usuário pode achar o fluxo burocrático. Mitigação: cópia clara e diff legível, não um alerta técnico.

#### P0-C · Cobertura de campos

**Arquivos:** editor + `src/components/home/S1Hero.astro`, `S10CtaBanner.astro` e demais seções da Home que entrarem no escopo; `cms/model.mjs` só para reconciliar campos exibidos sem campo no modelo.

**Mudanças concretas**
- Conectar por tipo: `text`, `richtext`, `image`, `url`, `link`, `select` e itens de `list` (caminho `lista.índice.campo`).
- Editar separadamente texto do botão, destino do botão, texto alternativo e imagem.
- Reconciliar o que é exibido mas não existe no modelo (ex.: mini-badges do hero, ícones fixos): ou vira campo, ou é declarado “não editável” com motivo.
- Relatório de cobertura visível ao entrar em edição.

**Critério de aceite**
- Todo campo da Home está editável inline ou listado como exceção justificada.
- Botão: texto e URL independentes; imagem: arquivo e alt independentes.
- Nenhum campo é pulado em silêncio.

**Riscos:** o modelo tem dezenas de campos; alguns componentes misturam fallback e prop. Mitigação: fazer seção por seção, começando por hero, CTA e bloco reutilizável.

#### P0-D · Toolbar rich text

**Arquivos:** novo `src/editor/rich-text.ts`, bundle do editor, `package.json` (se `@velocity-astro/cms-core` virar dependência direta) e os componentes com richtext (`S1Hero.astro`, `EditableContent.astro`).

**Mudanças concretas**
- Ler o valor armazenado (documento `RichText`) da entrada, não o HTML público.
- Editar em `contenteditable` e converter a seleção/DOM de volta para `RichText`.
- Toolbar com o que o campo permite (`formats` do modelo): negrito, itálico, sublinhado, tachado e link; títulos/seleção/cor/tamanho só se o campo declarar.
- Validar o documento com `richTextSchema` do `cms-core` da mesma versão antes de salvar; se falhar, não salvar e oferecer “Abrir no painel”.
- Conteúdo que o mapeador não representa (tabela, imagem, embed, callout) abre no editor nativo em vez de ser corrompido.

**Critério de aceite**
- Editar o subtítulo da Home e o `copy` do bloco reutilizável, recarregar e ver a mesma formatação.
- `PATCH` aceito com o documento gerado; nenhum HTML cru é salvo como texto.
- Falha de conversão preserva o documento original.

**Riscos:** mapeamento DOM ↔ documento pode perder estrutura; peso do `cms-core`/`zod` no navegador. **A verificar:** empacotamento do `cms-core` no cliente e aceitação do documento gerado pelo `RichTextField`.

### P1 — essencial

#### P1-A · Desfazer/refazer

**Arquivos:** editor. **Mudanças:** pilha de snapshots de `entry.data` (ou patches), limite de 40, Ctrl+Z / Ctrl+Shift+Z, coalescência de digitação, marcação de “sujo” coerente com o servidor. **Aceite:** desfazer depois de salvar não finge que o servidor voltou; recarregar limpa a pilha (ou restaura do backup com banner). **Esforço:** P. **Riscos:** snapshots pesados em páginas grandes; limitar o histórico e coalescer digitação.

#### P1-B · Imagens e biblioteca de mídia

**Arquivos:** editor + componentes com imagem (hero, CTA, fundadora, diferenciais, soluções, blocos). **Mudanças:** modal com abas upload/biblioteca, busca, miniatura, dimensões, preview, troca de referência, remoção da referência (campo vazio) e alt no campo de conteúdo pareado; respeitar `upload.maxBytes` de `GET /images`; nunca apagar arquivo compartilhado da biblioteca. **Aceite:** trocar imagem da Home pelo modal, com alt, salvando rascunho sem recarregar a página. **Esforço:** M. **Riscos:** arquivo compartilhado entre páginas e limite de upload; não apagar mídia e validar tipo/tamanho antes de enviar.

#### P1-C · Ícones, botões e fundos por “looks” nomeados

**Arquivos:** `cms/model.mjs`, componentes, editor. **Mudanças:** campos `select` com `choices`/`labels`/`swatches` para variantes de ícone, fundo e botão; o componente decide o que cada nome desenha; nenhum seletor de cor livre. **Aceite:** toda escolha tem regra visual; escolha desconhecida cai no padrão; paleta intacta. **Esforço:** M. **Riscos:** multiplicar campos sem uso; só criar variantes com regra visual real.

### P2 — desejável

#### P2-A · Seções, slides e listas

**Arquivos:** `cms/model.mjs`, componentes da Home, editor. **Mudanças:** mover/duplicar/excluir/inserir seção no `body` (PATCH da entrada inteira); editar listas (badges, checklist, credenciais); slides do hero viram campo `list` com imagem e alt. **Aceite:** reordenar seções persiste; adicionar/remover slide funciona; lista mantém índices estáveis. **Esforço:** G. **Riscos:** reordenação quebra âncoras e ids de `sectionInstances.ts`, e mudar o modelo exige migração de dados; testar em cópia do banco.

#### P2-B · Acessibilidade e polish

**Arquivos:** editor + CSS do `Layout.astro`. **Mudanças:** foco preso/retornado em modais, `aria-live` no status, atalhos documentados, alvos de 44 px, contraste do painel, viewport desktop/tablet/mobile, modo preview e `prefers-reduced-motion`. **Aceite:** fluxo só com teclado; leitor de tela anuncia salvar/erro; 390 px sem overflow. **Esforço:** M. **Riscos:** o editor inline competir com o editor nativo; manter curto e sem duplicar a paleta.

#### P2-C · Generalizar para as demais rotas

**Arquivos:** componente compartilhado de seções, `src/pages/[...slug].astro`, rotas explícitas (`sobre`, `contato`, `privacidade`, `servicos`), `Layout.astro`. **Mudanças:** usar o mesmo wrapper com id de seção em todas as páginas que já chamam `sectionMark`; carregar o editor só quando houver entrada e sessão. **Aceite:** editar uma página que não é a Home sem duplicar script nem expor dados. **Esforço:** P. **Riscos:** páginas com blocos que ainda não têm marca; cobrir por etapa com o relatório de cobertura.

## 5. O que NÃO vale copiar das referências

| Não copiar | Por quê |
|---|---|
| Porta direta dos componentes React/Next (Elementor, inline editor) | O site é Astro e o editor é pequeno; o custo de manter 20 componentes React não se paga. Copiar comportamento, não código. |
| Edição de estilo livre (cor, tamanho, CSS arbitrário) | Contraria a regra do Velocity (“look é escolha nomeada”), a paleta aprovada e o `AGENTS.md`. |
| Patching de HTML por rota e guardar markup inteiro no banco (E) | Aqui a página já é dados estruturados em seções; reintroduzir markup como conteúdo desfaz o modelo do CMS. |
| Restaurar revisão direto no ar em 1 clique | Publicar é um passo separado e explícito; restaurar deve carregar no rascunho, mostrar diff e deixar a publicação para quem revisou (o `revert` do Velocity já só altera a versão de trabalho). |
| Rascunho só em `localStorage`, sem reconciliação | Divergência silenciosa entre abas e máquinas; o servidor é a fonte da verdade da revisão. |
| Acesso direto ao banco ou endpoint próprio de publish | O caminho é `/api/cms` com sessão, permissão e `expectedRevision`. |
| Modal de mídia com catálogo/demo embutido (L) | A biblioteca real vem do MediaStore do Velocity; demo não é conteúdo do site. |
| Identidade visual escura/azul das referências | O editor deve usar o Design System aprovado da PowerRH. |
| `contenteditable` no bloco inteiro sem validar o documento | Corrompe rich text; salvar precisa passar pelo schema do CMS. |
| Autosave que publica | Publicação exige intenção explícita. |

## 6. Esforço e ordem recomendada

| Fase | Esforço relativo | Depende de |
|---|---|---|
| P0-A marcas + remoção de valores | M | Nada |
| P0-B conflito/presença/publicação | M | Nada (API beta.34 já tem) |
| P0-C cobertura de campos | M | P0-A |
| P0-D toolbar rich text | G | P0-C; verificar `cms-core` no cliente |
| P1-A undo/redo | P | P0-A |
| P1-B mídia | M | P0-A |
| P1-C looks nomeados | M | Modelo + componente |
| P2-A seções/slides/listas | G | P0-A, modelo |
| P2-B acessibilidade/polish | M | P1 |
| P2-C generalizar rotas | P | P0-A |

P = pequeno · M = médio · G = grande.

**Ordem recomendada:** P0-A → P0-B → P0-C → P0-D → P1-A → P1-B → P1-C → P2-A → P2-C → P2-B.
Primeiro as marcas (fundação), depois a proteção contra perda/publicação acidental (independente e urgente), depois a cobertura, o rich text, o desfazer, a mídia e o restante.

## 7. Dependências, APIs confirmadas e “a verificar”

**Confirmado no beta.34 instalado**
- `GET/PATCH /api/cms/entries/:id` (PATCH exige `slug`, `data` e `expectedRevision`), `POST /entries/:id/publish` (exige `expectedRevision`), `GET /entries/:id/history`, `POST /entries/:id/revert`, `POST /entries/:id/presence`.
- `GET /api/cms/images`, `POST /api/cms/images` e `DELETE /api/cms/images/:name`; o `GET` informa se há upload e o tamanho máximo.
- `sectionMark`, `fieldMark`, `partMark` e `slotMark` só emitem atributos no preview do editor; `sectionMark` já publica `data-cms-values` no preview.
- A ponte nativa do preview (`cms-admin/dist/page-bridge/preview-bridge.js`) já cobre clique no campo, digitação de texto simples, barra de formatação, ferramentas de seção (mover, copiar, remover, adicionar), slots e links; ela edita o formulário do `/admin`, não salva sozinha.
- `RichTextField` valida com `richTextSchema`; o valor é um documento estruturado, não HTML.
- `SiteImage` tem nome, URL, dimensões, tamanho e miniatura; não tem alt, crop ou focal point.

**Precisa API ou plugin do Velocity (não existe hoje)**
- Revisão, publicação ou merge por campo (a API é por entrada inteira).
- Presença por campo (a presença é por entrada).
- Crop/focal point e alt gravados na mídia (hoje só cabem em campos de conteúdo ou plugin).
- Conversão HTML → RichText no servidor, caso o `cms-core` não possa rodar no navegador.

**A verificar antes de estimar de novo**
- Empacotar `@velocity-astro/cms-core` (e o `zod`) no bundle do navegador sem quebrar o build. **Verificado em 10/12:** build passa; o schema vira um chunk de ~95 KB carregado sob demanda, só quando o editor abre.
- O `RichTextField` aceitar exatamente o documento produzido pelo mapeador DOM → `RichText`. **Parcial:** validado no harness com o `richTextSchema` oficial; não foi salvo no banco real.
- O comportamento de `presence` com múltiplas abas e a resposta 409 do `PATCH` em detalhe suficiente para o painel de conflito. **Parcial:** o 409 foi tratado no harness; presença com duas abas reais ainda não foi testada.

---

## Estado final consolidado pelo orquestrador (10/12/2026)

**Código implementado no P0 (build aprovado, `velocity-cms check` 0 erros / 1 aviso de cache):**

- `data-inline-values` removido do HTML público; o editor carrega só o necessário pela ponte/API e o schema de rich text é baixado sob demanda.
- Campos marcados de forma explícita (`data-inline-field`): texto, URL, select, imagem e alt.
- Toolbar rich text para campos `richtext` (negrito, itálico e link), renderizando o HTML do CMS.
- Conflito de revisão tratado com `expectedRevision` e resposta 409: avisa, recarrega e não sobrescreve.
- Publicação intencional: não publica rascunhos preexistentes; publica só o que foi editado.
- Desfazer/refazer local, presença, toasts de erro/sucesso e aviso de backup.
- Arquivos alterados: `public/velocity-inline-editor.js` (+1808 linhas), `src/layouts/Layout.astro`, `src/pages/index.astro` e `src/components/editor/EditableContent.astro`.

**O que fica a verificar/validar:**

- Teste visual de ponta a ponta com sessão real no navegador (desktop e celular) pelo CEO/Will.
- Biblioteca de mídia avançada (enquadramento/focal point) e publicação por campo: bloqueados pela API atual (a API do Velocity é por entrada inteira).
- Ajustes finos de acessibilidade e textos da barra.
