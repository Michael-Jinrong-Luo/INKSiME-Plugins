// actions.js — 右键菜单动作注册表（开放窗口）
//
// 加一个新功能只需要三步，不用改 background.js / popup.js：
//   1) registerAction({ id, order, title:{zh,en}, command, dialog?, toast?, build? })
//   2) 在 INKSiME 的 assets/js/ext.js 里 registerExtCommand(command, handler)
//   3) 若要新的确认弹窗：content/page-ui.js 里 registerDialog(dialogName, fn)
// 右键菜单、弹窗里的开关、后台分发都会自动带上它。

const ACTIONS = new Map();

export const MENU_ROOT_ID = 'inksime:root';
export const MENU_PREFIX = 'inksime:a:';
export const menuIdOf = (actionId) => `${MENU_PREFIX}${actionId}`;
export const actionIdOf = (menuItemId) => {
  const s = String(menuItemId || '');
  return s.startsWith(MENU_PREFIX) ? s.slice(MENU_PREFIX.length) : '';
};

export function registerAction(def) {
  if (!def || !def.id) throw new Error('registerAction: id is required');
  if (!def.command) throw new Error(`registerAction(${def.id}): command is required`);
  ACTIONS.set(def.id, {
    order: 100,
    dialog: '',                 // 空 = 立即执行；字符串 = 先弹 page-ui 里注册的同名确认框
    defaultEnabled: true,
    toast: '',
    // build(payload, choice, settings) → 发给 INKSiME 的命令参数
    build: (payload, choice, settings) => ({
      ...payload,
      includeUrl: choice && choice.includeUrl != null ? !!choice.includeUrl : settings.includeUrl !== false,
    }),
    ...def,
  });
}

export function getAction(id) {
  return ACTIONS.get(id) || null;
}

export function listActions() {
  return [...ACTIONS.values()].sort((a, b) => (a.order || 100) - (b.order || 100));
}

export function actionTitle(action, lang) {
  return action.title?.[lang] || action.title?.zh || action.id;
}

/* ---------- 内置动作：顺序与右键二级菜单一致 ---------- */

registerAction({
  id: 'note',
  order: 10,
  title: { zh: '立马写笔记', en: 'Quick note' },
  command: 'note.create',
  toast: 'action.note.toast',
});

registerAction({
  id: 'todo',
  order: 20,
  title: { zh: '加入到待办', en: 'Add to tasks' },
  command: 'todo.create',
  toast: 'action.todo.toast',
});

registerAction({
  id: 'moment',
  order: 30,
  title: { zh: '引用到此刻', en: 'Cite to One Moment' },
  command: 'moment.add',
  dialog: 'moment',             // 先问：是否引用网址（默认勾选）
  noteKey: 'dialog.moment.note',
  toast: 'action.moment.toast',
  build: (payload, choice) => ({
    text: payload.text,
    url: payload.url,
    title: payload.title,
    includeUrl: !choice || choice.includeUrl !== false,
  }),
});
