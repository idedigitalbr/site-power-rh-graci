// Entrada dos elementos conforme a rolagem, contadores e pausa do que está fora da tela.
// Só esconde o que ainda está fora da tela: sem JavaScript a página aparece inteira e o
// primeiro carregamento não pisca. As animações usam só opacity, translate, scale e rotate.
import { editando, menosMovimento } from './autoplay';

const CURVA = 'cubic-bezier(.2, .7, .2, 1)';
// Celular e tablet: o título entra inteiro e os desenhos de fundo não animam, para poupar o aparelho.
const telaPequena = matchMedia('(max-width: 1023px)').matches;

// Quem entra e como. "palavras" = título revelado palavra por palavra.
const ENTRADAS: Record<string, string> = {
  palavras: '.titulo, .proposta-intro h2, .sobre-name-final, .section-header-block h2, .diferenciais-title-final, .editorial-title-h2, .autoridade-title-h2',
  chapeu: '.chapeu',
  sobe: `.lide, .secao .cta, .fun-cargo, .diag-numeros li, .diag-form, .sol-card, .cen li, .dif-cards li, .processo ol li, .fun li, .conversa li, .faq details,
    .dep-trilho, .dep-controles, .faixa li, .rodape-logo, .rodape-redes a,
    .proposta-eyebrow, .proposta-mark, .proposta-intro p, .proposta-textos, .sobre-story-quote,
    .sobre-details-col > :not(.sobre-name-final, .sobre-credentials-list, .sobre-metrics-bar), .credential-item-final, .sobre-metric-box,
    .section-header-block > :not(h2), .fundamento-card-single, .diferenciais-eyebrow, .diferencial-card-single,
    .editorial-copy-col > :not(h2, .editorial-insights-list), .insight-row, .pilar-minimal-card,
    .slc-card, .slc-frente > :not(.chapeu, .cta), .slc-itens li, .slc-passos li, .slc-fluxo li, .slc-org > span, .slc-graciete, .slc-metodo-texto > .slc-desc,
    .autoridade-header-center > :not(h2), .kpi-box-item, .metodo-strip-intro, .phase-col, .privacidade-card > *`,
  foto: '.moldura, .fun-fotos img, .fun-selo, .cen-foto, .sobre-img-box, .galeria-photo-card, .editorial-photo-box, .fim-card',
  emblema: '.recorta .emblema',
};
const QUADRO: Record<string, Keyframe> = {
  sobe: { opacity: 0, translate: '0 1.75rem' },
  chapeu: { opacity: 0 },
  foto: { opacity: 0, scale: 0.94 },
  emblema: { opacity: 0, scale: 0.9, rotate: '-10deg' },
};
/** Quadro final escrito por extenso: sem ele o navegador anima na CPU, e não na placa de vídeo. */
const quadros = (el: Element, inicio: Keyframe): Keyframe[] => {
  const estilo = getComputedStyle(el);
  return [inicio, Object.fromEntries(Object.keys(inicio).map((nome) => [nome, estilo.getPropertyValue(nome)]))];
};
const NUMEROS = '.diag-numeros strong span, .fun li strong, .sobre-metric-num, .kpi-number';
const CONTINUOS = '.selo, .golden-arc-svg, .recorte';

/** Separa o título em palavras para animar e devolve o texto original no fim. */
function palavras(titulo: HTMLElement) {
  const textos: Text[] = [];
  const visita = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
  while (visita.nextNode()) if (visita.currentNode.nodeValue!.trim()) textos.push(visita.currentNode as Text);
  const partes: HTMLElement[] = [];
  const trocas = textos.map((texto) => {
    const nos = texto.data.split(/([ \n\t]+)/).filter(Boolean).map((pedaco) => {
      if (!pedaco.trim()) return document.createTextNode(' ');
      const parte = document.createElement('span');
      parte.className = 'mov-palavra';
      parte.textContent = pedaco;
      partes.push(parte);
      return parte;
    });
    texto.replaceWith(...nos);
    return { texto, nos };
  });
  const passo = Math.min(55, 480 / partes.length);
  const ultima = partes.map((parte, i) => parte.animate(
    [{ opacity: 0, translate: '0 .55em' }, { opacity: 1, translate: '0 0' }],
    { duration: 700, delay: i * passo, easing: CURVA, fill: 'backwards' },
  )).pop();
  ultima?.finished.then(() => trocas.forEach(({ texto, nos }) => {
    nos[0].before(texto);
    nos.forEach((no) => no.remove());
  }), () => {});
}

/** Conta de zero até o número escrito no painel ("+30", "2.000+"). */
function contar(el: HTMLElement) {
  const final = el.textContent!;
  const [, antes, numero, depois] = final.match(/^(\D*)([\d.]+)(\D*)$/) ?? [];
  const total = Number(numero?.replaceAll('.', ''));
  if (!total) return;
  const inicio = performance.now();
  let ultimo = 0;
  const quadro = (agora: number) => {
    const t = Math.min(1, Math.max(0, agora - inicio) / 1500);
    if (t === 1) return void (el.textContent = final);
    // 25 trocas por segundo bastam para o olho e pesam menos.
    if (agora - ultimo > 40) {
      ultimo = agora;
      el.textContent = `${antes}${Math.round(total * (1 - (1 - t) ** 4)).toLocaleString('pt-BR')}${depois}`;
    }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
}

if (!editando) {
  const calmo = () => menosMovimento.matches;

  const mostrar = (el: HTMLElement, ordem: number) => {
    const tipo = telaPequena && el.dataset.mov === 'palavras' ? 'sobe' : el.dataset.mov!;
    el.removeAttribute('data-mov');
    if (calmo()) return void el.animate(quadros(el, { opacity: 0 }), { duration: 450 });
    if (tipo === 'palavras') return palavras(el);
    const tempo = { duration: tipo === 'emblema' ? 1600 : 800, delay: Math.min(ordem * 85, 510), easing: CURVA, fill: 'backwards' } as const;
    el.animate(quadros(el, QUADRO[tipo]), tempo);
    if (telaPequena) return;
    // Linhas que crescem: as do chapéu e as que ligam os passos.
    if (tipo === 'chapeu') for (const lado of ['::before', '::after']) el.animate([{ scale: '0 1' }, { scale: '1 1' }], { ...tempo, duration: 1000, pseudoElement: lado });
    if (el.matches('.processo li')) el.animate([{ scale: '1 0' }, { scale: '1 1' }], { ...tempo, duration: 1000, delay: tempo.delay + 250, pseudoElement: '::before' });
    if (el.matches('.conversa li')) el.animate([{ scale: '1 0' }, { scale: '1 1' }], { ...tempo, duration: 1000, delay: tempo.delay + 250, pseudoElement: '::after' });
  };

  const entrada = new IntersectionObserver((itens) => {
    const ordem = new Map<Element | null, number>();
    for (const { target, isIntersecting } of itens) {
      const el = target as HTMLElement;
      if (!isIntersecting) {
        // Primeira leitura: quem está fora da tela espera escondido.
        if (!el.dataset.mov) el.dataset.mov = el.dataset.tipo!;
      } else {
        entrada.unobserve(el);
        if (!el.dataset.mov) continue;
        const n = ordem.get(el.parentElement) ?? 0;
        ordem.set(el.parentElement, n + 1);
        mostrar(el, n);
      }
    }
  }, { rootMargin: '0px 0px -40px' });

  for (const [tipo, seletor] of Object.entries(ENTRADAS)) {
    if (telaPequena && tipo === 'emblema') continue;
    document.querySelectorAll<HTMLElement>(seletor).forEach((el) => {
      // O topo já entra pelo CSS, junto com a página.
      if (el.closest('.topo')) return;
      el.dataset.tipo = tipo;
      entrada.observe(el);
    });
  }

  if (!calmo()) {
    const numeros = new IntersectionObserver((itens) => itens.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      numeros.unobserve(target);
      contar(target as HTMLElement);
    }), { rootMargin: '0px 0px -40px' });
    document.querySelectorAll(NUMEROS).forEach((el) => numeros.observe(el));
  }
}

// Movimento contínuo só roda com o elemento na tela.
const continuo = new IntersectionObserver((itens) => itens.forEach(({ target, isIntersecting }) => target.classList.toggle('mov-ativo', isIntersecting)));
document.querySelectorAll(CONTINUOS).forEach((el) => continuo.observe(el));
