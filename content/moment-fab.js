// moment-fab.js — 所有网页上的圆形「此刻」浮窗（和 INKSiME 里的同款）
//
// 只要「此刻」里有条目（storage.local.momentCount > 0），每个普通网页右下角都会出现
// 同一枚圆形浮窗 + 同款面板；点浮窗可查看 / 固定 / 移出，点一条回看来源。
// INKSiME 自己的页面不显示它（页面里已有真正的 FAB）。
//
// 数据来源：background.js 把 INKSiME 广播的 momentCount / momentItems / inksimeMirror
// 写进 chrome.storage.local；本脚本监听变化重绘。操作（固定 / 移出 / 打开）经后台转给 INKSiME。
//
// 开放窗口：新 kind 的图标可挂到 window.__inksimeExtFab.registerIcon(name, svgPath)，
// 再在 KIND_ICON 里登记；样式 / 结构与 INKSiME 的 app.css 一一对应，改那边时这里跟着改。

(() => {
  if (window.__inksimeMomentFab) return;
  window.__inksimeMomentFab = true;

  const HOST_ID = 'inksime-ext-fab';

  /* 与 INKSiME icons.js 同路径（stroke 24 网格，1.55 线宽） */
  const ICONS = {
    spark: '<path d="M12 3.2l1.9 5.3 5.3 1.9-5.3 1.9L12 17.6l-1.9-5.3-5.3-1.9 5.3-1.9z"/>',
    notes: '<path d="M6.5 4.5h7.2L18 8.8v10.7H6.5z"/><path d="M13.4 4.6v4.3h4.4"/><path d="M9.2 12.6h6"/><path d="M9.2 16h4"/>',
    journal: '<path d="M5.2 4.6h10.6a2 2 0 012 2v12.8H7.2a2 2 0 01-2-2z"/><path d="M17.8 19.4H7.2a2 2 0 000 4"/><path d="M15.8 19.4V4.6"/><path d="M8.6 8.6h4"/><path d="M8.6 12.2h4"/>',
    shelf: '<path d="M4 3.8h3.8v16.4H4z"/><path d="M9.6 3.8h3.8v16.4H9.6z"/><path d="M15.2 5.6l3.6.9-3.2 13.6-3.6-.9z"/>',
    board: '<rect x="3.4" y="4.4" width="17.2" height="15.2" rx="1.2"/><path d="M8.2 8.4v4.4M12 7.6v5.4M15.8 9v3.6"/>',
    share: '<circle cx="17.4" cy="5.8" r="2.4"/><circle cx="6.4" cy="12" r="2.4"/><circle cx="17.4" cy="18.2" r="2.4"/><path d="M8.5 10.8l6.8-3.8M8.5 13.2l6.8 3.8"/>',
    quote: '<path d="M9.8 7.2H5.4v4.6h4.4c0 2.4-1.4 3.7-3.4 4.2"/><path d="M18.6 7.2h-4.4v4.6h4.4c0 2.4-1.4 3.7-3.4 4.2"/>',
    x: '<path d="M6.2 6.2l11.6 11.6"/><path d="M17.8 6.2L6.2 17.8"/>',
    chevR: '<path d="M9.4 5.8L15.6 12l-6.2 6.2"/>',
  };
  const KIND_ICON = { note: 'notes', journal: 'journal', shelf: 'shelf', sticker: 'board', text: 'quote', web: 'share' };

  // 开放窗口：给外部脚本 / 后续扩展脚本预留的登记入口
  window.__inksimeExtFab = {
    registerIcon(name, path) { if (name && path) ICONS[name] = String(path); },
    registerKindIcon(kind, iconName) { if (kind && iconName) KIND_ICON[kind] = iconName; },
    refresh() { applyVisibility(); },
  };

  const ICON_ATTR = 'fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" ${ICON_ATTR}>${ICONS[name] || ''}</svg>`;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 与 INKSiME app.css 的 .moment-fab / .moment-panel 对齐（颜色值直接取自浅色纸主题） */
  const CSS = `
    :host { all: initial; position: fixed; inset: 0; z-index: 2147483644; pointer-events: none; }
    * { box-sizing: border-box; }
    .mf-layer {
      position: absolute; inset: 0; pointer-events: none; color: #191713;
      --paper: #f6f3ec; --paper-2: #fffdf8; --paper-3: #efeae0;
      --ink: #191713; --ink-2: #4c463c; --ink-3: #8b8477; --ink-4: #b4ac9d;
      --line: #e0d9cc; --line-2: #eee8dc; --accent: #a8422a;
      --serif: "Newsreader", "Noto Serif SC", "Songti SC", "Iowan Old Style", Georgia, serif;
      --sans: "Inter Tight", "Inter", system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      --mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      --ease: cubic-bezier(.22,.61,.36,1);
    }
    @keyframes mfIn { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: none; } }

    .moment-fab {
      position: absolute; right: 22px; bottom: 24px; z-index: 70; width: 58px; height: 58px; border-radius: 50%;
      border: 1px solid rgba(25,23,19,.82); background: var(--ink); color: var(--paper);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
      cursor: pointer; padding: 0; font-family: var(--sans); pointer-events: auto;
      box-shadow: 0 10px 24px -12px rgba(20,16,10,.55), 0 2px 0 rgba(255,255,255,.08) inset;
      transition: transform .18s var(--ease), box-shadow .18s var(--ease);
      animation: mfIn .24s var(--ease);
    }
    .moment-fab:hover { transform: translateY(-2px) scale(1.03); }
    .moment-fab svg { display: block; flex: 0 0 auto; }
    .moment-fab .mf-label { font-size: 8px; letter-spacing: .12em; line-height: 1; }
    .moment-fab.en .mf-label { font-size: 7px; letter-spacing: .03em; white-space: nowrap; }
    .moment-fab .mf-n {
      position: absolute; top: -3px; right: -3px; min-width: 18px; height: 18px; border-radius: 99px;
      background: var(--accent); color: #fff; font-family: var(--mono); font-size: 9px; font-weight: 500;
      display: flex; align-items: center; justify-content: center; padding: 0 4px; border: 2px solid var(--paper);
    }
    .moment-panel {
      position: absolute; right: 22px; bottom: 92px; width: min(360px, calc(100vw - 28px)); max-height: min(58vh, 480px);
      background: var(--paper); border: 1px solid var(--line); border-radius: 3px;
      box-shadow: 0 2px 6px rgba(25,23,19,.06), 0 40px 90px -50px rgba(25,23,19,.45);
      display: flex; flex-direction: column; animation: mfIn .2s var(--ease);
      pointer-events: auto; font-family: var(--sans); color: var(--ink); text-align: left;
    }
    .mp-head { display: flex; align-items: baseline; gap: 8px; padding: 12px 14px 9px; border-bottom: 1px solid var(--line-2); }
    .mp-head span { font-family: var(--serif); font-size: 15px; }
    .mp-head i { font-family: var(--mono); font-size: 8px; letter-spacing: .18em; font-style: normal; color: var(--ink-4); }
    .mp-head .mp-close {
      margin-left: auto; align-self: center; display: inline-flex; align-items: center; justify-content: center;
      width: 22px; height: 22px; padding: 0; border: 0; background: none; color: var(--ink-3); cursor: pointer; opacity: .6;
    }
    .mp-head .mp-close:hover { opacity: 1; color: var(--ink); }
    .mp-list { overflow: auto; padding: 4px; }
    .mp-item { display: flex; align-items: center; gap: 9px; padding: 8px 8px; border-radius: 3px; cursor: pointer; min-width: 0; }
    .mp-item:hover { background: var(--paper-3); }
    .mp-ico { flex: 0 0 auto; color: var(--ink-3); display: inline-flex; }
    .mp-ico svg { display: block; }
    .mp-main { flex: 1; min-width: 0; }
    .mp-main b { display: block; font-family: var(--serif); font-size: 12.5px; font-weight: 500; line-height: 1.35; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .mp-main small { display: block; font-size: 9.5px; color: var(--ink-3); margin-top: 1px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .mp-pin { flex: 0 0 auto; font-size: 8px; color: var(--accent); border: 1px solid rgba(168,66,42,.4); border-radius: 99px; padding: 1px 4px; white-space: nowrap; }
    .mp-x { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; padding: 3px; border: 0; background: none; color: var(--ink-3); cursor: pointer; opacity: .55; }
    .mp-x:hover { opacity: 1; color: var(--ink); }
    .mp-empty { padding: 22px 16px; text-align: center; font-size: 11px; line-height: 1.7; color: var(--ink-4); margin: 0; }
    .mp-foot { padding: 8px 14px; border-top: 1px solid var(--line-2); font-size: 9.5px; color: var(--ink-4); }

    .mf-toast {
      position: absolute; right: 92px; bottom: 30px; max-width: min(300px, calc(100vw - 110px));
      pointer-events: none; padding: 9px 13px; border-radius: 99px; background: #191713; color: #f6f3ec;
      font-family: var(--sans); font-size: 11.5px; line-height: 1.4;
      box-shadow: 0 14px 34px -16px rgba(25,23,19,.65); animation: mfIn .16s var(--ease);
    }
    @media (max-width: 640px) {
      .moment-fab { right: 14px; bottom: 16px; width: 52px; height: 52px; }
      .moment-panel { right: 14px; left: 14px; width: auto; bottom: 78px; }
      .mf-toast { right: 76px; bottom: 22px; }
    }
  `;

  let host = null;
  let shadow = null;
  let hostWired = false;
  let panelOpen = false;
  let isInksime = false;
  let busy = false;
  let toastTimer = 0;
  const data = { count: 0, items: [], strings: null };

  function sendMessage(msg) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(msg, (resp) => { void chrome.runtime.lastError; resolve(resp || null); });
      } catch { resolve(null); }
    });
  }

  /* ---------- 判断当前页是不是 INKSiME 自己（是就不显示镜像浮窗） ---------- */
  function probeInksime() {
    return new Promise((resolve) => {
      const id = `probe-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      let done = false;
      const finish = (v) => { if (done) return; done = true; window.removeEventListener('message', on); resolve(v); };
      const on = (ev) => {
        if (ev.source !== window) return;
        const d = ev.data;
        if (d && d.source === 'inksime-ext-res' && d.id === id) finish(!!(d.ok && d.data && d.data.app === 'inksime'));
      };
      window.addEventListener('message', on);
      try { window.postMessage({ source: 'inksime-ext-req', id, cmd: 'ping', payload: {} }, '*'); } catch { /* ignore */ }
      setTimeout(() => finish(false), 320);
    });
  }

  /* ---------- DOM ---------- */
  function ensureHost() {
    if (host && host.isConnected) return;
    host = document.getElementById(HOST_ID);
    if (!host) {
      host = document.createElement('div');
      host.id = HOST_ID;
      (document.documentElement || document.body).appendChild(host);
    }
    shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
    if (!shadow.querySelector('.mf-layer')) shadow.innerHTML = `<style>${CSS}</style><div class="mf-layer"></div>`;
    if (!hostWired) {
      hostWired = true;
      // 浮窗区域里的鼠标 / 键盘事件别冒泡到宿主页面（防止网页自己的全局快捷键捣乱）
      ['click', 'pointerdown', 'mousedown', 'mouseup', 'dblclick', 'contextmenu'].forEach((t) => {
        host.addEventListener(t, (e) => { if (e.composedPath().includes(host)) e.stopPropagation(); }, false);
      });
    }
  }

  const layer = () => shadow.querySelector('.mf-layer');

  function hideHost() {
    if (host) host.style.display = 'none';
  }

  function showToast(message) {
    if (!message || !shadow) return;
    clearTimeout(toastTimer);
    layer().querySelectorAll('.mf-toast').forEach((n) => n.remove());
    const el = document.createElement('div');
    el.className = 'mf-toast';
    el.setAttribute('role', 'status');
    el.textContent = message;
    layer().appendChild(el);
    toastTimer = setTimeout(() => { el.remove(); }, 3200);
  }

  /* ---------- 渲染 ---------- */
  function itemHtml(it, s) {
    const kindLabel = (s.kinds && s.kinds[it.kind]) || it.kind || '';
    const sub = [kindLabel, it.title || ''].filter(Boolean).join(' · ');
    return `<div class="mp-item" data-id="${esc(it.id)}">
      <span class="mp-ico">${icon(KIND_ICON[it.kind] || 'quote', 14)}</span>
      <span class="mp-main"><b>${esc(it.display || '')}</b><small>${esc(sub)}</small></span>
      ${it.pinned ? `<span class="mp-pin">${esc(s.pinned)}</span>` : ''}
      <button type="button" class="mp-x" data-del="${esc(it.id)}" title="${esc(s.remove)}" aria-label="${esc(s.remove)}">${icon('x', 12)}</button>
    </div>`;
  }

  function render() {
    if (isInksime || busy || !data.strings || data.count <= 0) {
      hideHost();
      return;
    }
    ensureHost();
    host.style.display = '';
    const s = data.strings;
    const items = Array.isArray(data.items) ? data.items : [];
    const langClass = s.lang === 'en' ? ' en' : '';
    const panel = panelOpen ? `
      <div class="moment-panel" role="dialog" aria-label="${esc(s.title)}">
        <div class="mp-head">
          <span>${esc(s.title)}</span><i>ONE MOMENT</i>
          <button type="button" class="mp-close" data-close aria-label="${esc(s.close)}">${icon('x', 13)}</button>
        </div>
        <div class="mp-list">${items.length ? items.map((it) => itemHtml(it, s)).join('') : `<p class="mp-empty">${esc(s.empty)}</p>`}</div>
        <div class="mp-foot">${esc(s.foot)}</div>
      </div>` : '';
    layer().innerHTML = `
      <button type="button" class="moment-fab${langClass}" data-fab aria-label="${esc(s.title)}" title="${esc(s.title)}">
        ${icon('spark', 17)}<span class="mf-label">${esc(s.label)}</span><b class="mf-n">${esc(data.count)}</b>
      </button>
      ${panel}`;
    bind();
  }

  function applyVisibility() {
    render();
  }

  /* ---------- 交互 ---------- */
  async function act(msg, okThen) {
    const res = await sendMessage(msg);
    if (res && res.ok) { if (okThen) okThen(res); return true; }
    const errs = data.strings && data.strings.errors;
    showToast((res && res.message) || (errs && (errs.notConnected || '')) || '');
    return false;
  }

  function bind() {
    const root = layer();
    root.querySelector('[data-fab]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      panelOpen = !panelOpen;
      render();
    });
    root.querySelector('[data-close]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      panelOpen = false;
      render();
    });
    root.querySelectorAll('.mp-item').forEach((el) => {
      const id = el.dataset.id;
      const it = (data.items || []).find((x) => x.id === id);
      if (!it) return;
      el.addEventListener('click', async (e) => {
        if (e.target.closest('[data-del]')) return;
        e.stopPropagation();
        // 网页来源：直接打开原网址；其它（文字 / 笔记 / 日记 / 收藏 / 贴纸）：回到 INKSiME 开小窗回看
        if (it.kind === 'web' && it.url && /^(https?|file):/i.test(it.url)) {
          window.open(it.url, '_blank', 'noopener');
          panelOpen = false;
          render();
          return;
        }
        const ok = await act({ type: 'inksime:open-moment', id });
        if (ok) { panelOpen = false; render(); }
      });
      el.addEventListener('contextmenu', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        await act({ type: 'inksime:moment-pin', id });
      });
    });
    root.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        await act({ type: 'inksime:moment-remove', id: b.dataset.del });
      });
    });
  }

  // 点面板 / 浮窗以外的地方：收起面板
  document.addEventListener('pointerdown', (e) => {
    if (!panelOpen || !host) return;
    if (e.composedPath().includes(host)) return;
    panelOpen = false;
    render();
  }, true);

  // 面板开着时 Esc 只关面板
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !panelOpen) return;
    e.preventDefault();
    e.stopPropagation();
    panelOpen = false;
    render();
  }, true);

  // 确认卡 / 轻提示（page-ui.js）出现时，浮窗先让位
  window.addEventListener('inksime-ext-busy', (e) => {
    busy = !!(e && e.detail);
    applyVisibility();
  });

  /* ---------- 数据同步 ---------- */
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    let changed = false;
    if (changes.momentCount) { data.count = Number(changes.momentCount.newValue) || 0; changed = true; }
    if (changes.momentItems) { data.items = Array.isArray(changes.momentItems.newValue) ? changes.momentItems.newValue : []; changed = true; }
    if (changes.inksimeMirror && changes.inksimeMirror.newValue) { data.strings = changes.inksimeMirror.newValue; changed = true; }
    if (!changed) return;
    if (data.count <= 0) panelOpen = false;
    render();
  });

  async function init() {
    const res = await sendMessage({ type: 'inksime:mirror-init' });
    if (res) {
      data.count = Number(res.count) || 0;
      data.items = Array.isArray(res.items) ? res.items : [];
      data.strings = res.mirror || data.strings;
    }
    isInksime = await probeInksime();
    applyVisibility();
  }
  init();
})();
