(() => {
  if (window !== window.top) return;
  const entry = document.getElementById('velocity-inline-entry')?.dataset.entryId;
  if (!entry) return;

  fetch('/api/cms/session', { credentials: 'same-origin', cache: 'no-store' })
    .then(response => response.ok ? response.json() : null)
    .then(session => {
      if (!session?.user) return;
      const region = document.createElement('div');
      region.className = 'velocity-inline-launcher';
      const link = document.createElement('a');
      link.href = '#editar';
      link.addEventListener('click', event => {
        event.preventDefault();
        window.dispatchEvent(new Event('velocity-inline-start'));
      });
      link.setAttribute('aria-label', 'Editar página');
      link.title = 'Editar página';
      link.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg><span>Editar página</span>';
      region.append(link);
      document.body.append(region);
    })
    .catch(() => {});
})();
