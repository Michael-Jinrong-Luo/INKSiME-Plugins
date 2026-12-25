// i18n.js — 扩展界面文案（中文 / English），跟随浏览器语言或手动选择。
//
// 开放窗口：registerStrings(lang, dict) 追加词条；新功能只要在这里加 key，
// 不要在任何界面代码里写死中文或英文。占位符写成 {name}，用 t(lang, key, { name }) 填。

const DICT = {
  zh: {
    appName: 'INKSiME · 此刻',
    appDesc: '把网页上选中的文字送进 INKSiME：立马写笔记、加入到待办、引用到此刻。',
    menuRoot: 'INKSiME',

    'action.note.title': '立马写笔记',
    'action.note.toast': '已写入 INKSiME 笔记',
    'action.todo.title': '加入到待办',
    'action.todo.toast': '已加入 INKSiME 待办',
    'action.moment.title': '引用到此刻',
    'action.moment.toast': '已放进「此刻」· 回到 INKSiME 插入',

    'dialog.moment.title': '引用到此刻',
    'dialog.moment.note': '和 INKSiME 里一样：回到 INKSiME，点右下角「此刻」就能插入。',
    'dialog.includeUrl': '同时引用网址',
    'dialog.includeUrlOff': '不引用网址，只留这段文字',
    'dialog.cancel': '取消',
    'dialog.confirm': '放进此刻',
    'dialog.sending': '正在放进「此刻」…',
    'dialog.close': '关闭',

    'toast.error.notConnected': '没有找到已打开的 INKSiME，请先打开并解锁它',
    'toast.error.locked': 'INKSiME 还锁着，先解锁再试',
    'toast.error.empty': '没有选中可用的文字',
    'toast.error.timeout': 'INKSiME 没有响应，请刷新页面后再试',
    'toast.error.generic': '操作没成功：{msg}',

    'popup.status.connected': '已连接 INKSiME',
    'popup.status.locked': 'INKSiME 已打开，但还没解锁',
    'popup.status.disconnected': '未检测到 INKSiME',
    'popup.moments': '此刻 {n} 条',
    'popup.guest': '游客模式 · 不会保存',
    'popup.openTab': '回到 INKSiME',
    'popup.openNew': '打开 INKSiME',
    'popup.hint.connect': '先在浏览器里打开并解锁 INKSiME，这里会显示已连接。',
    'popup.hint.use': '在任意网页选中文字 → 右键 → INKSiME',
    'popup.tagline': '把网页上的句子带回 INKSiME',
    'popup.section.lang': '语言',
    'popup.section.actions': '右键菜单',
    'popup.section.options': '摘录选项',
    'popup.section.now': '此刻暂存箱',
    'popup.now.empty': '此刻是空的。',
    'popup.now.hint': '回到 INKSiME 点「此刻」即可插入。',
    'popup.now.more': '还有 {n} 条',
    'popup.kind.note': '笔记',
    'popup.kind.journal': '日记',
    'popup.kind.shelf': '收藏',
    'popup.kind.sticker': '贴纸',
    'popup.kind.web': '网页',
    'popup.kind.text': '文字',
    'popup.option.urlNotes': '写笔记 / 待办时附带来源网址',
    'popup.option.urlNotesHint': '「引用到此刻」每次都会单独询问，默认勾选',
    'popup.lang.auto': '跟随浏览器',
    'popup.lang.zh': '中文',
    'popup.lang.en': 'English',
    'popup.footer': 'v{v} · 只在本机通信，不联网',
    'popup.retry': '重新检测',
    'popup.links.label': '相关链接',
    'popup.links.website': 'INKSiME 官网',
    'popup.links.plugins': 'GitHub · 扩展源码',
    'popup.links.source': 'GitHub · INKSiME 源码',
    'popup.links.author': 'GitHub · 作者',
    'popup.links.personal': 'jr-l.com',

    /* 所有网页上的圆形「此刻」浮窗（和 INKSiME 里同款） */
    'mirror.label': '此刻',
    'mirror.title': '此刻',
    'mirror.close': '关闭',
    'mirror.foot': '点击查看 · 右键固定 · 回到 INKSiME 插入',
    'mirror.empty': '此刻是空的。',
    'mirror.pinned': '固定',
    'mirror.remove': '移出此刻',
    'mirror.kind.note': '笔记',
    'mirror.kind.journal': '日记',
    'mirror.kind.shelf': '收藏',
    'mirror.kind.sticker': '贴纸',
    'mirror.kind.web': '网页',
    'mirror.kind.text': '文字',
  },
  en: {
    appName: 'INKSiME · One Moment',
    appDesc: 'Send selected text from any web page into INKSiME: quick note, add to tasks, or cite to One Moment.',
    menuRoot: 'INKSiME',

    'action.note.title': 'Quick note',
    'action.note.toast': 'Saved to INKSiME notes',
    'action.todo.title': 'Add to tasks',
    'action.todo.toast': 'Added to INKSiME tasks',
    'action.moment.title': 'Cite to One Moment',
    'action.moment.toast': 'Added to One Moment · open INKSiME to insert',

    'dialog.moment.title': 'Cite to One Moment',
    'dialog.moment.note': 'Just like inside INKSiME: go back, tap “One Moment” at the bottom-right and insert it.',
    'dialog.includeUrl': 'Include source URL',
    'dialog.includeUrlOff': 'Text only, without the URL',
    'dialog.cancel': 'Cancel',
    'dialog.confirm': 'Add to One Moment',
    'dialog.sending': 'Adding to One Moment…',
    'dialog.close': 'Close',

    'toast.error.notConnected': 'No open INKSiME tab found — open and unlock INKSiME first',
    'toast.error.locked': 'INKSiME is locked — unlock it and try again',
    'toast.error.empty': 'Nothing selected that can be used',
    'toast.error.timeout': 'INKSiME did not respond — refresh it and try again',
    'toast.error.generic': 'That did not work: {msg}',

    'popup.status.connected': 'Connected to INKSiME',
    'popup.status.locked': 'INKSiME is open but still locked',
    'popup.status.disconnected': 'INKSiME not detected',
    'popup.moments': 'One Moment · {n}',
    'popup.guest': 'Guest mode · not saved',
    'popup.openTab': 'Back to INKSiME',
    'popup.openNew': 'Open INKSiME',
    'popup.hint.connect': 'Open and unlock INKSiME in a tab; it will show as connected here.',
    'popup.hint.use': 'Select text on any page → right-click → INKSiME',
    'popup.tagline': 'Bring lines from the web back into INKSiME',
    'popup.section.lang': 'Language',
    'popup.section.actions': 'Right-click menu',
    'popup.section.options': 'Clipping options',
    'popup.section.now': 'One Moment tray',
    'popup.now.empty': 'One Moment is empty.',
    'popup.now.hint': 'Go back to INKSiME and tap “One Moment” to insert.',
    'popup.now.more': '{n} more',
    'popup.kind.note': 'Note',
    'popup.kind.journal': 'Journal',
    'popup.kind.shelf': 'Shelf',
    'popup.kind.sticker': 'Sticker',
    'popup.kind.web': 'Web',
    'popup.kind.text': 'Text',
    'popup.option.urlNotes': 'Include source URL in notes / tasks',
    'popup.option.urlNotesHint': '“Cite to One Moment” always asks separately, checked by default',
    'popup.lang.auto': 'Follow browser',
    'popup.lang.zh': '中文',
    'popup.lang.en': 'English',
    'popup.footer': 'v{v} · local only, no network',
    'popup.retry': 'Check again',
    'popup.links.label': 'Links',
    'popup.links.website': 'INKSiME website',
    'popup.links.plugins': 'GitHub · extension',
    'popup.links.source': 'GitHub · INKSiME',
    'popup.links.author': 'GitHub · author',
    'popup.links.personal': 'jr-l.com',

    /* circular One Moment FAB mirrored on every web page (same look as in INKSiME) */
    'mirror.label': 'One Moment',
    'mirror.title': 'One Moment',
    'mirror.close': 'Close',
    'mirror.foot': 'Click to view · right-click to pin · insert in INKSiME',
    'mirror.empty': 'One Moment is empty.',
    'mirror.pinned': 'Pinned',
    'mirror.remove': 'Remove from One Moment',
    'mirror.kind.note': 'Note',
    'mirror.kind.journal': 'Journal',
    'mirror.kind.shelf': 'Shelf',
    'mirror.kind.sticker': 'Sticker',
    'mirror.kind.web': 'Web',
    'mirror.kind.text': 'Text',
  },
};

export const LANGS = ['zh', 'en'];

/** 开放窗口：给某种语言追加 / 覆盖词条。 */
export function registerStrings(lang, dict = {}) {
  if (!DICT[lang]) DICT[lang] = {};
  for (const [k, v] of Object.entries(dict)) DICT[lang][k] = String(v);
}

export function hasString(lang, key) {
  return Object.prototype.hasOwnProperty.call(DICT[lang] || {}, key);
}

/** 界面语言：auto 时按浏览器 UI 语言决定（中文 → zh，其余 → en）。 */
export function resolveLang(pref) {
  if (pref === 'zh' || pref === 'en') return pref;
  let ui = '';
  try { ui = (typeof chrome !== 'undefined' && chrome.i18n?.getUILanguage?.()) || ''; } catch { /* ignore */ }
  if (!ui && typeof navigator !== 'undefined') ui = navigator.language || '';
  return /^zh/i.test(ui) ? 'zh' : 'en';
}

export function t(lang, key, vars) {
  const table = DICT[lang] || DICT.zh;
  let s = table[key] ?? DICT.zh[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] == null ? '' : String(vars[k])));
  return s;
}

/** 给 page-ui 用的一包弹窗 / 提示文案。 */
export function dialogStrings(lang) {
  return {
    includeUrl: t(lang, 'dialog.includeUrl'),
    includeUrlOff: t(lang, 'dialog.includeUrlOff'),
    cancel: t(lang, 'dialog.cancel'),
    confirm: t(lang, 'dialog.confirm'),
    sending: t(lang, 'dialog.sending'),
    close: t(lang, 'dialog.close'),
  };
}

/** 给所有网页上的圆形「此刻」浮窗用的一包文案（由后台写进 storage.local，content script 读取）。 */
export function mirrorStrings(lang) {
  return {
    lang,
    label: t(lang, 'mirror.label'),
    title: t(lang, 'mirror.title'),
    close: t(lang, 'mirror.close'),
    foot: t(lang, 'mirror.foot'),
    empty: t(lang, 'mirror.empty'),
    pinned: t(lang, 'mirror.pinned'),
    remove: t(lang, 'mirror.remove'),
    kinds: {
      note: t(lang, 'mirror.kind.note'),
      journal: t(lang, 'mirror.kind.journal'),
      shelf: t(lang, 'mirror.kind.shelf'),
      sticker: t(lang, 'mirror.kind.sticker'),
      web: t(lang, 'mirror.kind.web'),
      text: t(lang, 'mirror.kind.text'),
    },
    errors: {
      notConnected: t(lang, 'toast.error.notConnected'),
      locked: t(lang, 'toast.error.locked'),
      timeout: t(lang, 'toast.error.timeout'),
      generic: t(lang, 'toast.error.generic', { msg: '' }).trim(),
    },
  };
}
