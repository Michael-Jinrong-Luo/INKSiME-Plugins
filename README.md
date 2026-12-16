# INSiME Plugins · INKSiME 浏览器扩展（Chrome / Edge）
**Github Website:https://github.com/Michael-Jinrong-Luo/INKSiME**

**INKSiME Website:https://inksime.jr-l.com/**

把任意网页上选中的一句话，送进已经打开的 INKSiME：

- **立马写笔记**：在 INKSiME 新建一篇笔记并打开编辑器（标题取选中的文字，正文附来源网址）。
- **加入到待办**：在 INKSiME 新建一条待办（备注附来源网址）。
- **引用到此刻（Cite to One Moment）**：先弹一张确认卡，**可选择是否引用网址（默认勾选）**；确认后就像在 INKSiME 里右键「引用到此刻」一样，右下角出现圆形「此刻」浮窗；回到 INKSiME 点浮窗即可插入。
- **所有网页上的圆形「此刻」浮窗**：只要「此刻」里有条目，每个普通网页右下角都会出现和 INKSiME 里一模一样的圆形浮窗（带角标）+ 同款面板；点浮窗可查看、右键固定、点 × 移出，点一条回看来源。

界面语言跟随浏览器（中文 → 中文，其余 → English），也可以在弹窗里手动选 `跟随浏览器 / 中文 / English`。英文里这叫 **One Moment**，动作叫 **Cite to One Moment**。

> 本文件夹独立于网页程序 `inksime/`，是 Manifest V3 扩展源码，不需要构建。  
> INKSiME 页面端多了一个桥接模块 `inksime/assets/js/ext.js`，由它接收扩展命令并广播「此刻」状态。

---

## 1. 安装（Chrome 与 Edge 通用）

1. 打开扩展管理页：
   - Chrome：`chrome://extensions`
   - Edge：`edge://extensions`
2. 打开右上角 **开发者模式**。
3. 点 **加载已解压的扩展程序**，选择本文件夹（含 `manifest.json` 的那一层）。
4. 建议把扩展固定到工具栏（能看到「此刻」条数角标）。

> 如果 INKSiME 用的是本机的 `inksime-standalone.html`（`file://` 打开），请到扩展详情里打开 **允许访问文件网址**，否则扩展找不到这个标签页。部署在线上域名或 `http://localhost` 上则不需要额外设置。

### INKSiME 站点域名

| 用途                | 地址                                      |
| ----------------- | --------------------------------------- |
| 生产主域名             | `https://inksime.jr-l.com/`             |
| 301 跳转 / 备用 / 测试  | `https://inksime.zone.id/`              |
| 旧域名（暂时保留，等部署切换完成） | `https://inksime.cc.cd/`                |
| 本机 / 自托管          | `http://localhost:*`、`file://…inksime…` |

- 扩展连接 INKSiME **以「页面有没有 INKSiME 的 ext.js 桥」为准**（ping `ext.js`），并不按域名拒绝连接；如果你把 INKSiME 部署到别的域名或镜像站，照样能连。
- 上面这份清单在 `shared/sites.js` 里，用于 **优先探测**（已知域名先 ping）和 **没连上时「打开 INKSiME」的默认地址**（`INKSiME_PRIMARY_URL = https://inksime.jr-l.com/`；连上过则优先用最近一次连上的地址）。
- 新域名切换完成后，`inksime.cc.cd` 可以从 `shared/sites.js` 的 `HOSTS` 里移除；要加新镜像站，调 `registerInksimeHost('app.example.com')` 即可，不用改其他文件。

---

## 2. 使用

1. 先在一个标签页打开 INKSiME 并 **解锁进入记录馆**（游客模式也可以用，只是不会保存）。
2. 切到任意其他网页，选中一段文字 → 右键 → **INKSiME** → 二级菜单：
   - `立马写笔记`
   - `加入到待办`
   - `引用到此刻`（English: `Cite to One Moment`）
3. 点「引用到此刻」→ 右下角弹出确认卡：
   - 显示原话、来源标题 / 域名、网址；
   - 「同时引用网址」默认勾选，可取消（取消后只引用文字，不保留网址）；
   - 点「放进此刻」（或按 Enter）确认，`取消` / `Esc` 退出。
4. 确认后：
   - 源网页右下角出现轻提示；
   - INKSiME 标签页里的此刻浮窗出现 / 角标 +1（工具栏扩展图标也有角标）；
   - 等轻提示消失后，源网页右下角（以及其他所有打开的网页）都会出现同款圆形「此刻」浮窗；
   - 回到 INKSiME，点浮窗 → 点这一条 → 像平常一样「插入」，正文里就是一枚引用 chip。
     - 插入时可在「显示为」里改显示文字；改完之后点开 chip 的 Instant Window 仍然能看到 **当时选中的那行原话** 和 **原网址**（原话随引用存在 `ref` 里）。
     - 带网址的条目标为 **网页**（小窗：类型、标题、域名、原话、可点开/可复制链接、窗底「进入完整页面」打开原网页）；不带网址的标为 **文字**（小窗显示原文，窗底按钮复制原文）。

### 所有网页上的圆形「此刻」浮窗

- 只要「此刻」里有条目（`momentCount > 0`），**任意普通网页** 右下角都会出现和 INKSiME 样式完全一致的圆形浮窗 + 角标（位置、尺寸、颜色、投影、图标、字体都取自 INKSiME 的 `.moment-fab / .moment-panel`）。INKSiME 自己的页面不重复显示它。
- 点浮窗 → 弹出同款面板（`此刻 / ONE MOMENT`、图标、显示文字、`类型 · 标题`、固定标记、×、页脚）。
- 面板交互：
  - 点 **网页** 条目 → 直接在新标签页打开原网址（就是它的来源）；点其它条目（文字 / 笔记 / 日记 / 收藏 / 贴纸）→ 切回 INKSiME 并打开那一项的 Instant Window（和 INKSiME 里「没有编辑器时点一条就回看来源」一致）。
  - **右键** 一条 → 固定 / 取消固定（写回 INKSiME 的此刻数据，所有网页同步）。
  - 点 **×** → 从此刻移出（写回 INKSiME，角标同步）。
  - `Esc` 或点别处 → 收起面板。
- 当源网页上弹出确认卡 / 轻提示时，浮窗会先让位隐藏，消失后再出现，不会叠在一起。
- INKSiME 关掉后浮窗仍按最后一次同步的条数显示：网页条目仍能直接打开原网址；固定 / 移出 / 打开其它条目会提示「没有找到已打开的 INKSiME」。

### 弹窗（点扩展图标）

- **连接状态**：已连接 / 已打开但未解锁 / 未检测到；显示「此刻 N 条」与最近条目。
- **回到 INKSiME / 打开 INKSiME**：切到已连接的标签页；没连上时先开最近地址，从没连上过就用生产主域名 `https://inksime.jr-l.com/`。
- **语言**：`跟随浏览器 / 中文 / English`（自绘下拉，改动立即重建右键菜单，并同步所有网页浮窗的文案）。
- **右键菜单**：三个动作的开关（新注册的动作会自动出现在这里）。
- **摘录选项**：写笔记 / 待办时是否附带来源网址（「引用到此刻」每次都单独询问，默认勾选）。

---

## 3. 文件地图

```
INSiME Plugins/
  manifest.json              MV3 清单：权限、popup、background、两个 content script
  background.js              service worker：建右键菜单 / 找 INKSiME 标签页 / 分发动作 / 角标 / popup 状态 /
                             把此刻快照与浮窗文案写进 storage.local
  shared/
    actions.js               右键动作注册表（开放窗口）+ 三个内置动作
    i18n.js                  中英文案字典 + registerStrings（开放窗口）+ 浮窗文案包
    settings.js              chrome.storage 设置项 + 最近连接的 INKSiME 地址
    sites.js                 INKSiME 域名清单（主域名 jr-l.com / 备用 zone.id / 旧 cc.cd）+ registerInksimeHost
  content/
    inksime-bridge.js        声明在 <all_urls> 的隔离世界脚本：只做「后台 ↔ INKSiME 页面」消息中转
    page-ui.js               按需注入到源网页的 Shadow DOM 小界面（确认卡 + 轻提示）
    moment-fab.js            声明在 <all_urls>：所有网页上的同款圆形「此刻」浮窗 + 面板
  popup/
    popup.html / popup.css / popup.js
  icons/                     16 / 32 / 48 / 128 图标（来自 inksime/icon-512.png）
  _locales/                  manifest 名称与说明的中英文
```

对应的 INKSiME 页面端改动：

| 文件                                           | 改动                                                                                                                                                                                                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `inksime/assets/js/ext.js`                   | **新增**：`registerExtCommand` 开放窗口 + 内置 `ping / moment.state / moment.add / moment.remove / moment.pin / moment.open / note.create / todo.create`；`moment.state` 带完整「此刻」快照；用 `registerInstantKind` 注册 `web / text` 的小窗与悬停卡；订阅 `onMomentsChange` 广播状态 |
| `inksime/assets/js/mentions.js`              | 新增 `web` / `text` 两种引用 kind、ref 的 base64url 编解码（`webRef(url,title,quote)` 里带 `{u,t,q}`，`textRef` 最多 1200 字）、token 正则放行新 kind                                                                                                                       |
| `inksime/assets/js/markdown.js` / `utils.js` | token 渲染 / `stripMd` 认 `web` / `text`                                                                                                                                                                                                              |
| `inksime/assets/js/moment.js`                | 此刻支持 `web` kind 图标 / 文案与可选 `url` 字段；`reloadMoments()` 多标签页同步；`onMomentsChange()` 开放窗口（此刻任何变化都通知扩展）                                                                                                                                                 |
| `inksime/assets/js/preview.js`               | 悬停卡与 Instant Window 对「注册过的 kind」走 `IW_KINDS.load`，不再只认内置四种                                                                                                                                                                                         |
| `inksime/assets/js/app.js`                   | 进入应用时 `initExtBridge(ctx)`，锁定时广播状态                                                                                                                                                                                                                 |
| `inksime/assets/js/i18n.js` / `app.css`      | 英文把「此刻 / 引用到此刻」统一成 One Moment / Cite to One Moment；英文下 FAB 标签字号缩小以放下 "One Moment"                                                                                                                                                                  |

---

## 4. 数据流与协议

```
右键菜单 / popup
   │  chrome.runtime / contextMenus
   ▼
background.js ──(tabs.sendMessage)──▶ content/inksime-bridge.js (隔离世界)
                                              │ window.postMessage {source:'inksime-ext-req', id, cmd, payload}
                                              ▼
                                      INKSiME 页面 ext.js ──▶ store.put / moment.* / ctx.openNote …
                                              │ window.postMessage {source:'inksime-ext-res', id, ok, data, error}
                                              ▼
                                      content script ──▶ background ──▶ 源网页 toast（page-ui）

INKSiME 页面状态变化（此刻条数 / 列表 / ready / 语言）
   ext.js ──▶ window.postMessage {source:'inksime-ext', type:'state', data:{app,ready,guest,lang,moments,items}}
          ──▶ inksime-bridge.js ──▶ background
              ├─ 角标 chrome.action.setBadgeText
              └─ storage.local { momentCount, momentItems, inksimeMirror }
                     ──▶ 每个网页的 content/moment-fab.js 监听 storage.onChanged → 重绘同款浮窗 / 面板

网页浮窗上的操作（固定 / 移出 / 打开来源）
   moment-fab.js ──runtime.sendMessage──▶ background ──tabs.sendMessage──▶ inksime-bridge ──▶ ext.js moment.pin / moment.remove / moment.open
```

- **找 INKSiME 标签页**：先试缓存标签页；否则并行 ping 所有 http/https/file 标签页（`shared/sites.js` 里的已知域名和 URL/标题含 `inksime` 的优先），取「已解锁优先、最近访问优先」的那一个。未解锁的 INKSiME 仍能回答 `ping`（`ready:false`），所以弹窗能区分「没打开」和「锁着」。
- **确认卡**：点「引用到此刻」后，后台把 `content/page-ui.js` 注入当前标签页（`chrome.scripting`），再发 `inksime:dialog`；卡片在 Shadow DOM 里，不继承也不污染宿主页样式；点「放进此刻」后由 content script 发 `chrome.runtime.sendMessage({type:'inksime:run', actionId, payload, choice})`，后台执行后返回提示文案。弹窗 / 提示显示期间会通过同页自定义事件 `inksime-ext-busy` 通知 `moment-fab.js` 让位。
- **写笔记 / 待办**：不弹确认卡，后台直接执行并发 `inksime:toast` 到源网页。是否附带来源网址由 popup 的「摘录选项」决定（默认附带）。
- **来源网址与原话**：`web` 引用的 `ref` 是 `w` + base64url(`{u:网址, t:标题, q:选中的原话}`)；不引用网址时为 `text` kind，`ref` 是 `t` + base64url(原话前 1200 字)。两者都只含 `[A-Za-z0-9_-]`，可以安全地放进 INKSiME 的 `@[显示](kind:ref@毫秒)` token。老的 `web` ref（没有 `q`）解码后原话为空，仍能显示标题与网址。
- **网页浮窗数据**：`storage.local` 只缓存「此刻」快照（最多 60 条的 id / kind / 显示文字 / 来源标题 / url / 固定），用于在没有打开 INKSiME 标签页时也能显示浮窗；INKSiME 每次广播都会覆盖它；「此刻」清空后浮窗自动消失。
- **权限**：`contextMenus`（二级菜单）、`storage`（设置 + 此刻快照缓存）、`tabs`（找 INKSiME / 聚焦标签页）、`activeTab` + `scripting`（往当前网页注入确认卡）、`host_permissions: <all_urls>`（给标签页里的 content script 发消息、读取当前页标题）。**没有任何对外网络请求**，选中文字只在本机浏览器里转交给你自己的 INKSiME 标签页。

---

## 5. 开放窗口（加功能不用改旧代码）

| 想加什么                | 扩展侧                                                                                                                                                 | INKSiME 侧                                                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 新的右键动作              | `shared/actions.js` 里 `registerAction({ id, order, title:{zh,en}, command, dialog?, noteKey?, toast?, build? })`                                    | `ext.js` 里 `registerExtCommand('命令名', (payload) => …)`                                                                          |
| 新的确认弹窗              | `content/page-ui.js` 里 `registerDialog('名字', (ctx) => …)`，`ctx.send(choice)` 会回到后台；`window.__inksimeExtRegisterDialog` 也暴露给后续注入脚本                   | —                                                                                                                               |
| 新词条 / 新语言           | `shared/i18n.js` 里 `registerStrings(lang, { key: '文案' })` + `_locales/`；浮窗文案在 `mirrorStrings()` 里加 key                                              | `i18n.js` 的 `DICT_EN` / `registerPrompts`                                                                                       |
| 新的「此刻」kind          | action 的 `build` 产出对应 payload；`content/moment-fab.js` 里用 `window.__inksimeExtFab.registerKindIcon(kind, iconName)` / `registerIcon(name, path)` 补图标 | `mentions.js` 里加 ref 编解码 + 正则；`moment.js` 加 label / icon；`ext.js` 用 `registerInstantKind(kind, { label, load, open })` 注册小窗与悬停卡 |
| 新的 INKSiME 域名 / 镜像站 | `shared/sites.js` 调 `registerInksimeHost(host)` 或改 `HOSTS`；默认打开地址改 `INKSiME_PRIMARY_URL`                                                            | —                                                                                                                               |
| 新设置项                | `shared/settings.js` 的 `DEFAULT_SETTINGS` 加 key，popup 里读写                                                                                           | —                                                                                                                               |

**为什么菜单与弹窗会自动更新**：`background.js` 的 `buildMenus()` 完全遍历 `listActions()`，popup 的动作开关列表也来自同一个注册表；`storage.sync` 里的 `disabledActions / uiLang` 变化会触发菜单重建并刷新所有网页浮窗的文案。`ext.js` 的 `EXT_CMDS` 是 `Map`，`registerExtCommand` 随时可加；`page-ui.js` 的 `DIALOGS` 同理。

示例：加一个「收藏到 Shelf」的最小写法（不改 background / popup / page-ui）：

```js
// 1) INKSiME：inksime/assets/js/ext.js
registerExtCommand('shelf.create', (p) => {
  needReady();
  const rec = put('shelf', makeRecord('shelf', {
    kind: 'link', title: cleanText(p.title) || cleanText(p.text).slice(0, 60),
    creator: '', status: 'wish', note: cleanText(p.text), url: p.url || '', tags: [], rating: 0,
  }));
  toast('已收进收藏');
  return { id: rec.id };
});

// 2) 扩展：INSiME Plugins/shared/actions.js
registerAction({
  id: 'shelf', order: 40,
  title: { zh: '收藏到 INKSiME', en: 'Save to INKSiME Shelf' },
  command: 'shelf.create',
  toast: 'action.shelf.toast',        // 同时在 shared/i18n.js 里注册文案
});
```

重新加载扩展后，右键二级菜单和 popup 开关里就会出现「收藏到 INKSiME」。

---

## 6. 验证

扩展已通过 42 项页面端桥测试与 52 项 Edge 真实加载端到端测试，覆盖：确认卡与网址勾选开关、此刻 `web / text` 条目、插入时改名后小窗仍见原话、token 与悬停卡、网页同款圆形浮窗与面板、右键固定 / × 移出同步、确认卡出现时浮窗让位、写笔记 / 加入待办、popup 中英文与动作开关、域名配置、未连接 / 未解锁提示；`smoke` 无控制台报错。

> 测试脚本与截图属于开发工作区内容，不随本扩展发布。

---

## 7. 已知边界

- INKSiME 必须在一个标签页里打开并解锁，才能写入 / 固定 / 移出；没打开 / 锁着时会给出明确提示，不会偷偷缓存或发送到别处。网页浮窗的条数快照在 INKSiME 关闭后仍会显示（只读，网页条目仍能直接打开原网址）。
- 「此刻」仍然是 `localStorage` 本机数据，不同步（和 INKSiME 自身一致）。
- 多个 INKSiME 标签页同时打开时，优先选已解锁且最近访问的那个；其余标签页靠 `storage` 事件 / 回到前台时 `reloadMoments()` 同步「此刻」。


- `web` ref 里带选中的原话（最多 1200 字），所以引用的原话很长时 token 会变长（base64url 后约为原文字节的 1.33 倍）；这是为了让 chip 改名后仍能看到原话。
- 右键菜单只对「选中文字」出现（`contexts: ['selection']`）；整页引用暂未做。
- 受限页面（`chrome://`、扩展商店等）无法注入确认卡 / 浮窗，也就没有菜单入口。
- 网页浮窗的视觉与 INKSiME 浅色纸主题一致（不跟随 INKSiME 的深色主题）；如以后 INKSiME 改主题样式，需要同步 `content/moment-fab.js` 的 CSS 变量。
