// settings.js — 扩展设置（chrome.storage.sync）+ 最近连接的 INKSiME 地址（storage.local）。
// 开放窗口：新设置项往 DEFAULT_SETTINGS 加一个 key，popup 里读取 / 写回即可。

import { resolveLang } from './i18n.js';

export const DEFAULT_SETTINGS = {
  uiLang: 'auto',            // 'auto' | 'zh' | 'en'
  includeUrl: true,          // 写笔记 / 待办时是否附带来源网址（「引用到此刻」每次单独问）
  disabledActions: [],       // 在 popup 里被关掉的右键动作 id
};

export async function getSettings() {
  let raw = {};
  try { raw = await chrome.storage.sync.get(DEFAULT_SETTINGS); } catch { raw = { ...DEFAULT_SETTINGS }; }
  return {
    uiLang: raw.uiLang === 'zh' || raw.uiLang === 'en' ? raw.uiLang : 'auto',
    includeUrl: raw.includeUrl !== false,
    disabledActions: Array.isArray(raw.disabledActions) ? raw.disabledActions : [],
  };
}

export async function saveSettings(patch) {
  await chrome.storage.sync.set(patch);
}

export async function getUiLang() {
  const s = await getSettings();
  return resolveLang(s.uiLang);
}

export async function getLastInksimeUrl() {
  try {
    const { inksimeUrl } = await chrome.storage.local.get({ inksimeUrl: '' });
    return inksimeUrl || '';
  } catch { return ''; }
}

export async function setLastInksimeUrl(url) {
  if (!url) return;
  try { await chrome.storage.local.set({ inksimeUrl: url }); } catch { /* ignore */ }
}
