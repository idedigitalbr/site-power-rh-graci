// Relógio dos carrosséis: avança sozinho, pausa enquanto a pessoa interage e volta sozinho.
// A própria animação da barrinha do ponto ativo é o relógio, então o que se vê é o tempo real.

/** Modo de edição do painel: a página fica parada para dar tempo de editar. */
export const editando = 'edicao' in document.documentElement.dataset;
export const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');

interface Opcoes {
  ms: number;
  avancar: () => void;
  /** Ponto ativo: a barrinha é o ::after dele. */
  ponto: () => Element | null;
  /** O que pausa com o mouse em cima e com o foco do teclado. */
  mouse: string;
  foco: string;
}

export function autoplay(raiz: HTMLElement, { ms, avancar, ponto, mouse, foco }: Opcoes) {
  const botao = raiz.querySelector<HTMLButtonElement>('[data-pausa]');
  if (editando) {
    botao?.remove();
    return { reiniciar() {} };
  }
  const motivos = new Set<string>(['fora']);
  let relogio: Animation | undefined;

  const reiniciar = () => {
    relogio?.cancel();
    relogio = ponto()?.animate([{ scale: '0 1' }, { scale: '1 1' }], { duration: ms, fill: 'forwards', pseudoElement: '::after' });
    if (!relogio) return;
    relogio.onfinish = () => (document.querySelector('dialog[open]') ? reiniciar() : avancar());
    if (motivos.size) relogio.pause();
  };
  const pausar = (motivo: string, sim: boolean) => {
    const antes = motivos.size;
    if (sim) motivos.add(motivo);
    else motivos.delete(motivo);
    if (!relogio || Boolean(antes) === Boolean(motivos.size)) return;
    if (motivos.size) return relogio.pause();
    // Ao voltar, sobra sempre um tempo antes da próxima troca.
    relogio.currentTime = Math.min(Number(relogio.currentTime ?? 0), ms - 2500);
    relogio.play();
  };

  new IntersectionObserver(([entrada]) => pausar('fora', entrada.intersectionRatio < 0.35), { threshold: [0, 0.35] }).observe(raiz);
  document.addEventListener('visibilitychange', () => pausar('oculta', document.hidden));
  raiz.querySelectorAll(mouse).forEach((el) => {
    el.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') pausar('mouse', true); });
    el.addEventListener('pointerleave', () => pausar('mouse', false));
  });
  raiz.addEventListener('focusin', (e) => {
    const alvo = e.target as Element;
    if (alvo.closest(foco) && alvo.matches(':focus-visible')) pausar('foco', true);
  });
  raiz.addEventListener('focusout', () => pausar('foco', false));
  raiz.addEventListener('touchstart', () => pausar('toque', true), { passive: true });
  for (const fim of ['touchend', 'touchcancel']) raiz.addEventListener(fim, () => pausar('toque', false), { passive: true });
  botao?.addEventListener('click', () => {
    const parar = !motivos.has('botao');
    pausar('botao', parar);
    raiz.toggleAttribute('data-parou', parar);
    botao.setAttribute('aria-label', parar ? 'Retomar a troca automática' : 'Pausar a troca automática');
  });

  reiniciar();
  return { reiniciar };
}
