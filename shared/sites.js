// sites.js — INKSiME 站点地址（开放窗口）
//
// 域名已收拢为一个：生产域名 inksime.jr-l.com（2026-12-21 起不再登记 zone.id / cc.cd）。
// 自托管 / 开发地址（localhost、127.0.0.1、file:// 下路径含 inksime 的 standalone）另行识别，不用登记。
//
// 注意：扩展认「这个标签页有没有 INKSiME 的 ext.js 桥」为准，并不按域名拒绝连接；
// 这份清单只用于优先探测、默认打开地址与说明。将来若真要加镜像站，
// 调 registerInksimeHost(host) 即可，不用改 background.js。

export const INKSiME_PRIMARY_URL = 'https://inksime.jr-l.com/';

const HOSTS = new Set([
  'inksime.jr-l.com',   // 唯一生产域名
]);

/** 开放窗口：登记新的 INKSiME 域名（只填 hostname，例如 app.example.com）。 */
export function registerInksimeHost(host) {
  const h = String(host || '').trim().toLowerCase();
  if (h) HOSTS.add(h);
}

export function inksimeHosts() {
  return [...HOSTS];
}

export function hostOf(url) {
  try { return new URL(url).hostname.toLowerCase(); } catch { return ''; }
}

/** 明确是 INKSiME 官方域名（或本机开发地址）。 */
export function isKnownInksimeSite(url) {
  try {
    const u = new URL(url);
    if (HOSTS.has(u.hostname.toLowerCase())) return true;
    if (u.protocol === 'file:') return /inksime/i.test(u.pathname);
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return true;
  } catch { /* ignore */ }
  return false;
}

/** 用于优先探测：已知域名，或 URL / 标题里带 inksime（例如自部署在别的域名上）。 */
export function looksLikeInksime(url, title = '') {
  if (isKnownInksimeSite(url)) return true;
  return /inksime/i.test(`${url || ''} ${title || ''}`);
}
