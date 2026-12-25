// popup.js — 扩展弹窗：连接状态、此刻列表、语言、右键动作开关、摘录选项。
// 全部界面文案走 shared/i18n.js 的 t()；动作列表来自 shared/actions.js 的注册表，
// 所以新注册的动作会自动出现在这里，无需改本文件。

import { t, resolveLang, hasString } from '../shared/i18n.js';
import { listActions } from '../shared/actions.js';

const app = document.getElementById('app');
const CHECK = '<svg viewBox="0 0 12 12" fill="none" stroke="#f6f3ec" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 6.4l2.4 2.4 4.8-5.2"/></svg>';
const CHEV = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 4.4 6 7.8l3.4-3.4"/></svg>';

let state = null;
let ddOpen = false;

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function send(msg) {
  return new Promise((resolve) => {
    try {
      chrome.runtime.sendMessage(msg, (resp) => { void chrome.runtime.lastError; resolve(resp || null); });
    } catch { resolve(null); }
  });
}

function langLabel(lang, pref) {
  if (pref === 'zh') return t(lang, 'popup.lang.zh');
  if (pref === 'en') return t(lang, 'popup.lang.en');
  return t(lang, 'popup.lang.auto');
}

function kindLabel(lang, kind) {
  const key = `popup.kind.${kind}`;
  return hasString(lang, key) ? t(lang, key) : String(kind || '');
}

function statusView(lang) {
  if (state.connected) {
    return {
      cls: 'ok',
      text: state.guest ? `${t(lang, 'popup.status.connected')}` : t(lang, 'popup.status.connected'),
    };
  }
  if (state.locked) return { cls: 'warn', text: t(lang, 'popup.status.locked') };
  return { cls: '', text: t(lang, 'popup.status.disconnected') };
}

function nowList(lang) {
  const items = Array.isArray(state.items) ? state.items : [];
  if (!state.connected || !items.length) return '';
  const rows = items.slice(0, 3).map((it) => `
    <div class="now-item">
      <span class="kind ${esc(it.kind)}">${esc(kindLabel(lang, it.kind))}</span>
      <span class="now-txt" title="${esc(it.display)}">${esc(it.display)}</span>
    </div>`).join('');
  const more = items.length > 3 ? `<div class="now-more">${esc(t(lang, 'popup.now.more', { n: items.length - 3 }))}</div>` : '';
  return `<div class="now-list">${rows}${more}</div>
    <p class="now-hint">${esc(t(lang, 'popup.now.hint'))}</p>`;
}

function render() {
  if (!state) {
    app.innerHTML = '<div class="hint">…</div>';
    return;
  }
  const lang = state.lang || 'zh';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  const st = statusView(lang);
  const pref = state.settings?.uiLang || 'auto';
  const actions = Array.isArray(state.actions) ? state.actions : [];
  const includeUrl = state.settings?.includeUrl !== false;
  const canOpen = true;   // 没连接过也能打开：后台用最近地址，或回退到生产主域名 inksime.jr-l.com
  const sub = state.connected
    ? (state.guest ? `<p class="st-sub st-guest">${esc(t(lang, 'popup.guest'))}</p>` : '')
    : (state.locked ? '' : `<p class="st-sub">${esc(t(lang, 'popup.hint.connect'))}</p>`);

  const langOpts = ['auto', 'zh', 'en'].map((v) => `
    <button type="button" class="dd-opt ${pref === v ? 'on' : ''}" data-lang="${v}">
      <span>${esc(langLabel(lang, v))}</span>${pref === v ? '<span class="tick">✓</span>' : ''}
    </button>`).join('');

  app.innerHTML = `
    <div class="head">
      <div>
        <div class="brand">
          <span class="mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.2l1.9 5.3 5.3 1.9-5.3 1.9L12 17.6l-1.9-5.3-5.3-1.9 5.3-1.9z"/></svg></span>
          <b>INKSiME</b><i>ONE MOMENT</i>
        </div>
        <p class="head-sub">${esc(t(lang, 'popup.tagline'))}</p>
      </div>
      <div class="dd ${ddOpen ? 'open' : ''}" id="langDD">
        <button type="button" class="dd-btn" data-dd-btn aria-haspopup="listbox" aria-expanded="${ddOpen}">
          ${esc(langLabel(lang, pref))}${CHEV}
        </button>
        ${ddOpen ? `<div class="dd-pop" role="listbox">${langOpts}</div>` : ''}
      </div>
    </div>

    <div class="card">
      <div class="st-row">
        <span class="dot ${st.cls}"></span>
        <span class="st-t">${esc(st.text)}</span>
        ${state.connected ? `<span class="st-n">${esc(t(lang, 'popup.moments', { n: state.moments || 0 }))}</span>` : ''}
      </div>
      ${sub}
      ${nowList(lang)}
      <div class="st-act">
        ${canOpen ? `<button type="button" class="btn grow" data-open>${esc(state.opened ? t(lang, 'popup.openTab') : t(lang, 'popup.openNew'))}</button>` : ''}
        <button type="button" class="btn ghost ${canOpen ? '' : 'grow'}" data-retry>${esc(t(lang, 'popup.retry'))}</button>
      </div>
    </div>

    <div>
      <div class="sec-h"><span>${esc(t(lang, 'popup.section.actions'))}</span><i>ACTIONS</i></div>
      <div class="card"><div class="rows">
        ${actions.map((a) => `
          <label class="row">
            <input type="checkbox" data-action="${esc(a.id)}" ${a.enabled ? 'checked' : ''}>
            <span class="chk">${CHECK}</span>
            <span class="row-t">${esc(a.title)}</span>
          </label>`).join('')}
      </div></div>
    </div>

    <div>
      <div class="sec-h"><span>${esc(t(lang, 'popup.section.options'))}</span><i>CLIP</i></div>
      <div class="card"><div class="rows">
        <label class="row">
          <input type="checkbox" data-opt="includeUrl" ${includeUrl ? 'checked' : ''}>
          <span class="chk">${CHECK}</span>
          <span class="row-t">${esc(t(lang, 'popup.option.urlNotes'))}<small>${esc(t(lang, 'popup.option.urlNotesHint'))}</small></span>
        </label>
      </div></div>
    </div>

    <div class="hint"><span>${esc(t(lang, 'popup.hint.use'))}</span></div>
    <nav class="links" aria-label="${esc(t(lang, 'popup.links.label'))}">
      <a href="https://inksime.jr-l.com/" target="_blank" rel="noopener noreferrer">${esc(t(lang, 'popup.links.website'))} <span>↗</span></a>
      <a href="https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins" target="_blank" rel="noopener noreferrer">${esc(t(lang, 'popup.links.plugins'))} <span>↗</span></a>
      <a href="https://github.com/Michael-Jinrong-Luo/INKSiME" target="_blank" rel="noopener noreferrer">${esc(t(lang, 'popup.links.source'))} <span>↗</span></a>
      <a href="https://github.com/Michael-Jinrong-Luo" target="_blank" rel="noopener noreferrer">${esc(t(lang, 'popup.links.author'))} <span>↗</span></a>
      <a href="https://jr-l.com" target="_blank" rel="noopener noreferrer">${esc(t(lang, 'popup.links.personal'))} <span>↗</span></a>
    </nav>
    <div class="foot"><span>${esc(t(lang, 'popup.footer', { v: state.version || '' }))}</span><span>CHROME / EDGE</span></div>
  `;
  bind();
}

function bind() {
  const lang = state.lang || 'zh';

  app.querySelector('[data-dd-btn]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    ddOpen = !ddOpen;
    render();
  });

  app.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', async () => {
    const uiLang = b.dataset.lang;
    ddOpen = false;
    await chrome.storage.sync.set({ uiLang });
    await load();
  }));

  app.querySelectorAll('[data-action]').forEach((cb) => cb.addEventListener('change', async () => {
    const disabled = new Set(state.settings?.disabledActions || []);
    if (cb.checked) disabled.delete(cb.dataset.action); else disabled.add(cb.dataset.action);
    const arr = [...disabled];
    await chrome.storage.sync.set({ disabledActions: arr });
    if (state.settings) state.settings.disabledActions = arr;
    const hit = (state.actions || []).find((a) => a.id === cb.dataset.action);
    if (hit) hit.enabled = cb.checked;
  }));

  app.querySelectorAll('[data-opt]').forEach((cb) => cb.addEventListener('change', async () => {
    if (cb.dataset.opt === 'includeUrl') {
      await chrome.storage.sync.set({ includeUrl: cb.checked });
      if (state.settings) state.settings.includeUrl = cb.checked;
    }
  }));

  app.querySelector('[data-open]')?.addEventListener('click', async () => {
    const res = await send({ type: 'inksime:open-inksime' });
    if (res && res.ok) window.close();
  });

  app.querySelector('[data-retry]')?.addEventListener('click', () => load());
}

document.addEventListener('click', (e) => {
  if (!ddOpen) return;
  if (e.target.closest && e.target.closest('#langDD')) return;
  ddOpen = false;
  render();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && ddOpen) { ddOpen = false; render(); }
});

async function load() {
  const res = await send({ type: 'inksime:status' });
  if (!res) {
    // 后台暂时没响应：至少用浏览器语言渲染一个离线状态
    const lang = resolveLang('auto');
    state = {
      lang, settings: { uiLang: 'auto', includeUrl: true, disabledActions: [] },
      actions: listActions().map((a) => ({ id: a.id, title: a.title?.[lang] || a.id, enabled: true })),
      version: '', connected: false, opened: false, locked: false, moments: 0, items: [], lastUrl: '',
    };
  } else {
    state = res;
  }
  render();
}

load();
