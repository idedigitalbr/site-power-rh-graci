const label = (value) => ({ en: value });
const text = (key, title) => ({ key, type: 'text', label: label(title) });

export const model = [{
  key: 'pages', kind: 'collection', label: label('Páginas'), forDeals: true,
  urlPattern: '/[...slug]', titleField: 'title',
  fields: [
    { ...text('title', 'Título da página'), required: true },
    { key: 'body', type: 'blocks', label: label('Seções'), options: { blocks: [{
      key: 'editor-content', label: label('Texto e imagem'), group: 'Seções reutilizáveis', icon: 'image',
      description: label('Título, texto formatado, imagem opcional e botão.'),
      fields: [text('title', 'Título'), { key: 'copy', type: 'richtext', label: label('Texto'), options: { formats: ['bold', 'italic', 'underline', 'strike', 'link'] } }, { key: 'photo', type: 'image', label: label('Imagem') }, text('photoAlt', 'Texto alternativo'), text('buttonText', 'Texto do botão'), { key: 'buttonUrl', type: 'url', label: label('Destino do botão') }],
    }, {
      key: 'home-hero', label: label('Abertura da página inicial'),
      description: label('Texto principal da página inicial.'), icon: 'layout-template', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('headlinePrefix', 'Título — primeira linha'), text('headlineHighlight', 'Título — destaque'), text('headlineSuffix', 'Título — última linha'), { key: 'subtitle', type: 'richtext', label: label('Subtítulo'), options: { formats: ['bold', 'italic', 'underline', 'strike', 'link'] } }, text('ctaText', 'Texto do botão'), text('ctaUrl', 'Link do botão'), { key: 'photo', type: 'image', label: label('Imagem de abertura opcional') }],
    }, {
      key: 'home-cenarios', label: label('Cenários de transição'),
      description: label('Título e quatro cenários da página inicial.'), icon: 'layout-grid', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), ...[1, 2, 3, 4].map((number) => text(`card${number}`, `Cenário ${number}`))],
    }, {
      key: 'home-faq', label: label('Perguntas frequentes'),
      description: label('Perguntas e respostas da página inicial.'), icon: 'circle-help', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), text('desc', 'Descrição'), text('ctaText', 'Texto do botão'), text('ctaUrl', 'Link do botão'), ...[1, 2, 3].flatMap((number) => [text(`question${number}`, `Pergunta ${number}`), text(`answer${number}`, `Resposta ${number}`)])],
    }, {
      key: 'home-diagnostico', label: label('Resultados e diagnóstico'),
      description: label('Indicadores, apresentação e chamada do formulário.'), icon: 'chart-no-axes-column', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('headlinePrefix', 'Título — primeira linha'), text('headlineMiddle', 'Título — segunda linha'), text('headlineHighlight', 'Título — destaque'), text('description', 'Descrição'), text('formTitle', 'Título do formulário'), text('formDesc', 'Descrição do formulário'), text('buttonText', 'Botão do formulário'), text('securityText', 'Texto de segurança'), text('helpPlaceholder', 'Desafio — opção inicial'), ...[1, 2, 3, 4, 5, 6].map((n) => text(`helpOption${n}`, `Desafio — opção ${n}`)), ...[1, 2, 3, 4].flatMap((number) => [text(`metricNumber${number}`, `Indicador ${number} — número`), text(`metricLabel${number}`, `Indicador ${number} — legenda`)])],
    }, {
      key: 'home-processo', label: label('Como trabalhamos'),
      description: label('Título e etapas do processo da PowerRH.'), icon: 'list-ordered', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), ...[1, 2, 3, 4].flatMap((n) => [text(`stepTitle${n}`, `Etapa ${n} — título`), text(`stepDesc${n}`, `Etapa ${n} — descrição`)])],
    }, {
      key: 'home-fundadora', label: label('Sobre a fundadora'),
      description: label('Apresentação e credenciais da fundadora.'), icon: 'user-round', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('name', 'Nome'), text('title', 'Cargo'), text('bio', 'Biografia'), text('ctaText', 'Texto do botão'), text('ctaUrl', 'Link do botão'), { key: 'photo', type: 'image', label: label('Foto da fundadora') }, ...[1, 2, 3, 4].map((n) => text(`credential${n}`, `Credencial ${n}`))],
    }, {
      key: 'home-diferenciais', label: label('Diferenciais'),
      description: label('Diferenciais e cartão de destaque.'), icon: 'award', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), text('highlightTitle', 'Título do destaque'), text('highlightDesc', 'Descrição do destaque'), { key: 'photo', type: 'image', label: label('Imagem do destaque') }, ...[1, 2, 3, 4].flatMap((n) => [text(`itemName${n}`, `Diferencial ${n} — nome`), text(`itemDesc${n}`, `Diferencial ${n} — descrição`)])],
    }, {
      key: 'home-depoimentos', label: label('Depoimentos'),
      description: label('Recomendações profissionais da página inicial.'), icon: 'message-circle', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), ...[1, 2, 3].flatMap((n) => [text(`quote${n}`, `Depoimento ${n}`), text(`author${n}`, `Autor ${n}`), text(`role${n}`, `Cargo ${n}`)])],
    }, {
      key: 'home-solucoes', label: label('Soluções'),
      description: label('Títulos, imagens, subitens e links dos três pilares da página inicial.'), icon: 'layout-grid', group: 'Seções',
      fields: [text('eyebrow', 'Chamada'), text('headingFirst', 'Título — primeira linha'), text('headingSecond', 'Título — segunda linha'), ...[1, 2, 3].flatMap((n) => [text(`solutionTitle${n}`, `Pilar ${n} — título`), text(`solutionUrl${n}`, `Pilar ${n} — link`), { key: `solutionImage${n}`, type: 'image', label: label(`Pilar ${n} — imagem`) }, text(`solutionAlt${n}`, `Pilar ${n} — descrição da imagem`), ...[1, 2, 3, 4].map((d) => text(`solutionSub${n}x${d}`, `Pilar ${n} — subitem ${d}`))])],
    }, {
      key: 'home-cta', label: label('Chamada final'),
      description: label('Título, descrição, imagem, benefícios e botão da chamada final.'), icon: 'megaphone', group: 'Seções',
      fields: [text('headingFirst', 'Título — primeira linha'), text('headingHighlight', 'Título — destaque'), text('desc', 'Descrição'), text('ctaText', 'Texto do botão'), text('ctaUrl', 'Link do botão'), { key: 'photo', type: 'image', label: label('Imagem da chamada') }, text('photoAlt', 'Descrição da imagem'), ...[1, 2, 3].map((n) => text(`check${n}`, `Benefício ${n}`))],
    }, {
      key: 'sobre-hero', label: label('Sobre — abertura'), description: label('Apresentação, título, selos e imagem da PowerRH.'), icon: 'layout-template', group: 'Sobre', fields: [text('eyebrow', 'Chamada'), text('titleFirst', 'Título — primeira linha'), text('titleHighlight', 'Título — destaque'), text('motto', 'Frase de manifesto'), text('lead', 'Texto de apresentação'), text('ctaText', 'Texto do botão'), text('ctaUrl', 'Link do botão'), { key: 'photo', type: 'image', label: label('Imagem de abertura') }, text('photoAlt', 'Descrição da imagem'), ...[1, 2, 3, 4].flatMap((n) => [text(`badge${n}Line1`, `Selo ${n} — linha 1`), text(`badge${n}Line2`, `Selo ${n} — linha 2`)])],
    }, {
      key: 'sobre-proposta', label: label('Sobre — proposta'), description: label('Proposta de atuação.'), icon: 'align-left', group: 'Sobre', fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), text('tagline', 'Frase de apoio'), ...[1, 2, 3, 4].map((n) => text(`paragraph${n}`, `Parágrafo ${n}`))],
    }, {
      key: 'sobre-historia', label: label('Sobre — história'), description: label('História, foto, credenciais e indicadores da fundadora.'), icon: 'user-round', group: 'Sobre', fields: [text('eyebrow', 'Chamada'), text('founderName', 'Nome'), text('founderRole', 'Cargo da fundadora'), text('subtitle', 'Subtítulo em dourado'), text('quote', 'Citação'), { key: 'photo', type: 'image', label: label('Foto da fundadora') }, ...[1, 2, 3].map((n) => text(`paragraph${n}`, `Parágrafo ${n}`)), ...[1, 2, 3, 4].map((n) => text(`credential${n}`, `Credencial ${n}`)), ...[1, 2, 3].flatMap((n) => [text(`indicatorNumber${n}`, `Indicador ${n} — número`), text(`indicatorLabel${n}`, `Indicador ${n} — legenda`)])],
    }, {
      key: 'sobre-fundamentos', label: label('Sobre — fundamentos'), description: label('Missão, visão, valores e listas de compromissos.'), icon: 'heart', group: 'Sobre', fields: [text('eyebrow', 'Chamada'), text('subtitle', 'Subtítulo'), ...[1, 2, 3].flatMap((n) => [text(`itemTitle${n}`, `Fundamento ${n} — título`), text(`itemDesc${n}`, `Fundamento ${n} — descrição`), text(`accordionLabel${n}`, `Fundamento ${n} — rótulo fechado`), text(`accordionLabelOpen${n}`, `Fundamento ${n} — rótulo aberto`), ...[1, 2, 3, 4, 5, 6].map((h) => text(`highlight${n}x${h}`, `Fundamento ${n} — item ${h}`))])],
    }, {
      key: 'sobre-galeria', label: label('Sobre — galeria'), description: label('Galeria de atuação e pilares.'), icon: 'images', group: 'Sobre', fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), ...[1, 2, 3].flatMap((n) => [{ key: `photo${n}`, type: 'image', label: label(`Foto ${n}`) }, text(`photoAlt${n}`, `Foto ${n} — descrição`)])],
    }, {
      key: 'contato-hero', label: label('Contato — abertura'), description: label('Apresentação da página de contato.'), icon: 'layout-template', group: 'Contato',
      fields: [text('eyebrow', 'Chamada'), text('titleFirst', 'Título — primeira linha'), text('titleHighlight', 'Título — destaque'), text('description', 'Descrição'), { key: 'photo', type: 'image', label: label('Imagem de abertura') }, text('photoAlt', 'Descrição da imagem')],
    }, {
      key: 'contato-formulario', label: label('Contato — formulário'), description: label('Textos, rótulos, canais e links do formulário de contato.'), icon: 'message-circle', group: 'Contato',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), text('description', 'Descrição'), text('button', 'Texto do botão'), text('privacyTitle', 'Título de confidencialidade'), text('privacyDescription', 'Descrição de confidencialidade'), text('channelsTitle', 'Título dos canais'), text('labelName', 'Rótulo — nome'), text('labelEmail', 'Rótulo — e-mail'), text('labelPhone', 'Rótulo — telefone'), text('labelCompany', 'Rótulo — empresa'), text('labelCollaborators', 'Rótulo — colaboradores'), text('labelChallenge', 'Rótulo — desafio'), text('collaboratorsPlaceholder', 'Colaboradores — opção inicial'), text('challengePlaceholder', 'Desafio — opção inicial'), ...[1, 2, 3, 4].map((n) => text(`collaboratorOption${n}`, `Colaboradores — opção ${n}`)), ...[1, 2, 3, 4, 5, 6].map((n) => text(`challengeOption${n}`, `Desafio — opção ${n}`)), text('consentText', 'Texto de consentimento'), text('privacyLinkText', 'Texto do link de privacidade'), text('whatsappLabel', 'Canal WhatsApp — rótulo'), text('whatsappValue', 'Canal WhatsApp — número'), { key: 'whatsappUrl', type: 'url', label: label('Canal WhatsApp — link') }, text('emailLabel', 'Canal e-mail — rótulo'), text('emailValue', 'Canal e-mail — endereço'), text('addressLabel', 'Canal sede — rótulo'), text('addressValue', 'Canal sede — endereço'), { key: 'linkedinUrl', type: 'url', label: label('LinkedIn') }, { key: 'instagramUrl', type: 'url', label: label('Instagram') }],
    }, {
      key: 'privacidade-conteudo', label: label('Privacidade — conteúdo'), description: label('Política de Privacidade completa.'), icon: 'shield', group: 'Privacidade',
      fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), text('lead', 'Introdução'), ...[1, 2, 3, 4, 5, 6].flatMap((n) => [text(`sectionTitle${n}`, `Seção ${n} — título`), text(`sectionText${n}`, `Seção ${n} — texto`)]), text('ctaText', 'Texto do botão principal'), text('ctaUrl', 'Link do botão principal'), text('backText', 'Texto do botão voltar'), text('backUrl', 'Link do botão voltar')],
    }, {
      key: 'servicos-hub-hero', label: label('Soluções — abertura'), description: label('Apresentação do hub de soluções.'), icon: 'layout-template', group: 'Serviços',
      fields: [text('eyebrow', 'Chamada'), text('titlePrefix', 'Título — primeira linha'), text('titleHighlight', 'Título — destaque'), text('titleSuffix', 'Título — última linha'), text('lead', 'Apresentação'), text('ctaText', 'Texto do botão'), { key: 'ctaUrl', type: 'url', label: label('Link do botão') }, text('exploreText', 'Texto do botão secundário'), { key: 'photo', type: 'image', label: label('Imagem de abertura') }, text('photoAlt', 'Descrição da imagem'), ...[1, 2, 3].map((n) => text(`pill${n}`, `Selo ${n}`))],
    }, {
      key: 'servicos-hub-cards', label: label('Soluções — grade'), description: label('Títulos, imagens, descrições e destaques dos três pilares.'), icon: 'layout-grid', group: 'Serviços',
      fields: [text('introEyebrow', 'Chamada'), text('introTitle', 'Título'), text('introSubtitle', 'Subtítulo'), ...[1, 2, 3].flatMap((n) => [text(`cardTitle${n}`, `Pilar ${n} — título`), text(`cardCategory${n}`, `Pilar ${n} — categoria`), text(`cardDesc${n}`, `Pilar ${n} — descrição`), { key: `cardImage${n}`, type: 'image', label: label(`Pilar ${n} — imagem`) }, text(`cardCta${n}`, `Pilar ${n} — texto do botão`), ...[1, 2, 3, 4].map((h) => text(`cardHighlight${n}x${h}`, `Pilar ${n} — destaque ${h}`))])],
    }, ...[
      ['servico-hero', 'Serviço — abertura'], ['servico-nav', 'Serviço — navegação superior'],
      ['servico-historia', 'Serviço — cenários'], ['servico-pilares', 'Serviço — pilares'],
      ['servico-metodo', 'Serviço — método'],
      ['servico-nav-fim', 'Serviço — navegação inferior'],
    ].map(([key, title]) => ({ key, label: label(title), description: label(title), icon: 'layout-template', group: 'Serviços', fields: [] })),
    {
      key: 'servico-depoimentos', label: label('Serviço — depoimento'), description: label('Recomendação em destaque de cada serviço.'), icon: 'message-circle', group: 'Serviços',
      fields: [text('singleEyebrow', 'Chamada'), text('title', 'Título'), text('quote', 'Depoimento'), text('author', 'Autor'), text('role', 'Cargo'), text('serviceTag', 'Etiqueta do serviço')],
    },
    {
      key: 'servico-cta', label: label('Serviço — chamada final'), description: label('Chamada final das páginas de serviço.'), icon: 'megaphone', group: 'Serviços',
      fields: [text('headingFirst', 'Título — primeira linha'), text('headingHighlight', 'Título — destaque'), text('desc', 'Descrição'), text('ctaText', 'Texto do botão'), text('ctaUrl', 'Link do botão'), { key: 'photo', type: 'image', label: label('Imagem da chamada') }, text('photoAlt', 'Descrição da imagem'), ...[1, 2, 3].map((n) => text(`check${n}`, `Benefício ${n}`))],
    },
    ] } },
  ],
  sections: [{ key: 'sections', label: label('Seções'), fields: ['body'] }, { key: 'page', label: label('Página'), fields: ['title'], aside: true }],
}];

for (const [key, title] of [
  ['servico-advisory', 'Advisory de Negócios e Cultura'],
  ['servico-pessoas', 'Pessoas, Liderança e Performance'],
  ['servico-processos', 'Processos e Estrutura Organizacional'],
]) {
  model.push({ key, kind: 'single', label: label(title), fields: [
    text('eyebrow', 'Chamada'), text('heroPrefix', 'Título inicial'), text('heroHighlight', 'Destaque do título'), text('heroSuffix', 'Título final'), text('heroLead', 'Apresentação'), text('heroCta', 'Texto do botão'), { key: 'heroPhoto', type: 'image', label: label('Imagem de abertura') },
    text('scenarioEyebrow', 'Chamada de cenários'), text('scenarioTitle', 'Título de cenários'), text('scenarioSubtitle', 'Descrição de cenários'), text('quote', 'Citação'), { key: 'storyPhoto', type: 'image', label: label('Imagem da seção de cenários') },
    ...[1, 2, 3].flatMap((n) => [text(`scenarioTitle${n}`, `Cenário ${n} — título`), text(`scenarioDesc${n}`, `Cenário ${n} — descrição`)]),
  ] });
}

for (const [key, title] of [
  ['detalhes-advisory', 'Pilares — Advisory de Negócios e Cultura'],
  ['detalhes-pessoas', 'Pilares — Pessoas, Liderança e Performance'],
  ['detalhes-processos', 'Pilares — Processos e Estrutura Organizacional'],
]) {
  model.push({ key, kind: 'single', label: label(title), fields: [
    text('eyebrow', 'Chamada'), text('title', 'Título'), text('subtitle', 'Descrição'),
    ...[1, 2, 3, 4].flatMap((n) => [text(`title${n}`, `Pilar ${n} — título`), text(`subtitle${n}`, `Pilar ${n} — subtítulo`), text(`desc${n}`, `Pilar ${n} — descrição`), ...[1, 2, 3].map((d) => text(`delivery${n}x${d}`, `Pilar ${n} — entrega ${d}`))]),
  ] });
}

model.push({ key: 'site-navigation', kind: 'single', sitePart: true, label: label('Cabeçalho'), fields: [text('home', 'Home'), text('about', 'Sobre'), text('solutions', 'Soluções'), text('contact', 'Contato'), text('ctaText', 'Texto do botão'), text('ctaMobile', 'Texto do botão no celular'), { key: 'ctaUrl', type: 'url', label: label('Link do botão') }, { key: 'logo', type: 'image', label: label('Logo') }, text('logoAlt', 'Descrição do logo'), text('solutionsKicker', 'Título do menu de soluções'), text('allSolutionsText', 'Texto "ver todas as soluções"')] });
model.push({ key: 'site-footer', kind: 'single', sitePart: true, label: label('Rodapé'), fields: [text('copyright', 'Texto de direitos'), { key: 'logo', type: 'image', label: label('Logo') }, text('logoAlt', 'Descrição do logo'), text('aboutLabel', 'Link — Sobre'), text('solutionsLabel', 'Link — Soluções'), text('contactLabel', 'Link — Contato'), text('privacyLabel', 'Link — Privacidade'), ...['instagram', 'linkedin', 'whatsapp'].map((key) => ({ key, type: 'url', label: label(key) }))] });
model.push({ key: 'metodo-servicos', kind: 'single', sitePart: true, label: label('Método e credenciais dos serviços'), fields: [text('eyebrow', 'Chamada'), text('title', 'Título'), text('description', 'Descrição'), text('processEyebrow', 'Chamada do processo'), text('processTitle', 'Título do processo'), ...[1, 2, 3, 4].flatMap((n) => [text(`metricNumber${n}`, `Indicador ${n} — número`), text(`metricLabel${n}`, `Indicador ${n} — legenda`), text(`phase${n}`, `Etapa ${n}`)])] });
