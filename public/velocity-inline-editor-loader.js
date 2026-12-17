(() => {
  if (window !== window.top) return;
  const entry = document.getElementById('velocity-inline-entry')?.dataset.entryId;
  if (!entry) return;

  let scriptPromise;
  let editorLoaded = false;
  const loadEditor = async () => {
    if (scriptPromise) return scriptPromise;
    scriptPromise = (async () => {
      const response = await fetch('/api/cms/session', { credentials: 'same-origin', cache: 'no-store' });
      const session = response.ok ? await response.json() : null;
      if (!session?.user) {
        scriptPromise = undefined;
        return false;
      }
      await new Promise((resolve, reject) => {
        const style = document.createElement('link');
        style.rel = 'stylesheet';
        style.href = '/velocity-inline-editor.css';
        style.onload = resolve;
        style.onerror = () => reject(new Error('Os estilos do editor inline não puderam ser carregados.'));
        document.head.append(style);
      });
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '/velocity-inline-editor.js';
        script.defer = true;
        script.onload = resolve;
        script.onerror = () => reject(new Error('O editor inline não pôde ser carregado.'));
        document.head.append(script);
      });
      return true;
    })().catch(() => {
      scriptPromise = undefined;
      return false;
    });
    return scriptPromise;
  };

  window.addEventListener('velocity-inline-start', async () => {
    if (editorLoaded) return;
    if (await loadEditor()) {
      editorLoaded = true;
      window.dispatchEvent(new Event('velocity-inline-start'));
    }
  });
})();
