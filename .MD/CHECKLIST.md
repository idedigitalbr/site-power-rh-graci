# CHECKLIST DE DESENVOLVIMENTO — SITE POWERRH | GRACIETE CORRÊA

**Padrão:** IDE Digital — 5 Etapas  
**Cliente:** Graciete Corrêa / PowerRH Consultoria  
**Projeto:** Website institucional e páginas de soluções  
**Tecnologia:** Astro 7 + Tailwind CSS 4  
**Repositório:** https://github.com/idedigitalbr/site-power-rh-graci  
**Prévia atual:** https://idedigitalbr.github.io/site-power-rh-graci/  
**Status:** No ar na prévia desde 27/11/2026 — aguardando validações, backend de leads e domínio oficial  
**Atualização:** 02/12/2026 — checklist da IDE atualizado com o estado real conferido no ar e com o responsável de cada pendência (`Falta o/a ...:`)
**Referências:** Minuta original da Graciete, estudo estratégico do Edmundo e auditoria técnica do repositório.

> **Critério das marcações**  
> `[x]` = atividade identificada como produzida/implementada; não significa aprovação final.  
> `[ ]` = atividade pendente, incompleta ou ainda não validada.  
> `N/A` = não se aplica ao escopo.  
> `⏳` no fim do item = só a Graciete resolve (só ela pode mandar/aprovar aquilo).  
> **Uma página só pode ser marcada como concluída quando todas as suas pendências estiverem resolvidas.**

## MAPA DE PÁGINAS — ESCOPO ATUAL

| Código | Página pública | Etapa | Situação |
|---|---|---|---|
| PG 01 | Home | 02 — Core | No ar (aguardando validações) |
| PG 02 | A PowerRH / Sobre | 02 — Core | No ar (aguardando validações) |
| PG 03 | Advisory de Negócios e Cultura | 03 — Complementar | No ar (aguardando validação de textos) |
| PG 04 | Pessoas, Liderança e Performance | 03 — Complementar | No ar (aguardando validação de textos) |
| PG 05 | Processos e Estrutura Organizacional | 03 — Complementar | No ar (aguardando validação de textos) |
| PG 06 | Contato / Diagnóstico Estratégico | 03 — Complementar | No ar (aguardando painel/backend) |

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
- [x] Configuração de prévia no GitHub Pages
- [x] Criação de rotina de build/deploy da prévia
- [ ] Confirmar ambiente de produção, domínio e responsáveis pela publicação — Falta o Edmundo: definir o domínio oficial e a hospedagem
- [ ] Definir o serviço/fluxo de recebimento dos formulários de diagnóstico (site estático) — Falta o Will: definir e ligar o serviço de recebimento

**Entrega da Etapa 01:** escopo e arquitetura de seis páginas validados, Design System alinhado, materiais-base aprovados e projeto tecnicamente preparado.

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
> **S2 A** = autoridade e números (validação: Graciete/Edmundo) · **S2 B** = formulário de diagnóstico (quem resolve é só o Will, não depende deles)
- [x] Estrutura visual dos indicadores
- [x] Interface do formulário de diagnóstico na Home com validação, máscara, anti-spam (honeypot + cooldown) e estados de erro/sucesso/loading
- [ ] Validar números, métricas e resultados mencionados (+30 anos, 2.000+ colaboradores, 2 M&A, 2 GPTW) — Falta a Graciete/Edmundo: validar os números
- [x] Revisar os campos para alinhar ao briefing
- [x] Preparar o formulário para envio formatado ao WhatsApp/e-mail e gancho `data-endpoint` (integração com backend/painel pendente)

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
- [x] Título da fundadora atualizado para **Advisor especialista em estratégia de negócios e pessoas** (pedido da reunião de 19/11, conferido no ar)
- [ ] Revisar a trajetória executiva e as qualificações com o material original — Falta a Graciete/Edmundo: aprovar a revisão da trajetória
- [ ] Substituir/validar imagem definitiva — Falta a Graciete: enviar a foto real definitiva ⏳
- [x] Confirmar o link de apresentação para PG 02 — Sobre

**S7 — Diferenciais PowerRH**
- [x] Estrutura visual dos diferenciais
- [x] Cards e imagem de destaque
- [x] Refinar diferenciais: Senioridade Executiva, Pragmatismo e Método, Atuação Próxima e Confidencialidade
- [x] Evitar informações não comprovadas ou promessas excessivas
- [ ] Validar conteúdo final dos diferenciais — Falta o Edmundo: validar o conteúdo

**S8 — Prova Social / Depoimentos**
- [x] Componente reutilizável de depoimentos desenvolvido no projeto
- [x] Incluir a seção na Home
- [x] Substituir os depoimentos provisórios/não verificados por recomendações públicas do LinkedIn
- [ ] Selecionar referências profissionais reais disponibilizadas pela cliente — Falta a Graciete: enviar depoimentos completos novos ⏳
- [ ] Validar nomes, cargos e recortes dos depoimentos — Falta o Edmundo: validar recortes e cargos dos que já estão no ar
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
- [x] Validar os valores: pragmatismo, resultados, senioridade, confidencialidade, humanismo e perenidade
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
- [ ] Validar autoria e cargo dos depoimentos — Falta o Edmundo: validar os que já estão no ar

**S6 — CTA Final**
- [x] Estrutura do CTA de fechamento
- [x] Revisar texto e imagem
- [x] Vincular à página Contato / Diagnóstico Estratégico

## 2.2 — TELA DE LOGIN

**N/A — O website institucional não prevê autenticação ou login.**

## 2.3 — PÁGINAS DASHBOARD (INTERNAS)

**N/A — Não há painel administrativo ou área restrita prevista no escopo atual.**

## 2.4 — COMPONENTES E FUNCIONALIDADES CORE

**Header / Navegação**
- [x] Logo e estrutura de navegação desktop
- [x] CTA de WhatsApp no cabeçalho
- [x] Implementar **menu mobile funcional**
- [x] Atualizar menu para Home, Sobre, as três Soluções e Contato
- [x] Definir “Soluções” como item de navegação para as três páginas individuais
- [x] Revisar estados ativos, âncoras e comportamento sticky

**Footer / Rodapé**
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

**Entrega da Etapa 02:** Home e Sobre completas no nível de implementação, com componentes e navegação principal preparados. A homologação visual e os testes finais ocorrem nas Etapas 04 e 05.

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
- [ ] Recebimento real das solicitações em backend/painel — Falta o Will: ligar o endpoint (hoje o envio vai por WhatsApp/e-mail)

**S3 — Compromisso de Confidencialidade**
- [x] Compromisso de sigilo apresentado
- [x] Informação e link de privacidade (página `/privacidade` no ar)

**S4 — Contato Direto**
- [x] WhatsApp e e-mail oficiais exibidos
- [x] Canais sociais exibidos
- [ ] Confirmar os canais oficiais — Falta o Edmundo: confirmar os canais

## 3.2 — DEMAIS PÁGINAS DASHBOARD (INTERNAS)

**N/A — Não há dashboard ou módulos internos previstos.**

## 3.3 — FUNCIONALIDADES COMPLEMENTARES

- [x] Criar as rotas definitivas das três soluções e do Contato (e removidas as 4 rotas legadas de redirecionamento)
- [x] Vincular os cards da Home às páginas individuais
- [x] Implementar acesso às três soluções pelo menu principal (com destaque ativo por página)
- [x] Padronizar componentes reutilizados nas novas páginas (incluindo autoria com nome/cargo em `ServicoEditorialStory` (avatar de iniciais, sem foto))
- [x] Integrar os CTAs das soluções ao diagnóstico
- [x] Revisar as relações de navegação entre as seis páginas (barra superior e inferior nas 3 páginas de serviço)

**Entrega da Etapa 03:** páginas PG 03, PG 04, PG 05 e PG 06 implementadas, com conteúdo, seções, CTAs e navegação estruturados.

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
- [ ] Validar responsividade completa para tablet e mobile (foco atual em Desktop concluído) — Falta o Will: validar quando o foco voltar a ser mobile/tablet
- [ ] Otimizar dimensões, formatos e carregamento de fotografias reais — Falta a Graciete: enviar as fotografias reais ⏳
- [ ] Confirmar que nenhuma imagem provisória/artificial seja apresentada como fotografia real — Falta a Graciete: enviar as fotos reais pra troca ⏳

### 4.2 — Integrações e Inputs
- [ ] Definir integração de formulário compatível com a hospedagem estática (gancho `data-endpoint` preparado; falta URL do backend/serviço) — Falta o Will: definir e ligar o backend/serviço
- [x] **Remover envio fictício da Home:** validação real em JS + envio formatado via WhatsApp/e-mail
- [ ] Implementar recebimento real em backend/painel das solicitações do formulário da Home — Falta o Will: implementar o recebimento
- [ ] Implementar recebimento real em backend/painel das solicitações da PG 06 — Falta o Will: implementar o recebimento
- [x] Validar campos obrigatórios, e-mail, telefone (máscara BR) e seleção das opções
- [x] Garantir feedback real de sucesso, erro e carregamento
- [ ] Configurar destinatário de backend e confirmar recebimento das mensagens em produção — Falta o Will: configurar e testar em produção (depois do domínio oficial)
- [x] Implementar medidas adequadas contra spam (honeypot + tempo mínimo + cooldown) e envios repetidos
- [x] Revisar tratamento de dados e informações de privacidade do formulário
- [x] Testar botões e links de WhatsApp
- [x] Validar links externos, redes sociais e canais oficiais

### 4.3 — Revisão de Conteúdo e SEO
- [ ] Revisar todos os textos com o briefing original e as aprovações finais — Falta o Edmundo: revisão final dos textos
- [x] Validar a narrativa do Advisor Estratégico e a apresentação dos três pilares
- [x] Padronizar o tempo de experiência (`+30 anos`) e demais dados profissionais
- [ ] Verificar resultados, números, certificações e credenciais — Falta a Graciete/Edmundo: verificar
- [ ] Conferir autoria dos depoimentos publicados — Falta o Edmundo: conferir; Falta a Graciete: enviar o vídeo da cliente recente pra incluir ⏳
- [x] Padronizar nomes da marca, serviços, botões e chamadas (`ADVISOR ESTRATÉGICO`)
- [x] Revisar ortografia, pontuação e legibilidade
- [x] Definir título e meta description exclusivos por página
- [x] Configurar URLs canônicas, Open Graph, Twitter Cards e `noindex` em `/design-system`
- [x] Configurar/verificar `sitemap.xml` e `robots.txt`
- [x] Validar hierarquia semântica dos títulos e textos alternativos das imagens
- [x] Criar/validar a Política de Privacidade e corrigir os links do Footer

### 4.4 — Testes, Correções e QA
- [x] Executar build e validar ausência de erros (`9` páginas + `sitemap.xml`)
- [x] Testar navegação entre todas as seis páginas
- [x] Testar menu, teclado e estados de foco no desktop
- [x] Testar todos os CTAs e links internos/externos
- [x] Testar ambos os formulários com validação, erro, máscara e preparação de envio
- [x] Testar mensagens de erro, sucesso e campos inválidos
- [x] Testar FAQ, sanfonas, carrossel de depoimentos e demais interações
- [ ] Testar layout em diferentes dimensões mobile/tablet e múltiplos navegadores — Falta o Will: testar quando o foco voltar a ser mobile/tablet
- [x] Verificar imagens, caminhos estáticos e rotas de assets (0 falhas no QA desktop)
- [x] Executar revisão de desempenho e otimização básica
- [x] Verificar acessibilidade básica e privacidade
- [x] Corrigir bugs, inconsistências e regressões
- [x] Realizar checklist final de QA desktop (02/12/2026)

**Entrega da Etapa 04:** site funcional no desktop, com build limpo, validações e SEO configurados; restante depende dos materiais reais da cliente e definição de backend/domínio.

---

# ETAPA 05 — GO-LIVE, ENTREGA E LANÇAMENTO

**Objetivo:** Homologar o site, publicar a versão definitiva, validar produção e formalizar a entrega.

### 5.1 — Homologação
- [x] Apresentar versão final à cliente (prévia lançada em 27/11/2026)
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
- [ ] Confirmar domínio oficial e hospedagem definitiva — Falta o Edmundo: definir o domínio e a hospedagem
- [ ] Configurar DNS, SSL/HTTPS e ambiente de produção — Falta o Will: configurar depois da definição do domínio
- [ ] Ajustar base path/rotas conforme o domínio definitivo — Falta o Will: ajustar
- [ ] Revisar arquivos e links que não devem ficar públicos (ex.: Design System) — Falta o Will: revisar
- [ ] Executar build final de produção — Falta o Will: executar
- [ ] Realizar deploy da versão homologada — Falta o Will: fazer o deploy
- [ ] Testar as seis URLs no domínio oficial — Falta o Will: testar
- [ ] Confirmar recebimento real dos formulários em produção — Falta o Will: confirmar (depende do backend ligado)
- [ ] Verificar SEO, robots, sitemap e compartilhamento social no domínio oficial — Falta o Will: verificar
- [ ] Verificar HTTPS, redirecionamentos e links externos — Falta o Will: verificar

### 5.3 — Entrega e Lançamento
- [ ] Atualizar README e documentação para refletir a estrutura real do site — Falta o Will: atualizar (organização dos .md feita em 02/12/2026)
- [ ] Revisar organização do repositório e registrar a versão entregue — Falta o Will: registrar na entrega
- [ ] Documentar domínio, hospedagem e serviço de formulários — Falta o Will: documentar
- [ ] Organizar backup e acessos de manutenção — Falta o Edmundo: organizar os acessos com a equipe
- [ ] Fornecer orientações de atualização de conteúdo e imagens — Falta o Edmundo: passar as orientações pra cliente
- [ ] Realizar lançamento oficial do site no domínio definitivo — Falta o Edmundo: conduzir o lançamento com a Graciete
- [ ] Acompanhar o funcionamento inicial e corrigir eventuais incidentes — Falta o Will: acompanhar
- [ ] Formalizar a entrega ao cliente — Falta o Edmundo: formalizar a entrega
- [ ] Registrar encerramento e aprovação do projeto — Falta o Edmundo: registrar o encerramento

**Entrega da Etapa 05:** site público no domínio definitivo, homologado, documentado e entregue.

---

## FORA DO SITE — FLYER DO CONGRESSO (pedido da reunião de 19/11)

- [ ] Definir a foto final do flyer — Falta a Graciete: enviar/definir a foto dela ⏳
- [ ] Definir os serviços-chave que entram no flyer — Falta o Edmundo: definir os serviços-chave
- [ ] Cotar a impressão do flyer — Falta o Edmundo: cotar com a Fabíola
- [ ] Montar o flyer com QR Code pro formulário de captura de leads — Falta o Will: montar o flyer e vincular o QR à URL definitiva do formulário (depois do domínio oficial)

---

## PENDÊNCIAS CRÍTICAS PARA CONCLUIR O PROJETO

1. [x] **Criar as páginas individuais das três soluções e a página de Contato (`/contato`) + Política de Privacidade (`/privacidade`), com limpeza das 4 rotas legadas.**
2. [ ] **Integrar painel/backend de leads nos formulários** (validação, anti-spam, feedback e gancho `data-endpoint` prontos; atualmente preparam envio para WhatsApp/e-mail).
3. [x] **Corrigir a navegação mobile, menu dropdown de Soluções, estados ativos, sticky header e navegação cruzada entre serviços.**
4. [ ] **Validar provas de autoridade e novos depoimentos com foto/vídeo junto à cliente** (base atual com recomendações reais do LinkedIn).
5. [x] **Padronizar a biografia, diferenciais, CTA `ADVISOR ESTRATÉGICO` e os números (`+30`, `2.000+`, `2`) em todo o site.**
6. [ ] **Validar fotografias reais da Graciete** e substituir imagens de `fotos_graci_ia` assim que a cliente enviar o material.
7. [x] **Corrigir o Footer, redes sociais, SEO (`noindex` no Design System, OG/Twitter, sitemap), acessibilidade e botões globais.**
8. [ ] **Concluir homologação final, domínio oficial com DNS/SSL, envio em produção e flyer do congresso** (paleta de cores mantida sem alterações conforme instrução de 02/12).

**Observação de auditoria:** as marcações foram feitas com base nas fontes e na inspeção anterior do código publicado no GitHub; não substituem teste de build, navegação real, performance ou aprovação da cliente. Itens de design e texto implementados podem continuar pendentes de validação.
