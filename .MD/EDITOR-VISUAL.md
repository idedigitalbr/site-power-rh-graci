# Editor visual do Velocity

O Comercial do Norte usa um contexto React para montar a página, guardar a composição e manejar rascunhos e revisões. O End Control usa marcações na página, controles contextuais e guarda versões de campos no servidor. No Velocity, a prévia já conversa com o editor por uma ponte nativa. Mantemos o estado, permissões, mídia, rascunhos e publicação nessa ponte e no CMS. Os plugins da versão instalada não substituem a ponte ou a barra global.

Para reutilizar o padrão, registre os campos no modelo e o componente no mapa de blocos. Use `sectionMark` no contêiner. Na versão beta.34, a digitação inline de texto simples e formatado depende de o Velocity identificar o conteúdo exato sem `fieldMark` no próprio elemento. Use `fieldMark` para indicar mídia e links. Para formatação, use `richtext` e renderize o HTML produzido pelo CMS. A seção `editor-content` mostra essa composição. Aplique a definição do modelo para disponibilizá-la em **Add section**.

A primeira etapa conecta a abertura e a chamada final da Home, pausa a rotação da abertura na prévia e adiciona a seção reutilizável. Faltam controles contextuais para ícones, fundos e propriedades visuais, gerenciamento de slides, adaptação das coleções restantes e validação de ponta a ponta de mídia, formatação e versões.

## Estado em 10/12/2026

- Linha de trabalho: `main`. Nenhum deploy ou publicação nesta frente.
- O protótipo abre pela barra do Astro em desenvolvimento ou pelo launcher flutuante no build, só com sessão. Edita por marcas explícitas (texto, rich text, imagem, alt, url, link de endereço e select), guarda rascunho com revisão esperada, trata conflito, mostra presença, mantém backup local, tem desfazer/refazer e publica só com intenção explícita.
- Salvamento, recarga, publicação e persistência de mídia foram validados em cópia temporária do banco; nada foi publicado no banco real.
- O `/admin` do Velocity continua sendo a experiência completa: a ponte de preview já cobre clique no campo, digitação de texto simples, barra de formatação, ferramentas de seção, slots e links.

## Entrega P0 do editor inline (10/12/2026)

Implementado em `main`, sem deploy, sem publicação e sem escrita no banco. `bun run build` passa; `bunx velocity-cms check` = 0 erros, 1 aviso preexistente (route rule de cache).

- **Sem `data-inline-values`:** `src/pages/index.astro` não despeja mais o JSON das seções no HTML público; a entrada é lida da API pelo editor.
- **Marcas explícitas:** `data-inline-field="<caminho>"` (e `data-inline-alt` para o alt pareado) em `src/components/editor/EditableContent.astro`; o editor resolve por marca e só usa correspondência por texto como reserva declarada.
- **Tipos cobertos:** texto (`text`, `email`, `phone`), richtext, imagem, alt, url, link de endereço, select e caminhos de lista (`lista.0.campo`). O botão **Cobertura** lista editáveis, conectados por texto, bloqueados e não mapeados.
- **Rich text:** toolbar com negrito, itálico, sublinhado, tachado e link conforme `formats`; HTML do CMS convertido de/para documento `RichText`; validação pelo `richTextSchema` oficial do `cms-core` (carregado sob demanda no navegador) com validação local de reserva. Conteúdo fora do subconjunto fica bloqueado, não é corrompido.
- **Conflito e presença:** `expectedRevision` em todo `PATCH`; 409 abre painel com mensagem, autor (quando a presença sabe), diff, download de cópia local, recarregar/descartar ou continuar editando; presença a cada 12 s e publicação desabilitada com revisão velha.
- **Backup local:** cópia por entrada/revisão em `localStorage`, com banner para restaurar ou descartar.
- **Publicação intencional:** diff antes de publicar; se já havia rascunho ao abrir, o botão vira “Publicar também alterações anteriores”; nunca publica por clique de rotina.
- **Desfazer/refazer:** pilha local de 40 passos com Ctrl+Z / Ctrl+Shift+Z e coalescência de digitação.
- **Acessibilidade:** barra `role="toolbar"`, status `aria-live`, diálogos com foco preso e Escape, alvos de 44 px na barra e `prefers-reduced-motion`.
- **Testes:** harness local no navegador com API simulada (texto em duas seções com texto duplicado, rich text, schema oficial, url, alt, salvar, 409, publicar, desfazer/refazer e backup). Nada foi executado contra o banco real para não escrever nele.

## Lacunas principais (restantes)

- **Marcas nas seções da Home:** `S1Hero`, `S10CtaBanner` e demais componentes não fazem parte dos arquivos desta frente; hoje o editor cai na reserva por texto ali, e o relatório de cobertura mostra cada campo.
- **Abrir no painel:** rich text bloqueado só aparece no relatório; falta o botão que abre `/admin/content/pages/<id>`.
- **Select:** grava o valor e o rótulo visível, mas a variante visual depende do componente.
- **Mídia:** biblioteca, busca, crop/focal point e alt na mídia continuam P1.
- **Rich text:** o mapeador cobre parágrafos, títulos, listas, citação, negrito, itálico, sublinhado, tachado, sobrescrito/subscrito, código e link; tabela, imagem, embed, callout, botão e cor abrem no painel nativo.

## Limitações do Velocity beta.34 que condicionam o plano

- `sectionMark`, `fieldMark` e `partMark` só emitem atributos no preview do editor; fora dele é preciso uma marca própria, não sensível.
- A ponte nativa do preview edita o formulário do `/admin`; ela não salva sozinha.
- A API é por entrada inteira: o `PATCH` exige `slug`, `data` e `expectedRevision`; publicar exige `expectedRevision`; não existe revisão ou publicação por campo.
- Histórico e revert existem por entrada (`/history`, `/revert`), e presença por entrada (`/presence`).
- O campo de imagem guarda só o nome na biblioteca: alt é campo de conteúdo, e crop/focal point exigiria plugin.
- Rich text é documento estruturado validado por `richTextSchema`; HTML cru não é interpretado.
- Upload depende do MediaStore e do limite informado por `GET /images`.
- As páginas são SSR e cacheadas sob a tag `cms`: nada de dado de rascunho ou de usuário no HTML cacheado.

## Plano

O plano detalhado (lacunas, fases P0/P1/P2, arquivos, critérios de aceite, riscos, esforço e o que não copiar das referências) está em [EDITOR-INLINE-PLANO.md](EDITOR-INLINE-PLANO.md). Resumo: **P0** = marcas explícitas e fim do `data-inline-values`, cobertura de campos, toolbar rich text, conflito/presença e publicação intencional; **P1** = mídia/alt/enquadramento, looks nomeados e desfazer/refazer; **P2** = seções/slides/listas, generalização das rotas e acessibilidade.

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
