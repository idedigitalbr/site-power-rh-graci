# CHECKLIST DE DESENVOLVIMENTO — SITE POWERRH | GRACIETE CORRÊA

**Padrão:** IDE Digital — 5 Etapas  
**Cliente:** Graciete Corrêa / PowerRH Consultoria  
**Projeto:** Website institucional e páginas de soluções  
**Tecnologia:** Astro 7 + Tailwind CSS 4  
**Repositório:** https://github.com/idedigitalbr/site-power-rh-graci  
**Prévia atual:** https://idedigitalbr.github.io/site-power-rh-graci/  
**Status:** Em desenvolvimento  
**Referências:** Minuta original da Graciete, estudo estratégico do Edmundo e auditoria técnica do repositório.

> **Critério das marcações**  
> `[x]` = atividade identificada como produzida/implementada; não significa aprovação final.  
> `[ ]` = atividade pendente, incompleta ou ainda não validada.  
> `N/A` = não se aplica ao escopo.  
> **Uma página só pode ser marcada como concluída quando todas as suas pendências estiverem resolvidas.**

## MAPA DE PÁGINAS — ESCOPO ATUAL

| Código | Página pública | Etapa | Situação |
|---|---|---|---|
| PG 01 | Home | 02 — Core | Implementada (aguardando validação final) |
| PG 02 | A PowerRH / Sobre | 02 — Core | Implementada (aguardando validação final) |
| PG 03 | Advisory de Negócios e Cultura | 03 — Complementar | Implementada (aguardando validação final) |
| PG 04 | Pessoas, Liderança e Performance | 03 — Complementar | Implementada (aguardando validação final) |
| PG 05 | Processos e Estrutura Organizacional | 03 — Complementar | Implementada (aguardando validação final) |
| PG 06 | Contato / Diagnóstico Estratégico | 03 — Complementar | Implementada (aguardando painel/backend) |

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
- [ ] Consolidar a arquitetura final de **seis páginas públicas** com as soluções individualizadas
- [ ] Validar com a cliente a abordagem comercial e o posicionamento final (empresas em crescimento, liderança, cultura e sucessão)
- [ ] Confirmar textos, serviços, credenciais e entregáveis autorizados para publicação

### 1.2 — UX/UI, wireframes e Design System
- [x] Pesquisa de referências visuais e direção editorial corporativa
- [x] Definição da paleta: azul-marinho, grafite, off-white e dourado/champanhe discreto
- [x] Definição de tipografia e princípios visuais
- [x] Criação da base do Design System e componentes visuais
- [x] Definição da estrutura inicial de Home e Sobre
- [ ] Consolidar o sitemap final e os fluxos entre as seis páginas
- [ ] Consolidar/validar wireframes das páginas individuais de soluções e Contato
- [ ] Padronizar modelos de Hero, conteúdo, CTA e rodapé para as novas páginas
- [ ] Selecionar, tratar e aprovar fotografias reais da Graciete
- [ ] Validar a direção visual definitiva com a cliente

### 1.3 — Pré-configurações técnicas
- [x] Definição da stack tecnológica (Astro + Tailwind CSS)
- [x] Criação do repositório GitHub
- [x] Instalação e configuração inicial do projeto
- [x] Estruturação de páginas, componentes e arquivos estáticos
- [x] Configuração dos estilos globais e tokens visuais
- [x] Configuração da base de rotas públicas
- [x] Configuração de prévia no GitHub Pages
- [x] Criação de rotina de build/deploy da prévia
- [ ] Confirmar ambiente de produção, domínio e responsáveis pela publicação
- [ ] Definir o serviço/fluxo de recebimento dos formulários de diagnóstico (site estático)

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
- [ ] Definir e aplicar a copy final aprovada pela cliente
- [ ] Selecionar imagens definitivas (substituir fotos de IA pelas fotos reais da Graciete)
- [x] Revisar enquadramentos, legibilidade e experiência mobile
- [x] Conferir CTA para o diagnóstico estratégico

**S2 — Autoridade, Indicadores e Diagnóstico**
- [x] Estrutura visual dos indicadores
- [x] Interface do formulário de diagnóstico na Home com validação, máscara, anti-spam (honeypot + cooldown) e estados de erro/sucesso/loading
- [ ] Validar números, métricas e resultados mencionados (+30 anos, 2.000+ colaboradores, 2 M&A, 2 GPTW) com a cliente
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
- [ ] Validar textos e imagens dos três pilares
- [x] Vincular os três cards às respectivas páginas individuais de soluções
- [x] Conferir CTA, estados interativos e mobile

**S5 — Como Trabalhamos / Advisory**
- [x] Estrutura das etapas de trabalho: diagnóstico, planejamento, implementação e evolução
- [x] Revisar a metodologia com base no briefing
- [x] Explicar a atuação próxima, sênior e discreta do Advisor
- [ ] Validar nomenclaturas e conteúdo final

**S6 — Sobre a Graciete / Fundadora**
- [x] Estrutura da apresentação da fundadora
- [x] Texto biográfico inicial e credenciais
- [x] Corrigir inconsistências de tempo de experiência no conteúdo (+30 anos de experiência padronizado)
- [ ] Revisar a trajetória executiva e as qualificações com o material original
- [ ] Substituir/validar imagem definitiva
- [x] Confirmar o link de apresentação para PG 02 — Sobre

**S7 — Diferenciais PowerRH**
- [x] Estrutura visual dos diferenciais
- [x] Cards e imagem de destaque
- [x] Refinar diferenciais: Senioridade Executiva, Pragmatismo e Método, Atuação Próxima e Confidencialidade
- [x] Evitar informações não comprovadas ou promessas excessivas
- [ ] Validar imagem e conteúdo final com a cliente

**S8 — Prova Social / Depoimentos**
- [x] Componente reutilizável de depoimentos desenvolvido no projeto
- [x] Incluir a seção na Home
- [x] Substituir os depoimentos provisórios/não verificados por recomendações públicas do LinkedIn
- [ ] Selecionar referências profissionais reais disponibilizadas pela cliente
- [ ] Validar nomes, cargos, recortes e permissão de publicação
- [x] Preservar o posicionamento de discrição e confidencialidade

**S9 — Perguntas Frequentes**
- [x] Estrutura e interação de FAQ implementadas
- [ ] Revisar perguntas e respostas com a cliente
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
- [ ] Definir imagem e CTA aprovados

**S2 — História, Trajetória e Autoridade**
- [x] Estrutura de apresentação biográfica e indicadores
- [x] Revisar a trajetória executiva e a experiência de mais de 30 anos
- [ ] Validar credenciais, experiências e indicadores mencionados
- [x] Revisar referências a governança, transformação organizacional e M&A
- [ ] Validar fotografia real da Graciete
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
- [ ] Selecionar e substituir imagens provisórias por fotografias autorizadas
- [x] Validar legendas, descrições e versões responsivas

**S5 — Prova Social**
- [x] Componente de depoimentos incluído na página Sobre (em formato carrossel)
- [x] Retirar depoimentos não comprovados atualmente cadastrados
- [x] Selecionar depoimentos reais do material da cliente/LinkedIn
- [ ] Validar texto, autoria, cargo e autorização antes da publicação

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
- [x] Substituir URLs genéricas de Instagram/LinkedIn pelos perfis oficiais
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

### [ ] PG 03 — CULTURA E ARQUITETURA ORGANIZACIONAL E DE NEGÓCIOS

**S1 — Hero / Apresentação da Solução**
- [ ] Criar layout e composição de abertura
- [ ] Desenvolver headline e texto objetivo da especialidade
- [ ] Selecionar fotografia/elemento visual aprovado

**S2 — Desafios e Objetivos**
- [ ] Apresentar os desafios de cultura informal, processos e responsabilidades
- [ ] Explicar o objetivo de transformar a estrutura em um sistema de gestão mais organizado e autônomo

**S3 — Cultura Corporativa**
- [ ] Detalhar mapeamento e redesenho da cultura
- [ ] Apresentar rituais e práticas de fortalecimento da cultura desejada

**S4 — Arquitetura e Design Organizacional**
- [ ] Apresentar design organizacional, organogramas e fluxos de trabalho
- [ ] Explicar papéis, responsabilidades e processos de gestão

**S5 — Cargos, Carreiras e Remuneração**
- [ ] Apresentar estruturação de Planos de Cargos, Carreiras e Salários (PCCS)
- [ ] Incluir engenharia de cargos e competências desejadas
- [ ] Abordar alinhamento à realidade e ao mercado da Região Norte, conforme briefing

**S6 — Metodologia e Entregáveis**
- [ ] Organizar escopo, método, benefícios e entregáveis descritos no briefing
- [ ] Validar textos e limites das promessas comerciais com a cliente

**S7 — CTA Final**
- [ ] Criar chamada para reunião/diagnóstico
- [ ] Vincular à PG 06 — Contato

### [ ] PG 04 — ENGENHARIA DE EQUIPES E LÍDERES DE LÍDERES

**S1 — Hero / Apresentação da Solução**
- [ ] Criar layout e composição de abertura
- [ ] Desenvolver headline, descrição e imagem

**S2 — Desafios da Liderança**
- [ ] Apresentar a necessidade de autonomia gerencial e tomada de decisão
- [ ] Demonstrar o papel da média liderança na redução da dependência do fundador

**S3 — Assessment / Perfil Comportamental**
- [ ] Explicar avaliação do perfil atual versus perfil desejado para o cargo
- [ ] Apresentar diagnóstico e devolutiva das lideranças

**S4 — PDI e Desenvolvimento de Competências**
- [ ] Apresentar Plano de Desenvolvimento Individual (PDI)
- [ ] Explicar desenvolvimento orientado a competências e responsabilidades

**S5 — Capacitação e Mentoria Executiva**
- [ ] Apresentar gestão de indicadores, pessoas e metas
- [ ] Apresentar aplicação de feedback e acompanhamento de performance
- [ ] Detalhar mentoria para formação de líderes estratégicos

**S6 — Metodologia e Entregáveis**
- [ ] Consolidar processo de atuação e resultados esperados
- [ ] Validar linguagem, escopo e entregáveis com a cliente

**S7 — CTA Final**
- [ ] Criar chamada para reunião/diagnóstico
- [ ] Vincular à PG 06 — Contato

### [ ] PG 05 — GOVERNANÇA, SUCESSÃO E ADVISORY FAMILIAR

**S1 — Hero / Apresentação da Solução**
- [ ] Criar layout e composição de abertura
- [ ] Desenvolver headline, descrição e imagem

**S2 — Desafios da Continuidade Empresarial**
- [ ] Apresentar os desafios de continuidade do negócio e preservação do legado
- [ ] Abordar responsabilidades, transição e relações familiares com linguagem sensível e profissional

**S3 — Governança Familiar**
- [ ] Apresentar estruturação de regras de participação de familiares no negócio
- [ ] Explicar definição de responsabilidades e prevenção de conflitos

**S4 — Preparação de Herdeiros e Sucessores**
- [ ] Apresentar desenvolvimento técnico e comportamental
- [ ] Incluir PDI para herdeiros e sucessores
- [ ] Explicar mentorias personalizadas e preparação da nova liderança

**S5 — Advisory Familiar / Transição**
- [ ] Descrever atuação neutra e próxima na mediação comportamental
- [ ] Explicar a condução da transição de responsabilidades e liderança
- [ ] Reforçar confiança, discrição e confidencialidade

**S6 — Metodologia e Entregáveis**
- [ ] Consolidar escopo, etapas e entregáveis do serviço
- [ ] Validar promessas, limites da atuação e linguagem comercial

**S7 — CTA Final**
- [ ] Criar chamada para reunião estratégica
- [ ] Vincular à PG 06 — Contato

### [ ] PG 06 — CONTATO / DIAGNÓSTICO ESTRATÉGICO

**S1 — Hero / Introdução ao Agendamento**
- [ ] Criar layout de abertura
- [ ] Aplicar a proposta do briefing: convite para reunião estratégica
- [ ] Definir texto, CTA e elementos de confiança

**S2 — Formulário de Diagnóstico**
- [ ] Criar layout completo do formulário
- [ ] Campo: Nome do Proprietário / Diretor
- [ ] Campo: E-mail Corporativo
- [ ] Campo: Telefone / WhatsApp Direto
- [ ] Campo: Nome da Empresa
- [ ] Campo: Número de Colaboradores
  - [ ] Até 30
  - [ ] De 31 a 100
  - [ ] De 100 a 500
  - [ ] Mais de 500
- [ ] Campo: Maior desafio atual da empresa
  - [ ] Reduzir a sobrecarga operacional do fundador
  - [ ] Desenvolver a média liderança
  - [ ] Iniciar ou organizar a sucessão familiar
  - [ ] Compreender e modelar a cultura organizacional
  - [ ] Melhorar o design organizacional, processos ou modelo de gestão
- [ ] Botão: Solicitar Reunião de Diagnóstico
- [ ] Preparar o formulário para validação e integração da Etapa 04

**S3 — Compromisso de Confidencialidade**
- [ ] Implementar apresentação do compromisso de sigilo do briefing
- [ ] Inserir informação e link de privacidade aplicáveis ao tratamento de dados
- [ ] Validar texto final de confidencialidade com a cliente

**S4 — Contato Direto**
- [ ] Exibir WhatsApp e e-mail oficiais validados
- [ ] Exibir canais sociais pertinentes
- [ ] Ajustar navegação e CTA final

## 3.2 — DEMAIS PÁGINAS DASHBOARD (INTERNAS)

**N/A — Não há dashboard ou módulos internos previstos.**

## 3.3 — FUNCIONALIDADES COMPLEMENTARES

- [x] Criar as rotas definitivas das três soluções e do Contato (e removidas as 4 rotas legadas de redirecionamento)
- [x] Vincular os cards da Home às páginas individuais
- [x] Implementar acesso às três soluções pelo menu principal (com destaque ativo por página)
- [x] Padronizar componentes reutilizados nas novas páginas (incluindo autoria com foto/nome/cargo em `ServicoEditorialStory`)
- [x] Integrar os CTAs das soluções ao diagnóstico
- [x] Revisar as relações de navegação entre as seis páginas (barra superior e inferior nas 3 páginas de serviço)

**Entrega da Etapa 03:** páginas PG 03, PG 04, PG 05 e PG 06 implementadas, com conteúdo, seções, CTAs e navegação estruturados.

---

# ETAPA 04 — REFINAMENTO, INTEGRAÇÕES E QA

**Objetivo:** Finalizar UI/UX, validar os inputs, integrar o formulário, corrigir bugs e testar a experiência completa.

### 4.1 — Refinamento UI/UX
- [x] Revisão visual da Home (PG 01) — paleta de cores mantida intencionalmente
- [x] Revisão visual da Sobre (PG 02) — indicadores padronizados (`+30`, `2.000+`, `2`)
- [x] Revisão visual de Cultura (PG 03) — autoria com foto/nome na citação
- [x] Revisão visual de Lideranças (PG 04)
- [x] Revisão visual de Governança e Sucessão (PG 05)
- [x] Revisão visual de Contato (PG 06)
- [x] Revisão da consistência do Design System nas seis páginas
- [x] Ajustar tipografia, contraste, alinhamentos, espaçamentos e hierarquia visual
- [x] Ajustar botões (`.btn-secondary`), hover, focus, loading e estados de interação
- [x] Refinar animações e transições, respeitando preferência de movimento reduzido (`prefers-reduced-motion`)
- [x] Revisar acessibilidade dos componentes, menus, formulários e FAQ (`aria-controls`, `role="group"`, `aria-current`)
- [ ] Validar responsividade completa para tablet e mobile (foco atual em Desktop concluído)
- [ ] Otimizar dimensões, formatos e carregamento de fotografias reais (aguardando envio da cliente)
- [ ] Confirmar que nenhuma imagem provisória/artificial seja apresentada como fotografia real (aguardando fotos reais)

### 4.2 — Integrações e Inputs
- [ ] Definir integração de formulário compatível com a hospedagem estática (gancho `data-endpoint` preparado; falta URL do backend/serviço)
- [x] **Remover envio fictício da Home:** validação real em JS + envio formatado via WhatsApp/e-mail
- [ ] Implementar recebimento real em backend/painel das solicitações do formulário da Home
- [ ] Implementar recebimento real em backend/painel das solicitações da PG 06
- [x] Validar campos obrigatórios, e-mail, telefone (máscara BR) e seleção das opções
- [x] Garantir feedback real de sucesso, erro e carregamento
- [ ] Configurar destinatário de backend e confirmar recebimento das mensagens em produção
- [x] Implementar medidas adequadas contra spam (honeypot + tempo mínimo + cooldown) e envios repetidos
- [x] Revisar tratamento de dados e informações de privacidade do formulário
- [x] Testar botões e links de WhatsApp
- [x] Validar links externos, redes sociais e canais oficiais

### 4.3 — Revisão de Conteúdo e SEO
- [ ] Revisar todos os textos com o briefing original e as aprovações finais da cliente
- [x] Validar a narrativa do Advisor Estratégico e a apresentação dos três pilares
- [x] Padronizar o tempo de experiência (`+30 anos`) e demais dados profissionais
- [ ] Verificar resultados, números, certificações e credenciais junto à cliente
- [ ] Conferir autoria e autorização dos depoimentos publicados (e incluir vídeo da cliente recente)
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
- [ ] Testar layout em diferentes dimensões mobile/tablet e múltiplos navegadores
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
- [ ] Apresentar versão final à cliente
- [ ] Validar PG 01 — Home
- [ ] Validar PG 02 — A PowerRH / Sobre
- [ ] Validar PG 03 — Cultura e Arquitetura Organizacional
- [ ] Validar PG 04 — Engenharia de Equipes e Líderes de Líderes
- [ ] Validar PG 05 — Governança, Sucessão e Advisory Familiar
- [ ] Validar PG 06 — Contato / Diagnóstico Estratégico
- [ ] Validar fotografias, textos e depoimentos
- [ ] Consolidar solicitações e aplicar ajustes aprovados
- [ ] Obter aprovação final para publicação

### 5.2 — Deploy / Publicação
- [ ] Confirmar domínio oficial e hospedagem definitiva
- [ ] Configurar DNS, SSL/HTTPS e ambiente de produção
- [ ] Ajustar base path/rotas conforme o domínio definitivo
- [ ] Revisar arquivos e links que não devem ficar públicos (ex.: Design System)
- [ ] Executar build final de produção
- [ ] Realizar deploy da versão homologada
- [ ] Testar as seis URLs no domínio oficial
- [ ] Confirmar recebimento real dos formulários em produção
- [ ] Verificar SEO, robots, sitemap e compartilhamento social
- [ ] Verificar HTTPS, redirecionamentos e links externos

### 5.3 — Entrega e Lançamento
- [ ] Atualizar README e documentação para refletir a estrutura real do site
- [ ] Revisar organização do repositório e registrar a versão entregue
- [ ] Documentar domínio, hospedagem e serviço de formulários
- [ ] Organizar backup e acessos de manutenção
- [ ] Fornecer orientações de atualização de conteúdo e imagens
- [ ] Realizar lançamento oficial do site
- [ ] Acompanhar o funcionamento inicial e corrigir eventuais incidentes
- [ ] Formalizar a entrega ao cliente
- [ ] Registrar encerramento e aprovação do projeto

**Entrega da Etapa 05:** site público no domínio definitivo, homologado, documentado e entregue.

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
