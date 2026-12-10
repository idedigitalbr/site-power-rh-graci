(() => {
  let hidden = true;

  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    if (!button || button.textContent.trim() !== 'Exit') return;
    if (!button.closest('[role="region"]') || !document.querySelector('aside[aria-label="Sections of the page"]')) return;
    event.preventDefault();
    event.stopPropagation();
    window.location.assign('/');
  }, true);

  function update() {
    const outline = document.querySelector('aside[aria-label="Sections of the page"]');
    const handle = document.querySelector('[role="separator"][aria-label="Width of the sections"]');
    if (!outline) return;

    const formToggle = document.querySelector('button[aria-label="Hide the form"], button[aria-label="Show the form"]');
    if (!formToggle) return;
    if (formToggle.getAttribute('aria-label') === 'Hide the form') {
      formToggle.click();
      return;
    }

    let button = document.getElementById('powerrh-outline-toggle');
    if (!button) {
      button = formToggle.cloneNode(true);
      button.id = 'powerrh-outline-toggle';
      button.type = 'button';
      const icon = button.querySelector('svg');
      if (icon) icon.style.transform = 'scaleX(-1)';
      button.addEventListener('click', () => {
        hidden = !hidden;
        update();
      });
      const bar = formToggle.closest('[role="region"]');
      if (!bar) return;
      bar.prepend(button);
    }
    formToggle.style.order = '1';
    const label = hidden ? 'Mostrar seções' : 'Ocultar seções';
    if (button.getAttribute('aria-label') !== label) button.setAttribute('aria-label', label);
    button.title = label;
    button.setAttribute('aria-expanded', String(!hidden));
    outline.style.display = hidden ? 'none' : '';
    if (handle) handle.style.display = hidden ? 'none' : '';
  }

  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] });
  update();
})();
