# Inventário de conteúdo — PowerRH

Levantamento estrutural do objeto `siteContent`. Tipos, campos e quantidades não indicam que o campo já esteja ligado ao CMS. Textos fixos dentro dos componentes precisam de conferência adicional.


## meta

- `meta.title` — string
- `meta.description` — string

## navigation

- `navigation.brandName` — string
- `navigation.brandTagline` — string
- `navigation.links` — lista (4 itens)
- `navigation.links[].label` — string
- `navigation.links[].href` — string
- `navigation.links[].active` — boolean
- `navigation.cta.text` — string
- `navigation.cta.href` — string

## hero

- `hero.eyebrow` — string
- `hero.headlinePrefix` — string
- `hero.headlineHighlight` — string
- `hero.headlineSuffix` — string
- `hero.subtitle` — string
- `hero.ctaText` — string
- `hero.ctaHref` — string
- `hero.miniBadges` — lista (4 itens)
- `hero.miniBadges[].line1` — string
- `hero.miniBadges[].line2` — string
- `hero.form.title` — string
- `hero.form.desc` — string
- `hero.form.buttonText` — string
- `hero.form.securityText` — string

## metrics

- `metrics` — lista (4 itens)
- `metrics[].number` — string
- `metrics[].label` — string
- `metrics[].iconType` — string

## s2Consultoria

- `s2Consultoria.eyebrow` — string
- `s2Consultoria.headlinePrefix` — string
- `s2Consultoria.headlineMiddle` — string
- `s2Consultoria.headlineHighlight` — string
- `s2Consultoria.description` — string
- `s2Consultoria.form.title` — string
- `s2Consultoria.form.desc` — string
- `s2Consultoria.form.buttonText` — string
- `s2Consultoria.form.securityText` — string

## quandoHora

- `quandoHora.eyebrow` — string
- `quandoHora.title` — string
- `quandoHora.items` — lista (4 itens)
- `quandoHora.items[].id` — number
- `quandoHora.items[].text` — string
- `quandoHora.items[].iconType` — string

## solucoes

- `solucoes.eyebrow` — string
- `solucoes.title` — string
- `solucoes.items` — lista (3 itens)
- `solucoes.items[].id` — string
- `solucoes.items[].slug` — string
- `solucoes.items[].title` — string
- `solucoes.items[].desc` — string
- `solucoes.items[].image` — string
- `solucoes.items[].alt` — string
- `solucoes.items[].iconType` — string

## processo

- `processo.eyebrow` — string
- `processo.title` — string
- `processo.steps` — lista (4 itens)
- `processo.steps[].step` — string
- `processo.steps[].title` — string
- `processo.steps[].desc` — string

## sobre

- `sobre.eyebrow` — string
- `sobre.name` — string
- `sobre.title` — string
- `sobre.bio` — string
- `sobre.ctaText` — string
- `sobre.ctaHref` — string
- `sobre.floatingPill` — string
- `sobre.image` — string
- `sobre.credentials` — lista (4 itens)
- `sobre.credentials[].text` — string
- `sobre.credentials[].iconType` — string

## diferenciais

- `diferenciais.eyebrow` — string
- `diferenciais.title` — string
- `diferenciais.items` — lista (4 itens)
- `diferenciais.items[].name` — string
- `diferenciais.items[].title` — string
- `diferenciais.items[].desc` — string
- `diferenciais.items[].iconType` — string
- `diferenciais.destaque.title` — string
- `diferenciais.destaque.desc` — string
- `diferenciais.destaque.image` — string

## depoimentos

- `depoimentos.eyebrow` — string
- `depoimentos.title` — string
- `depoimentos.items` — lista (3 itens)
- `depoimentos.items[].quote` — string
- `depoimentos.items[].author` — string
- `depoimentos.items[].role` — string
- `depoimentos.items[].serviceSlug` — string
- `depoimentos.items[].serviceTag` — string

## faq

- `faq.eyebrow` — string
- `faq.title` — string
- `faq.desc` — string
- `faq.ctaText` — string
- `faq.ctaHref` — string
- `faq.items` — lista (3 itens)
- `faq.items[].question` — string
- `faq.items[].answer` — string
- `faq.items[].isOpenDefault` — boolean

## ctaBanner

- `ctaBanner.heading` — string
- `ctaBanner.desc` — string
- `ctaBanner.image` — string
- `ctaBanner.checklist` — lista (3 itens)
- `ctaBanner.checklist[]` — string
- `ctaBanner.ctaText` — string
- `ctaBanner.ctaHref` — string

## footer

- `footer.brandTitle` — string
- `footer.brandDesc` — string
- `footer.socialLinks` — lista (3 itens)
- `footer.socialLinks[].name` — string
- `footer.socialLinks[].href` — string
- `footer.navLinks` — lista (5 itens)
- `footer.navLinks[].label` — string
- `footer.navLinks[].href` — string
- `footer.solutionLinks` — lista (3 itens)
- `footer.solutionLinks[].label` — string
- `footer.solutionLinks[].href` — string
- `footer.contact.address` — string
- `footer.contact.phone` — string
- `footer.contact.email` — string
- `footer.copyright` — string
- `footer.tagline` — string

## sobrePage

- `sobrePage.proposta.eyebrow` — string
- `sobrePage.proposta.title` — string
- `sobrePage.proposta.paragraphs` — lista (3 itens)
- `sobrePage.proposta.paragraphs[]` — string
- `sobrePage.meta.title` — string
- `sobrePage.meta.description` — string
- `sobrePage.hero.eyebrow` — string
- `sobrePage.hero.titlePrefix` — string
- `sobrePage.hero.titleHighlight` — string
- `sobrePage.hero.titleSuffix` — string
- `sobrePage.hero.lead` — string
- `sobrePage.hero.rootsBadge` — string
- `sobrePage.hero.rootsTitle` — string
- `sobrePage.hero.rootsCopy` — string
- `sobrePage.historia.eyebrow` — string
- `sobrePage.historia.title` — string
- `sobrePage.historia.lead` — string
- `sobrePage.historia.paragraphs` — lista (3 itens)
- `sobrePage.historia.paragraphs[]` — string
- `sobrePage.historia.founderName` — string
- `sobrePage.historia.founderRole` — string
- `sobrePage.historia.floatingBadge` — string
- `sobrePage.historia.quote` — string
- `sobrePage.historia.image` — string
- `sobrePage.historia.credentials` — lista (4 itens)
- `sobrePage.historia.credentials[].text` — string
- `sobrePage.historia.credentials[].iconType` — string
- `sobrePage.indicadores` — lista (5 itens)
- `sobrePage.indicadores[].number` — string
- `sobrePage.indicadores[].label` — string
- `sobrePage.indicadores[].iconType` — string
- `sobrePage.fundamentos.eyebrow` — string
- `sobrePage.fundamentos.title` — string
- `sobrePage.fundamentos.subtitle` — string
- `sobrePage.fundamentos.items` — lista (3 itens)
- `sobrePage.fundamentos.items[].id` — string
- `sobrePage.fundamentos.items[].badge` — string
- `sobrePage.fundamentos.items[].title` — string
- `sobrePage.fundamentos.items[].desc` — string
- `sobrePage.fundamentos.items[].iconType` — string
- `sobrePage.fundamentos.items[].accordionLabel` — string
- `sobrePage.fundamentos.items[].accordionLabelOpen` — string
- `sobrePage.fundamentos.items[].highlights` — lista (3 itens)
- `sobrePage.fundamentos.items[].highlights[]` — string
- `sobrePage.triade.eyebrow` — string
- `sobrePage.triade.title` — string
- `sobrePage.triade.desc` — string
- `sobrePage.triade.coreBadge` — string
- `sobrePage.triade.coreTagline` — string
- `sobrePage.triade.pilares` — lista (3 itens)
- `sobrePage.triade.pilares[].name` — string
- `sobrePage.triade.pilares[].desc` — string
- `sobrePage.pilares.eyebrow` — string
- `sobrePage.pilares.title` — string
- `sobrePage.pilares.subtitle` — string
- `sobrePage.pilares.items` — lista (3 itens)
- `sobrePage.pilares.items[].number` — string
- `sobrePage.pilares.items[].title` — string
- `sobrePage.pilares.items[].desc` — string
- `sobrePage.pilares.items[].detail` — string
- `sobrePage.pilares.items[].iconType` — string
- `sobrePage.cta.eyebrow` — string
- `sobrePage.cta.title` — string
- `sobrePage.cta.desc` — string
- `sobrePage.cta.image` — string
- `sobrePage.cta.buttonText` — string
- `sobrePage.cta.whatsappText` — string
- `sobrePage.cta.whatsappHref` — string

## servicosHub

- `servicosHub.meta.title` — string
- `servicosHub.meta.description` — string
- `servicosHub.hero.eyebrow` — string
- `servicosHub.hero.titlePrefix` — string
- `servicosHub.hero.titleHighlight` — string
- `servicosHub.hero.titleSuffix` — string
- `servicosHub.hero.lead` — string
- `servicosHub.hero.floatingBadge` — string
- `servicosHub.hero.pills` — lista (3 itens)
- `servicosHub.hero.pills[]` — string
- `servicosHub.hero.ctaText` — string
- `servicosHub.hero.ctaHref` — string
- `servicosHub.intro.eyebrow` — string
- `servicosHub.intro.title` — string
- `servicosHub.intro.subtitle` — string
- `servicosHub.intro.description` — string
- `servicosHub.cards` — lista (3 itens)
- `servicosHub.cards[].slug` — string
- `servicosHub.cards[].number` — string
- `servicosHub.cards[].title` — string
- `servicosHub.cards[].category` — string
- `servicosHub.cards[].desc` — string
- `servicosHub.cards[].image` — string
- `servicosHub.cards[].highlights` — lista (3 itens)
- `servicosHub.cards[].highlights[]` — string
- `servicosHub.cards[].ctaLabel` — string
- `servicosHub.metodoUnificado.eyebrow` — string
- `servicosHub.metodoUnificado.title` — string
- `servicosHub.metodoUnificado.subtitle` — string
- `servicosHub.metodoUnificado.steps` — lista (4 itens)
- `servicosHub.metodoUnificado.steps[].step` — string
- `servicosHub.metodoUnificado.steps[].title` — string
- `servicosHub.metodoUnificado.steps[].desc` — string
- `servicosHub.metodoUnificado.steps[].tag` — string
- `servicosHub.cta.heading` — string
- `servicosHub.cta.desc` — string
- `servicosHub.cta.checklist` — lista (3 itens)
- `servicosHub.cta.checklist[]` — string
- `servicosHub.cta.image` — string
- `servicosHub.cta.ctaText` — string
- `servicosHub.cta.ctaHref` — string

## servicos

- `servicos.advisory-negocios-cultura.slug` — string
- `servicos.advisory-negocios-cultura.shortTitle` — string
- `servicos.advisory-negocios-cultura.category` — string
- `servicos.advisory-negocios-cultura.eyebrow` — string
- `servicos.advisory-negocios-cultura.meta.title` — string
- `servicos.advisory-negocios-cultura.meta.description` — string
- `servicos.advisory-negocios-cultura.hero.titlePrefix` — string
- `servicos.advisory-negocios-cultura.hero.titleHighlight` — string
- `servicos.advisory-negocios-cultura.hero.titleSuffix` — string
- `servicos.advisory-negocios-cultura.hero.lead` — string
- `servicos.advisory-negocios-cultura.hero.badge` — string
- `servicos.advisory-negocios-cultura.hero.image` — string
- `servicos.advisory-negocios-cultura.hero.floatingBadge` — string
- `servicos.advisory-negocios-cultura.hero.pills` — lista (3 itens)
- `servicos.advisory-negocios-cultura.hero.pills[]` — string
- `servicos.advisory-negocios-cultura.hero.ctaText` — string
- `servicos.advisory-negocios-cultura.hero.ctaHref` — string
- `servicos.advisory-negocios-cultura.scenarios.eyebrow` — string
- `servicos.advisory-negocios-cultura.scenarios.title` — string
- `servicos.advisory-negocios-cultura.scenarios.subtitle` — string
- `servicos.advisory-negocios-cultura.scenarios.items` — lista (3 itens)
- `servicos.advisory-negocios-cultura.scenarios.items[].id` — number
- `servicos.advisory-negocios-cultura.scenarios.items[].title` — string
- `servicos.advisory-negocios-cultura.scenarios.items[].desc` — string
- `servicos.advisory-negocios-cultura.scenarios.items[].iconType` — string
- `servicos.advisory-negocios-cultura.modules.eyebrow` — string
- `servicos.advisory-negocios-cultura.modules.title` — string
- `servicos.advisory-negocios-cultura.modules.subtitle` — string
- `servicos.advisory-negocios-cultura.modules.items` — lista (3 itens)
- `servicos.advisory-negocios-cultura.modules.items[].number` — string
- `servicos.advisory-negocios-cultura.modules.items[].title` — string
- `servicos.advisory-negocios-cultura.modules.items[].subtitle` — string
- `servicos.advisory-negocios-cultura.modules.items[].desc` — string
- `servicos.advisory-negocios-cultura.modules.items[].deliverables` — lista (3 itens)
- `servicos.advisory-negocios-cultura.modules.items[].deliverables[]` — estrutura aninhada
- `servicos.advisory-negocios-cultura.method.eyebrow` — string
- `servicos.advisory-negocios-cultura.method.title` — string
- `servicos.advisory-negocios-cultura.method.subtitle` — string
- `servicos.advisory-negocios-cultura.method.steps` — lista (4 itens)
- `servicos.advisory-negocios-cultura.method.steps[].step` — string
- `servicos.advisory-negocios-cultura.method.steps[].title` — string
- `servicos.advisory-negocios-cultura.method.steps[].desc` — string
- `servicos.advisory-negocios-cultura.method.steps[].tag` — string
- `servicos.advisory-negocios-cultura.targetAudience.eyebrow` — string
- `servicos.advisory-negocios-cultura.targetAudience.title` — string
- `servicos.advisory-negocios-cultura.targetAudience.subtitle` — string
- `servicos.advisory-negocios-cultura.targetAudience.profiles` — lista (3 itens)
- `servicos.advisory-negocios-cultura.targetAudience.profiles[].role` — string
- `servicos.advisory-negocios-cultura.targetAudience.profiles[].challenge` — string
- `servicos.advisory-negocios-cultura.targetAudience.profiles[].transformation` — string
- `servicos.advisory-negocios-cultura.differential.eyebrow` — string
- `servicos.advisory-negocios-cultura.differential.title` — string
- `servicos.advisory-negocios-cultura.differential.lead` — string
- `servicos.advisory-negocios-cultura.differential.quote` — string
- `servicos.advisory-negocios-cultura.differential.founderName` — string
- `servicos.advisory-negocios-cultura.differential.founderRole` — string
- `servicos.advisory-negocios-cultura.differential.image` — string
- `servicos.advisory-negocios-cultura.differential.pillars` — lista (3 itens)
- `servicos.advisory-negocios-cultura.differential.pillars[].title` — string
- `servicos.advisory-negocios-cultura.differential.pillars[].desc` — string
- `servicos.advisory-negocios-cultura.faq.eyebrow` — string
- `servicos.advisory-negocios-cultura.faq.title` — string
- `servicos.advisory-negocios-cultura.faq.items` — lista (3 itens)
- `servicos.advisory-negocios-cultura.faq.items[].question` — string
- `servicos.advisory-negocios-cultura.faq.items[].answer` — string
- `servicos.advisory-negocios-cultura.faq.items[].isOpenDefault` — boolean
- `servicos.advisory-negocios-cultura.cta.heading` — string
- `servicos.advisory-negocios-cultura.cta.desc` — string
- `servicos.advisory-negocios-cultura.cta.checklist` — lista (3 itens)
- `servicos.advisory-negocios-cultura.cta.checklist[]` — string
- `servicos.advisory-negocios-cultura.cta.image` — string
- `servicos.advisory-negocios-cultura.cta.ctaText` — string
- `servicos.advisory-negocios-cultura.cta.ctaHref` — string
- `servicos.pessoas-lideranca-performance.slug` — string
- `servicos.pessoas-lideranca-performance.shortTitle` — string
- `servicos.pessoas-lideranca-performance.category` — string
- `servicos.pessoas-lideranca-performance.eyebrow` — string
- `servicos.pessoas-lideranca-performance.meta.title` — string
- `servicos.pessoas-lideranca-performance.meta.description` — string
- `servicos.pessoas-lideranca-performance.hero.titlePrefix` — string
- `servicos.pessoas-lideranca-performance.hero.titleHighlight` — string
- `servicos.pessoas-lideranca-performance.hero.titleSuffix` — string
- `servicos.pessoas-lideranca-performance.hero.lead` — string
- `servicos.pessoas-lideranca-performance.hero.badge` — string
- `servicos.pessoas-lideranca-performance.hero.image` — string
- `servicos.pessoas-lideranca-performance.hero.floatingBadge` — string
- `servicos.pessoas-lideranca-performance.hero.pills` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.hero.pills[]` — string
- `servicos.pessoas-lideranca-performance.hero.ctaText` — string
- `servicos.pessoas-lideranca-performance.hero.ctaHref` — string
- `servicos.pessoas-lideranca-performance.scenarios.eyebrow` — string
- `servicos.pessoas-lideranca-performance.scenarios.title` — string
- `servicos.pessoas-lideranca-performance.scenarios.subtitle` — string
- `servicos.pessoas-lideranca-performance.scenarios.items` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.scenarios.items[].id` — number
- `servicos.pessoas-lideranca-performance.scenarios.items[].title` — string
- `servicos.pessoas-lideranca-performance.scenarios.items[].desc` — string
- `servicos.pessoas-lideranca-performance.scenarios.items[].iconType` — string
- `servicos.pessoas-lideranca-performance.modules.eyebrow` — string
- `servicos.pessoas-lideranca-performance.modules.title` — string
- `servicos.pessoas-lideranca-performance.modules.subtitle` — string
- `servicos.pessoas-lideranca-performance.modules.items` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.modules.items[].number` — string
- `servicos.pessoas-lideranca-performance.modules.items[].title` — string
- `servicos.pessoas-lideranca-performance.modules.items[].subtitle` — string
- `servicos.pessoas-lideranca-performance.modules.items[].desc` — string
- `servicos.pessoas-lideranca-performance.modules.items[].deliverables` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.modules.items[].deliverables[]` — estrutura aninhada
- `servicos.pessoas-lideranca-performance.method.eyebrow` — string
- `servicos.pessoas-lideranca-performance.method.title` — string
- `servicos.pessoas-lideranca-performance.method.subtitle` — string
- `servicos.pessoas-lideranca-performance.method.steps` — lista (4 itens)
- `servicos.pessoas-lideranca-performance.method.steps[].step` — string
- `servicos.pessoas-lideranca-performance.method.steps[].title` — string
- `servicos.pessoas-lideranca-performance.method.steps[].desc` — string
- `servicos.pessoas-lideranca-performance.method.steps[].tag` — string
- `servicos.pessoas-lideranca-performance.targetAudience.eyebrow` — string
- `servicos.pessoas-lideranca-performance.targetAudience.title` — string
- `servicos.pessoas-lideranca-performance.targetAudience.subtitle` — string
- `servicos.pessoas-lideranca-performance.targetAudience.profiles` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.targetAudience.profiles[].role` — string
- `servicos.pessoas-lideranca-performance.targetAudience.profiles[].challenge` — string
- `servicos.pessoas-lideranca-performance.targetAudience.profiles[].transformation` — string
- `servicos.pessoas-lideranca-performance.differential.eyebrow` — string
- `servicos.pessoas-lideranca-performance.differential.title` — string
- `servicos.pessoas-lideranca-performance.differential.lead` — string
- `servicos.pessoas-lideranca-performance.differential.quote` — string
- `servicos.pessoas-lideranca-performance.differential.founderName` — string
- `servicos.pessoas-lideranca-performance.differential.founderRole` — string
- `servicos.pessoas-lideranca-performance.differential.image` — string
- `servicos.pessoas-lideranca-performance.differential.pillars` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.differential.pillars[].title` — string
- `servicos.pessoas-lideranca-performance.differential.pillars[].desc` — string
- `servicos.pessoas-lideranca-performance.faq.eyebrow` — string
- `servicos.pessoas-lideranca-performance.faq.title` — string
- `servicos.pessoas-lideranca-performance.faq.items` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.faq.items[].question` — string
- `servicos.pessoas-lideranca-performance.faq.items[].answer` — string
- `servicos.pessoas-lideranca-performance.faq.items[].isOpenDefault` — boolean
- `servicos.pessoas-lideranca-performance.cta.heading` — string
- `servicos.pessoas-lideranca-performance.cta.desc` — string
- `servicos.pessoas-lideranca-performance.cta.checklist` — lista (3 itens)
- `servicos.pessoas-lideranca-performance.cta.checklist[]` — string
- `servicos.pessoas-lideranca-performance.cta.image` — string
- `servicos.pessoas-lideranca-performance.cta.ctaText` — string
- `servicos.pessoas-lideranca-performance.cta.ctaHref` — string
- `servicos.processos-estrutura-organizacional.slug` — string
- `servicos.processos-estrutura-organizacional.shortTitle` — string
- `servicos.processos-estrutura-organizacional.category` — string
- `servicos.processos-estrutura-organizacional.eyebrow` — string
- `servicos.processos-estrutura-organizacional.meta.title` — string
- `servicos.processos-estrutura-organizacional.meta.description` — string
- `servicos.processos-estrutura-organizacional.hero.titlePrefix` — string
- `servicos.processos-estrutura-organizacional.hero.titleHighlight` — string
- `servicos.processos-estrutura-organizacional.hero.titleSuffix` — string
- `servicos.processos-estrutura-organizacional.hero.lead` — string
- `servicos.processos-estrutura-organizacional.hero.badge` — string
- `servicos.processos-estrutura-organizacional.hero.image` — string
- `servicos.processos-estrutura-organizacional.hero.floatingBadge` — string
- `servicos.processos-estrutura-organizacional.hero.pills` — lista (4 itens)
- `servicos.processos-estrutura-organizacional.hero.pills[]` — string
- `servicos.processos-estrutura-organizacional.hero.ctaText` — string
- `servicos.processos-estrutura-organizacional.hero.ctaHref` — string
- `servicos.processos-estrutura-organizacional.scenarios.eyebrow` — string
- `servicos.processos-estrutura-organizacional.scenarios.title` — string
- `servicos.processos-estrutura-organizacional.scenarios.subtitle` — string
- `servicos.processos-estrutura-organizacional.scenarios.items` — lista (3 itens)
- `servicos.processos-estrutura-organizacional.scenarios.items[].id` — number
- `servicos.processos-estrutura-organizacional.scenarios.items[].title` — string
- `servicos.processos-estrutura-organizacional.scenarios.items[].desc` — string
- `servicos.processos-estrutura-organizacional.scenarios.items[].iconType` — string
- `servicos.processos-estrutura-organizacional.modules.eyebrow` — string
- `servicos.processos-estrutura-organizacional.modules.title` — string
- `servicos.processos-estrutura-organizacional.modules.subtitle` — string
- `servicos.processos-estrutura-organizacional.modules.items` — lista (4 itens)
- `servicos.processos-estrutura-organizacional.modules.items[].number` — string
- `servicos.processos-estrutura-organizacional.modules.items[].title` — string
- `servicos.processos-estrutura-organizacional.modules.items[].subtitle` — string
- `servicos.processos-estrutura-organizacional.modules.items[].desc` — string
- `servicos.processos-estrutura-organizacional.modules.items[].deliverables` — lista (3 itens)
- `servicos.processos-estrutura-organizacional.modules.items[].deliverables[]` — estrutura aninhada
- `servicos.processos-estrutura-organizacional.method.eyebrow` — string
- `servicos.processos-estrutura-organizacional.method.title` — string
- `servicos.processos-estrutura-organizacional.method.subtitle` — string
- `servicos.processos-estrutura-organizacional.method.steps` — lista (4 itens)
- `servicos.processos-estrutura-organizacional.method.steps[].step` — string
- `servicos.processos-estrutura-organizacional.method.steps[].title` — string
- `servicos.processos-estrutura-organizacional.method.steps[].desc` — string
- `servicos.processos-estrutura-organizacional.method.steps[].tag` — string
- `servicos.processos-estrutura-organizacional.targetAudience.eyebrow` — string
- `servicos.processos-estrutura-organizacional.targetAudience.title` — string
- `servicos.processos-estrutura-organizacional.targetAudience.subtitle` — string
- `servicos.processos-estrutura-organizacional.targetAudience.profiles` — lista (3 itens)
- `servicos.processos-estrutura-organizacional.targetAudience.profiles[].role` — string
- `servicos.processos-estrutura-organizacional.targetAudience.profiles[].challenge` — string
- `servicos.processos-estrutura-organizacional.targetAudience.profiles[].transformation` — string
- `servicos.processos-estrutura-organizacional.differential.eyebrow` — string
- `servicos.processos-estrutura-organizacional.differential.title` — string
- `servicos.processos-estrutura-organizacional.differential.lead` — string
- `servicos.processos-estrutura-organizacional.differential.quote` — string
- `servicos.processos-estrutura-organizacional.differential.founderName` — string
- `servicos.processos-estrutura-organizacional.differential.founderRole` — string
- `servicos.processos-estrutura-organizacional.differential.image` — string
- `servicos.processos-estrutura-organizacional.differential.pillars` — lista (3 itens)
- `servicos.processos-estrutura-organizacional.differential.pillars[].title` — string
- `servicos.processos-estrutura-organizacional.differential.pillars[].desc` — string
- `servicos.processos-estrutura-organizacional.faq.eyebrow` — string
- `servicos.processos-estrutura-organizacional.faq.title` — string
- `servicos.processos-estrutura-organizacional.faq.items` — lista (3 itens)
- `servicos.processos-estrutura-organizacional.faq.items[].question` — string
- `servicos.processos-estrutura-organizacional.faq.items[].answer` — string
- `servicos.processos-estrutura-organizacional.faq.items[].isOpenDefault` — boolean
- `servicos.processos-estrutura-organizacional.cta.heading` — string
- `servicos.processos-estrutura-organizacional.cta.desc` — string
- `servicos.processos-estrutura-organizacional.cta.checklist` — lista (3 itens)
- `servicos.processos-estrutura-organizacional.cta.checklist[]` — string
- `servicos.processos-estrutura-organizacional.cta.image` — string
- `servicos.processos-estrutura-organizacional.cta.ctaText` — string
- `servicos.processos-estrutura-organizacional.cta.ctaHref` — string
