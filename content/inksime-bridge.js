// inksime-bridge.js — content script（隔离世界），声明在 manifest 里对 <all_urls> 生效。
//
// 它只做转发：
//   · 后台说「给 INKSiME 页面的 ext.js 发一条命令」→ window.postMessage(req) → 等同窗口的 res
//   · INKSiME 页面广播状态（此刻条数 / 是否解锁）→ 转给后台更新角标
// 普通网页没有 ext.js，ping 自然超时，什么也不会发生；它不读取页面内容。
(() => {
  if (window.__inksimeExtBridge) return;
  window.__inksimeExtBridge = true;

  let seq = 0;
  const pending = new Map();

  window.addEventListener('message', (ev) => {
    if (ev.source !== window) return;
    const d = ev.data;
    if (!d || typeof d !== 'object') return;

    if (d.source === 'inksime-ext-res' && d.id && pending.has(d.id)) {
      const done = pending.get(d.id);
      pending.delete(d.id);
      done({ ok: !!d.ok, data: d.data == null ? null : d.data, error: d.error || '' });
      return;
    }

    if (d.source === 'inksime-ext' && d.type === 'state') {
      try {
        chrome.runtime.sendMessage({ type: 'inksime:state', state: d.data || {} }, () => { void chrome.runtime.lastError; });
      } catch { /* 扩展被重载时可能失效，忽略 */ }
    }
  });

  function callPage(cmd, payload, timeoutMs) {
    return new Promise((resolve) => {
      const id = `q${++seq}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const timer = setTimeout(() => {
        pending.delete(id);
        resolve({ ok: false, data: null, error: 'timeout' });
      }, Math.max(120, Number(timeoutMs) || 1200));
      pending.set(id, (res) => { clearTimeout(timer); resolve(res); });
      try {
        window.postMessage({ source: 'inksime-ext-req', id, cmd, payload: payload || {} }, '*');
      } catch {
        clearTimeout(timer);
        pending.delete(id);
        resolve({ ok: false, data: null, error: 'post-failed' });
      }
    });
  }

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (!msg || msg.type !== 'inksime:cmd') return;
    callPage(msg.cmd, msg.payload, msg.timeoutMs).then(sendResponse);
    return true;
  });
})();
