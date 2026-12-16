// background.js — 扩展后台（Manifest V3 service worker, ES module）
//
// 职责：
//   1) 按 shared/actions.js 注册表建右键菜单（选择文字时出现 INKSiME → 二级菜单）
//   2) 找到已打开且已解锁的 INKSiME 标签页，把命令经 content script 中转给页面的 ext.js
//   3) 在源网页上注入 page-ui.js，弹「引用到此刻」的网址确认框 / 轻提示
//   4) 给 popup 提供状态；把「此刻」条数画到扩展图标角标上
//   5) 把「此刻」快照（条数 + 列表）与文案写到 storage.local，供所有网页上的圆形浮窗同步显示
//
// 不访问任何外部网络。host_permissions 只用于给标签页里的 content script 发消息。

import { t, resolveLang, dialogStrings, mirrorStrings } from './shared/i18n.js';
import {
  listActions, getAction, actionTitle,
  MENU_ROOT_ID, menuIdOf, actionIdOf,
} from './shared/actions.js';
import { getSettings, getLastInksimeUrl, setLastInksimeUrl } from './shared/settings.js';
import { looksLikeInksime, INKSiME_PRIMARY_URL } from './shared/sites.js';

const BADGE_COLOR = '#a8422a';
const SESSION_TAB_KEY = 'inksimeTabId';

/* ============================== 小工具 ============================== */
const cleanText = (v) => String(v || '').replace(/\s+/g, ' ').trim();

function sendToTab(tabId, msg, timeoutMs = 1000) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (v) => { if (!done) { done = true; clearTimeout(timer); resolve(v); } };
    const timer = setTimeout(() => finish(null), timeoutMs);
    try {
      chrome.tabs.sendMessage(tabId, msg, (resp) => {
        if (done) return;
        if (chrome.runtime.lastError) { finish(null); return; }
        finish(resp || null);
      });
    } catch { finish(null); }
  });
}

async function sessionGet(defaults) {
  try { return await chrome.storage.session.get(defaults); } catch { return defaults; }
}
async function sessionSet(obj) {
  try { await chrome.storage.session.set(obj); } catch { /* ignore */ }
}
async function sessionRemove(key) {
  try { await chrome.storage.session.remove(key); } catch { /* ignore */ }
}

async function setBadge(count) {
  try {
    await chrome.action.setBadgeBackgroundColor({ color: BADGE_COLOR });
    await chrome.action.setBadgeText({ text: Number(count) > 0 ? String(Math.min(99, Number(count))) : '' });
    if (chrome.action.setBadgeTextColor) await chrome.action.setBadgeTextColor({ color: '#ffffff' });
  } catch { /* ignore */ }
}

/** 把「此刻」快照写进 storage.local：每个网页里的 content/moment-fab.js 监听它渲染同款浮窗。 */
async function persistSnapshot(count, items) {
  const patch = {};
  if (typeof count === 'number' && Number.isFinite(count)) patch.momentCount = Math.max(0, count);
  if (Array.isArray(items)) patch.momentItems = items;
  if (!Object.keys(patch).length) return;
  try { await chrome.storage.local.set(patch); } catch { /* ignore */ }
}

async function syncMirrorStrings(lang) {
  const l = lang || resolveLang((await getSettings()).uiLang);
  try { await chrome.storage.local.set({ inksimeMirror: mirrorStrings(l) }); } catch { /* ignore */ }
}

async function ensureMirrorStrings() {
  try {
    const { inksimeMirror } = await chrome.storage.local.get({ inksimeMirror: null });
    if (inksimeMirror && inksimeMirror.label) return inksimeMirror;
  } catch { /* ignore */ }
  const lang = resolveLang((await getSettings()).uiLang);
  const m = mirrorStrings(lang);
  try { await chrome.storage.local.set({ inksimeMirror: m }); } catch { /* ignore */ }
  return m;
}

/* ============================== 右键菜单 ============================== */
function buildMenus() {
  chrome.contextMenus.removeAll(() => {
    void chrome.runtime.lastError;
    (async () => {
      const settings = await getSettings();
      const lang = resolveLang(settings.uiLang);
      syncMirrorStrings(lang);
      chrome.contextMenus.create({
        id: MENU_ROOT_ID,
        title: t(lang, 'menuRoot'),
        contexts: ['selection'],
      }, () => { void chrome.runtime.lastError; });
      for (const action of listActions()) {
        if (settings.disabledActions.includes(action.id)) continue;
        chrome.contextMenus.create({
          id: menuIdOf(action.id),
          parentId: MENU_ROOT_ID,
          title: actionTitle(action, lang),
          contexts: ['selection'],
        }, () => { void chrome.runtime.lastError; });
      }
    })();
  });
}

chrome.runtime.onInstalled.addListener(() => { buildMenus(); setBadge(0); });
chrome.runtime.onStartup.addListener(() => { buildMenus(); });

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync' && (changes.uiLang || changes.disabledActions)) buildMenus();
});

/* ============================== 找到 INKSiME 标签页 ============================== */
async function rememberTab(tab) {
  if (!tab || !tab.id) return;
  await sessionSet({ [SESSION_TAB_KEY]: tab.id });
  if (tab.url) await setLastInksimeUrl(tab.url);
}

async function pingTab(tabId) {
  // ping 不依赖解锁状态：页面端 ext.js 未加载（不是 INKSiME / 未进入应用）会超时
  const resp = await sendToTab(tabId, { type: 'inksime:cmd', cmd: 'moment.state', payload: {}, timeoutMs: 650 }, 750);
  if (!resp || !resp.ok || !resp.data || resp.data.app !== 'inksime') return null;
  const d = resp.data;
  persistSnapshot(typeof d.moments === 'number' ? d.moments : undefined, Array.isArray(d.items) ? d.items : undefined);
  return { tabId, ...d };
}

async function findInksime() {
  const cached = await sessionGet({ [SESSION_TAB_KEY]: 0 });
  if (cached[SESSION_TAB_KEY]) {
    const hit = await pingTab(cached[SESSION_TAB_KEY]);
    if (hit) return hit;
    await sessionRemove(SESSION_TAB_KEY);
  }
  let tabs = [];
  try { tabs = await chrome.tabs.query({}); } catch { return null; }
  const cands = tabs.filter((tab) => tab.id && tab.url && /^(https?|file):/i.test(tab.url));
  if (!cands.length) return null;
  // 已知域名（inksime.jr-l.com / inksime.zone.id / inksime.cc.cd / 本机）优先，
  // 但最终以「这个页面的 ext.js 回了 ping」为准，不按域名拒绝其他自部署地址。
  const named = cands.filter((tab) => looksLikeInksime(tab.url, tab.title || ''));
  const others = cands.filter((tab) => !named.includes(tab));

  const probe = async (list) => {
    const out = await Promise.all(list.map(async (tab) => ({ tab, res: await pingTab(tab.id) })));
    return out.filter((x) => x.res);
  };
  let hits = named.length ? await probe(named) : [];
  if (!hits.length) hits = await probe(others);
  if (!hits.length) return null;

  hits.sort((a, b) => (Number(b.res.ready) - Number(a.res.ready))
    || ((b.tab.lastAccessed || 0) - (a.tab.lastAccessed || 0)));
  const best = hits[0];
  const tab = best.tab;
  await sessionSet({ [SESSION_TAB_KEY]: tab.id });
  if (tab.url) await setLastInksimeUrl(tab.url);
  return { tabId: tab.id, ...best.res };
}

chrome.tabs.onRemoved.addListener(async (tabId) => {
  const cached = await sessionGet({ [SESSION_TAB_KEY]: 0 });
  if (cached[SESSION_TAB_KEY] === tabId) await sessionRemove(SESSION_TAB_KEY);
});

/* ============================== 在源网页上弹 UI ============================== */
async function ensurePageUi(tabId) {
  try {
    await chrome.scripting.executeScript({ target: { tabId }, files: ['content/page-ui.js'] });
    return true;
  } catch {
    return false;      // 受限页面（chrome:// 等）没有右键菜单入口，安静放弃
  }
}

/* ============================== 执行动作 ============================== */
async function handleRun(actionId, rawPayload, choice) {
  const action = getAction(actionId);
  const settings = await getSettings();
  const lang = resolveLang(settings.uiLang);
  if (!action) return { ok: false, error: 'unknown-action', message: t(lang, 'toast.error.generic', { msg: actionId }), lang };

  const text = cleanText(rawPayload?.text);
  if (!text) return { ok: false, error: 'empty', message: t(lang, 'toast.error.empty'), lang };
  const payload = {
    text,
    url: String(rawPayload?.url || ''),
    title: String(rawPayload?.title || ''),
  };
  const cmdPayload = action.build ? action.build(payload, choice || {}, settings) : payload;

  const hit = await findInksime();
  if (!hit) return { ok: false, error: 'not-connected', message: t(lang, 'toast.error.notConnected'), lang };
  if (!hit.ready) return { ok: false, error: 'locked', message: t(lang, 'toast.error.locked'), lang };

  const resp = await sendToTab(hit.tabId, {
    type: 'inksime:cmd', cmd: action.command, payload: cmdPayload, timeoutMs: 3500,
  }, 4000);
  if (!resp) return { ok: false, error: 'timeout', message: t(lang, 'toast.error.timeout'), lang };
  if (!resp.ok) {
    const code = resp.error || 'error';
    let message;
    if (code === 'locked') message = t(lang, 'toast.error.locked');
    else if (code === 'empty') message = t(lang, 'toast.error.empty');
    else message = t(lang, 'toast.error.generic', { msg: code });
    return { ok: false, error: code, message, lang };
  }

  if (resp.data && typeof resp.data.moments === 'number') {
    await setBadge(resp.data.moments);
    persistSnapshot(resp.data.moments, Array.isArray(resp.data.items) ? resp.data.items : undefined);
  }
  const toastKey = action.toast || 'action.moment.toast';
  return { ok: true, data: resp.data || null, message: t(lang, toastKey), lang, actionId };
}

/** 外部网页浮窗对「此刻」做的操作（固定 / 移出 / 打开来源）：转给 INKSiME 页面执行。 */
async function runMomentCommand(cmd, payload) {
  const settings = await getSettings();
  const lang = resolveLang(settings.uiLang);
  const hit = await findInksime();
  if (!hit) return { ok: false, error: 'not-connected', message: t(lang, 'toast.error.notConnected') };
  if (!hit.ready) return { ok: false, error: 'locked', message: t(lang, 'toast.error.locked') };
  const resp = await sendToTab(hit.tabId, { type: 'inksime:cmd', cmd, payload, timeoutMs: 3000 }, 3500);
  if (!resp) return { ok: false, error: 'timeout', message: t(lang, 'toast.error.timeout') };
  if (!resp.ok) {
    const code = resp.error || 'error';
    const message = code === 'locked' ? t(lang, 'toast.error.locked')
      : code === 'missing' ? t(lang, 'toast.error.notConnected')
        : t(lang, 'toast.error.generic', { msg: code });
    return { ok: false, error: code, message };
  }
  if (resp.data && typeof resp.data.moments === 'number') {
    await setBadge(resp.data.moments);
    persistSnapshot(resp.data.moments, Array.isArray(resp.data.items) ? resp.data.items : undefined);
  }
  return { ok: true, data: resp.data || null, tabId: hit.tabId };
}

async function focusTab(tabId) {
  try {
    const tab = await chrome.tabs.get(tabId);
    if (tab.windowId) await chrome.windows.update(tab.windowId, { focused: true });
    await chrome.tabs.update(tabId, { active: true });
    return true;
  } catch { return false; }
}

async function openMoment(id) {
  const res = await runMomentCommand('moment.open', { id: String(id || '') });
  if (res.ok && res.tabId) await focusTab(res.tabId);
  return res;
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const actionId = actionIdOf(info.menuItemId);
  if (!actionId || !tab || !tab.id) return;
  const action = getAction(actionId);
  if (!action) return;
  const text = cleanText(info.selectionText);
  if (!text) return;
  const settings = await getSettings();
  const lang = resolveLang(settings.uiLang);
  const payload = { text, url: info.pageUrl || tab.url || '', title: tab.title || '' };

  const injected = await ensurePageUi(tab.id);
  if (!injected) return;

  if (action.dialog) {
    await sendToTab(tab.id, {
      type: 'inksime:dialog',
      actionId: action.id,
      payload,
      strings: {
        ...dialogStrings(lang),
        title: actionTitle(action, lang),
        note: action.noteKey ? t(lang, action.noteKey) : '',
      },
    }, 1200);
    return;
  }

  // 立即执行的动作：写笔记 / 加入待办
  const res = await handleRun(action.id, payload, {});
  await sendToTab(tab.id, { type: 'inksime:toast', message: res.message, ok: !!res.ok }, 1200);
});

/* ============================== 打开 / 聚焦 INKSiME ============================== */
async function openInksime() {
  const hit = await findInksime();
  if (hit) {
    const focused = await focusTab(hit.tabId);
    if (focused) return { ok: true, opened: true };
  }
  // 没连上时回退到最近地址；从没连上过就用生产主域名
  const url = (await getLastInksimeUrl()) || INKSiME_PRIMARY_URL;
  try { await chrome.tabs.create({ url }); return { ok: true, opened: false }; } catch { /* ignore */ }
  return { ok: false, error: 'no-url' };
}

/* ============================== popup 状态 ============================== */
async function getStatus() {
  const settings = await getSettings();
  const lang = resolveLang(settings.uiLang);
  const actions = listActions().map((a) => ({
    id: a.id,
    title: actionTitle(a, lang),
    enabled: !settings.disabledActions.includes(a.id),
  }));
  const hit = await findInksime();
  const lastUrl = await getLastInksimeUrl();
  const base = { lang, settings, actions, lastUrl, version: chrome.runtime.getManifest().version };
  if (!hit) {
    await setBadge(0);
    return { ...base, connected: false, opened: false, locked: false, moments: 0, items: [] };
  }
  const ready = !!hit.ready;
  if (ready) await setBadge(hit.moments || 0);
  return {
    ...base,
    connected: ready,
    opened: true,
    locked: !ready,
    guest: !!hit.guest,
    tabId: hit.tabId,
    moments: hit.moments || 0,
    items: Array.isArray(hit.items) ? hit.items : [],
  };
}

/* ============================== 消息总线 ============================== */
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || typeof msg !== 'object') return;
  if (msg.type === 'inksime:state') {
    // INKSiME 页面广播：更新角标 / 记住标签页 / 同步所有网页浮窗的快照
    const st = msg.state || {};
    if (sender.tab && sender.tab.id && st.app === 'inksime') {
      sessionSet({ [SESSION_TAB_KEY]: sender.tab.id });
      if (sender.tab.url) setLastInksimeUrl(sender.tab.url);
      if (typeof st.moments === 'number') setBadge(st.ready ? st.moments : 0);
      persistSnapshot(typeof st.moments === 'number' ? st.moments : undefined, Array.isArray(st.items) ? st.items : undefined);
    }
    return;
  }
  if (msg.type === 'inksime:status') {
    getStatus().then(sendResponse, (e) => sendResponse({ connected: false, error: String(e) }));
    return true;
  }
  if (msg.type === 'inksime:run') {
    handleRun(msg.actionId, msg.payload, msg.choice).then(sendResponse, (e) => sendResponse({ ok: false, message: String(e) }));
    return true;
  }
  if (msg.type === 'inksime:open-inksime') {
    openInksime().then(sendResponse, () => sendResponse({ ok: false }));
    return true;
  }
  if (msg.type === 'inksime:mirror-init') {
    (async () => {
      const ls = await chrome.storage.local.get({ momentCount: 0, momentItems: [], inksimeMirror: null });
      const mirror = (ls.inksimeMirror && ls.inksimeMirror.label) ? ls.inksimeMirror : await ensureMirrorStrings();
      sendResponse({
        count: Number(ls.momentCount) || 0,
        items: Array.isArray(ls.momentItems) ? ls.momentItems : [],
        mirror,
      });
    })();
    return true;
  }
  if (msg.type === 'inksime:moment-remove') {
    runMomentCommand('moment.remove', { id: String(msg.id || '') }).then(sendResponse, (e) => sendResponse({ ok: false, message: String(e) }));
    return true;
  }
  if (msg.type === 'inksime:moment-pin') {
    runMomentCommand('moment.pin', { id: String(msg.id || '') }).then(sendResponse, (e) => sendResponse({ ok: false, message: String(e) }));
    return true;
  }
  if (msg.type === 'inksime:open-moment') {
    openMoment(msg.id).then(sendResponse, (e) => sendResponse({ ok: false, message: String(e) }));
    return true;
  }
});
