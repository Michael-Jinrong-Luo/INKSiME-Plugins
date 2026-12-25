<p align="center">
  <a href="https://inksime.jr-l.com/" title="Open INKSiME">
    <img src="icons/icon128.png" width="96" height="96" alt="INKSiME ink-and-paper icon" />
  </a>
</p>

<h1 align="center">INKSiME Plugins</h1>

<p align="center"><strong>A quiet bridge from the open web to your private INKSiME.</strong></p>

<p align="center">Select a line on any web page → right-click → keep it as a <strong>Quick note</strong>, an <strong>Add to tasks</strong> item, or a <strong>Cite to One Moment</strong>.</p>

<p align="center">
  <a href="https://inksime.jr-l.com/"><img src="https://img.shields.io/badge/Website-inksime.jr--l.com-A8422A?style=for-the-badge&logo=googlechrome&logoColor=white" alt="INKSiME website" /></a>
  <a href="https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins"><img src="https://img.shields.io/badge/GitHub-INKSiME--Plugins-191713?style=for-the-badge&logo=github&logoColor=white" alt="INKSiME Plugins on GitHub" /></a>
  <a href="https://github.com/Michael-Jinrong-Luo/INKSiME"><img src="https://img.shields.io/badge/Main_app-INKSiME-3F6B52?style=for-the-badge&logo=github&logoColor=white" alt="INKSiME main app on GitHub" /></a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Manifest-V3-2C4652?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Version-1.0.0-A8422A?style=for-the-badge" alt="Version 1.0.0" />
  <img src="https://img.shields.io/badge/Network-Local_only-3F6B52?style=for-the-badge&logo=shield&logoColor=white" alt="Local-only network badge" />
  <img src="https://img.shields.io/badge/UI-English_%2F_%E4%B8%AD%E6%96%87-8C8477?style=for-the-badge" alt="English and Chinese UI" />
</p>

<p align="center"><strong>English</strong> · <a href="#中文">中文</a> &nbsp;|&nbsp; <a href="#install">Install</a> · <a href="#use-it">Use</a> · <a href="#preview">Preview</a> · <a href="#architecture">Architecture</a> · <a href="#extend-it">Extend</a></p>

[![INKSiME Plugins — "The web is loud. Keep what stays with you." An editorial poster in ink black, warm paper and terracotta, showing a passage selected on a reading page flowing into a One Moment panel.](docs/assets/poster-hero.webp)](https://inksime.jr-l.com/)

<p align="center"><sub>INKSiME Plugins · an editorial cover in the product's own paper, ink and terracotta — <a href="https://inksime.jr-l.com/">open the live app ↗</a></sub></p>

---

## English

**INKSiME Plugins** is the open-source Chrome and Edge companion to [INKSiME](https://inksime.jr-l.com/), an end-to-end encrypted private journal that belongs only to you. It does one small thing well: it shortens the distance between something worth keeping on the web and the quiet desk where your notes, tasks and *One Moment* tray already live.

No build step. Nothing to sign up for. No analytics. No outbound network requests.

**The INKSiME universe**

| | Where to go |
|---|---|
| 🌐 | [https://inksime.jr-l.com/](https://inksime.jr-l.com/) — the live private journal |
| 📖 | [https://github.com/Michael-Jinrong-Luo/INKSiME](https://github.com/Michael-Jinrong-Luo/INKSiME) — INKSiME source code |
| 🧩 | [https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins](https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins) — this browser extension |
| 👤 | [https://github.com/Michael-Jinrong-Luo](https://github.com/Michael-Jinrong-Luo) — Michael J. Luo on GitHub |
| ✍️ | [https://jr-l.com/](https://jr-l.com/) — the author's personal website |

### What it does

| Right-click action | What lands in INKSiME |
|---|---|
| ✦ **Quick note** | Creates a note and opens its editor. The title comes from the selected line (up to 60 characters); the body holds the full passage and, when enabled, a linked source. |
| ☑ **Add to tasks** | Creates a task from the selected passage (up to 140 characters). The source link goes into the task note when “Include source URL” is on. |
| ✦ **Cite to One Moment** | Opens a confirmation card where you can keep or drop the source URL. Once confirmed, the passage becomes a *web* or *text* reference in the One Moment tray, ready to insert into a note, journal entry or board. |
| ◉ **One Moment everywhere** | While One Moment has items, ordinary web pages show the same round floating button, badge and panel as INKSiME. Review, pin with right-click, remove with ×, or open the source again. |

The UI follows your browser language (Chinese → 中文, everything else → English). You can also pick **Follow browser / 中文 / English** inside the popup; the choice immediately updates the right-click menu and every page-side panel.

### Preview

The interaction is tiny: **read → select → right-click → keep**.

[![Hand-drawn right-click field guide: a page of The Commonplace with a passage selected, the Chrome context menu with INKSiME highlighted, its submenu of Quick note, Add to tasks and Cite to One Moment, and three paper cards showing where each lands.](docs/assets/right-click-guide-en.webp)](docs/assets/right-click-guide-en.webp)

<p align="center"><sub><strong>The right-click field guide.</strong> A hand-drawn walkthrough — not a screenshot. Select a line, right-click, choose <strong>INKSiME</strong>, and see where the passage lands.</sub></p>

[![The Cite to One Moment confirmation card, rendered from the extension's own UI over a sample reading page.](docs/assets/screenshot-cite-dialog.webp)](docs/assets/screenshot-cite-dialog.webp)

<p align="center"><sub><strong>Cite to One Moment.</strong> The real confirmation card from <code>content/page-ui.js</code>, shown over a sample reading page. The source link is ticked by default and can be removed before the passage is sent.</sub></p>

[![Two cited passages in the One Moment tray, opened from the round One Moment button on the INKSiME desk.](docs/assets/screenshot-one-moment.webp)](docs/assets/screenshot-one-moment.webp)

<p align="center"><sub><strong>One Moment, everywhere.</strong> Two passages were added through the same bridge the extension uses; they appear in the INKSiME tray, in the toolbar badge and on ordinary pages.</sub></p>

<p align="center">
  <a href="docs/assets/screenshot-popup-en.webp"><img src="docs/assets/screenshot-popup-en.webp" width="360" alt="The INKSiME Plugins popup in English: connection status, two One Moment items, right-click action switches, clipping options, and links to INKSiME, GitHub and jr-l.com." /></a>
</p>

<p align="center"><sub><strong>The popup.</strong> Live connection state, recent One Moment items, language, action switches, URL preference and a small map of the INKSiME universe.</sub></p>

[![The guest view of INKSiME: quiet paper-toned desk with overview, notes, tasks, habits, a focus timer and the One Moment floating button.](docs/assets/screenshot-guest-desk.webp)](docs/assets/screenshot-guest-desk.webp)

<p align="center"><sub><strong>The destination.</strong> INKSiME's guest desk — no sign-in needed to explore the product; guest changes are intentionally not saved.</sub></p>

<details>
<summary><strong>One more screen:</strong> the welcome gate (encrypted storage, the project and its links)</summary>
<br />

[![The INKSiME welcome gate in English, with a black editorial panel and a paper-white connection form.](docs/assets/screenshot-welcome.webp)](docs/assets/screenshot-welcome.webp)

</details>

### Install

1. Open `chrome://extensions` in Chrome, or `edge://extensions` in Edge.
2. Turn on **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Pin **INKSiME · One Moment** to the toolbar to see the One Moment count badges.

The extension has no build step — the source runs as-is. To update, pull the latest source and press **Reload** on the extension card.

> **Opening INKSiME from a local file?** If you use `inksime-standalone.html` via `file://`, open the extension's **Details** and enable **Allow access to file URLs**. The hosted app and `http://localhost` do not need this.

**One production domain.** The canonical site is [https://inksime.jr-l.com/](https://inksime.jr-l.com/). Since 21 December 2026 the legacy `zone.id` and `cc.cd` hosts are no longer registered in `shared/sites.js`. Connection is decided by the presence of INKSiME's `ext.js` bridge, not by hostname, so self-hosted copies still work. The host list is only used to probe likely tabs first and to choose the default **Open INKSiME** address; new mirrors can call `registerInksimeHost('app.example.com')` without touching `background.js`.

### Use it

1. Open **INKSiME** in a tab and unlock your journal. Guest mode is fine for trying things out, but it does not save.
2. On any ordinary page, select a passage → right-click → **INKSiME** → choose **Quick note**, **Add to tasks**, or **Cite to One Moment**.
3. **Cite to One Moment** opens a small confirmation card:
   - it repeats the selected passage, page title and source address;
   - **Include source URL** is ticked by default and can be unticked to keep only the text;
   - **Add to One Moment** (or Enter) confirms; **Cancel** or Esc dismisses.
4. After confirming, a toast appears on the source page, the INKSiME badge goes up by one, and the source page's One Moment button appears once the toast has stepped aside. All other ordinary pages reflect the same tray.
5. Return to INKSiME and click the round **One Moment** button → choose the item → **Insert**. The insertion dialog still lets you change the visible label. Opening the chip's Instant Window later shows the original selected passage and source URL, even if you renamed the chip.

**On the One Moment panel (every ordinary page):**

- **Click a Web item** — opens its original URL in a new tab.
- **Click a text / note / journal / shelf / sticker item** — switches to INKSiME and opens that item's Instant Window.
- **Right-click an item** — pins or unpins it. **×** removes it from One Moment. Both write back to INKSiME and sync the badge.
- **Esc or click elsewhere** — closes the panel.
- Pinned items keep their pin state. When INKSiME is closed, the last synchronized count and web links remain available in read-only form; actions that need INKSiME explain that it is not open.

**Popup (click the extension icon):**

- **Connection** — connected, open but locked, or not detected; shows the live One Moment count and up to three recent items.
- **Back to INKSiME / Open INKSiME** — focuses the connected tab, or opens the last used address, falling back to [https://inksime.jr-l.com/](https://inksime.jr-l.com/).
- **Language** — Follow browser / 中文 / English.
- **Right-click menu** — individual switches for the three actions (newly registered actions appear here automatically).
- **Clipping options** — whether Quick note and Add to tasks include the source URL. Cite to One Moment always asks separately, ticked by default.
- **Project links** — the popup foot now links to the website, both GitHub repositories, the author's GitHub profile and [jr-l.com](https://jr-l.com/).

### Privacy by design

- **No outbound requests.** Selected text and page metadata stay in your browser and are passed to your own INKSiME tab over a local extension-message bridge. There are no analytics, trackers, ads or remote APIs in the extension.
- **Local snapshot only.** `storage.local` keeps a small read-only snapshot of the One Moment tray (at most 60 items: id, kind, display text, source title, URL and pin state) so the per-page button can still work while INKSiME is closed. One Moment itself remains INKSiME's local `localStorage` data and is not synced by this extension.
- **Guest mode never saves.** It is a sandbox for exploring the interface; reloading clears it.

| Permission | Why it is needed |
|---|---|
| `contextMenus` | Adds the INKSiME submenu under a text selection. |
| `storage` | Stores your settings, the last connected INKSiME address and the read-only One Moment snapshot. |
| `tabs` | Finds, probes and focuses the INKSiME tab. |
| `activeTab` + `scripting` | Injects the confirmation card / toast into the current tab only when you use an action. |
| `<all_urls>` host permission | Lets the content scripts relay the bridge on INKSiME and show the same One Moment tray on ordinary pages; reads the current page title/URL for citations. Restricted pages such as `chrome://` and extension stores remain off-limits. |

### Project map

```text
INSiME Plugins/
  manifest.json              MV3 manifest: permissions, popup, background, content scripts, homepage_url
  background.js              service worker: menus, tab discovery, action dispatch, badge, popup state,
                             One Moment snapshot / mirror text in storage.local
  shared/
    actions.js               right-click action registry (open extension point) + 3 built-ins
    i18n.js                  English / Chinese strings + registerStrings + mirrored panel strings
    settings.js              chrome.storage settings + last connected INKSiME address
    sites.js                 canonical site list + registerInksimeHost
  content/
    inksime-bridge.js        isolated-world relay between background and the INKSiME page
    page-ui.js               injected Shadow DOM confirmation card + toast
    moment-fab.js            the shared One Moment floating button + panel on ordinary pages
  popup/
    popup.html / popup.css / popup.js
  icons/                     16 / 32 / 48 / 128 px icons
  _locales/                  manifest name and description (en, zh_CN)
  docs/assets/               README posters, hand-drawn guides, interface captures and social preview
```

The extension is a separate project from the `inksime/` web app. The web side adds one bridge module, `inksime/assets/js/ext.js`, which accepts extension commands and broadcasts One Moment changes; the extension never needs to be bundled into the site.

### Architecture

```text
right-click / popup
   │ chrome.runtime / contextMenus
   ▼
background.js ──(tabs.sendMessage)──▶ content/inksime-bridge.js (isolated world)
                                            │ window.postMessage {source:'inksime-ext-req', id, cmd, payload}
                                            ▼
                                    INKSiME page ext.js ──▶ store.put / moment.* / ctx.openNote …
                                            │ window.postMessage {source:'inksime-ext-res', id, ok, data, error}
                                            ▼
                                    content script ──▶ background ──▶ source-page toast (page-ui)

INKSiME page state changes (count / list / ready / language)
   ext.js ──▶ window.postMessage {source:'inksime-ext', type:'state', data:{…}}
          ──▶ inksime-bridge.js ──▶ background
              ├─ chrome.action badge
              └─ storage.local { momentCount, momentItems, inksimeMirror }
                     ──▶ each page's moment-fab.js (storage.onChanged) → redraw

Actions on a page-side One Moment panel (pin / remove / open)
   moment-fab.js ──▶ background ──▶ inksime-bridge ──▶ ext.js moment.pin / moment.remove / moment.open
```

- **Finding INKSiME:** try the cached tab; otherwise ping all `http/https/file` tabs in parallel. Known hosts and tabs whose URL/title mentions `inksime` go first. The best candidate is ready-before-locked, then most recently visited. A locked INKSiME still answers `ping` (`ready:false`), which is how the popup distinguishes “open but locked” from “not open”.
- **Confirmation card:** after the menu action, `background.js` injects `content/page-ui.js` and sends `inksime:dialog`. The card lives in Shadow DOM, so host-page styles do not leak in or out. Submitting sends `{type:'inksime:run', actionId, payload, choice}` back to the service worker. A custom `inksime-ext-busy` event tells `moment-fab.js` to step aside while a card or toast is visible.
- **Quick note / Add to tasks:** no confirmation card; background calls the relevant page-side command and sends a toast to the source tab.
- **References:** a web citation's `ref` is `w` + base64url of `{u:url, t:title, q:quote}`; text-only citations use `t` + base64url of up to 1200 characters. Both are safe inside INKSiME's `@[label](kind:ref@ms)` token. Older web references without `q` still show their title and URL.
- **Bridge commands:** `ping`, `moment.state`, `moment.add`, `moment.remove`, `moment.pin`, `moment.open`, `note.create`, `todo.create`; new commands are added with `registerExtCommand(name, handler)`.

### Extend it

Both sides expose small registries so a new capability does not require editing old switch statements:

- **New right-click action** — register it in `shared/actions.js` with `registerAction({ id, order, title:{zh,en}, command, dialog?, toast?, build? })`, and add a handler with `registerExtCommand('…', payload => …)` in INKSiME's `ext.js`.
- **New confirmation dialog** — `registerDialog('name', ctx => …)` in `content/page-ui.js`; `ctx.send(choice)` returns to the background. `window.__inksimeExtRegisterDialog` is available to later-injected scripts.
- **New strings / language** — `registerStrings(lang, { key: 'text' })` in `shared/i18n.js`, `_locales/`, and `mirrorStrings()` for the page-side panel; matching INKSiME strings live in its own `i18n.js`.
- **New One Moment kind** — its action builds the payload; register an icon in `content/moment-fab.js` with `registerKindIcon(kind, iconName)` / `registerIcon(name, path)`; add ref encoding and rendering in INKSiME and register its Instant Window via `registerInstantKind(kind, { label, load, open })`.
- **New host / mirror** — `registerInksimeHost(host)` or edit `HOSTS` / `INKSiME_PRIMARY_URL` in `shared/sites.js`.
- **New setting** — add a key to `DEFAULT_SETTINGS` in `shared/settings.js`, then read/write it from the popup.

**Why menus and popup update themselves:** `buildMenus()` walks `listActions()`, and the popup's switches use the same registry. `storage.sync` changes to `disabledActions` / `uiLang` rebuild the menu and refresh page-side strings. Both `EXT_CMDS` (`ext.js`) and `DIALOGS` (`page-ui.js`) are open maps.

A minimal “Save to Shelf” example (no edits to `background.js`, the popup or `page-ui.js`):

```js
// 1) INKSiME: inksime/assets/js/ext.js
registerExtCommand('shelf.create', (p) => {
  needReady();
  const rec = put('shelf', makeRecord('shelf', {
    kind: 'link', title: cleanText(p.title) || cleanText(p.text).slice(0, 60),
    creator: '', status: 'wish', note: cleanText(p.text), url: p.url || '', tags: [], rating: 0,
  }));
  toast('Saved to Shelf');
  return { id: rec.id };
});

// 2) Extension: shared/actions.js
registerAction({
  id: 'shelf', order: 40,
  title: { zh: '收藏到 INKSiME', en: 'Save to INKSiME Shelf' },
  command: 'shelf.create',
  toast: 'action.shelf.toast', // also register the string in shared/i18n.js
});
```

Reload the extension and the new action appears in the right-click submenu and in the popup's switches.

### Validation

Development validation covers **42 page-side bridge tests** and **52 Edge real-load end-to-end tests**: the confirmation card and URL toggle, `web` / `text` One Moment items, keeping the original quote after a chip is renamed, tokens and hover cards, the shared floating button and panel, pin / remove sync, the panel stepping aside for dialogs, quick note / task creation, popup languages and action switches, host configuration, and disconnected / locked states. `smoke` finishes with no console errors.

> Test scripts and capture tooling are development-only and are not part of the extension package.

### Known limits

- INKSiME must be open and unlocked in a tab to write, pin or remove. If it is closed or locked, the extension gives a clear message and never buffers or sends your text elsewhere. The last synchronized One Moment count is still shown while INKSiME is offline.
- One Moment is still local to INKSiME (`localStorage`) and is not synchronized across devices by this extension.
- With several INKSiME tabs open, the already-unlocked, most-recently-used tab wins; other tabs catch up on the `storage` event and on returning to the foreground.
- A web reference stores the selected passage (up to 1200 characters), so very long citations make longer tokens (base64url is about 1.33× the original byte length). That is what lets a renamed chip still show the original quote.
- The context menu appears only for selected text (`contexts: ['selection']`); whole-page capture is not implemented.
- Restricted pages (`chrome://`, extension stores, etc.) cannot receive the confirmation card or floating button.
- The page-side floating button follows INKSiME's light paper theme (not its dark theme). If INKSiME changes its theme tokens, mirror them in `content/moment-fab.js`.

### Keep exploring

[Live app](https://inksime.jr-l.com/) · [INKSiME source](https://github.com/Michael-Jinrong-Luo/INKSiME) · [Extension source](https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins) · [Author on GitHub](https://github.com/Michael-Jinrong-Luo) · [jr-l.com](https://jr-l.com/)

---

## 中文

**INKSiME Plugins** 是 [INKSiME](https://inksime.jr-l.com/) 的开源 Chrome / Edge 浏览器扩展。INKSiME 是一个只属于你的端到端加密私人记录馆；这个扩展只把一件小事做好：让你在网页上遇见的值得留下的文字，离那张安静的书桌更近一点。

无需构建，没有额外账号，没有统计脚本，也没有对外网络请求。

**INKSiME 相关链接**

| | 去哪里 |
|---|---|
| 🌐 | [https://inksime.jr-l.com/](https://inksime.jr-l.com/) — 在线使用的私人记录馆 |
| 📖 | [https://github.com/Michael-Jinrong-Luo/INKSiME](https://github.com/Michael-Jinrong-Luo/INKSiME) — INKSiME 主站源码 |
| 🧩 | [https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins](https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins) — 本浏览器扩展源码 |
| 👤 | [https://github.com/Michael-Jinrong-Luo](https://github.com/Michael-Jinrong-Luo) — 作者 Michael J. Luo 的 GitHub |
| ✍️ | [https://jr-l.com/](https://jr-l.com/) — 作者个人网站 |

### 能做什么

| 右键动作 | 会在 INKSiME 里发生什么 |
|---|---|
| ✦ **立马写笔记** | 新建一篇笔记并打开编辑器。标题取选中的文字（最多 60 字）；正文写入完整原话，按选项附带可点击的来源链接。 |
| ☑ **加入到待办** | 用选中的文字新建一条待办（最多 140 字）。开启「附带来源网址」时，来源链接会写进待办备注。 |
| ✦ **引用到此刻** | 先弹出一张确认卡，可选择保留或去掉来源网址。确认后，这段话以「网页」或「文字」引用进入「此刻」暂存箱，回到 INKSiME 即可插入笔记、日记或板子。 |
| ◉ **所有网页上的「此刻」浮窗** | 只要「此刻」里有条目，普通网页右下角就会出现与 INKSiME 同款的圆形浮窗、角标和面板：查看内容、右键固定、点 × 移出，或点一条回到来源。 |

界面语言默认跟随浏览器（中文 → 中文，其余 → English），也可在弹窗里手动选择「跟随浏览器 / 中文 / English」。切换后，右键菜单和所有网页上的浮窗文案会立刻同步。

### 界面一览

动作很简单：**阅读 → 选中 → 右键 → 留下**。

[![手绘右键使用指南：一篇 The Commonplace 的文章中选中一段话，Chrome 右键菜单高亮 INKSiME，并展开「立马写笔记 / 加入到待办 / 引用到此刻」三个去处及对应的落点卡片。](docs/assets/right-click-guide-zh.webp)](docs/assets/right-click-guide-zh.webp)

<p align="center"><sub><strong>右键手绘导览。</strong> 不是干巴巴的截图：选中一行 → 右键 → 点 <strong>INKSiME</strong> → 选一个落脚处。网页、菜单、光标、箭头与落点卡片均以纸墨手绘风重画，延续产品原本的设计语言。</sub></p>

[![「引用到此刻」确认卡：扩展自己的 UI 渲染在一张示例阅读页面上。](docs/assets/screenshot-cite-dialog.webp)](docs/assets/screenshot-cite-dialog.webp)

<p align="center"><sub><strong>引用到此刻。</strong> 这张确认卡由 <code>content/page-ui.js</code> 的真实界面渲染在示例阅读页上。来源网址默认勾选，可以在放入「此刻」前取消。</sub></p>

[![打开 INKSiME 总览右下角的「此刻」浮窗后，可以看到两条网页引用。](docs/assets/screenshot-one-moment.webp)](docs/assets/screenshot-one-moment.webp)

<p align="center"><sub><strong>无处不在的 One Moment。</strong> 两条网页引用是通过扩展实际使用的同一套桥接协议加入的；它们会同步到 INKSiME 的「此刻」、工具栏角标和普通网页上的浮窗。</sub></p>

<p align="center">
  <a href="docs/assets/screenshot-popup-zh.webp"><img src="docs/assets/screenshot-popup-zh.webp" width="360" alt="INKSiME Plugins 弹窗中文界面：连接状态、两条此刻条目、右键动作开关、摘录选项，以及官网、GitHub 和 jr-l.com 的链接。" /></a>
</p>

<p align="center"><sub><strong>扩展弹窗。</strong> 连接状态、最近的「此刻」条目、语言、右键动作开关、网址偏好，以及一组指向 INKSiME 各处的链接。</sub></p>

[![INKSiME 的游客界面：纸色安静的桌面，左侧导航，包含总览、笔记、待办、习惯、专注计时器，右下角是「此刻」按钮。](docs/assets/screenshot-guest-desk.webp)](docs/assets/screenshot-guest-desk.webp)

<p align="center"><sub><strong>它要去的地方。</strong> INKSiME 的游客总览 —— 不用登录就能感受产品；游客模式里的改动不会被保存。</sub></p>

<details>
<summary><strong>再看一屏：</strong>欢迎页（加密存储说明、项目与作者入口）</summary>
<br />

[![INKSiME 英文欢迎页：左侧黑色编辑风格面板，右侧纸色连接存储表单。](docs/assets/screenshot-welcome.webp)](docs/assets/screenshot-welcome.webp)

</details>

### 安装

1. 在 Chrome 打开 `chrome://extensions`，在 Edge 打开 `edge://extensions`。
2. 打开右上角的 **开发者模式**。
3. 点 **加载已解压的扩展程序**，选择含 `manifest.json` 的这一层文件夹。
4. 把 **INKSiME · 此刻** 固定到工具栏，就能看到「此刻」条数角标。

扩展源码不需要构建，加载即可运行。更新时拉取最新源码，再到扩展卡片上点 **重新加载**。

> **如果用本地文件打开 INKSiME？** 若通过 `file://` 使用 `inksime-standalone.html`，请到扩展的 **详情** 里打开 **允许访问文件网址**；在线域名和 `http://localhost` 不需要额外设置。

**唯一生产域名。** 正式站点是 [https://inksime.jr-l.com/](https://inksime.jr-l.com/)。2026-12-21 起，旧的 `zone.id` 与 `cc.cd` 不再登记在 `shared/sites.js` 中。扩展连接与否以页面有没有 INKSiME 的 `ext.js` 桥为准，并不按域名拒绝连接，因此自托管副本也能照常使用。域名清单只用于优先探测可能的标签页，以及没连上时「打开 INKSiME」的默认地址；将来要加镜像站，调用 `registerInksimeHost('app.example.com')` 即可，无需改 `background.js`。

### 使用

1. 先在一个标签页打开 **INKSiME** 并解锁进入记录馆。游客模式也可以试用，只是不会保存。
2. 切到任意其他网页，选中一段文字 → 右键 → **INKSiME** → 选择 **立马写笔记**、**加入到待办** 或 **引用到此刻**（English: **Cite to One Moment**）。
3. 点「引用到此刻」后，右下角会弹出确认卡：
   - 显示选中的原话、页面标题和来源地址；
   - **同时引用网址** 默认勾选；取消后只保留文字；
   - 点 **放进此刻**（或按 Enter）确认；点 **取消** 或按 Esc 退出。
4. 确认后，源网页出现轻提示，INKSiME 与工具栏上的「此刻」角标 +1；轻提示让位后，源网页和其他普通网页右下角会出现同款「此刻」浮窗。
5. 回到 INKSiME，点右下角圆形 **此刻** 按钮 → 选中这一条 → 像平常一样 **插入**。插入时可以改显示文字；之后打开这个引用 chip 的 Instant Window，仍然能看到**当时选中的原话**和**原网址**。

**网页右下角的「此刻」面板：**

- 点 **网页** 条目 → 在新标签页打开原网址。
- 点 **文字 / 笔记 / 日记 / 收藏 / 贴纸** 条目 → 切回 INKSiME，打开对应条目的 Instant Window。
- **右键** 一条 → 固定 / 取消固定；**×** → 从「此刻」移出。两者都会写回 INKSiME 并同步角标。
- 按 **Esc** 或点别处 → 收起面板。
- INKSiME 关闭后，最后一次同步的条数与网页链接仍以只读方式保留；固定、移出或打开需要 INKSiME 的条目时，会明确提示它没有打开。

**扩展弹窗（点工具栏图标）：**

- **连接状态** —— 已连接 / 已打开但未解锁 / 未检测到；显示「此刻 N 条」和最近三条条目。
- **回到 INKSiME / 打开 INKSiME** —— 聚焦已连接的标签页；没连上时优先打开最近地址，找不到就用 [https://inksime.jr-l.com/](https://inksime.jr-l.com/)。
- **语言** —— 跟随浏览器 / 中文 / English。
- **右键菜单** —— 三个动作各自的开关；通过注册表新增的动作会自动出现在这里。
- **摘录选项** —— 写笔记 / 待办时是否附带来源网址。「引用到此刻」每次都会单独询问，默认勾选。
- **项目链接** —— 弹窗底部现在会链接到官网、两个 GitHub 仓库、作者的 GitHub 主页，以及 [jr-l.com](https://jr-l.com/)。

### 隐私与数据

- **不向外部发请求。** 选中的文字与页面信息只在本机浏览器里通过扩展消息桥转交给你自己的 INKSiME 标签页。扩展里没有统计脚本、追踪器、广告或远程 API。
- **只缓存只读快照。** `storage.local` 只为普通网页上的浮窗缓存一份「此刻」快照（最多 60 条：id、kind、显示文字、来源标题、网址和固定状态），以便 INKSiME 关闭后仍能查看。真正的「此刻」仍保存在 INKSiME 本机的 `localStorage` 里，不由扩展跨设备同步。
- **游客模式不保存。** 它只是用来随意体验界面的沙盒，刷新即清空。

| 权限 | 为什么需要 |
|---|---|
| `contextMenus` | 在选中文字的右键菜单里加入 INKSiME 二级菜单。 |
| `storage` | 保存设置、最近连接的 INKSiME 地址，以及只读的「此刻」快照。 |
| `tabs` | 找到、探测并聚焦 INKSiME 标签页。 |
| `activeTab` + `scripting` | 只在你执行动作时，向当前标签页注入确认卡或轻提示。 |
| `<all_urls>` 主机权限 | 让内容脚本在 INKSiME 页面中转桥接消息，并在普通网页上显示同款「此刻」浮窗；引用时读取当前页面的标题与网址。`chrome://`、扩展商店等受限页面无法使用。 |

### 文件地图

```text
INSiME Plugins/
  manifest.json              MV3 清单：权限、popup、background、content scripts、homepage_url
  background.js              service worker：菜单 / 找 INKSiME 标签页 / 动作分发 / 角标 / 弹窗状态 /
                             把「此刻」快照与浮窗文案写入 storage.local
  shared/
    actions.js               右键动作注册表（开放窗口）+ 三个内置动作
    i18n.js                  中英文案 + registerStrings + 浮窗文案
    settings.js              chrome.storage 设置项 + 最近连接的 INKSiME 地址
    sites.js                 唯一的站点清单 + registerInksimeHost
  content/
    inksime-bridge.js        「后台 ↔ INKSiME 页面」的隔离世界中转脚本
    page-ui.js               按需注入的 Shadow DOM 确认卡 + 轻提示
    moment-fab.js            所有普通网页上的同款「此刻」圆形浮窗 + 面板
  popup/
    popup.html / popup.css / popup.js
  icons/                     16 / 32 / 48 / 128 图标
  _locales/                  manifest 名称与说明（en、zh_CN）
  docs/assets/               README 海报、手绘导览、界面截图与 Social preview 海报
```

扩展与 `inksime/` 网页程序是两个独立项目。网页端只多了一个桥接模块 `inksime/assets/js/ext.js`，负责接收扩展命令并广播「此刻」变化；扩展无需打进网站。

### 架构

```text
右键菜单 / popup
   │ chrome.runtime / contextMenus
   ▼
background.js ──(tabs.sendMessage)──▶ content/inksime-bridge.js（隔离世界）
                                            │ window.postMessage {source:'inksime-ext-req', id, cmd, payload}
                                            ▼
                                    INKSiME 页面 ext.js ──▶ store.put / moment.* / ctx.openNote …
                                            │ window.postMessage {source:'inksime-ext-res', id, ok, data, error}
                                            ▼
                                    content script ──▶ background ──▶ 源网页轻提示（page-ui）

INKSiME 页面状态变化（条数 / 列表 / ready / 语言）
   ext.js ──▶ window.postMessage {source:'inksime-ext', type:'state', data:{…}}
          ──▶ inksime-bridge.js ──▶ background
              ├─ chrome.action 角标
              └─ storage.local { momentCount, momentItems, inksimeMirror }
                     ──▶ 每个网页的 moment-fab.js（storage.onChanged）→ 重绘

网页「此刻」面板上的操作（固定 / 移出 / 打开来源）
   moment-fab.js ──▶ background ──▶ inksime-bridge ──▶ ext.js moment.pin / moment.remove / moment.open
```

- **找 INKSiME 标签页：** 先试缓存；否则并行 ping 所有 `http/https/file` 标签页，已知域名和 URL/标题里带 `inksime` 的优先，最终按「已解锁优先、最近访问优先」选择。锁着的 INKSiME 仍会回 `ping`（`ready:false`），所以弹窗能区分「打开了但锁着」和「没打开」。
- **确认卡：** 右键动作后，`background.js` 注入 `content/page-ui.js` 并发送 `inksime:dialog`。卡片位于 Shadow DOM 中，不继承也不污染宿主页面样式。提交后，content script 发回 `{type:'inksime:run', actionId, payload, choice}`。卡片或轻提示显示期间，通过自定义事件 `inksime-ext-busy` 让网页浮窗暂时让位。
- **立马写笔记 / 加入到待办：** 不弹确认卡，后台直接调用对应命令，再向源标签页发送轻提示。
- **引用数据：** 带网址的 `web` 引用，`ref` 是 `w` + base64url(`{u:网址, t:标题, q:原话}`)；不带网址的 `text` 引用是 `t` + base64url(最多 1200 字)。两者都只含 `[A-Za-z0-9_-]`，可安全放进 INKSiME 的 `@[显示文字](kind:ref@毫秒)` token。没有 `q` 的旧 `web` 引用仍能显示标题与网址。
- **桥接命令：** `ping`、`moment.state`、`moment.add`、`moment.remove`、`moment.pin`、`moment.open`、`note.create`、`todo.create`；新命令用 `registerExtCommand(name, handler)` 注册。

### 扩展它

两侧都保留了小型注册表，加功能不用改旧的分支代码：

- **新的右键动作** —— 在 `shared/actions.js` 用 `registerAction({ id, order, title:{zh,en}, command, dialog?, toast?, build? })` 注册，再在 INKSiME 的 `ext.js` 里用 `registerExtCommand('…', payload => …)` 实现命令。
- **新的确认弹窗** —— 在 `content/page-ui.js` 用 `registerDialog('名字', ctx => …)`；`ctx.send(choice)` 会把选择送回后台。`window.__inksimeExtRegisterDialog` 也开放给后续注入脚本。
- **新词条 / 新语言** —— 在 `shared/i18n.js` 用 `registerStrings(lang, { key: '文案' })`，配合 `_locales/`；网页浮窗的文案在 `mirrorStrings()` 里补，主站词条在它自己的 `i18n.js`。
- **新的「此刻」kind** —— `action.build` 产出对应 payload；`content/moment-fab.js` 用 `registerKindIcon(kind, iconName)` / `registerIcon(name, path)` 补图标；INKSiME 侧增加 ref 编解码与显示，并用 `registerInstantKind(kind, { label, load, open })` 注册小窗与悬停卡。
- **新域名 / 镜像站** —— 调 `registerInksimeHost(host)`，或修改 `shared/sites.js` 的 `HOSTS` / `INKSiME_PRIMARY_URL`。
- **新设置项** —— 在 `shared/settings.js` 的 `DEFAULT_SETTINGS` 加 key，由 popup 读写。

**为什么菜单与弹窗会自动更新：** `buildMenus()` 完全遍历 `listActions()`，弹窗开关也来自同一个注册表；`storage.sync` 里 `disabledActions` / `uiLang` 变化会重建菜单并刷新网页浮窗文案。`ext.js` 的 `EXT_CMDS` 与 `page-ui.js` 的 `DIALOGS` 都是开放的表。

一个「收藏到 Shelf」的最小示例（不改 `background.js`、popup 或 `page-ui.js`）：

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

// 2) 扩展：shared/actions.js
registerAction({
  id: 'shelf', order: 40,
  title: { zh: '收藏到 INKSiME', en: 'Save to INKSiME Shelf' },
  command: 'shelf.create',
  toast: 'action.shelf.toast', // 同时在 shared/i18n.js 里注册这句文案
});
```

重新加载扩展后，新的右键动作会自动出现在二级菜单和弹窗开关里。

### 验证

开发阶段的验证覆盖 **42 项页面端桥测试** 与 **52 项 Edge 真实加载端到端测试**：确认卡与网址开关、`web` / `text` 两种「此刻」条目、chip 改名后仍保留原话、token 与悬停卡、网页同款圆形浮窗与面板、固定 / 移出同步、确认卡出现时浮窗让位、写笔记 / 加入待办、弹窗语言与动作开关、域名配置、未连接 / 未解锁状态；`smoke` 结束时没有控制台报错。

> 测试脚本与截图工具只用于开发，不随扩展发布。

### 已知边界

- 写笔记、加入待办、固定或移出条目，都需要在一个标签页里打开并解锁 INKSiME；如果没打开或锁着，会给出明确提示，不会把选中的文字偷偷缓存到别处或发送出去。INKSiME 关闭后，最后一次同步的条数仍会显示，网页条目仍能打开原网址。
- 「此刻」依然是 INKSiME 本机的 `localStorage` 数据，不由这个扩展跨设备同步。
- 同时打开多个 INKSiME 标签页时，优先使用已解锁且最近访问的那个；其余标签页会通过 `storage` 事件或回到前台时重新载入「此刻」。
- `web` 引用会带上选中的原话（最多 1200 字），所以原话很长时 token 会更长（base64url 后约为原文字节的 1.33 倍）；这是为了在改名后仍能回看原话。
- 右键菜单只在选中文字时出现（`contexts: ['selection']`），整页引用暂未实现。
- `chrome://`、扩展商店等受限页面无法注入确认卡或浮窗。
- 网页浮窗沿用 INKSiME 的浅色纸主题（不跟随深色主题）；若 INKSiME 调整主题变量，需要同步 `content/moment-fab.js`。

### 继续探索

[在线体验](https://inksime.jr-l.com/) · [INKSiME 主站源码](https://github.com/Michael-Jinrong-Luo/INKSiME) · [浏览器扩展源码](https://github.com/Michael-Jinrong-Luo/INKSiME-Plugins) · [作者 GitHub](https://github.com/Michael-Jinrong-Luo) · [作者个人网站 jr-l.com](https://jr-l.com/)

<p align="center"><sub>Made with care for quiet reading, clear thinking and the small habit of keeping a record.</sub></p>
