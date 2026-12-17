/*
 * Editor inline do Velocity CMS.
 *
 * Abre só com sessão, marca os campos pela marca explícita `data-inline-field`
 * (texto, texto formatado, imagem, alt, url, link e select), guarda o rascunho
 * com `expectedRevision`, avisa conflito (409) sem sobrescrever nada, mostra
 * presença e só publica com intenção explícita.
 *
 * O arquivo é servido direto de `public/`, sem etapa de build: mantenha-o em
 * JavaScript puro, compatível com os navegadores que o site já suporta.
 */
(() => {
  'use strict';
  if (window !== window.top) return;

  // ---------------------------------------------------------------------------
  // Constantes e utilidades
  // ---------------------------------------------------------------------------

  const COALESCE_MS = 700;
  const HISTORY_LIMIT = 40;
  const PRESENCE_MS = 12000;
  const BACKUP_MS = 400;
  const STATUS_KEEP_MS = 6000;

  const PLAIN_TEXT_ONLY = (() => {
    const probe = document.createElement('div');
    probe.contentEditable = 'plaintext-only';
    return probe.contentEditable === 'plaintext-only';
  })();

  const RICH_MARK_TAGS = { bold: 'strong', italic: 'em', underline: 'u', strike: 's', superscript: 'sup', subscript: 'sub', code: 'code' };
  const RICH_TAG_MARKS = { STRONG: 'bold', B: 'bold', EM: 'italic', I: 'italic', U: 'underline', S: 'strike', STRIKE: 'strike', DEL: 'strike', SUP: 'superscript', SUB: 'subscript', CODE: 'code' };
  const RICH_BLOCK_TAGS = new Set(['P', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'UL', 'OL', 'DIV']);
  const ALLOWED_CMS_CLASSES = new Set(['cms-align-center', 'cms-align-right']);
  // Campos mantidos apenas para compatibilidade com dados legados. Eles não
  // correspondem ao layout atual e sua aposentadoria oficial no esquema requer
  // schema:write; o editor não apaga nem esconde esses dados silenciosamente.
  const RETIRED_INLINE_FIELDS = new Set(['home-solucoes.solutionSub1x4', 'home-solucoes.solutionSub2x4']);

  const clone = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const isObject = (value) => typeof value === 'object' && value !== null;
  const isRichDoc = (value) => isObject(value) && value.type === 'doc' && Array.isArray(value.content);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  }

  function segments(path) {
    return String(path).split('.').map((part) => (/^\d+$/.test(part) ? Number(part) : part));
  }

  function readPath(target, path) {
    let current = target;
    for (const part of segments(path)) {
      if (current === undefined || current === null) return undefined;
      current = current[part];
    }
    return current;
  }

  function writePath(target, path, value) {
    const parts = segments(path);
    let current = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const part = parts[index];
      if (!isObject(current[part])) current[part] = typeof parts[index + 1] === 'number' ? [] : {};
      current = current[part];
    }
    current[parts[parts.length - 1]] = value;
  }

  /** Todos os valores de um objeto, por caminho (`body.0.data.title`). */
  function flatten(value, path = '', into = new Map()) {
    if (Array.isArray(value)) {
      value.forEach((held, at) => flatten(held, path ? `${path}.${at}` : String(at), into));
      if (value.length === 0 && path) into.set(path, []);
      return into;
    }
    if (isObject(value)) {
      for (const [key, held] of Object.entries(value)) flatten(held, path ? `${path}.${key}` : key, into);
      return into;
    }
    if (path) into.set(path, value);
    return into;
  }

  /** As diferenças entre dois valores, uma por caminho. */
  function differences(before, after) {
    const left = flatten(before);
    const right = flatten(after);
    const paths = new Set([...left.keys(), ...right.keys()]);
    const found = [];
    for (const path of [...paths].sort()) {
      if (same(left.get(path), right.get(path))) continue;
      found.push({ path, before: left.get(path), after: right.get(path) });
    }
    return found;
  }

  function localized(label) {
    if (typeof label === 'string') return label;
    if (!isObject(label)) return undefined;
    return label['pt-BR'] ?? label.pt ?? label.en ?? Object.values(label)[0];
  }

  function fieldLabel(field) {
    return localized(field?.label) ?? field?.key ?? 'campo';
  }

  function isSafeHref(href) {
    return /^(?:https?:\/\/|mailto:|tel:)\S+$/i.test(href) || /^(?:\/(?!\/)|#)\S*$/.test(href);
  }

  function plainRichText(doc) {
    const words = [];
    const walk = (node) => {
      if (!isObject(node)) return;
      if (node.type === 'text' && typeof node.text === 'string') words.push(node.text);
      if (Array.isArray(node.content)) node.content.forEach(walk);
    };
    walk(doc);
    return words.join(' ').replace(/\s+/g, ' ').trim();
  }

  function summarize(value) {
    if (value === undefined || value === null) return '(vazio)';
    if (typeof value === 'string') return value.trim() === '' ? '(vazio)' : value.length > 90 ? `${value.slice(0, 90)}…` : value;
    if (isRichDoc(value)) return `[texto formatado] ${plainRichText(value).slice(0, 80)}`.trim();
    if (isObject(value)) return JSON.stringify(value).slice(0, 90);
    return String(value);
  }

  function textToDoc(value) {
    const lines = String(value).split(/\r?\n/);
    return {
      type: 'doc',
      content: lines.map((line) => ({ type: 'paragraph', ...(line ? { content: [{ type: 'text', text: line }] } : {}) })),
    };
  }

  // ---------------------------------------------------------------------------
  // API do Velocity
  // ---------------------------------------------------------------------------

  async function api(path, options = {}) {
    const response = await fetch(`/api/cms${path}`, { credentials: 'same-origin', cache: 'no-store', ...options });
    const body = await response.json().catch(() => null);
    return { ok: response.ok, status: response.status, body };
  }

  function apiMessage(body, status) {
    return body?.error?.message || body?.message || `Não foi possível concluir a operação (${status}).`;
  }

  function jsonRequest(method, payload) {
    return { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) };
  }

  // ---------------------------------------------------------------------------
  // Estado
  // ---------------------------------------------------------------------------

  const state = {
    active: false,
    starting: false,
    preview: false,
    viewport: 'desktop',
    entry: null,
    bodyField: null,
    pageType: null,
    blocks: new Map(),
    media: [],
    upload: null,
    working: null,
    base: null,
    dirty: false,
    hadDraft: false,
    initialPending: new Set(),
    edited: new Set(),
    controls: [],
    report: [],
    history: [],
    future: [],
    lastStep: null,
    conflict: false,
    staleRevision: false,
    presence: null,
    presenceTimer: null,
    backupTimer: null,
    statusTimer: null,
    savePromise: null,
    bar: null,
    statusEl: null,
    presenceEl: null,
    buttons: {},
    dialog: null,
    lastFocus: null,
    richToolbar: null,
    richControl: null,
    savedRange: null,
    at: '',
  };

  const entryId = () => state.entry?.id;

  // ---------------------------------------------------------------------------
  // Elementos e diálogos
  // ---------------------------------------------------------------------------

  function node(tag, attributes = {}, children = []) {
    const element = tag === 'svg' || tag === 'path'
      ? document.createElementNS('http://www.w3.org/2000/svg', tag)
      : document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === 'class' && element.namespaceURI === 'http://www.w3.org/2000/svg') element.setAttribute('class', value);
      else if (key === 'class') element.className = value;
      else if (key === 'text') element.textContent = value;
      else if (key === 'html') element.innerHTML = value;
      else if (key.startsWith('on') && typeof value === 'function') element.addEventListener(key.slice(2), value);
      else element.setAttribute(key, value === true ? '' : String(value));
    }
    for (const child of [].concat(children)) {
      if (child !== undefined && child !== null && child !== false) element.append(child);
    }
    return element;
  }

  function toastRegion() {
    let region = document.getElementById('velocity-inline-toasts');
    if (!region) {
      region = node('div', { id: 'velocity-inline-toasts', class: 'velocity-inline-toasts' });
      document.body.append(region);
    }
    return region;
  }

  function notify(message, tone = 'info') {
    const toast = node('div', { class: `velocity-inline-toast is-${tone}`, role: tone === 'error' ? 'alert' : 'status', text: message });
    toastRegion().append(toast);
    setTimeout(() => toast.remove(), 9000);
  }

  function setStatus(message, tone = 'normal') {
    if (!state.statusEl) return;
    state.statusEl.textContent = message;
    state.statusEl.dataset.tone = tone;
    clearTimeout(state.statusTimer);
    if (tone === 'normal' && message) state.statusTimer = setTimeout(() => { if (state.statusEl?.textContent === message) state.statusEl.textContent = ''; }, STATUS_KEEP_MS);
  }

  function focusables(container) {
    return [...container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((element) => !element.disabled && element.offsetParent !== null);
  }

  function trapFocus(event, container) {
    const items = focusables(container);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function closeDialog() {
    state.dialog?.close();
    state.dialog = null;
  }

  /**
   * Um painel modal simples e acessível: foco preso, Escape fecha e o foco volta
   * para onde estava. `onClick` pode devolver `false` para manter o painel aberto.
   */
  function openDialog({ title, description, body, actions = [], onClose }) {
    closeDialog();
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const titleId = `velocity-inline-dialog-title-${Date.now()}`;
    const content = node('div', { class: 'velocity-inline-dialog-body' }, [
      description ? node('p', { text: description }) : null,
      body ?? null,
    ]);
    const footer = node('div', { class: 'velocity-inline-dialog-actions' });
    const overlay = node('div', { class: 'velocity-inline-dialog-backdrop' });
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      overlay.remove();
      if (state.dialog?.overlay === overlay) state.dialog = null;
      onClose?.();
      if (state.lastFocus && document.contains(state.lastFocus)) state.lastFocus.focus();
    };
    for (const action of actions) {
      const button = node('button', {
        type: 'button',
        class: `velocity-inline-button${action.tone === 'primary' ? ' is-primary' : ''}${action.tone === 'danger' ? ' is-danger' : ''}`,
        text: action.label,
        onclick: async () => {
          const keep = await action.onClick?.(close);
          if (!keep) close();
        },
      });
      footer.append(button);
    }
    const dialog = node('div', { class: 'velocity-inline-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId }, [
      node('button', { type: 'button', class: 'velocity-inline-dialog-close', 'aria-label': 'Fechar', text: '×', onclick: close }),
      node('h2', { id: titleId, class: 'velocity-inline-dialog-title', text: title }),
      content,
      footer,
    ]);
    overlay.append(dialog);
    overlay.addEventListener('mousedown', (event) => { if (event.target === overlay) close(); });
    overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); close(); }
      if (event.key === 'Tab') trapFocus(event, dialog);
    });
    document.body.append(overlay);
    state.dialog = { overlay, close };
    focusables(dialog)[0]?.focus();
    return { dialog, content, close };
  }

  // ---------------------------------------------------------------------------
  // Backup local
  // ---------------------------------------------------------------------------

  function backupKey() {
    return `velocity-inline-draft:${entryId() ?? ''}`;
  }

  function saveBackup() {
    if (!state.entry || !state.working) return;
    try {
      localStorage.setItem(backupKey(), JSON.stringify({ revision: state.entry.revision, at: new Date().toISOString(), data: state.working }));
    } catch { /* storage cheio ou bloqueado: o editor continua */ }
  }

  function scheduleBackup() {
    clearTimeout(state.backupTimer);
    state.backupTimer = setTimeout(saveBackup, BACKUP_MS);
  }

  function readBackup() {
    try {
      const raw = localStorage.getItem(backupKey());
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function clearBackup() {
    try { localStorage.removeItem(backupKey()); } catch { /* sem storage */ }
  }

  function downloadBackup() {
    try {
      const blob = new Blob([JSON.stringify({ entry: entryId(), revision: state.entry?.revision, at: new Date().toISOString(), data: state.working }, null, 2)], { type: 'application/json' });
      const link = node('a', { href: URL.createObjectURL(blob), download: `powerrh-edicao-${entryId() ?? 'pagina'}-r${state.entry?.revision ?? 0}.json` });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch { notify('Não foi possível baixar a cópia local.', 'error'); }
  }

  // ---------------------------------------------------------------------------
  // Texto formatado (RichText do CMS <-> HTML seguro)
  // ---------------------------------------------------------------------------

  function firstCmsClass(element) {
    for (const name of element.classList ?? []) {
      if (name.startsWith('cms-') && !ALLOWED_CMS_CLASSES.has(name)) return name;
    }
    return null;
  }

  function alignOf(element) {
    if (element.classList.contains('cms-align-center')) return 'center';
    if (element.classList.contains('cms-align-right')) return 'right';
    return undefined;
  }

  /** Lê o HTML produzido pelo CMS e devolve o documento RichText, ou o motivo para abrir no painel. */
  function parseRichText(root) {
    let unsupported = null;
    const fail = (element, reason) => {
      if (!unsupported) unsupported = reason ?? `Elemento não editável inline: <${element?.tagName?.toLowerCase() ?? '?'}>.`;
      return null;
    };

    function inlineNode(current, marks, into) {
      if (current.nodeType === Node.TEXT_NODE) {
        if (!current.nodeValue) return;
        into.push({ type: 'text', text: current.nodeValue, ...(marks.length > 0 ? { marks: marks.slice().reverse() } : {}) });
        return;
      }
      if (current.nodeType !== Node.ELEMENT_NODE) return;
      const special = firstCmsClass(current);
      if (special) { fail(current, `Formatação "${special}" só no painel.`); return; }
      const tag = current.tagName;
      if (tag === 'BR') { into.push({ type: 'hardBreak' }); return; }
      if (RICH_TAG_MARKS[tag]) { inlineChildren(current, [...marks, { type: RICH_TAG_MARKS[tag] }], into); return; }
      if (tag === 'A') {
        const href = current.getAttribute('href') ?? '';
        if (!isSafeHref(href)) { fail(current, 'Link com endereço não permitido.'); return; }
        const attrs = { href };
        if (current.getAttribute('target') === '_blank') attrs.target = '_blank';
        const rel = (current.getAttribute('rel') ?? '').split(/\s+/).find((item) => item === 'nofollow' || item === 'sponsored');
        if (rel) attrs.rel = rel;
        inlineChildren(current, [...marks, { type: 'link', attrs }], into);
        return;
      }
      if (tag === 'SPAN') { inlineChildren(current, marks, into); return; }
      fail(current);
    }

    function inlineChildren(parent, marks, into) {
      for (const child of parent.childNodes) inlineNode(child, marks, into);
    }

    function parseBlock(current) {
      if (current.nodeType !== Node.ELEMENT_NODE) return null;
      const special = firstCmsClass(current);
      if (special) return fail(current, `Conteúdo "${special}" só no painel.`);
      const tag = current.tagName;
      const inline = [];
      if (tag === 'P' || tag === 'H2' || tag === 'H3' || tag === 'H4') {
        inlineChildren(current, [], inline);
        const align = alignOf(current);
        if (tag === 'P') return [{ type: 'paragraph', ...(align ? { attrs: { align } } : {}), ...(inline.length > 0 ? { content: inline } : {}) }];
        return [{ type: 'heading', attrs: { level: Number(tag[1]), ...(align ? { align } : {}) }, ...(inline.length > 0 ? { content: inline } : {}) }];
      }
      if (tag === 'BLOCKQUOTE') {
        const content = blocksOf(current);
        return content.length > 0 ? [{ type: 'blockquote', content }] : fail(current, 'Citação vazia.');
      }
      if (tag === 'UL' || tag === 'OL') {
        const items = [];
        for (const child of current.children) {
          if (child.tagName !== 'LI') { fail(child); continue; }
          const content = blocksOf(child);
          items.push({ type: 'listItem', content: content.length > 0 ? content : [{ type: 'paragraph' }] });
        }
        if (items.length === 0) return fail(current, 'Lista vazia.');
        const start = tag === 'OL' ? Number(current.getAttribute('start') ?? 1) : 1;
        return [{ type: tag === 'UL' ? 'bulletList' : 'orderedList', ...(start > 1 ? { attrs: { start } } : {}), content: items }];
      }
      if (tag === 'DIV') return blocksOf(current);
      return fail(current);
    }

    function blocksOf(parent) {
      const blocks = [];
      let pending = null;
      const flush = () => {
        if (pending) { blocks.push({ type: 'paragraph', ...(pending.length > 0 ? { content: pending } : {}) }); pending = null; }
      };
      for (const current of parent.childNodes) {
        if (current.nodeType === Node.TEXT_NODE) {
          if (!current.nodeValue) continue;
          if (!current.nodeValue.trim() && !pending) continue;
          pending ??= [];
          pending.push({ type: 'text', text: current.nodeValue });
          continue;
        }
        if (current.nodeType !== Node.ELEMENT_NODE) continue;
        if (RICH_BLOCK_TAGS.has(current.tagName) || current.tagName === 'BR') {
          if (current.tagName === 'BR') { pending ??= []; pending.push({ type: 'hardBreak' }); continue; }
          flush();
          const parsed = parseBlock(current);
          if (parsed) blocks.push(...parsed);
          continue;
        }
        pending ??= [];
        inlineNode(current, [], pending);
      }
      flush();
      return blocks;
    }

    const content = blocksOf(root);
    if (unsupported) return { unsupported };
    return { doc: { type: 'doc', content } };
  }

  function inlineToHtml(nodes) {
    return (nodes ?? []).map((current) => {
      if (current.type === 'hardBreak') return '<br>';
      if (current.type !== 'text') return '';
      let html = escapeHtml(current.text);
      for (const mark of current.marks ?? []) {
        if (mark.type === 'link') {
          const href = mark.attrs?.href;
          if (typeof href !== 'string' || !isSafeHref(href)) continue;
          const target = mark.attrs?.target === '_blank' ? ' target="_blank" rel="noopener noreferrer"' : '';
          const rel = mark.attrs?.rel ? ` rel="${mark.attrs.rel}"` : '';
          html = `<a href="${escapeHtml(href)}"${target}${rel}>${html}</a>`;
        } else if (RICH_MARK_TAGS[mark.type]) {
          html = `<${RICH_MARK_TAGS[mark.type]}>${html}</${RICH_MARK_TAGS[mark.type]}>`;
        }
      }
      return html;
    }).join('');
  }

  function blockToHtml(current) {
    if (!isObject(current)) return '';
    if (current.type === 'paragraph') {
      const align = current.attrs?.align ? ` class="cms-align-${current.attrs.align}"` : '';
      return `<p${align}>${inlineToHtml(current.content)}</p>`;
    }
    if (current.type === 'heading') {
      const level = [2, 3, 4].includes(current.attrs?.level) ? current.attrs.level : 2;
      const align = current.attrs?.align ? ` class="cms-align-${current.attrs.align}"` : '';
      return `<h${level}${align}>${inlineToHtml(current.content)}</h${level}>`;
    }
    if (current.type === 'blockquote') return `<blockquote>${(current.content ?? []).map(blockToHtml).join('')}</blockquote>`;
    if (current.type === 'bulletList' || current.type === 'orderedList') {
      const tag = current.type === 'bulletList' ? 'ul' : 'ol';
      const start = tag === 'ol' && current.attrs?.start > 1 ? ` start="${current.attrs.start}"` : '';
      return `<${tag}${start}>${(current.content ?? []).map((item) => `<li>${(item.content ?? []).map(blockToHtml).join('')}</li>`).join('')}</${tag}>`;
    }
    return '';
  }

  function richTextToHtml(doc) {
    return (doc?.content ?? []).map(blockToHtml).join('');
  }

  /** Validação de reserva quando o schema do CMS não está no navegador. */
  function localRichTextCheck(doc) {
    const limits = { depth: 12 };
    const checkInline = (items, depth) => (items ?? []).every((item) => {
      if (!isObject(item)) return false;
      if (item.type === 'hardBreak') return true;
      if (item.type !== 'text' || typeof item.text !== 'string' || item.text.length === 0) return false;
      return (item.marks ?? []).every((mark) => {
        if (!isObject(mark)) return false;
        if (mark.type === 'link') return typeof mark.attrs?.href === 'string' && isSafeHref(mark.attrs.href);
        return typeof RICH_MARK_TAGS[mark.type] === 'string';
      });
    });
    const checkBlocks = (blocks, depth) => {
      if (depth > limits.depth) return false;
      return (blocks ?? []).every((block) => {
        if (!isObject(block)) return false;
        if (block.type === 'paragraph') return checkInline(block.content, depth);
        if (block.type === 'heading') return [2, 3, 4].includes(block.attrs?.level) && checkInline(block.content, depth);
        if (block.type === 'blockquote') return Array.isArray(block.content) && block.content.length > 0 && checkBlocks(block.content, depth + 1);
        if (block.type === 'bulletList' || block.type === 'orderedList') {
          return Array.isArray(block.content) && block.content.every((item) => item?.type === 'listItem' && Array.isArray(item.content) && checkBlocks(item.content, depth + 1));
        }
        return false;
      });
    };
    if (!isRichDoc(doc)) return { error: 'Documento de texto inválido.' };
    if (!checkBlocks(doc.content, 1)) return { error: 'Documento de texto fora do formato aceito.' };
    return { doc };
  }

  function validateRichText(doc) {
    const schema = window.velocityRichTextSchema;
    if (schema && typeof schema.safeParse === 'function') {
      const result = schema.safeParse(doc);
      if (result.success) return { doc: result.data };
      return { error: result.error?.issues?.[0]?.message ?? 'Documento de texto inválido.' };
    }
    return localRichTextCheck(doc);
  }

  // ---------------------------------------------------------------------------
  // Modelo de campos
  // ---------------------------------------------------------------------------

  function sectionBlock(sectionId) {
    const list = state.working?.[state.bodyField?.key];
    return Array.isArray(list) ? list.find((item) => item?.id === sectionId) : undefined;
  }

  // The Velocity API intentionally returns entry data in its stored form,
  // keyed by permanent field and block IDs. Components and the inline marks
  // use stable model keys. Translate at the API boundary in both directions.
  function mapStoredFields(fields, data, direction, blocks = []) {
    if (!isObject(data)) return data;
    const result = {};
    for (const [storedKey, value] of Object.entries(data)) {
      const field = fields.find((item) => item?.id === storedKey || item?.key === storedKey);
      const outputKey = field ? (direction === 'public' ? field.key : field.id) : storedKey;
      result[outputKey] = field ? mapStoredValue(field, value, direction, blocks) : value;
    }
    return result;
  }

  function mapStoredValue(field, value, direction, blocks) {
    if (value === null || value === undefined) return value;
    if (field.type === 'group') {
      return mapStoredFields(field.options?.fields ?? [], value, direction, blocks);
    }
    if (field.type === 'list') {
      const item = field.options?.of;
      if (item?.type === 'group' && Array.isArray(value)) {
        const fields = item.options?.fields ?? [];
        return value.map((row) => mapStoredFields(fields, row, direction, blocks));
      }
      return value;
    }
    if (field.type === 'blocks' && Array.isArray(value)) {
      return value.map((section) => {
        const block = blocks.find((item) => item?.id === section?.block || item?.key === section?.block);
        if (!block) return section;
        return {
          ...section,
          block: direction === 'public' ? block.key : block.id,
          data: mapStoredFields(block.fields ?? [], section.data, direction, blocks),
        };
      });
    }
    return value;
  }

  function mapEntry(entry, direction) {
    if (!entry || !state.pageType) return entry;
    const mapData = (data) => mapStoredFields(state.pageType.fields ?? [], data, direction, state.blocksList ?? []);
    return {
      ...entry,
      data: mapData(entry.data),
      ...(entry.published ? { published: { ...entry.published, data: mapData(entry.published.data) } } : {}),
    };
  }

  function sectionData(sectionId) {
    return sectionBlock(sectionId)?.data ?? {};
  }

  function sectionIndex(sectionId) {
    const list = state.working?.[state.bodyField?.key];
    return Array.isArray(list) ? list.findIndex((item) => item?.id === sectionId) : -1;
  }

  /** O campo do modelo no caminho de uma marca (`items.0.text`, `photoAlt`). */
  function fieldAt(definition, path) {
    let fields = definition?.fields ?? [];
    let found = null;
    for (const part of segments(path)) {
      if (typeof part === 'number') {
        if (!found || found.type !== 'list') return null;
        const of = found.options?.of;
        if (Array.isArray(of)) { fields = of; found = null; }
        else if (isObject(of)) { found = of; fields = of.type === 'group' ? (of.options?.fields ?? []) : []; }
        else return null;
        continue;
      }
      if (!Array.isArray(fields)) return null;
      const next = fields.find((field) => field?.key === part);
      if (!next) return null;
      found = next;
      fields = next.type === 'group' ? (next.options?.fields ?? []) : [];
    }
    return found;
  }

  function fullPath(sectionId, path) {
    const index = sectionIndex(sectionId);
    return index >= 0 ? `${state.bodyField.key}.${index}.data.${path}` : path;
  }

  function describePath(path) {
    const parts = segments(path);
    if (state.bodyField && parts[0] === state.bodyField.key && typeof parts[1] === 'number') {
      const section = state.working?.[state.bodyField.key]?.[parts[1]];
      const definition = state.blocks.get(section?.block);
      const fieldPath = parts.slice(3).join('.');
      let fields = definition?.fields ?? [];
      let found = null;
      let rest = 0;
      for (const part of segments(fieldPath)) {
        if (rest > 0) { rest += 1; continue; }
        if (typeof part === 'number') {
          if (!found || found.type !== 'list') { rest += 1; continue; }
          const of = found.options?.of;
          if (Array.isArray(of)) { fields = of; found = null; }
          else if (isObject(of)) { fields = of.type === 'group' ? (of.options?.fields ?? []) : []; found = of; }
          else rest += 1;
          continue;
        }
        const next = Array.isArray(fields) ? fields.find((field) => field?.key === part) : null;
        if (!next) { rest += 1; continue; }
        found = next;
        fields = next.type === 'group' ? (next.options?.fields ?? []) : [];
      }
      const sectionLabel = localized(definition?.label) ?? section?.block ?? 'Seção';
      return `${sectionLabel} · ${found ? fieldLabel(found) : fieldPath || 'conteúdo'}${rest > 0 ? ' · detalhe' : ''}`;
    }
    return path;
  }

  // ---------------------------------------------------------------------------
  // Histórico local (desfazer/refazer)
  // ---------------------------------------------------------------------------

  function pushHistory(path, sectionId) {
    const now = Date.now();
    const last = state.lastStep;
    if (last && last.path === path && last.sectionId === sectionId && now - last.at < COALESCE_MS) {
      last.at = now;
      state.future = [];
      return;
    }
    state.history.push({ data: clone(state.working), path, sectionId, at: now });
    if (state.history.length > HISTORY_LIMIT) state.history.shift();
    state.lastStep = state.history[state.history.length - 1];
    state.future = [];
  }

  function undo() {
    const step = state.history.pop();
    if (!step) return;
    state.future.push({ data: clone(state.working), path: step.path, sectionId: step.sectionId, at: Date.now() });
    state.working = step.data;
    state.lastStep = null;
    afterHistory('Desfeito');
  }

  function redo() {
    const step = state.future.pop();
    if (!step) return;
    state.history.push({ data: clone(state.working), path: step.path, sectionId: step.sectionId, at: Date.now() });
    state.working = step.data;
    state.lastStep = null;
    afterHistory('Refeito');
  }

  function afterHistory(message) {
    syncDirty();
    renderAll({ force: true });
    scheduleBackup();
    updateBar();
    setStatus(message);
  }

  // ---------------------------------------------------------------------------
  // Alterações
  // ---------------------------------------------------------------------------

  function applyChange(sectionId, path, value, options = {}) {
    const data = sectionData(sectionId);
    const before = readPath(data, path);
    if (same(before, value)) return;
    pushHistory(path, sectionId);
    writePath(data, path, value);
    state.edited.add(fullPath(sectionId, path));
    syncDirty();
    scheduleBackup();
    for (const control of state.controls) {
      if (control === options.control) continue;
      if (control.sectionId === sectionId && control.path === path) renderControl(control, { force: true });
    }
    updateBar();
  }

  function syncDirty() {
    state.dirty = !same(state.working, state.base);
  }

  // ---------------------------------------------------------------------------
  // Barra
  // ---------------------------------------------------------------------------

  function actionButton(label, action, extra = {}) {
    const paths = {
      undo: ['M3 7v6h6', 'M5 13a8 8 0 1 0 2-5L3 13'],
      redo: ['M21 7v6h-6', 'M19 13a8 8 0 1 1-2-5L21 13'],
      preview: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'],
      save: ['M5 3h12l4 4v14H3V3h2Z', 'M7 3v6h10V3', 'M7 21v-8h10v8'],
      publish: ['M12 16V3', 'm7 8 5-5 5 5', 'M4 14v6h16v-6'],
      coverage: ['M4 5h16', 'M4 12h16', 'M4 19h16', 'M8 5h.01', 'M8 12h.01', 'M8 19h.01'],
      exit: ['M10 17l5-5-5-5', 'M15 12H3', 'M21 3v18'],
      desktop: ['M3 4h18v13H3z', 'M8 21h8', 'M12 17v4'],
      tablet: ['M6 3h12v18H6z', 'M11 18h2'],
      mobile: ['M8 2h8v20H8z', 'M11 18h2'],
    };
    const button = node('button', {
      type: 'button',
      class: `velocity-inline-action${extra.primary ? ' is-primary' : ''}${extra.icon ? ' has-icon' : ''}`,
      title: extra.title,
      'aria-label': extra.title ?? label,
      onclick: action,
    }, [
      extra.icon ? node('svg', { class: 'velocity-inline-icon', viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' }, paths[extra.icon].map((d) => node('path', { d }))) : null,
      node('span', { class: 'velocity-inline-action-label', text: label }),
    ]);
    return button;
  }

  function buildBar() {
    const status = node('span', { class: 'velocity-inline-status', role: 'status', 'aria-live': 'polite' });
    const presence = node('span', { class: 'velocity-inline-presence', 'aria-live': 'polite' });
    const buttons = {};
    buttons.undo = actionButton('Desfazer', () => undo(), { title: 'Desfazer (Ctrl+Z)', icon: 'undo' });
    buttons.redo = actionButton('Refazer', () => redo(), { title: 'Refazer (Ctrl+Shift+Z)', icon: 'redo' });
    buttons.save = actionButton('Salvar rascunho', () => { save(); }, { primary: true, icon: 'save' });
    buttons.publish = actionButton('Publicar', () => { publish(); }, { icon: 'publish' });
    buttons.desktop = actionButton('Desktop', () => setViewport('desktop'), { title: 'Visualizar em desktop', icon: 'desktop' });
    buttons.tablet = actionButton('Tablet', () => setViewport('tablet'), { title: 'Simular tablet', icon: 'tablet' });
    buttons.mobile = actionButton('Celular', () => setViewport('mobile'), { title: 'Simular celular', icon: 'mobile' });
    buttons.preview = actionButton('Prévia', () => setPreview(!state.preview), { title: 'Alternar prévia do conteúdo atual', icon: 'preview' });
    buttons.coverage = actionButton('Cobertura', () => openCoverage(), { icon: 'coverage' });
    buttons.exit = actionButton('Sair', () => exitEditor(), { icon: 'exit' });
    const bar = node('div', { class: 'velocity-inline-bar', role: 'toolbar', 'aria-label': 'Editor da página' }, [
      node('span', { class: 'velocity-inline-brand', text: 'PowerRH · Editar página' }),
      status,
      presence,
      node('span', { class: 'velocity-inline-view-actions', role: 'group', 'aria-label': 'Tamanho da prévia' }, [buttons.desktop, buttons.tablet, buttons.mobile]),
      node('span', { class: 'velocity-inline-bar-actions' }, [buttons.undo, buttons.redo, buttons.preview, buttons.save, buttons.publish, buttons.coverage, buttons.exit]),
    ]);
    document.body.append(bar);
    state.bar = bar;
    state.statusEl = status;
    state.presenceEl = presence;
    state.buttons = buttons;
    updateBar();
  }

  function setViewport(viewport) {
    if (!['desktop', 'tablet', 'mobile'].includes(viewport)) return;
    state.viewport = viewport;
    document.body.classList.remove('velocity-inline-viewport-tablet', 'velocity-inline-viewport-mobile');
    if (viewport !== 'desktop') document.body.classList.add(`velocity-inline-viewport-${viewport}`);
    for (const key of ['desktop', 'tablet', 'mobile']) {
      state.buttons[key]?.setAttribute('aria-pressed', String(key === viewport));
    }
    setStatus(`Prévia ${viewport === 'mobile' ? 'mobile' : viewport} · o conteúdo ainda não foi publicado`);
  }

  function setPreview(enabled) {
    state.preview = Boolean(enabled);
    document.body.classList.toggle('velocity-inline-preview-mode', state.preview);
    for (const control of state.controls) {
      if (control.kind === 'text' || control.kind === 'richtext') {
        control.element.contentEditable = state.preview ? 'false' : (control.kind === 'richtext' ? 'true' : (PLAIN_TEXT_ONLY ? 'plaintext-only' : 'true'));
      }
    }
    if (state.preview) hideRichToolbar();
    state.buttons.preview?.setAttribute('aria-pressed', String(state.preview));
    state.buttons.preview.querySelector('.velocity-inline-action-label').textContent = state.preview ? 'Voltar a editar' : 'Prévia';
    setStatus(state.preview ? 'Prévia do conteúdo atual · ainda não publicado' : 'Edição ativa');
  }

  function updateBar() {
    if (!state.bar) return;
    state.buttons.undo.disabled = state.history.length === 0;
    state.buttons.redo.disabled = state.future.length === 0;
    state.buttons.save.disabled = !state.dirty || state.conflict;
    state.buttons.publish.disabled = state.conflict || state.staleRevision || differences(state.entry.published?.data ?? {}, state.working).length === 0;
    state.buttons.publish.title = state.conflict ? 'Resolva o conflito antes de publicar' : state.staleRevision ? 'Recarregue: a página mudou no servidor' : 'Publicar alterações';
    const others = state.presence?.others ?? [];
    state.presenceEl.textContent = others.length > 0 ? `Também aqui: ${others.map((person) => person.name || 'alguém').join(', ')}` : '';
  }

  // ---------------------------------------------------------------------------
  // Controles
  // ---------------------------------------------------------------------------

  function report(sectionId, path, status, note) {
    state.report.push({ sectionId, path, status, note });
  }

  function markInvalid(control, reason) {
    control.element.classList.add('velocity-inline-invalid');
    control.element.setAttribute('aria-invalid', 'true');
    control.element.title = reason ?? 'Não foi possível converter esta formatação.';
    setStatus(`Formatação não suportada em “${fieldLabel(control.field)}”: ${reason ?? 'abra no painel.'}`, 'warn');
  }

  function markValid(control) {
    control.element.classList.remove('velocity-inline-invalid');
    control.element.removeAttribute('aria-invalid');
    control.element.removeAttribute('title');
  }

  function labelElement(element, field, kind) {
    element.setAttribute('role', 'textbox');
    element.setAttribute('aria-label', `Editar ${fieldLabel(field)}${kind ? ` (${kind})` : ''}`);
    element.setAttribute('tabindex', '0');
  }

  function connectText(sectionId, element, path, field, options = {}) {
    const control = { kind: 'text', sectionId, element, path, field, initial: element.textContent ?? '', touched: false };
    const value = readPath(sectionData(sectionId), path);
    if (typeof value === 'string') element.textContent = value;
    element.contentEditable = PLAIN_TEXT_ONLY ? 'plaintext-only' : 'true';
    element.spellcheck = false;
    element.classList.add('velocity-inline-text');
    labelElement(element, field);
    element.addEventListener('focus', () => { state.at = `${state.bodyField.key}.${sectionId}.${path}`; });
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !field.options?.multiline) { event.preventDefault(); element.blur(); }
      if (event.key === 'Escape') element.blur();
    });
    element.addEventListener('paste', (event) => {
      event.preventDefault();
      const text = event.clipboardData?.getData('text/plain') ?? '';
      document.execCommand('insertText', false, text);
    });
    element.addEventListener('input', () => {
      control.touched = true;
      applyChange(sectionId, path, element.textContent ?? '', { control });
    });
    state.controls.push(control);
    report(sectionId, path, options.fallback ? 'fallback' : 'marked', options.fallback ? 'Conectado por texto (sem marca explícita).' : undefined);
    return control;
  }

  function connectRichText(sectionId, element, path, field) {
    const value = readPath(sectionData(sectionId), path);
    if (isRichDoc(value)) {
      const probe = node('div', { html: richTextToHtml(value) });
      const parsed = parseRichText(probe);
      if (!parsed.doc) { report(sectionId, path, 'blocked', parsed.unsupported); return null; }
      element.innerHTML = richTextToHtml(value);
    } else if (typeof value === 'string' && value.trim()) {
      const doc = textToDoc(value);
      element.innerHTML = richTextToHtml(doc);
    } else {
      const parsed = parseRichText(element);
      if (!parsed.doc) { report(sectionId, path, 'blocked', parsed.unsupported); return null; }
    }
    const control = { kind: 'richtext', sectionId, element, path, field, initial: element.innerHTML, touched: false };
    element.contentEditable = 'true';
    element.spellcheck = true;
    element.classList.add('velocity-inline-text', 'velocity-inline-richtext');
    labelElement(element, field, 'texto formatado');
    element.addEventListener('focus', () => { state.at = `${state.bodyField.key}.${sectionId}.${path}`; openRichToolbar(control); });
    element.addEventListener('blur', () => {
      setTimeout(() => {
        if (state.richControl === control && !state.richToolbar?.contains(document.activeElement)) hideRichToolbar();
      }, 0);
    });
    element.addEventListener('keyup', () => positionRichToolbar());
    element.addEventListener('mouseup', () => positionRichToolbar());
    element.addEventListener('paste', (event) => {
      event.preventDefault();
      const text = event.clipboardData?.getData('text/plain') ?? '';
      document.execCommand('insertText', false, text);
    });
    element.addEventListener('input', () => { control.touched = true; handleRichInput(control); });
    state.controls.push(control);
    report(sectionId, path, 'marked');
    return control;
  }

  function handleRichInput(control) {
    const parsed = parseRichText(control.element);
    if (!parsed.doc) { markInvalid(control, parsed.unsupported); return; }
    const checked = validateRichText(parsed.doc);
    if (checked.error) { markInvalid(control, checked.error); return; }
    markValid(control);
    applyChange(control.sectionId, control.path, checked.doc, { control });
  }

  function connectImage(sectionId, element, path, field, altPath) {
    if (element.tagName !== 'IMG') { report(sectionId, path, 'missing', 'A marca de imagem não está num <img>.'); return; }
    const control = { kind: 'image', sectionId, element, path, field, altPath, initialSrc: element.getAttribute('src') ?? '' };
    const value = readPath(sectionData(sectionId), path);
    if (typeof value === 'string' && value) {
      const saved = state.media.find((item) => item.name === value);
      if (saved) element.src = saved.url;
    }
    element.classList.add('velocity-inline-image');
    element.setAttribute('tabindex', '0');
    element.setAttribute('role', 'button');
    element.setAttribute('aria-label', `Editar imagem: ${fieldLabel(field)}`);
    const open = (event) => {
      event.preventDefault();
      event.stopPropagation();
      openImageDialog(control);
    };
    element.addEventListener('click', open);
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') open(event);
    });
    state.controls.push(control);
    report(sectionId, path, 'marked');
    if (altPath) {
      const altField = fieldAt(state.blocks.get(sectionBlock(sectionId)?.block), altPath);
      const altControl = { kind: 'alt', sectionId, element, path: altPath, field: altField ?? { key: altPath }, initial: element.getAttribute('alt') ?? '', touched: false };
      const altValue = readPath(sectionData(sectionId), altPath);
      if (typeof altValue === 'string') element.alt = altValue;
      state.controls.push(altControl);
      report(sectionId, altPath, 'marked', 'Editado pelo painel da imagem.');
    }
  }

  /** Um campo de texto marcado no próprio <img>: edita o alt por um painel pequeno. */
  function connectAlt(sectionId, element, path, field) {
    if (element.tagName !== 'IMG') { report(sectionId, path, 'missing', 'A marca de alt não está num <img>.'); return; }
    const control = { kind: 'alt', sectionId, element, path, field, initial: element.getAttribute('alt') ?? '', touched: false };
    const value = readPath(sectionData(sectionId), path);
    if (typeof value === 'string') element.alt = value;
    element.classList.add('velocity-inline-image');
    element.setAttribute('tabindex', '0');
    element.setAttribute('role', 'button');
    element.setAttribute('aria-label', `Editar descrição da imagem: ${fieldLabel(field)}`);
    const open = () => {
      const { wrapper, control: input } = dialogInput({ id: 'velocity-inline-alt-only', label: 'Descrição da imagem (alt)', value: element.getAttribute('alt') ?? '' });
      openDialog({
        title: `Descrição de “${fieldLabel(field)}”`,
        body: wrapper,
        actions: [
          { label: 'Cancelar', tone: 'secondary' },
          {
            label: 'Salvar',
            tone: 'primary',
            onClick: () => {
              control.touched = true;
              element.alt = input.value;
              applyChange(sectionId, path, input.value, { control });
              return true;
            },
          },
        ],
      });
    };
    element.addEventListener('click', open);
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
    });
    state.controls.push(control);
    report(sectionId, path, 'marked');
  }

  function connectUrl(sectionId, element, path, field) {
    const control = { kind: 'url', sectionId, element, path, field, initialHref: element.getAttribute('href') ?? '' };
    const value = readPath(sectionData(sectionId), path);
    const shown = typeof value === 'string' ? value : isObject(value) ? value.href : undefined;
    if (typeof shown === 'string' && element.tagName === 'A') element.href = shown;
    element.classList.add('velocity-inline-link');
    element.addEventListener('click', (event) => {
      // Um texto editável dentro do link (ex.: o rótulo do botão) cuida do próprio clique.
      if (event.target instanceof Element && event.target !== element && event.target.closest('[contenteditable="true"], [contenteditable="plaintext-only"]')) return;
      event.preventDefault();
      event.stopPropagation();
      openLinkDialog(control);
    });
    element.addEventListener('keydown', (event) => {
      if (element.tagName !== 'A' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openLinkDialog(control); }
    });
    state.controls.push(control);
    report(sectionId, path, 'marked');
  }

  function connectSelect(sectionId, element, path, field) {
    const control = { kind: 'select', sectionId, element, path, field };
    element.classList.add('velocity-inline-select');
    element.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); openSelectDialog(control); });
    element.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openSelectDialog(control); } });
    state.controls.push(control);
    report(sectionId, path, 'marked');
  }

  function connectOptionLabels(sectionId, element, paths) {
    const valid = paths.map((path) => ({ path, field: fieldAt(state.blocks.get(sectionBlock(sectionId)?.block), path) }))
      .filter(({ path, field }) => {
        if (field?.type === 'text') return true;
        report(sectionId, path, 'missing', 'Opção não corresponde a um campo de texto do modelo.');
        return false;
      });
    if (valid.length === 0) return;
    const control = { kind: 'optionLabels', sectionId, element, paths: valid.map(({ path }) => path) };
    const open = (event) => {
      event.preventDefault();
      event.stopPropagation();
      openOptionLabelsDialog(control, valid);
    };
    element.classList.add('velocity-inline-select');
    element.addEventListener('click', open);
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') open(event);
    });
    state.controls.push(control);
    for (const { path } of valid) report(sectionId, path, 'marked');
  }

  function openOptionLabelsDialog(control, fields) {
    const rows = fields.map(({ path, field }, index) => {
      const { wrapper, control: input } = dialogInput({
        id: `velocity-inline-option-${index}`,
        label: fieldLabel(field),
        value: readPath(sectionData(control.sectionId), path) ?? '',
      });
      return { path, input, wrapper };
    });
    openDialog({
      title: 'Opções do formulário',
      description: 'Edite os rótulos sem alterar a estrutura do formulário.',
      body: node('div', { class: 'velocity-inline-option-fields' }, rows.map((row) => row.wrapper)),
      actions: [
        { label: 'Cancelar', tone: 'secondary' },
        {
          label: 'Aplicar opções',
          tone: 'primary',
          onClick: () => {
            for (const row of rows) applyChange(control.sectionId, row.path, row.input.value);
            renderControl(control, { force: true });
            return false;
          },
        },
      ],
    });
  }

  function renderControl(control, options = {}) {
    const value = readPath(sectionData(control.sectionId), control.path);
    const focused = control.element === document.activeElement;
    if (control.kind === 'text') {
      if (focused && !options.force) return;
      control.element.textContent = typeof value === 'string' ? value : value === undefined && !control.touched ? control.initial : '';
    } else if (control.kind === 'alt') {
      control.element.alt = typeof value === 'string' ? value : control.touched ? '' : control.initial;
    } else if (control.kind === 'richtext') {
      if (focused && !options.force) return;
      if (isRichDoc(value)) {
        const html = richTextToHtml(value);
        if (html || value.content.length === 0) control.element.innerHTML = html;
      } else if (value === undefined && !control.touched) control.element.innerHTML = control.initial;
    } else if (control.kind === 'image') {
      if (typeof value === 'string' && value) {
        control.removed = false;
        const saved = state.media.find((item) => item.name === value);
        if (saved) control.element.src = saved.url;
      } else if (value === '') {
        control.removed = true;
      } else if (value === undefined) {
        control.element.src = control.initialSrc;
      }
      control.element.style.opacity = control.removed ? '0.35' : '';
      if (control.removed) control.element.title = 'Imagem removida do conteúdo. Recarregue a página para ver o layout final.';
      else control.element.removeAttribute('title');
    } else if (control.kind === 'url') {
      const shown = typeof value === 'string' ? value : isObject(value) ? value.href : undefined;
      if (control.element.tagName === 'A') control.element.href = typeof shown === 'string' ? shown : control.initialHref;
    } else if (control.kind === 'select') {
      renderSelectValue(control);
    } else if (control.kind === 'optionLabels') {
      for (const path of control.paths) {
        const option = [...control.element.options].find((item) => item.dataset.inlineOptionField === path);
        const value = readPath(sectionData(control.sectionId), path);
        if (!option || typeof value !== 'string') continue;
        option.textContent = value;
        if (option.dataset.inlineOptionRole !== 'placeholder') option.value = value;
      }
    }
  }

  function renderAll(options = {}) {
    for (const control of state.controls) renderControl(control, options);
  }

  function collectControls() {
    state.controls = [];
    state.report = [];
    const covered = new Set();
    for (const section of document.querySelectorAll('[data-inline-section]')) {
      const sectionId = section.dataset.inlineSection;
      const block = sectionBlock(sectionId);
      const definition = state.blocks.get(block?.block);
      if (!block || !definition) { report(sectionId, '', 'missing', 'Seção sem modelo correspondente.'); continue; }
      for (const select of section.querySelectorAll('[data-inline-options]')) {
        const paths = select.dataset.inlineOptions.split(',').map((path) => path.trim()).filter(Boolean);
        connectOptionLabels(sectionId, select, paths);
        for (const path of paths) covered.add(path.split('.')[0]);
      }
      for (const marked of section.querySelectorAll('[data-inline-field]')) {
        const path = marked.dataset.inlineField;
        if (!path) continue;
        const field = fieldAt(definition, path);
        if (!field) { report(sectionId, path, 'missing', 'Marca sem campo correspondente no modelo.'); continue; }
        covered.add(path.split('.')[0]);
        const altPath = marked.dataset.inlineAlt;
        if (field.type === 'image') connectImage(sectionId, marked, path, field, altPath);
        else if (field.type === 'richtext') connectRichText(sectionId, marked, path, field);
        else if (field.type === 'url') connectUrl(sectionId, marked, path, field);
        else if (field.type === 'link') connectUrl(sectionId, marked, path, field);
        else if (field.type === 'select') connectSelect(sectionId, marked, path, field);
        else if (field.type === 'text' && marked.tagName === 'A' && marked.hasAttribute('href')) connectUrl(sectionId, marked, path, field);
        else if (field.type === 'text' && marked.tagName === 'IMG') connectAlt(sectionId, marked, path, field);
        else if (field.type === 'text' || field.type === 'email' || field.type === 'phone') connectText(sectionId, marked, path, field);
        else report(sectionId, path, 'missing', `Tipo "${field.type}" ainda não editável inline.`);
        if (altPath) covered.add(altPath.split('.')[0]);
      }
      for (const field of definition.fields ?? []) {
        if (covered.has(field.key)) continue;
        if (field.type === 'list' || field.type === 'blocks' || field.type === 'group') {
          const hasChildren = state.controls.some((control) => control.sectionId === sectionId && control.path.startsWith(`${field.key}.`));
          if (hasChildren) continue;
        }
        fallbackField(section, sectionId, definition, field);
      }
    }
    const rendered = new Set([...document.querySelectorAll('[data-inline-section]')].map((element) => element.dataset.inlineSection));
    for (const section of state.working?.[state.bodyField.key] ?? []) {
      if (!rendered.has(section.id)) report(section.id, '', 'missing', 'Seção existe na entrada, mas não foi renderizada nesta rota.');
    }
    for (const item of state.report) {
      if (item.status === 'missing' || item.status === 'blocked') console.warn(`[editor inline] ${item.status}: ${item.path || item.sectionId}${item.note ? ` (${item.note})` : ''}`);
    }
  }

  function fallbackField(section, sectionId, definition, field) {
    if (RETIRED_INLINE_FIELDS.has(`${definition.key}.${field.key}`)) {
      report(sectionId, field.key, 'retired', 'Campo legado sem elemento no layout atual. Dados preservados; aposentadoria oficial do esquema ainda pendente.');
      return;
    }
    const value = readPath(sectionData(sectionId), field.key);
    if (field.type === 'text' && typeof value === 'string' && value.trim()) {
      const match = matchDomText(section, value);
      if (match) {
        connectText(sectionId, match, field.key, field, { fallback: true });
        return;
      }
    }
    report(sectionId, field.key, 'missing', value === undefined ? 'Sem marca e sem valor na entrada.' : 'Sem marca explícita no HTML.');
  }

  function matchDomText(section, value) {
    const wanted = value.trim();
    if (!wanted) return null;
    const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, {
      acceptNode(current) {
        const parent = current.parentElement;
        if (!parent || parent.closest('script,style,button,input,textarea,select,[contenteditable]')) return NodeFilter.FILTER_REJECT;
        return (current.nodeValue ?? '').trim() === wanted ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const matches = [];
    while (walker.nextNode()) matches.push(walker.currentNode);
    if (matches.length !== 1) return null;
    const parent = matches[0].parentElement;
    return parent && parent.childNodes.length === 1 ? parent : null;
  }

  // ---------------------------------------------------------------------------
  // Painéis de edição de campo
  // ---------------------------------------------------------------------------

  function dialogInput({ id, label, value = '', type = 'text', placeholder, multiline = false }) {
    const control = multiline
      ? node('textarea', { id, class: 'velocity-inline-input', rows: 3, placeholder })
      : node('input', { id, class: 'velocity-inline-input', type, value, placeholder });
    if (multiline) control.value = value;
    const wrapper = node('div', { class: 'velocity-inline-form-row' }, [node('label', { for: id, text: label }), control]);
    return { wrapper, control };
  }

  function openLinkDialog(control) {
    const value = readPath(sectionData(control.sectionId), control.path);
    const current = control.element.tagName === 'A' ? control.element.getAttribute('href') ?? '' : (typeof value === 'string' ? value : value?.href ?? '');
    const { wrapper, control: input } = dialogInput({ id: 'velocity-inline-link-input', label: 'Endereço do link', value: current, placeholder: 'https://… ou /pagina' });
    const hint = node('p', { class: 'velocity-inline-hint', text: 'Aceita http(s), mailto, tel, um endereço do próprio site (/…) ou uma âncora (#…).' });
    const entryNote = isObject(value) && value.kind === 'entry'
      ? node('p', { class: 'velocity-inline-warning', text: 'Este link aponta para uma entrada do site. Aplicar troca por um endereço digitado.' })
      : null;
    openDialog({
      title: `Link de “${fieldLabel(control.field)}”`,
      body: node('div', {}, [wrapper, hint, entryNote]),
      actions: [
        { label: 'Cancelar', tone: 'secondary' },
        {
          label: 'Aplicar',
          tone: 'primary',
          onClick: () => {
            const href = input.value.trim();
            if (href && !isSafeHref(href)) { notify('Use um endereço http(s), mailto, tel, / ou #.', 'error'); return false; }
            const previous = readPath(sectionData(control.sectionId), control.path);
            const next = isObject(previous) && !Array.isArray(previous)
              ? { ...previous, kind: 'address', href }
              : href;
            applyChange(control.sectionId, control.path, next, { control });
            if (control.element.tagName === 'A') control.element.setAttribute('href', href);
            return true;
          },
        },
      ],
    });
  }

  function choiceLabel(field, choice) {
    return field.options?.labels?.[choice]?.['pt-BR'] ?? field.options?.labels?.[choice]?.en ?? choice;
  }

  function openSelectDialog(control) {
    const value = readPath(sectionData(control.sectionId), control.path);
    const choices = control.field.options?.choices ?? [];
    const list = node('div', { class: 'velocity-inline-choices', role: 'radiogroup', 'aria-label': fieldLabel(control.field) });
    for (const choice of choices) {
      const id = `velocity-inline-choice-${choice}`;
      const input = node('input', { type: 'radio', name: 'velocity-inline-choice', id, value: choice });
      input.checked = choice === value;
      const label = node('label', { for: id, text: choiceLabel(control.field, choice) });
      if (control.field.options?.swatches?.[choice]) label.prepend(node('span', { class: 'velocity-inline-swatch', style: `background:${control.field.options.swatches[choice]}` }));
      list.append(node('div', { class: 'velocity-inline-choice' }, [input, label]));
    }
    openDialog({
      title: `Escolher ${fieldLabel(control.field)}`,
      body: list,
      actions: [
        { label: 'Cancelar', tone: 'secondary' },
        {
          label: 'Aplicar',
          tone: 'primary',
          onClick: () => {
            const chosen = list.querySelector('input:checked')?.value;
            if (chosen === undefined) return false;
            applyChange(control.sectionId, control.path, chosen, { control });
            renderSelectValue(control);
            return true;
          },
        },
      ],
    });
  }

  function renderSelectValue(control) {
    const value = readPath(sectionData(control.sectionId), control.path);
    if (value === undefined) return;
    if (control.element.tagName === 'SELECT') { control.element.value = value; return; }
    control.element.textContent = choiceLabel(control.field, value);
    control.element.dataset.inlineValue = value;
  }

  function openImageDialog(control) {
    const currentName = readPath(sectionData(control.sectionId), control.path);
    const currentAlt = control.altPath ? readPath(sectionData(control.sectionId), control.altPath) : control.element.getAttribute('alt');
    const preview = node('img', { class: 'velocity-inline-preview', src: control.element.currentSrc || control.element.src, alt: '' });
    const file = node('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'velocity-inline-input', 'aria-label': 'Escolher nova imagem' });
    const alt = control.altPath ? dialogInput({ id: 'velocity-inline-alt-input', label: 'Descrição da imagem (alt)', value: typeof currentAlt === 'string' ? currentAlt : '' }) : null;
    const note = node('p', { class: 'velocity-inline-hint', text: state.upload ? `PNG, JPEG ou WebP até ${Math.round((state.upload.maxBytes ?? 0) / 1024 / 1024)} MB.` : 'Envio de imagens indisponível nesta instalação.' });
    const message = node('p', { class: 'velocity-inline-form-message', role: 'status', 'aria-live': 'polite' });
    file.addEventListener('change', () => {
      const chosen = file.files?.[0];
      if (!chosen) return;
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(chosen.type)) { message.textContent = 'Escolha um PNG, JPEG ou WebP.'; file.value = ''; return; }
      if (state.upload?.maxBytes && chosen.size > state.upload.maxBytes) { message.textContent = 'A imagem passa do tamanho máximo permitido.'; file.value = ''; return; }
      message.textContent = '';
      preview.src = URL.createObjectURL(chosen);
    });
    openDialog({
      title: `Imagem de “${fieldLabel(control.field)}”`,
      body: node('div', { class: 'velocity-inline-image-form' }, [preview, file, alt?.wrapper, note, message]),
      actions: [
        {
          label: 'Remover',
          tone: 'danger',
          onClick: () => {
            applyChange(control.sectionId, control.path, '', { control });
            if (control.altPath) applyChange(control.sectionId, control.altPath, '', {});
            return false;
          },
        },
        { label: 'Cancelar', tone: 'secondary' },
        {
          label: 'Salvar',
          tone: 'primary',
          onClick: async () => {
            const chosen = file.files?.[0];
            let name = typeof currentName === 'string' ? currentName : '';
            if (chosen) {
              message.textContent = 'Enviando…';
              const uploaded = await api(`/images?name=${encodeURIComponent(chosen.name)}`, { method: 'POST', headers: { 'content-type': chosen.type }, body: chosen });
              if (!uploaded.ok) { message.textContent = apiMessage(uploaded.body, uploaded.status); return true; }
              name = uploaded.body.name;
              state.media.push(uploaded.body);
              control.element.src = uploaded.body.url;
            }
            if (name) applyChange(control.sectionId, control.path, name, { control });
            if (control.altPath && alt) {
              applyChange(control.sectionId, control.altPath, alt.control.value, {});
              control.element.alt = alt.control.value;
            }
            message.textContent = 'Imagem atualizada.';
            return false;
          },
        },
      ],
    });
  }

  // ---------------------------------------------------------------------------
  // Toolbar de texto formatado
  // ---------------------------------------------------------------------------

  function ensureRichToolbar() {
    if (state.richToolbar) return state.richToolbar;
    const toolbar = node('div', { class: 'velocity-inline-richtext-toolbar', role: 'toolbar', 'aria-label': 'Formatação do texto', hidden: true });
    document.body.append(toolbar);
    state.richToolbar = toolbar;
    return toolbar;
  }

  function openRichToolbar(control) {
    const toolbar = ensureRichToolbar();
    state.richControl = control;
    toolbar.replaceChildren();
    const formats = control.field.options?.formats ?? ['bold', 'italic', 'underline', 'strike', 'link'];
    const add = (format, label, title, action) => {
      if (!formats.includes(format)) return;
      const button = node('button', { type: 'button', class: 'velocity-inline-rich-button', text: label, title, 'aria-label': title, 'aria-pressed': 'false', 'data-format': format });
      button.addEventListener('mousedown', (event) => event.preventDefault());
      button.addEventListener('click', action);
      toolbar.append(button);
    };
    add('bold', 'B', 'Negrito', () => runRichCommand('bold'));
    add('italic', 'I', 'Itálico', () => runRichCommand('italic'));
    add('underline', 'U', 'Sublinhado', () => runRichCommand('underline'));
    add('strike', 'S', 'Tachado', () => runRichCommand('strike'));
    add('link', 'Link', 'Link', () => openRichLinkDialog(control));
    toolbar.hidden = false;
    positionRichToolbar();
    updateRichToolbarState();
  }

  function hideRichToolbar() {
    if (state.richToolbar) state.richToolbar.hidden = true;
    state.richControl = null;
  }

  function positionRichToolbar() {
    const toolbar = state.richToolbar;
    const control = state.richControl;
    if (!toolbar || toolbar.hidden || !control) return;
    const selection = window.getSelection();
    let rect = null;
    if (selection && selection.rangeCount > 0 && control.element.contains(selection.anchorNode)) {
      const range = selection.getRangeAt(0).cloneRange();
      rect = range.getBoundingClientRect();
    }
    if (!rect || (rect.width === 0 && rect.height === 0)) rect = control.element.getBoundingClientRect();
    const own = toolbar.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - own.width - 8, rect.left));
    const top = rect.top - own.height - 8 < 8 ? rect.bottom + 8 : rect.top - own.height - 8;
    toolbar.style.left = `${left}px`;
    toolbar.style.top = `${top}px`;
  }

  function updateRichToolbarState() {
    if (!state.richToolbar) return;
    for (const button of state.richToolbar.querySelectorAll('[data-format]')) {
      const format = button.dataset.format;
      if (format === 'link') {
        button.setAttribute('aria-pressed', String(Boolean(anchorAroundSelection())));
        continue;
      }
      let pressed = false;
      try { pressed = document.queryCommandState(format); } catch { pressed = false; }
      button.setAttribute('aria-pressed', String(pressed));
    }
  }

  function runRichCommand(command) {
    const control = state.richControl;
    if (!control) return;
    control.element.focus();
    try { document.execCommand(command, false); } catch { /* comando indisponível */ }
    handleRichInput(control);
    updateRichToolbarState();
  }

  function anchorAroundSelection() {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return null;
    let current = selection.anchorNode;
    while (current && current !== document) {
      if (current.nodeType === Node.ELEMENT_NODE && current.tagName === 'A') return current;
      current = current.parentNode;
    }
    return null;
  }

  function saveSelection() {
    const selection = window.getSelection();
    state.savedRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0).cloneRange() : null;
  }

  function restoreSelection() {
    if (!state.savedRange) return;
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(state.savedRange);
  }

  function openRichLinkDialog(control) {
    saveSelection();
    const anchor = anchorAroundSelection();
    const { wrapper, control: input } = dialogInput({ id: 'velocity-inline-rich-link', label: 'Endereço do link', value: anchor?.getAttribute('href') ?? '', placeholder: 'https://… ou /pagina' });
    const hint = node('p', { class: 'velocity-inline-hint', text: 'Selecione o trecho que vira link antes de aplicar.' });
    openDialog({
      title: 'Link no texto',
      body: node('div', {}, [wrapper, hint]),
      actions: [
        ...(anchor ? [{ label: 'Remover link', tone: 'danger', onClick: () => { control.element.focus(); restoreSelection(); document.execCommand('unlink'); handleRichInput(control); return true; } }] : []),
        { label: 'Cancelar', tone: 'secondary' },
        {
          label: 'Aplicar',
          tone: 'primary',
          onClick: () => {
            const href = input.value.trim();
            if (!href) { control.element.focus(); restoreSelection(); document.execCommand('unlink'); handleRichInput(control); return true; }
            if (!isSafeHref(href)) { notify('Use um endereço http(s), mailto, tel, / ou #.', 'error'); return false; }
            control.element.focus();
            restoreSelection();
            document.execCommand('createLink', false, href);
            handleRichInput(control);
            return true;
          },
        },
      ],
    });
  }

  document.addEventListener('selectionchange', () => {
    if (!state.richToolbar || state.richToolbar.hidden) return;
    positionRichToolbar();
    updateRichToolbarState();
  });

  // ---------------------------------------------------------------------------
  // Salvamento, conflito e publicação
  // ---------------------------------------------------------------------------

  async function save() {
    if (state.savePromise) return state.savePromise;
    state.savePromise = doSave().finally(() => { state.savePromise = null; });
    return state.savePromise;
  }

  async function doSave() {
    if (!state.entry || !state.dirty) { setStatus('Nada para salvar.'); return true; }
    setStatus('Salvando…');
    try {
      const result = await api(`/entries/${encodeURIComponent(state.entry.id)}`, jsonRequest('PATCH', {
        slug: state.entry.slug,
        data: mapStoredFields(state.pageType.fields ?? [], state.working, 'stored', state.blocksList ?? []),
        expectedRevision: state.entry.revision,
      }));
      if (result.status === 409) {
        const fresh = await api(`/entries/${encodeURIComponent(state.entry.id)}`);
        openConflict(fresh.ok ? mapEntry(fresh.body, 'public') : null, result.body);
        return false;
      }
      if (!result.ok) throw new Error(apiMessage(result.body, result.status));
      state.entry = mapEntry(result.body, 'public');
      state.base = clone(state.entry.data);
      state.working = clone(state.entry.data);
      state.dirty = false;
      state.conflict = false;
      state.lastStep = null;
      clearBackup();
      markAllValid();
      renderAll({ force: true });
      updateBar();
      setStatus(`Rascunho salvo · revisão ${state.entry.revision}`);
      sayPresence();
      return true;
    } catch (error) {
      setStatus(`Erro ao salvar: ${error.message}`, 'error');
      notify(`Não foi possível salvar: ${error.message}`, 'error');
      return false;
    }
  }

  function markAllValid() {
    for (const control of state.controls) markValid(control);
  }

  function openConflict(serverEntry, apiBody) {
    state.conflict = true;
    saveBackup();
    updateBar();
    setStatus('Conflito: outra sessão salvou esta página. Suas alterações foram preservadas.', 'warn');
    const server = serverEntry ?? state.entry;
    const serverRevision = server?.revision ?? '?';
    const localDiff = server ? differences(server.data, state.working) : [];
    const savedBy = state.presence?.savedBy ?? [];
    const details = node('details', { class: 'velocity-inline-diff', open: true }, [
      node('summary', { text: `Diferenças entre suas alterações e o servidor (${localDiff.length})` }),
      localDiff.length === 0
        ? node('p', { class: 'velocity-inline-hint', text: 'O conteúdo local é igual ao do servidor.' })
        : diffList(localDiff),
    ]);
    openDialog({
      title: 'Conflito de revisão',
      body: node('div', { class: 'velocity-inline-conflict' }, [
        node('p', { text: apiBody?.error?.message ?? 'A página foi alterada em outra sessão enquanto você editava.' }),
        node('p', { class: 'velocity-inline-hint', text: `Sua revisão: ${state.entry.revision} · Revisão no servidor: ${serverRevision}. Nada foi sobrescrito.` }),
        savedBy.length > 0 ? node('p', { class: 'velocity-inline-hint', text: `Salvaram depois de você: ${savedBy.map((person) => person.name || 'alguém').join(', ')}.` }) : null,
        node('p', { class: 'velocity-inline-hint', text: 'Suas alterações continuam na página e numa cópia local no navegador.' }),
        details,
      ]),
      actions: [
        { label: 'Guardar cópia local', tone: 'secondary', onClick: () => { saveBackup(); downloadBackup(); } },
        {
          label: 'Recarregar e perder locais',
          tone: 'danger',
          onClick: () => {
            if (!window.confirm('Recarregar a página do servidor e descartar suas alterações locais?')) return false;
            if (server) {
              state.entry = server;
              state.base = clone(server.data);
              state.working = clone(server.data);
              state.history = [];
              state.future = [];
              state.lastStep = null;
              state.conflict = false;
              state.staleRevision = false;
              clearBackup();
              markAllValid();
              renderAll({ force: true });
              syncDirty();
              updateBar();
              setStatus(`Página recarregada do servidor · revisão ${server.revision}`);
            }
            return true;
          },
        },
        { label: 'Continuar editando', tone: 'primary' },
      ],
    });
  }

  function diffList(changes, limit = 80) {
    const groups = new Map();
    for (const change of changes) {
      const label = describePath(change.path);
      const group = groups.get(label) ?? { label, count: 0, sample: change };
      group.count += 1;
      groups.set(label, group);
    }
    const list = node('ul', { class: 'velocity-inline-diff-list' });
    let shown = 0;
    for (const group of groups.values()) {
      if (shown >= limit) break;
      shown += 1;
      list.append(node('li', {}, [
        node('strong', { text: group.label }),
        node('span', {
          class: 'velocity-inline-diff-values',
          text: group.count === 1
            ? `${summarize(group.sample.before)} → ${summarize(group.sample.after)}`
            : `${group.count} alterações internas neste campo`,
        }),
      ]));
    }
    if (groups.size > limit) list.append(node('li', { text: `… e mais ${groups.size - limit} campos.` }));
    return list;
  }

  async function publish() {
    if (state.conflict || state.staleRevision) { setStatus('Resolva o conflito antes de publicar.', 'warn'); return; }
    if (state.dirty) {
      const saved = await save();
      if (!saved) return;
    }
    const pending = differences(state.entry.published?.data ?? {}, state.working);
    if (pending.length === 0) { setStatus('Sem diferenças para publicar.'); return; }
    const hadDraft = state.hadDraft;
    const previous = [...state.initialPending];
    openDialog({
      title: 'Publicar página',
      body: node('div', {}, [
        hadDraft
          ? node('p', { class: 'velocity-inline-warning', text: `Esta página já tinha um rascunho antes de você abrir (${previous.length} campo(s) alterado(s)). Publicar coloca no site também essas alterações anteriores.` })
          : node('p', { text: `Publicar ${pending.length} alteração(ões) desta edição no site local?` }),
        node('p', { class: 'velocity-inline-hint', text: 'Publicar aqui atualiza o site que roda nesta instalação. Não faz deploy nem envia nada para a internet.' }),
        diffList(pending),
      ]),
      actions: [
        { label: 'Cancelar', tone: 'secondary' },
        {
          label: hadDraft ? 'Publicar também alterações anteriores' : `Publicar ${pending.length} alteração(ões)`,
          tone: 'primary',
          onClick: async () => {
            const result = await api(`/entries/${encodeURIComponent(state.entry.id)}/publish`, jsonRequest('POST', { expectedRevision: state.entry.revision }));
            if (result.status === 409) {
              const fresh = await api(`/entries/${encodeURIComponent(state.entry.id)}`);
              openConflict(fresh.ok ? mapEntry(fresh.body, 'public') : null, result.body);
              return true;
            }
            if (!result.ok) { notify(apiMessage(result.body, result.status), 'error'); return false; }
            state.entry = mapEntry(result.body, 'public');
            state.base = clone(state.entry.data);
            state.working = clone(state.entry.data);
            state.dirty = false;
            state.hadDraft = false;
            state.initialPending = new Set();
            state.edited.clear();
            state.lastStep = null;
            clearBackup();
            renderAll({ force: true });
            updateBar();
            setStatus(`Publicado · revisão ${state.entry.published?.revision ?? state.entry.revision}`);
            return true;
          },
        },
      ],
    });
  }

  // ---------------------------------------------------------------------------
  // Presença
  // ---------------------------------------------------------------------------

  async function sayPresence() {
    if (!state.active || !state.entry) return;
    const result = await api(`/entries/${encodeURIComponent(state.entry.id)}/presence`, jsonRequest('POST', {
      ...(state.at ? { at: state.at } : {}),
      revision: state.entry.revision,
    }));
    if (!result.ok || !result.body) return;
    state.presence = result.body;
    if (typeof result.body.revision === 'number' && result.body.revision > state.entry.revision) {
      state.staleRevision = true;
      setStatus(`A página mudou no servidor (revisão ${result.body.revision}). Recarregue antes de publicar.`, 'warn');
    } else {
      state.staleRevision = false;
    }
    updateBar();
  }

  function startPresence() {
    clearInterval(state.presenceTimer);
    setTimeout(sayPresence, 1500);
    state.presenceTimer = setInterval(sayPresence, PRESENCE_MS);
  }

  // ---------------------------------------------------------------------------
  // Cobertura
  // ---------------------------------------------------------------------------

  function openCoverage() {
    const groups = { marked: [], fallback: [], missing: [], blocked: [], retired: [] };
    for (const item of state.report) (groups[item.status] ?? groups.missing).push(item);
    const group = (title, items, note) => node('section', { class: 'velocity-inline-coverage-group' }, [
      node('h3', { text: `${title} (${items.length})` }),
      note ? node('p', { class: 'velocity-inline-hint', text: note }) : null,
      items.length === 0
        ? node('p', { class: 'velocity-inline-hint', text: 'Nenhum.' })
        : node('ul', { class: 'velocity-inline-coverage-list' }, items.map((item) => node('li', {}, [
            node('code', { text: item.path || item.sectionId }),
            item.note ? node('span', { text: ` — ${item.note}` }) : null,
            item.status === 'blocked' && entryId()
              ? node('a', {
                  class: 'velocity-inline-action',
                  href: `/admin/content/pages/${encodeURIComponent(entryId())}`,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  text: 'Abrir no painel',
                })
              : null,
          ]))),
    ]);
    openDialog({
      title: 'Cobertura dos campos',
      body: node('div', {}, [
        group('Editáveis com marca', groups.marked),
        group('Conectados por texto (sem marca)', groups.fallback, 'Funcionam, mas dependem de o texto exibido ser único na seção.'),
        group('Bloqueados (abrir no painel)', groups.blocked, 'O conteúdo tem formatação que a edição inline não sabe preservar.'),
        group('Não mapeados', groups.missing, 'Sem marca no HTML ou sem campo correspondente no modelo.'),
        group('Aposentados no modelo ativo', groups.retired, 'Campos legados não renderizados pelo layout atual. A informação permanece no esquema do CMS até a aposentadoria oficial.'),
      ]),
      actions: [{ label: 'Fechar', tone: 'primary' }],
    });
  }

  // ---------------------------------------------------------------------------
  // Sair, atalhos e eventos globais
  // ---------------------------------------------------------------------------

  function exitEditor() {
    if (state.dirty && !window.confirm('Há alterações não salvas. Sair mesmo assim?')) return;
    if (state.conflict && !window.confirm('Há um conflito de revisão não resolvido. Sair mesmo assim?')) return;
    window.location.reload();
  }

  function isNativeField(target) {
    return target instanceof Element && Boolean(target.closest('input, textarea, select'));
  }

  function bindGlobal() {
    document.addEventListener('click', (event) => {
      if (!state.active) return;
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor || anchor.closest('.velocity-inline-dialog, .velocity-inline-bar, .velocity-inline-richtext-toolbar')) return;
      event.preventDefault();
    }, true);
    document.addEventListener('submit', (event) => { if (state.active) event.preventDefault(); }, true);
    document.addEventListener('keydown', (event) => {
      if (!state.active) return;
      const meta = event.ctrlKey || event.metaKey;
      if (!meta) return;
      const key = event.key.toLowerCase();
      if (key === 's') { event.preventDefault(); save(); return; }
      if (key === 'z' && !isNativeField(event.target)) { event.preventDefault(); if (event.shiftKey) redo(); else undo(); return; }
      if (key === 'y' && !isNativeField(event.target)) { event.preventDefault(); redo(); }
    });
    window.addEventListener('beforeunload', (event) => {
      if (!state.dirty && !state.conflict) return;
      event.preventDefault();
      event.returnValue = '';
    });
    window.addEventListener('pagehide', () => { if (state.dirty || state.conflict) saveBackup(); });
  }

  // ---------------------------------------------------------------------------
  // Abertura
  // ---------------------------------------------------------------------------

  async function start() {
    if (state.active || state.starting) return;
    const target = document.getElementById('velocity-inline-entry');
    const id = target?.dataset.entryId;
    if (!id) return;
    state.starting = true;
    try {
      const [session, types, loaded, media] = await Promise.all([
        api('/session'),
        api('/content-types'),
        api(`/entries/${encodeURIComponent(id)}`),
        api('/images'),
      ]);
      if (!session.ok || !session.body?.user) throw new Error('Entre no Velocity para editar.');
      if (!types.ok) throw new Error(apiMessage(types.body, types.status));
      if (!loaded.ok) throw new Error(apiMessage(loaded.body, loaded.status));
      const pages = types.body?.items?.find((item) => item.key === 'pages');
      const bodyField = pages?.fields?.find((item) => item.key === 'body');
      if (!bodyField || bodyField.type !== 'blocks') throw new Error('O modelo das seções não foi encontrado.');
      state.pageType = pages;
      state.blocksList = bodyField.options?.blocks ?? [];
      state.entry = mapEntry(loaded.body, 'public');
      state.bodyField = bodyField;
      state.blocks = new Map(state.blocksList.map((block) => [block.key, block]));
      state.media = media.ok ? media.body?.items ?? [] : [];
      state.upload = media.ok ? media.body?.upload ?? null : null;
      // O schema oficial do CMS valida o texto formatado antes de salvar. Se o
      // bundle não estiver disponível, a validação local (abaixo) cobre o mesmo
      // subconjunto que o editor consegue produzir.
      if (typeof window.velocityLoadRichTextSchema === 'function') {
        try { window.velocityRichTextSchema = await window.velocityLoadRichTextSchema(); } catch { /* validação local */ }
      }
      state.working = clone(state.entry.data);
      state.base = clone(state.entry.data);
      const initial = differences(state.entry.published?.data ?? {}, state.entry.data);
      state.initialPending = new Set(initial.map((change) => change.path));
      state.hadDraft = initial.length > 0;
      state.active = true;
      document.body.classList.add('velocity-inline-active');
      buildBar();
      bindGlobal();
      collectControls();
      startPresence();
      setStatus(state.hadDraft ? 'Rascunho existente carregado' : 'Edição ativa');
      offerBackup();
    } catch (error) {
      notify(error.message ?? 'Não foi possível abrir o editor.', 'error');
    } finally {
      state.starting = false;
    }
  }

  function offerBackup() {
    const stored = readBackup();
    if (!stored || !isObject(stored.data) || same(stored.data, state.entry.data)) { if (stored) clearBackup(); return; }
    const when = stored.at ? new Date(stored.at).toLocaleString('pt-BR') : 'antes';
    const banner = node('div', { class: 'velocity-inline-backup', role: 'status' }, [
      node('span', { text: `Rascunho local de ${when} (revisão ${stored.revision ?? '?'}).` }),
      node('button', {
        type: 'button',
        class: 'velocity-inline-action',
        text: 'Restaurar',
        onclick: () => {
          state.working = clone(stored.data);
          state.history = [];
          state.future = [];
          state.lastStep = null;
          syncDirty();
          renderAll({ force: true });
          updateBar();
          setStatus('Rascunho local restaurado');
          banner.remove();
        },
      }),
      node('button', {
        type: 'button',
        class: 'velocity-inline-action',
        text: 'Descartar',
        onclick: () => { clearBackup(); banner.remove(); },
      }),
    ]);
    const barHeight = state.bar?.getBoundingClientRect().height ?? 56;
    banner.style.top = `${12 + barHeight + 8}px`;
    document.body.append(banner);
  }

  window.addEventListener('velocity-inline-start', start);
})();
