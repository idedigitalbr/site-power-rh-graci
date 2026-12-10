# Orquestração — PowerRH (10/12/2026)

**Papéis:** CEO = usuário. CTO/orquestrador = esta conversa. Agentes = donos de um documento cada.
**Regra:** agente não publica, não faz deploy e não escreve no banco sem ordem do CEO. Toda entrega é revisada pelo orquestrador antes de virar “feito”.

**Decisões do CEO (10/12):** commit único; merge da branch na `main` e daqui em diante só `main`; publicação dos rascunhos seguros após a triagem, mantendo os de negócio em rascunho.

## Plano de integração Git (main-only)

- A branch de trabalho é apenas `main`. No início desta execução, o HEAD local era `793b246` e `origin/main` era `e67ae49`; a branch `codex/velocity-cms-local` já tinha sido removida.
- Sequência nesta linha: revisão do diff → garantir ausência de `.tmp-*` e arquivos privados → commit direto em `main`.
- Sem push e sem deploy sem ordem do CEO; o commit local não altera o GitHub Pages.


## Glossário rápido (para o CEO)

- **Rascunho:** a versão de trabalho de uma página no CMS. Só o editor vê; o visitante não.
- **Publicado:** a versão que o site mostra. Publicar = promover o rascunho a publicado **no banco local**.
- **Publicar não é deploy:** não vai para a internet, não mexe no GitHub Pages e não altera o site online. É reversível por backup e histórico de revisões.

**Atualizado:** 10/12/2026 15:30

**Estado final desta execução:** `main` contém o commit local desta execução, dois commits à frente de `origin/main` (`e67ae49`). Sem push, deploy ou publicação externa. O editor inline foi ampliado para as oito rotas CMS; o build concluiu, `velocity-cms check` reportou 0 erros e 1 aviso de cache. O teste de revisão foi feito com dois clientes da API local (200/409) e os dados originais foram restaurados. Ver o quadro abaixo e `.MD/CHECKLIST-VELOCITY.md`.

## Placar

| Indicador | Valor |
|---|---|
| Documentos com agente dedicado | 4/4 |
| Entregas concluídas | 4/4 na primeira onda; editor inline e checklists atualizados nesta retomada |
| Pendências por dono (CHECKLIST geral) | Will 27 · Edmundo 18 · Graciete 9 · Edmundo+Graciete 22 · externo 4 |
| Agentes de apoio | 2 (higiene do CRM: concluída) |
| Itens verificados nesta sessão | 8 (marcas e rotas CMS, render desktop/mobile, cobertura HTML, conflito 409/restauração, build, check, backup e privacidade no Git) |
| Bloqueios de decisão | 0 (CEO autorizou publicar os seguros após a triagem) |
| Decisões externas | 3 (contraste da paleta, auditoria de segurança, hospedagem/domínio) |

## Board de agentes

| # | Agente | Documento | Entrega | Status | Próximo passo |
|---|---|---|---|---|---|
| 1 | Auditoria | `.MD/AUDITORIA-TRIAGEM.md` + `.MD/RESPOSTAS-TEXTO.md` | Triagem dos 107 IDs e perguntas por responsável | **Entregue; aguardando respostas** | Edmundo/Graciete preencherem e validarem as 26 respostas pendentes |
| 2 | Editor | `.MD/EDITOR-VISUAL.md` | Plano e atualização do editor inline P0 | **Implementado em código** | Will validar a barra/toolbar com sessão CMS real; API beta limita P1 |
| 3 | Checklist Velocity | `.MD/CHECKLIST-VELOCITY.md` | Reconciliação com evidência local | **Atualizado** | Validar visual autenticado e aguardar decisões do CEO |
| 4 | Checklist geral | `.MD/CHECKLIST.md` | Estado e responsáveis | **Atualizado** | Edmundo/Graciete revisarem conteúdo; Will concluir sessão visual |
| 5 | Higiene de dados | CRM local | Remover dados fictícios do teste | **Concluída em 10/12** | Sem ação pendente |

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
| P0 | Aplicar as 19 correções seguras (categoria B) da triagem | **Feito** com backup e publicação local em 10/12 |
| P0 | Revisão ID a ID da auditoria (107 itens) | Agente 1 + confirmação de Edmundo/Graciete |
| P1 | Editor inline: marcas, conflito 409, cobertura, rich text, mídia, undo/redo | Marcas, cobertura, undo/redo e conflito implementados; validação visual de sessão real pendente; recursos de mídia avançada aguardam API |
| P1 | Commit local na `main` | **Feito** nesta execução; sem push |
| P2 | Contraste da paleta (mantido por decisão) | Auditoria externa/acessibilidade |
| P2 | Auditoria externa de segurança | Contratação |
| P2 | Hospedagem/domínio definitivos | Decisão externa |

## Fila de novos agentes (criar quando o CEO aprovar)

1. **Publicação assistida** — backup, publish dos 10, verificação das 8 rotas, rollback documentado. Só após aprovação.
2. **Editor P0** — implementar o plano do Agente 2 em blocos, com testes.
3. **Segurança** — headers, rate limit, uploads, exposição de `data-inline-values`, dependências.
4. **SEO/conteúdo** — metadados, sitemap e textos finais após validação de Edmundo.

## Atualização de execução — editor inline (10/12/2026)

- Marcas explícitas nos campos da Home (17) e wrappers com ID de seção nas oito rotas CMS; o layout carrega editor e ID da entrada somente nessas rotas.
- O relatório de cobertura expõe “Abrir no painel” para rich text que o editor inline não preserva.
- Teste local do conflito por revisão: gravação da aba A lógica recebeu 200; a gravação com revisão antiga da aba B recebeu 409; dados originais restaurados. A verificação final mostrou `index` publicado e sem conteúdo divergente.
- Validação visual de desktop (1440×900) e celular (390×844): 10 seções e 17 marcas na Home; zero `data-inline-values` e zero overflow horizontal. O navegador não tinha sessão CMS, então barra, toolbar e foco do editor autenticado seguem pendentes de validação por Will.
- Bloqueios pela API beta.34: publicação/revisão/merge e presença por campo, crop/focal point e alt na biblioteca de mídia.
- `.MD/RESPOSTAS-TEXTO.md` registra 26 IDs pendentes e 0 respostas recebidas. Nada textual foi alterado nesta execução.
- Próximo passo: Will validar a interface autenticada; push e deploy aguardam ordem explícita do CEO.

## Protocolo de atualização

- O board é atualizado a cada entrega de agente e a cada bloqueio/desbloqueio.
- O CEO recebe um resumo curto: o que avançou, o que falta, o que precisa de decisão.
- Nenhum agente começa uma nova onda sem o board refletir a mudança.
