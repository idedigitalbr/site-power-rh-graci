# Orquestração — PowerRH (10/12/2026)

**Papéis:** CEO = usuário. CTO/orquestrador = esta conversa. Agentes = donos de um documento cada.
**Regra:** agente não publica, não faz deploy e não escreve no banco sem ordem do CEO. Toda entrega é revisada pelo orquestrador antes de virar “feito”.

**Decisões do CEO (10/12):** commit único; merge da branch na `main` e daqui em diante só `main`; publicação dos rascunhos seguros após a triagem, mantendo os de negócio em rascunho.

## Plano de integração Git (main-only)

- `main` e `codex/velocity-cms-local` apontam hoje para o mesmo commit `e67ae49`; todo o trabalho está sem commit.
- Sequência: agentes terminam → revisão → remover `.tmp-*` → `git add -A` → conferir que `.env`, `cms/data.db`, `cms/media` e `cms/backups` ficaram fora → commit único → `git checkout main` → `git merge --ff-only codex/velocity-cms-local` → apagar a branch local → permanecer na `main`.
- Sem push e sem deploy sem ordem do CEO. `origin/main` continua em `e67ae49` até autorização.


## Glossário rápido (para o CEO)

- **Rascunho:** a versão de trabalho de uma página no CMS. Só o editor vê; o visitante não.
- **Publicado:** a versão que o site mostra. Publicar = promover o rascunho a publicado **no banco local**.
- **Publicar não é deploy:** não vai para a internet, não mexe no GitHub Pages e não altera o site online. É reversível por backup e histórico de revisões.

**Atualizado:** 10/12/2026 11:00

## Placar

| Indicador | Valor |
|---|---|
| Documentos com agente dedicado | 4/4 |
| Entregas concluídas | 4/4 na primeira onda; nova onda: CHECKLIST-VELOCITY (101/107) e CHECKLIST geral (214/294) refeitos |
| Pendências por dono (CHECKLIST geral) | Will 27 · Edmundo 18 · Graciete 9 · Edmundo+Graciete 22 · externo 4 |
| Agentes de apoio | 2 (higiene do CRM: concluída) |
| Itens verificados nesta sessão | 6 (schema/publish, overflow 390/360, formulário, build/check, publicação dos 10 rascunhos, 33 correções de texto) |
| Bloqueios de decisão | 0 (CEO autorizou publicar os seguros após a triagem) |
| Decisões externas | 3 (contraste da paleta, auditoria de segurança, hospedagem/domínio) |

## Board de agentes

| # | Agente | Documento | Entrega | Status | Próximo passo |
|---|---|---|---|---|---|
| 1 | Auditoria | `.MD/AUDITORIA-TEXTUAL-2026-12-10.md` | Triagem dos 107 IDs + status no próprio doc + `.MD/AUDITORIA-TRIAGEM.md` | Em execução | Categorizar A–F e separar o que é seguro, editorial e cliente |
| 2 | Editor | `.MD/EDITOR-VISUAL.md` | Comparação com as 2 referências + plano P0/P1 + atualização do doc | **Entregue** (P0 implementado, build aprovado) | Validar visualmente com sessão real |
| 3 | Checklist Velocity | `.MD/CHECKLIST-VELOCITY.md` | Reconciliação item a item com evidência | **Entregue** (11 itens abertos) | Revisar a entrega e atualizar build/decisões do CEO |
| 4 | Checklist geral | `.MD/CHECKLIST.md` | Status real + responsáveis + próximos 5 passos | Em execução | Reorganizar pendências por Will/Edmundo/Graciete/externo |
| 5 | Higiene de dados | CRM local | Remover contato “test”, 1 oportunidade e 1 envio | Em execução | Backup → apagar via API → conferir contagens |

## Feito e verificado nesta sessão (não depende de agente)

- **Publish da Home destravado:** o schema salvo já está `richtext`; o `RichTextField` converte texto antigo. Publish testado em cópia do banco (r75→r76), sem tocar no banco real.
- **Overflow do Design System:** corrigido em `src/pages/design-system.astro`; tabelas rolam dentro do painel, cabeçalho móvel ajustado, grid de 320 px sem estouro. Medições 390/390 e 360/360; desktop sem regressão.
- **Formulário de Contato com rede interceptada:** endpoint abortado via CDP; erro exibido com `role="alert"`, botão reabilitado e campos preservados.
- **Build/check:** `bun run build` = `Complete!`; `velocity-cms check` = 0 erros, 1 aviso de cache (preexistente).
- **Backup:** `cms/backups/2026-12-10T13-50-30-909Z`.

## Pendências macro

| Prioridade | Pendência | Depende de |
|---|---|---|
| P0 | Publicar os 10 rascunhos (39 campos editoriais) | **Feito em 10/12**: 10 entradas publicadas no banco local, 0 rascunhos restantes; backup `2026-12-10T14-21-10-688Z` |
| P0 | Aplicar as 19 correções seguras (categoria B) da triagem | Orquestrador (sem depender de terceiros) |
| P0 | Revisão ID a ID da auditoria (107 itens) | Agente 1 + confirmação de Edmundo/Graciete |
| P1 | Editor inline: toolbar rich text, conflito de revisão, mídia, undo/redo, `data-inline-values` | Plano do Agente 2 + APIs do Velocity |
| P1 | Commitar o trabalho na branch `codex/velocity-cms-local` | Decisão do CEO |
| P2 | Contraste da paleta (mantido por decisão) | Auditoria externa/acessibilidade |
| P2 | Auditoria externa de segurança | Contratação |
| P2 | Hospedagem/domínio definitivos | Decisão externa |

## Fila de novos agentes (criar quando o CEO aprovar)

1. **Publicação assistida** — backup, publish dos 10, verificação das 8 rotas, rollback documentado. Só após aprovação.
2. **Editor P0** — implementar o plano do Agente 2 em blocos, com testes.
3. **Segurança** — headers, rate limit, uploads, exposição de `data-inline-values`, dependências.
4. **SEO/conteúdo** — metadados, sitemap e textos finais após validação de Edmundo.

## Protocolo de atualização

- O board é atualizado a cada entrega de agente e a cada bloqueio/desbloqueio.
- O CEO recebe um resumo curto: o que avançou, o que falta, o que precisa de decisão.
- Nenhum agente começa uma nova onda sem o board refletir a mudança.
