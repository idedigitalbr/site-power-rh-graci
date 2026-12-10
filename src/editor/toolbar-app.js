export default {
  async init(_canvas, app) {
    const toolbar = document.querySelector('astro-dev-toolbar');
    if (toolbar?.shadowRoot && !toolbar.shadowRoot.querySelector('#powerrh-toolbar-position')) {
      const style = document.createElement('style');
      style.id = 'powerrh-toolbar-position';
      style.textContent = `
        #dev-toolbar-root[data-placement] {
          left: 16px;
          right: auto;
          bottom: 0;
          transform: translateX(0);
          transition: transform .3s ease;
        }
        #dev-toolbar-root[data-placement][data-hidden] {
          bottom: 0;
          transform: translateX(calc(-100% - 6px));
        }
        #dev-toolbar-root[data-hidden] #dev-bar .item { opacity: 1; }
      `;
      toolbar.shadowRoot.append(style);
    }
    const item = toolbar?.shadowRoot?.querySelector('.item[data-app-id="powerrh-editor"]');
    if (item) item.style.display = 'none';
    const entry = document.getElementById('velocity-inline-entry')?.dataset.entryId;
    if (!entry || window !== window.top) return;

    try {
      const response = await fetch('/api/cms/session', { credentials: 'same-origin', cache: 'no-store' });
      const session = response.ok ? await response.json() : null;
      if (!session?.user) return;
      if (item) item.style.removeProperty('display');
      app.onToggled(({ state }) => {
        if (state) {
          window.dispatchEvent(new Event('velocity-inline-start'));
          app.toggleState({ state: false });
        }
      });
    } catch {
      // No session or network: the editor shortcut stays hidden.
    }
  },
};
