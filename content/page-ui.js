// page-ui.js — 注入到「当前网页」的小界面（按需注入，Shadow DOM 隔离）。
//
// 现在有两种：
//   · dialog: 「引用到此刻」的网址确认卡（默认勾选「同时引用网址」）
//   · toast : 成功 / 失败的轻提示
// 开放窗口：registerDialog(name, renderFn) —— 新动作带新确认框时，在下面注册一个同名函数，
// 背景只按 action.dialog 的名字发消息，不用改这里的分发逻辑。

(() => {
  if (window.__inksimePageUi) return;
  window.__inksimePageUi = true;

  const HOST_ID = 'inksime-ext-ui';
  let host = null;
  let shadow = null;
  let toastTimer = 0;

  const CSS = `
    :host { all: initial; position: fixed; inset: 0; z-index: 2147483646; pointer-events: none; }
    * { box-sizing: border-box; }
    .ink-layer { position: absolute; inset: 0; pointer-events: none;
      --paper: #f6f3ec; --paper-2: #fffdf8; --ink: #191713; --ink-2: #4c463c; --ink-3: #8b8477;
      --line: #e0d9cc; --accent: #a8422a;
      --serif: "Newsreader", "Noto Serif SC", "Songti SC", "Iowan Old Style", Georgia, serif;
      --sans: "Inter Tight", "Inter", system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      --mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }
    .ink-card {
      position: absolute; right: 22px; bottom: 24px; width: min(344px, calc(100vw - 28px));
      pointer-events: auto; background: var(--paper); color: var(--ink);
      border: 1px solid var(--line); border-radius: 3px;
      box-shadow: 0 2px 6px rgba(25,23,19,.08), 0 34px 80px -44px rgba(25,23,19,.55);
      font-family: var(--sans); animation: inkIn .2s cubic-bezier(.22,.61,.36,1);
      overflow: hidden;
    }
    @keyframes inkIn { from { opacity: 0; transform: translateY(10px) scale(.985); } to { opacity: 1; transform: none; } }
    @keyframes inkOut { to { opacity: 0; transform: translateY(6px); } }
    .ink-card.leaving { animation: inkOut .16s ease forwards; }
    .ink-head { display: flex; align-items: center; gap: 8px; padding: 12px 14px 10px; border-bottom: 1px solid #eee8dc; }
    .ink-head .mark { color: var(--accent); display: inline-flex; }
    .ink-head b { font-family: var(--serif); font-size: 14.5px; font-weight: 500; letter-spacing: .01em; }
    .ink-head .brand { margin-left: auto; font-family: var(--mono); font-size: 8px; letter-spacing: .16em; color: var(--ink-3); }
    .ink-quote {
      margin: 12px 14px 6px; padding: 2px 0 2px 11px; border-left: 2px solid var(--accent);
      font-family: var(--serif); font-size: 13px; line-height: 1.62; color: var(--ink);
      max-height: 112px; overflow: auto; white-space: pre-wrap; word-break: break-word;
    }
    .ink-src { margin: 0 14px; font-size: 10px; color: var(--ink-3); letter-spacing: .02em;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ink-url-row {
      display: flex; align-items: flex-start; gap: 9px; margin: 12px 14px 0; padding: 10px 10px;
      background: var(--paper-2); border: 1px solid #eee8dc; border-radius: 3px; cursor: pointer; user-select: none;
    }
    .ink-url-row input { position: absolute; opacity: 0; width: 0; height: 0; }
    .ink-box {
      flex: 0 0 auto; width: 15px; height: 15px; margin-top: 1px; border: 1px solid #b9b0a0; border-radius: 2px;
      background: #fffdf8; display: inline-flex; align-items: center; justify-content: center;
      transition: background .14s, border-color .14s;
    }
    .ink-box svg { width: 10px; height: 10px; opacity: 0; transform: scale(.7); transition: opacity .14s, transform .14s; }
    .ink-url-row input:checked + .ink-box { background: var(--ink); border-color: var(--ink); }
    .ink-url-row input:checked + .ink-box svg { opacity: 1; transform: none; }
    .ink-url-row input:focus-visible + .ink-box { outline: 2px solid var(--accent); outline-offset: 2px; }
    .ink-url-main { min-width: 0; flex: 1; }
    .ink-url-t { display: block; font-size: 12px; font-weight: 500; color: var(--ink); line-height: 1.35; }
    .ink-url-u { display: block; margin-top: 2px; font-family: var(--mono); font-size: 9px; color: var(--ink-3);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ink-url-row.off .ink-url-t { color: var(--ink-2); }
    .ink-note { margin: 10px 14px 0; font-size: 10.5px; line-height: 1.6; color: var(--ink-3); }
    .ink-foot { display: flex; justify-content: flex-end; gap: 6px; padding: 12px 14px 13px; }
    .ink-btn { height: 34px; padding: 0 14px; border-radius: 3px; border: 1px solid var(--ink);
      font-family: var(--sans); font-size: 12.5px; font-weight: 500; line-height: 1; cursor: pointer;
      transition: opacity .14s, transform .12s, background .14s; }
    .ink-btn:active { transform: translateY(1px); }
    .ink-btn.ghost { background: transparent; color: var(--ink-2); border-color: var(--line); }
    .ink-btn.ghost:hover { border-color: #b9b0a0; color: var(--ink); }
    .ink-btn.primary { background: var(--ink); color: var(--paper); }
    .ink-btn.primary:hover { opacity: .87; }
    .ink-btn[disabled] { opacity: .55; cursor: default; }

    .ink-toast {
      position: absolute; right: 22px; bottom: 24px; max-width: min(360px, calc(100vw - 28px));
      pointer-events: auto; display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 15px; border-radius: 99px; background: #191713; color: #f6f3ec;
      border: 1px solid rgba(255,255,255,.1);
      box-shadow: 0 14px 34px -16px rgba(25,23,19,.65);
      font-family: var(--sans); font-size: 12px; line-height: 1.35; letter-spacing: .01em;
      animation: inkIn .18s cubic-bezier(.22,.61,.36,1);
    }
    .ink-toast .dot { width: 7px; height: 7px; border-radius: 50%; background: #8bb59a; flex: 0 0 auto; }
    .ink-toast.err .dot { background: #e0775c; }
    .ink-toast.leaving { animation: inkOut .16s ease forwards; }
  `;

  const CHECK_SVG = '<svg viewBox="0 0 12 12" fill="none" stroke="#f6f3ec" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 6.4l2.4 2.4 4.8-5.2"/></svg>';

  function ensureHost() {
    if (host && host.isConnected) return;
    host = document.getElementById(HOST_ID);
    if (!host) {
      host = document.createElement('div');
      host.id = HOST_ID;
      (document.documentElement || document.body).appendChild(host);
    }
    shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `<style>${CSS}</style><div class="ink-layer"></div>`;
  }

  const layer = () => shadow.querySelector('.ink-layer');

  /* 通知同页的扩展浮窗（content/moment-fab.js）：有弹窗 / 提示时先让一让，别叠在一起 */
  function syncBusy() {
    try {
      const busy = !!(shadow && layer().querySelector('.ink-card:not(.leaving), .ink-toast:not(.leaving)'));
      window.dispatchEvent(new CustomEvent('inksime-ext-busy', { detail: busy }));
    } catch { /* ignore */ }
  }

  /* ============================== 轻提示 ============================== */
  function showToast(message, ok = true) {
    if (!message) return;
    ensureHost();
    clearTimeout(toastTimer);
    layer().querySelectorAll('.ink-toast').forEach((n) => n.remove());
    const el = document.createElement('div');
    el.className = `ink-toast${ok ? '' : ' err'}`;
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="dot"></span><span class="txt"></span>';
    el.querySelector('.txt').textContent = message;
    layer().appendChild(el);
    syncBusy();
    toastTimer = setTimeout(() => {
      el.classList.add('leaving');
      syncBusy();
      setTimeout(() => { el.remove(); syncBusy(); }, 180);
    }, ok ? 2400 : 3600);
  }

  /* ============================== 弹窗注册表（开放窗口） ============================== */
  const DIALOGS = {};

  /**
   * registerDialog(name, render)
   * render(ctx) 收到 { card, payload, strings, actionId, close, send }，
   * 返回 { onKey?(e) } 可选；send(choice) 会把 { actionId, payload, choice } 发给后台并返回结果。
   */
  function registerDialog(name, render) {
    if (name && typeof render === 'function') DIALOGS[name] = render;
  }
  window.__inksimeExtRegisterDialog = registerDialog;

  function sendRun(actionId, payload, choice) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage({ type: 'inksime:run', actionId, payload, choice }, (resp) => {
          void chrome.runtime.lastError;
          resolve(resp || { ok: false, message: '' });
        });
      } catch {
        resolve({ ok: false, message: '' });
      }
    });
  }

  function openDialog(msg) {
    ensureHost();
    closeDialog();
    const card = document.createElement('div');
    card.className = 'ink-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'false');
    card.tabIndex = -1;
    layer().appendChild(card);
    syncBusy();

    let extraKey = null;
    const close = () => {
      card.classList.add('leaving');
      syncBusy();
      setTimeout(() => { card.remove(); syncBusy(); }, 160);
      document.removeEventListener('keydown', onKey, true);
      if (extraKey) document.removeEventListener('keydown', extraKey, true);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    };
    document.addEventListener('keydown', onKey, true);

    const ctx = {
      card,
      payload: msg.payload || {},
      strings: msg.strings || {},
      actionId: msg.actionId,
      close,
      send: (choice) => sendRun(msg.actionId, msg.payload || {}, choice || {}),
      toast: showToast,
    };
    const render = DIALOGS[msg.actionId] || DIALOGS.moment;
    const out = render(ctx);
    if (out && typeof out.onKey === 'function') {
      extraKey = (e) => out.onKey(e, close);
      document.addEventListener('keydown', extraKey, true);
    }
    setTimeout(() => {
      if (!card.isConnected) return;
      const focusEl = card.querySelector('[data-autofocus]') || card.querySelector('.ink-btn.primary') || card;
      focusEl.focus?.({ preventScroll: true });
    }, 20);
  }

  function closeDialog() {
    if (!shadow) return;
    layer().querySelectorAll('.ink-card').forEach((n) => n.remove());
    syncBusy();
  }

  /* ============================== 内置：moments 的网址确认卡 ============================== */
  registerDialog('moment', (ctx) => {
    const { card, payload, strings } = ctx;
    const s = strings || {};
    let sending = false;

    card.innerHTML = `
      <div class="ink-head">
        <span class="mark" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.2l1.9 5.3 5.3 1.9-5.3 1.9L12 17.6l-1.9-5.3-5.3-1.9 5.3-1.9z"/></svg>
        </span>
        <b></b><span class="brand">ONE MOMENT</span>
      </div>
      <blockquote class="ink-quote"></blockquote>
      <p class="ink-src"></p>
      <label class="ink-url-row">
        <input type="checkbox" checked data-autofocus>
        <span class="ink-box">${CHECK_SVG}</span>
        <span class="ink-url-main">
          <span class="ink-url-t"></span>
          <span class="ink-url-u"></span>
        </span>
      </label>
      <p class="ink-note"></p>
      <div class="ink-foot">
        <button type="button" class="ink-btn ghost" data-cancel></button>
        <button type="button" class="ink-btn primary" data-ok></button>
      </div>`;

    card.querySelector('.ink-head b').textContent = s.title || '';
    card.querySelector('.ink-quote').textContent = payload.text || '';
    let host = '';
    try { host = new URL(payload.url || '').hostname.replace(/^www\./, ''); } catch { /* ignore */ }
    card.querySelector('.ink-src').textContent = [payload.title || '', host].filter(Boolean).join(' · ');
    card.querySelector('.ink-url-t').textContent = s.includeUrl || 'Include source URL';
    card.querySelector('.ink-url-u').textContent = payload.url || '';
    card.querySelector('.ink-url-u').title = payload.url || '';
    card.querySelector('.ink-note').textContent = s.note || '';
    card.querySelector('[data-cancel]').textContent = s.cancel || 'Cancel';
    const okBtn = card.querySelector('[data-ok]');
    okBtn.textContent = s.confirm || 'OK';

    const row = card.querySelector('.ink-url-row');
    const check = row.querySelector('input');
    const okWord = s.confirm || 'OK';
    const sendingWord = s.sending || '…';
    const sync = () => {
      row.classList.toggle('off', !check.checked);
      card.querySelector('.ink-url-t').textContent = check.checked ? (s.includeUrl || '') : (s.includeUrlOff || '');
    };
    check.addEventListener('change', sync);
    sync();

    card.querySelector('[data-cancel]').onclick = () => { if (!sending) ctx.close(); };
    const submit = async () => {
      if (sending) return;
      sending = true;
      okBtn.disabled = true;
      okBtn.textContent = sendingWord;
      const res = await ctx.send({ includeUrl: check.checked });
      if (res && res.ok) {
        ctx.close();
        ctx.toast(res.message || '', true);
      } else {
        sending = false;
        okBtn.disabled = false;
        okBtn.textContent = okWord;
        ctx.close();
        ctx.toast((res && res.message) || '', false);
      }
    };
    okBtn.onclick = submit;

    return {
      onKey(e) {
        const active = shadow.activeElement || document.activeElement;
        if (e.key === 'Enter' && !sending && active && card.contains(active)) {
          e.preventDefault(); e.stopPropagation(); submit();
        }
      },
    };
  });

  /* ============================== 接收后台消息 ============================== */
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'inksime:dialog') {
      openDialog(msg);
      sendResponse({ ok: true });
      return;
    }
    if (msg.type === 'inksime:toast') {
      showToast(msg.message || '', msg.ok !== false);
      sendResponse({ ok: true });
    }
  });
})();
