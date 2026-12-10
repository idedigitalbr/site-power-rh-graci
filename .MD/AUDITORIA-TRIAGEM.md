# Triagem da auditoria textual — 10/12/2026

**Fonte:** `.MD/AUDITORIA-TEXTUAL-2026-12-10.md` (107 IDs).  
**Cruzamentos:** `.MD/CHECKLIST.md`, `.MD/CHECKLIST-VELOCITY.md`, `AGENTS.md`, diff rascunho × publicado (`bun .tmp-diff.mjs`), leitura somente-leitura do banco `cms/data.db` e busca no código.  
**Estado:** 107 apontamentos triados. **10 entradas têm rascunhos preparados e NÃO publicados.** Nada foi publicado, alterado no banco ou editado no site. O teste de publicação citado é o que já está registrado no `CHECKLIST` (cópia temporária do banco).

> Critério de evidência: só recebe **A** o ID com prova textual no diff, no CMS publicado ou no código. A coluna de status da auditoria original foi tratada como hipótese, não como prova. Quando ela dizia “corrigido na fonte” mas o CMS ainda tinha o texto antigo, o ID ficou em **B** (correção pendente no CMS).

## 1. Resumo executivo

| Categoria | Significado | IDs |
|---|---|---:|
| **A** | Já resolvido: rascunho CMS, código/Design System ou CMS publicado | **49** |
| **B** | Correção segura pendente (ortografia, concordância, capitalização, clareza) | **19** |
| **C** | Decisão editorial (tom, metodologia, posicionamento) — Edmundo | **14** |
| **D** | Confirmação factual, comercial, jurídica ou de credencial — Graciete/Edmundo | **20** |
| **E** | Conflito com o padrão do projeto (AGENTS/checklist) — não aplicar | **3** |
| **F** | Não é texto ou é técnico/teste | **2** |
| **Total** | | **107** |

**Composição dos 49 itens A:** 29 estão em rascunho CMS não publicado; 16 estão resolvidos no código/Design System; 4 já estão no CMS publicado (IDs 10, 11, 97 e 105).

**Leitura rápida:**

- **Home desbloqueada (10/12/2026, evidencia do orquestrador):** a definicao salva de `home-hero.subtitle` ja e `richtext` e o publish da Home foi testado com sucesso numa COPIA do banco (r75 -> r76), sem `publish_problem`. Falta apenas a aprovacao para publicar no banco real; os IDs 03 e 15 seguem como decisao editorial (C).
- **34 IDs dependem de decisão externa** (14 C + 20 D). Não são trabalho de código.
- **20 IDs são B** e podem ser aplicados sem reunião, desde que a publicação dos rascunhos seja feita com cuidado.
- **3 propostas da auditoria não devem ser aplicadas** (01, 04 e 22): conflitam com o CTA oficial `ADVISOR ESTRATÉGICO` e com a notação aprovada `+30 / 2.000+ / 2`.
- **A auditoria foi otimista em 5 pontos:** 48, 49, 55, 40 e 54 foram corrigidos apenas no fallback (`src/data/servicosOficiais.ts`), mas os campos correspondentes do CMS (`detalhes-pessoas`, `detalhes-processos`) continuam com o texto antigo e o CMS sobrepõe o fallback. Por isso ficaram em B.

## 2. Tabela dos 107 IDs

### 2.1 — IDs 01 a 36

| ID | Local | Problema (uma linha) | Cat. | Ação recomendada / evidência |
|---|---|---|---|---|
| 01 | S1 CTA e WhatsApp | CTA usa cargo; mensagem trata Advisor como serviço | **E** | Manter `ADVISOR ESTRATÉGICO` (AGENTS). Se Edmundo quiser, revisar só a mensagem do WhatsApp, sem trocar o rótulo. |
| 02 | S1 chapéu | Descritor omite “organizacional” | **C** | Edmundo: adotar `ADVISORY DE NEGÓCIOS E DHO` ou manter `DESENVOLVIMENTO HUMANO`? |
| 04 | S2 métricas | Notação `+30` versus `30+` | **E** | Manter `+30`, `2.000+` e `2`; o padrão do checklist já está aprovado. Não adotar `30+`. |
| 05 | S2 métricas | Sigla M&A não explicada | **B** | CMS `home-diagnostico.metricLabel3`: `operações de M&A na trajetória` → `operações de fusões e aquisições (M&A) na trajetória`. Conferir quebra de linha. Fallback já corrigido. |
| 06 | S2 formulário | Validação dizia “e-mail corporativo”, mas não valida domínio | **A** | Código: `src/components/home/S2Metrics.astro:321` já diz “Por favor, informe um e-mail válido.” |
| 07 | S2 formulário | Pergunta pouco específica | **A** | Rascunho `index` → `body[1].data.helpPlaceholder`. |
| 08 | S3 título | Serviço tratado como pessoa | **A** | Rascunho `index` → `body[2].data.title`. |
| 09 | S3 card 4 | Relação pouco clara | **A** | Rascunho `index` → `body[2].data.card4`. |
| 10 | S4 pilar 2 | Nome curto divergia do detalhado | **A** | CMS publicado: `index` → `body[3].data.solutionSub2x2` já traz “Desenvolvimento de lideranças e líderes de líderes”. |
| 11 | S4 pilar 3 | Abreviações imprecisas | **A** | CMS publicado: `index` → `body[3].data.solutionSub3x1..3x4` já traz os nomes completos. |
| 12 | S5 diagnóstico | Paralelismo | **A** | Rascunho `index` → `body[4].data.stepDesc1`. |
| 13 | S5 implementação | Redundância | **A** | Rascunho `index` → `body[4].data.stepDesc3`. |
| 14 | S6 cargo | Cargo extenso e divergente | **D** | Graciete/Edmundo: manter o título aprovado em 19/11 (`Advisor especialista em estratégia de negócios e pessoas`) ou trocar? Não aplicar a proposta da auditoria sem essa resposta. |
| 15 | S6 bio | Repetição e notação | **C** | Edmundo: revisar a bio; fallback já alterado, CMS bloqueado; depende do ID 14. |
| 16 | S7 chapéu | Marca incorreta e frase incompleta | **A** | Rascunho `index` → `body[6].data.eyebrow`. |
| 17 | S7 título | Redundância | **A** | Rascunho `index` → `body[6].data.title`. |
| 18 | S7 atuação | Fluidez | **A** | Rascunho `index` → `body[6].data.itemDesc3`. |
| 19 | S8 título | Repetição | **A** | Rascunho em 6 entradas: `index` body[7], `sobre` body[5], `servicos` body[2] e as 3 páginas de serviço body[5]. |
| 20 | S9 público | “Empresas de dono” informal | **C** | Edmundo: trocar por “negócios liderados por seus proprietários”? |
| 21 | S9 título | Repetição “Dúvidas frequentes / Perguntas frequentes” | **A** | Rascunho `index` → `body[8].data.title` virou “Conheça melhor nossa forma de atuação”. |
| 22 | S10 CTA global | Cargo em botão de contato | **E** | Manter `ADVISOR ESTRATÉGICO` (AGENTS). A proposta `SOLICITAR REUNIÃO...` não se aplica. |
| 23 | Hero selo | Falta de artigo | **B** | CMS `sobre-hero.badge4Line2`: `EM TODO BRASIL` → `EM TODO O BRASIL`. Confirmar abrangência no ID 35. |
| 24 | Proposta | Descritor repetido no 1º parágrafo | **C** | Edmundo: manter uma apresentação completa e eliminar a repetição imediata. |
| 25 | Proposta | Alternância de voz | **C** | Edmundo: escolher 1ª pessoa plural ou 3ª pessoa consistente em toda a página. |
| 26 | Proposta | Equipara públicos distintos | **A** | Rascunho `sobre` → `body[1].data.paragraph3`. |
| 27 | Trajetória | `+30 anos` na prosa | **B** | CMS `sobre-historia.paragraph1`: `Ao longo de +30 anos` → `Ao longo de mais de 30 anos` (só prosa; indicadores seguem `+30`). |
| 28 | Trajetória | Gestão direta de 2.000 não comprovada | **D** | Graciete: “gerindo diretamente 2.000” é literal? Se não, usar “estruturas que abrangiam mais de 2.000 colaboradores”. |
| 29 | Trajetória | “Condução” de 2 M&A | **D** | Graciete: as 2 operações foram conduzidas por ela? Ajustar “condução” só com confirmação. |
| 30 | Trajetória | Paralelismo no fecho | **C** | Edmundo: reescrever preservando “perenidade”, que é valor aprovado; não trocar por “continuidade” sem decisão. |
| 31 | Credenciais | Mentoria a conselhos não confirmada | **D** | Graciete: mentoria a conselhos familiares faz parte do escopo? Se não, usar “fundadores, herdeiros e sucessores”. |
| 32 | Citação | Garantia absoluta e autoria | **D** | Graciete: autoria da frase e aprovação da versão sem garantia absoluta. |
| 33 | Valores | `+30 anos` | **B** | CMS `sobre-fundamentos.highlight3x3`: `+30 anos` → `mais de 30 anos`. |
| 34 | Visão | “Impacto comprovado” | **D** | Graciete/Edmundo: há indicador que comprove? Se não, usar “foco em resultados mensuráveis”. |
| 35 | Visão | Brasil versus Região Norte | **D** | Edmundo/Graciete: a abrangência é Brasil ou Região Norte? Não escolher sem confirmação. |
| 36 | SEO | Falta vírgula em “Pessoas Liderança e Performance” | **A** | Código: títulos e metadados de `src/data/servicosOficiais.ts` já usam “Pessoas, Liderança e Performance”. |

### 2.2 — IDs 37 a 72

| ID | Local | Problema (uma linha) | Cat. | Ação recomendada / evidência |
|---|---|---|---|---|
| 37 | Hero do hub | Objetivo pouco explícito | **C** | Edmundo: reescrever o lead; preservar “pensamento sistêmico” se for posicionamento aprovado. |
| 38 | Botão | `3` em vez de `três` | **A** | Rascunho `servicos` → `body[0].data.exploreText`. |
| 39 | Pilar 2 | Fluidez de “líderes de líderes” | **C** | Edmundo: adotar “formação de líderes de líderes” em todas as ocorrências? |
| 40 | Pilar 3 | Capitalização de “Pessoas” | **B** | Falta `detalhes-processos.title2`: `...processos de Pessoas` → `...processos de pessoas`. `index` e `servicos` já estão em rascunho. |
| 41 | Pilar 3 | “Sistemas de gestão” pode sugerir software | **D** | Graciete/Edmundo: “sistemas de gestão de pessoas” inclui software? Se não, usar “estruturação de sistemas de gestão de pessoas”. |
| 42 | Cenários PG03 | “Transição familiar em construção” ambíguo | **A** | Rascunho `servico-advisory` → `scenarioTitle3` virou “Sucessão familiar em preparação”. |
| 43 | Cenários PG03 | “Sócios, família e gestão executiva” impreciso | **B** | CMS `servico-advisory.scenarioDesc3`: `Sócios, família e gestão executiva...` → `Sócios, familiares e gestores precisam esclarecer seus papéis e preparar os sucessores.` |
| 44 | Cultura PG03 | Sujeito implícito | **B** | CMS `detalhes-advisory.desc3`: usar “...traduzindo valores... Nas empresas familiares, esse trabalho contribui para preservar o legado e transformar hábitos...”. |
| 45 | Cargo PG03 | Divergência de cargo | **D** | Graciete/Edmundo: depende do ID 14. Não harmonizar por conta própria. |
| 46 | Cenários PG04 | “Potenciais e funções desalinhados” abstrato | **A** | Rascunho `servico-pessoas` → `scenarioTitle2` virou “Perfis profissionais e funções desalinhados”. |
| 47 | Cenários PG04 | “Avaliação que não vira desenvolvimento” informal | **A** | Rascunho `servico-pessoas` → `scenarioTitle3` virou “Avaliação sem impacto no desenvolvimento”. |
| 48 | Engenharia PG04 | Jargão “assessment” sem explicação | **B** | CMS `detalhes-pessoas.desc1`: `Assessment e análise de perfis...` → `Avaliação de perfis comportamentais (assessment), identificação de pontos fortes e análise da compatibilidade...`. Fallback já corrigido; CMS não. |
| 49 | Entregáveis PG04 | “Assessment e perfis” pouco claro | **B** | CMS `detalhes-pessoas.delivery1x1`: → `Avaliação de perfis comportamentais (assessment)`. Fallback já corrigido; CMS não. |
| 50 | Formação PG04 | “Quem assume a primeira gestão” | **B** | CMS `detalhes-pessoas.desc2`: → `Programas e mentorias para novos gestores e executivos.` |
| 51 | Performance PG04 | Paralelismo e capitalização | **B** | CMS `detalhes-pessoas.desc3`: → `...na construção e no acompanhamento de planos de desenvolvimento individual (PDIs).` |
| 52 | Cargo PG04 | Divergência de cargo | **D** | Graciete/Edmundo: depende do ID 14. |
| 53 | Hero PG05 | Frase extensa | **B** | CMS `servico-processos.heroLead`: dividir em duas frases, como na proposta da auditoria. |
| 54 | Hero e serviços PG05 | Capitalização de “Pessoas” | **B** | Mesmo campo do ID 40: `detalhes-processos.title2`. Home, hub e fallback já corrigidos; falta a página de detalhe. |
| 55 | Design PG05 | “Relações e interfaces” é jargão | **B** | CMS `detalhes-processos.delivery1x3`: → `Integração e relacionamento entre áreas`. Fallback já corrigido; CMS não. |
| 56 | Mapeamento PG05 | Escopo potencialmente restrito a RH | **D** | Graciete: o escopo é RH ou processos de gestão em geral? Se amplo, trocar “de pessoas”. |
| 57 | RH estratégico PG05 | Frase extensa | **B** | CMS `detalhes-processos.desc4`: dividir em duas frases, como na proposta. |
| 58 | Cargo PG05 | Divergência de cargo | **D** | Graciete/Edmundo: depende do ID 14. |
| 59 | Autoridade | Experiência atribuída à PowerRH | **C** | Edmundo: atribuir a experiência à fundadora (“reúne a experiência de mais de 30 anos de sua fundadora”). |
| 60 | Métrica | “2 Grandes operações de M&A” | **D** | Graciete: foram 2 operações? Qual foi o papel dela? Não extrapolar responsabilidades. |
| 61 | Métrica | GPTW “sob sua liderança” | **D** | Graciete: as 2 certificações foram sob liderança direta dela? Ajustar o referente. |
| 62 | Métrica | `100%` e NDA | **D** | Graciete/Edmundo: há NDA em 100% dos projetos? Se não, remover o percentual e mencionar sigilo sem acordo formal. |
| 63 | Método | Etapas divergentes entre Home e Serviços | **C** | Edmundo: é a mesma metodologia? Se sim, unificar os quatro nomes; se não, manter e explicar a diferença. |
| 64 | Navegação | “Conheça outras frentes” inclui a própria solução | **B** | Código `src/components/servicos/ServicosNavSelector.astro:28`: → `Explore nossas frentes de atuação:`. |
| 65 | Recomendações | Pode confundir colegas com clientes de cada serviço | **C** | Edmundo: como rotular as recomendações sem sugerir contratação do serviço? Manter a fonte LinkedIn. |
| 66 | Citações | Frase repetida e autoria não demonstrada | **D** | Graciete: a frase é dela? Se não, usar como texto institucional sem assinatura. |
| 67 | Título formulário | Capitalização | **A** | Rascunho `contato` → `body[1].data.title` virou “Solicite uma reunião de diagnóstico”. |
| 68 | Nome | “Proprietário / Diretor” restringe público | **A** | Rascunho `contato` → `body[1].data.labelName` virou “Nome completo do responsável”. |
| 69 | E-mail | Capitalização e regex corporativa | **C** | Rascunho `contato` → `body[1].data.labelEmail` já virou “E-mail corporativo”; **decidir** se “corporativo” é requisito. Se mantiver, não prometer validação de domínio (não implementada). |
| 70 | Telefone | “WhatsApp Direto” extenso | **A** | Rascunho `contato` → `body[1].data.labelPhone` virou “Telefone ou WhatsApp”. |
| 71 | Empresa | Capitalização | **A** | Rascunho `contato` → `body[1].data.labelCompany` virou “Nome da empresa”. |
| 72 | Colaboradores | Capitalização | **A** | Rascunho `contato` → `body[1].data.labelCollaborators` virou “Número de colaboradores”. |

### 2.3 — IDs 73 a 107

| ID | Local | Problema (uma linha) | Cat. | Ação recomendada / evidência |
|---|---|---|---|---|
| 73 | Faixas | Sobreposição no número 100 | **A** | Rascunho `contato` → `body[1].data.collaboratorOption3` virou “De 101 a 500”. |
| 74 | Seleção | “Porte” não é só número de colaboradores | **A** | Rascunho `contato` → `body[1].data.collaboratorsPlaceholder` virou “Selecione a faixa de colaboradores”. Código também ajustado. |
| 75 | Desafio | “Média liderança” pouco natural | **A** | Rascunho `contato` → `challengeOption2` e `index` → `helpOption2` viraram “Desenvolver lideranças intermediárias”. |
| 76 | Desafio | Paralelismo | **A** | Rascunho `contato` → `challengeOption5` e `index` → `helpOption5` viraram “...os processos ou o modelo...”. |
| 77 | Consentimento | Texto jurídico pouco natural | **D** | Edmundo/jurídico: validar “Concordo com o tratamento dos meus dados para que a PowerRH possa responder à minha solicitação...”. |
| 78 | Confidencialidade | Atribuição exclusiva à pessoa | **A** | Rascunho `contato` → `body[1].data.privacyDescription` virou “...tratadas pela PowerRH com ética, discrição e confidencialidade.” |
| 79 | Canais | Falta preposição e artigo | **A** | Rascunho `contato` → `body[1].data.channelsTitle` virou “Canais oficiais da PowerRH”. |
| 80 | Link privacidade | “Ler Política” telegráfico | **A** | Código: `src/components/contato/ContatoFormulario.astro:166` já diz “Ler a Política de Privacidade →”. |
| 81 | Feedback Home/Contato | Mensagem não comprova recebimento; fluxo precisa de teste | **F** | Testar o fluxo interceptado. O CMS já recebe o POST antes de abrir o WhatsApp; o texto atual descreve a etapa final, mas precisa ser validado antes de mudar. |
| 82 | Introdução | Voz inconsistente | **A** | Rascunho `privacidade` → `body[0].data.lead` virou “...em seus canais digitais...”. |
| 83 | Sigilo | Promessa absoluta | **D** | Edmundo/jurídico: validar a redação com as hipóteses legais de compartilhamento. |
| 84 | Dados | “Porte (faixa de colaboradores)” impreciso | **A** | Rascunho `privacidade` → `body[0].data.sectionText2` virou “número de colaboradores (faixa informada)”. |
| 85 | Finalidade | “Junto à Advisor” e “equipe PowerRH” | **D** | Graciete/Edmundo: existe equipe PowerRH a mencionar? Ajustar a preposição e confirmar. |
| 86 | Armazenamento | Descrição do fluxo pode não corresponder | **D** | Will/Edmundo: confirmar onde os dados ficam e como são encaminhados antes de editar afirmação legal. |
| 87 | Retorno | “Voltar para a Home” | **A** | Rascunho `privacidade` → `body[0].data.backText` virou “Voltar à página inicial”. |
| 88 | Menu desktop/mobile | “Home” em vez de “Início” | **C** | Edmundo/Will: adotar “Início” no menu? É escolha de navegação, não erro. |
| 89 | Menu/rodapé | “Sobre” versus “Sobre Nós” | **B** | CMS `site-footer.aboutLabel`: `Sobre Nós` → `Sobre` (igual ao menu). |
| 90 | Menu/rodapé | “Soluções” versus “Nossas Soluções” | **B** | CMS `site-footer.solutionsLabel`: `Nossas Soluções` → `Soluções`. |
| 91 | CTA desktop/mobile | Caixa alta versus title case | **B** | Unificar o texto-fonte “Entrar em contato” e deixar a caixa por CSS; ajustar `site-navigation.cta` e `ctaMobile`. |
| 92 | Rodapé acessibilidade | Rótulo do Instagram apontava para perfil profissional | **A** | Código: `src/components/common/Footer.astro:48` já diz “Instagram de Graciete Corrêa”. |
| 93 | DS Seção 08 | Depoimento fictício “Mariana Lopes” | **A** | Código: nome fictício ausente; DS e Home usam recomendações reais do LinkedIn (Walter Garcia). |
| 94 | DS Seção 08 | Depoimento fictício “Roberto Almeida” | **A** | Código: nome fictício ausente; substituído por recomendação real (Robson Lodi). |
| 95 | DS Seção 08 | Depoimento fictício “Carla Mendes” | **A** | Código: nome fictício ausente; substituído por recomendação real (Gilbert Hernández). |
| 96 | DS Seções 02/05/06/09 | Portfólio antigo | **A** | Código: DS já usa os três pilares atuais; nomes antigos não aparecem. |
| 97 | DS Seções 04/05 | “Diagnóstico gratuito” | **A** | CMS publicado: Home `body[1].data.buttonText` = “SOLICITAR DIAGNÓSTICO →”; DS linha 1447 idem. Nenhuma ocorrência de “gratuito”. |
| 98 | DS Seção 05 | “Seus dados estão seguros” | **A** | Código: DS linha 1455 usa “Tratamos suas informações com confidencialidade. Consulte nossa Política de Privacidade.” **Atenção:** a Home publicada ainda tem “Seus dados estão seguros conosco.” — revisão jurídica em D. |
| 99 | DS Seção 06 | Números de demonstração | **A** | Código: indicadores do DS marcados como “dado demonstrativo” (linhas 1047, 1485, 1495, 1505). |
| 100 | DS Seção 07 | “Badges numeradas” | **A** | Código: DS linha 1620 já diz “marcadores numerados”. |
| 101 | DS Seção 07 | “Garantimos a sustentação” | **A** | Código: DS linha 1647 já diz “Acompanhamos indicadores e ajustamos práticas para favorecer a sustentação dos resultados a longo prazo.” |
| 102 | DS Seção 08 | “Diagnóstico inicial gratuito” | **A** | Código: DS linhas 1746–1751 usam “Como funciona o diagnóstico inicial?” e resposta sem gratuidade. |
| 103 | DS Seção 08 | “100% personalizados” | **A** | Código: DS linha 1763 usa “Os projetos são personalizados conforme a realidade de cada organização.” |
| 104 | DS Seção 09 | Categoria antiga no CTA | **A** | Código: texto antigo ausente; DS linha 1793 usa a nova chamada. |
| 105 | DS Seção 09 | © 2024 | **A** | CMS `site-footer.copyright` e DS linha 1860 já usam © 2026. |
| 106 | DS Seção 09 | “Wireframe do Site / Termos de Uso” | **F** | Não são links públicos: “Wireframe” é título de seção do DS e “Termos de Uso” é um `span` no rodapé de demonstração. Não criar termos fictícios; o DS é `noindex`. |
| 107 | DS Seção 04 | “azul marinho” sem hífen | **A** | Código: DS linha 1206 já diz “azul-marinho”. |

## 3. Correções seguras que dá para aplicar já

Sem decisão de negócio. Ainda **não aplicadas**; a maioria está no CMS e depende da publicação dos rascunhos.

| ID | Onde | Antes → depois |
|---|---|---|
| 05 | CMS `home-diagnostico.metricLabel3` | `operações de M&A na trajetória` → `operações de fusões e aquisições (M&A) na trajetória` |
| 23 | CMS `sobre-hero.badge4Line2` | `EM TODO BRASIL` → `EM TODO O BRASIL` (se a abrangência continuar Brasil) |
| 40/54 | CMS `detalhes-processos.title2` | `Mapeamento e melhoria de processos de Pessoas` → `Mapeamento e melhoria de processos de pessoas` |
| 43 | CMS `servico-advisory.scenarioDesc3` | `Sócios, família e gestão executiva precisam esclarecer papéis...` → `Sócios, familiares e gestores precisam esclarecer seus papéis e preparar os sucessores.` |
| 44 | CMS `detalhes-advisory.desc3` | `...com tradução dos valores... Em empresas familiares, preserva o legado...` → `...traduzindo valores... Nas empresas familiares, esse trabalho contribui para preservar o legado...` |
| 48/49 | CMS `detalhes-pessoas.desc1` e `delivery1x1` | `Assessment e análise de perfis...` → `Avaliação de perfis comportamentais (assessment), identificação de pontos fortes...`; `Assessment e perfis` → `Avaliação de perfis comportamentais (assessment)` |
| 50/51 | CMS `detalhes-pessoas.desc2` e `desc3` | `para quem assume a primeira gestão` → `para novos gestores`; `na construção e acompanhamento de Planos...` → `na construção e no acompanhamento de planos...` |
| 53 | CMS `servico-processos.heroLead` | Frase única → `Organizamos cargos... fluxos de trabalho. Implantamos rotinas...` |
| 55 | CMS `detalhes-processos.delivery1x3` | `Relações e interfaces entre áreas` → `Integração e relacionamento entre áreas` |
| 57 | CMS `detalhes-processos.desc4` | Frase única → `...prioridades do negócio. O trabalho inclui o desenho do ciclo...` |
| 64 | `src/components/servicos/ServicosNavSelector.astro:28` | `Conheça outras frentes de atuação:` → `Explore nossas frentes de atuação:` |
| 89/90 | CMS `site-footer.aboutLabel` e `solutionsLabel` | `Sobre Nós` → `Sobre`; `Nossas Soluções` → `Soluções` |
| 91 | CMS `site-navigation.cta` e `ctaMobile` | Unificar “Entrar em contato” e deixar a caixa alta por CSS |
| 27/33 | CMS `sobre-historia.paragraph1` e `sobre-fundamentos.highlight3x3` | `+30 anos` → `mais de 30 anos` apenas na prosa |

## 4. Precisa de pergunta objetiva

### Para o Edmundo

1. **IDs 02/03/37:** o descritor oficial do topo é “Advisory de Negócios e DHO” ou “Advisory de Negócios e Desenvolvimento Humano e Organizacional”? “Pensamento sistêmico” continua obrigatório?
2. **IDs 24/25:** a página Sobre fala “A PowerRH atua...” e “Atuamos...”. Qual voz adotamos?
3. **ID 30:** posso trocar “perenidade” por “continuidade do negócio” ou mantenho a palavra, que é um valor aprovado?
4. **IDs 39/63:** “Desenvolvimento de lideranças e líderes de líderes” e as duas listas de método (Home × Serviços) são a mesma coisa? Unifico os nomes?
5. **IDs 41/56:** “sistemas de gestão de pessoas” inclui software? “Processos de pessoas” é RH ou gestão em geral?
6. **IDs 59/65:** como atribuir a experiência à fundadora e como rotular as recomendações sem sugerir contratação do serviço?
7. **IDs 01/04/22:** confirmo que o CTA `ADVISOR ESTRATÉGICO` e a notação `+30 / 2.000+ / 2` ficam como estão? (A auditoria propõe o contrário.)
8. **ID 69:** “E-mail corporativo” é requisito comercial? Se for, aceitamos que não há validação de domínio corporativo?
9. **IDs 77/83/85/86/98:** quem valida o texto jurídico? Existe equipe PowerRH? O fluxo armazena dados onde?
10. **ID 88:** menu “Home” ou “Início”?

### Para a Graciete

1. **IDs 14/45/52/58:** qual é o título oficial — “Advisor especialista em estratégia de negócios e pessoas” (pedido de 19/11) ou “Advisor comportamental e de negócios”?
2. **IDs 28/29/60:** os 2.000 profissionais eram gestão direta? As 2 operações de M&A foram conduzidas por você?
3. **ID 61:** as 2 certificações GPTW foram sob sua liderança direta?
4. **ID 62:** há NDA assinado em 100% dos projetos? Se não, retiro o “100%” e o “NDA”.
5. **ID 34:** “impacto comprovado” tem algum indicador que possamos citar?
6. **IDs 31/35:** mentoria a conselhos familiares faz parte do escopo? A atuação é Brasil ou Região Norte?
7. **IDs 32/66:** as duas frases são suas? Posso citá-las como fala pessoal?
8. **IDs 93/94/95:** as recomendações do LinkedIn estão autorizadas? Há depoimento novo em vídeo para incluir?

## 5. Riscos e armadilhas

- **CTA e notação oficial (01, 04, 22):** parecem simples, mas mexem no padrão do projeto. Não aplicar a proposta da auditoria; o CTA é `ADVISOR ESTRATÉGICO` e os indicadores são `+30`, `2.000+`, `2`.
- **Título da fundadora (14, 45, 52, 58):** o título atual foi pedido na reunião de 19/11 e está no checklist. “Harmonizar” com a proposta da auditoria pode desfazer uma decisão da cliente.
- **SEO e títulos (19, 36, 104):** mudar H1/título de seção e metadados afeta busca e compartilhamento. Publicar junto com a meta description e conferir a prévia.
- **Depoimentos (65, 93, 94, 95):** são pessoas reais e recomendações do LinkedIn. Não reescrever fala, não trocar autoria e não afirmar contratação sem prova.
- **Provas de autoridade (28, 29, 31, 34, 35, 60, 61, 62):** “2.000+”, “GPTW”, “M&A” e “100% NDA” são claims de alto risco reputacional e jurídico. Só publicar com confirmação.
- **Privacidade e sigilo (77, 83, 85, 86, 98):** há promessas absolutas e descrição de fluxo que podem não corresponder ao armazenamento real. A Home publicada ainda diz “Seus dados estão seguros conosco.”.
- **Abrangência (23, 35):** “todo o Brasil” versus “Região Norte” é fato comercial, não escolha de estilo.
- **E-mail corporativo (69):** o rótulo foi padronizado, mas não existe validação de domínio. Não prometer validação que o código não faz.
- **Mensagem de sucesso (81):** o CMS recebe o POST antes de abrir o WhatsApp; o texto atual pode estar correto, mas só o teste interceptado confirma. Não reescrever no escuro.
- **Design System (106):** “Termos de Uso” é um `span` de demonstração, não uma rota. Não criar página jurídica fictícia só para “consertar” o link.
- **Metodologia (63):** a diferença entre “Diagnóstico / Planejamento / Implementação / Evolução” e “Diagnóstico & Escuta / Desenho Sob Medida / Implantação Lado a Lado / Sustentação & Governança” pode ser resumo × detalhe. Unificar sem entender a metodologia apaga nuance comercial.
- **Publicação dos 10 rascunhos:** o rascunho é da entrada inteira. Publicar sem revisar pode levar junto alterações antigas não relacionadas à auditoria.

## 6. Método e limitações

- O diff foi gerado com `bun .tmp-diff.mjs` em 10/12/2026: **10 entradas** com `data <> published_data` (8 páginas + `servico-advisory` + `servico-pessoas`).
- O script mapeia campos com a definição do tipo `pages`; para `servico-advisory` e `servico-pessoas`, os campos aparecem como UUID. Os valores antes/depois foram conferidos na leitura do banco.
- Entradas não cobertas pelo diff (`detalhes-advisory`, `detalhes-pessoas`, `detalhes-processos`, `metodo-servicos`, `servico-processos`) foram lidas diretamente: **estão iguais entre rascunho e publicado**. Por isso os IDs 48, 49, 50, 51, 55, 57, 60, 61, 62, 43 e 44 não são A.
- O fallback `src/data/servicosOficiais.ts` foi corrigido em vários pontos, mas o CMS sobrepõe o fallback (`applyServiceContent` / `applyServiceModules`). Corrigir só a fonte não muda a página publicada.
- Nada foi publicado, nenhum formulário real foi enviado e nenhuma cor ou termo oficial foi alterado.

---

## Atualização do orquestrador (10/12/2026, banco local)

- **B: 19/19 corrigidos e publicados.** Todos os itens de correção segura foram aplicados no CMS com backup prévio.
- **C/D decididos pelo princípio do mínimo comprometimento** (o CEO autorizou e revisará depois):
  - Cargo mantido como o título já aprovado em 19/11; nada de cargo novo inventado.
  - Números e credenciais: removidas atribuições não confirmadas (“sob sua liderança”, “100% NDA”, “condução” → descrição neutra, “gerindo diretamente” → “estruturas que abrangiam”).
  - Menção geográfica removida (nem Brasil nem Região Norte).
  - Textos jurídicos da Privacidade reduzidos ao mínimo verificável.
- **Continuam pendentes de Edmundo/Graciete:** decisões de posicionamento, metodologia, autoria de citações, escopo do mapeamento, cargo oficial definitivo e aprovação final dos textos.
- **E (01, 04, 22):** mantidos de propósito (CTA oficial e numeração aprovada).
- **F (2):** técnicos/duplicados, sem ação de conteúdo.

## Atualização de execução — 10/12/2026

- As 19 correções seguras da categoria B e as decisões C/D autorizadas anteriormente constam acima; esta execução não alterou textos de negócio nem o banco CMS.
- Criado `.MD/RESPOSTAS-TEXTO.md` com perguntas e responsáveis: **26 IDs pendentes, 0 respondidos**. Os IDs 01, 04 e 22 permanecem preservados.
- O editor inline foi ampliado para as páginas CMS; nenhum apontamento editorial desta auditoria foi resolvido por inferência.
