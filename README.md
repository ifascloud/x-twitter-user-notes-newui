# X(Twitter) - 为用户添加备注（新版 UI 完整适配版）

> **简体中文** | [English](./README_EN.md)

基于上游油猴脚本 [pana / X(Twitter) - Add notes to the user (GreasyFork #404587)](https://greasyfork.org/scripts/404587) 二次适配维护，完整兼容 **X.com 新版 Tailwind / Base UI**，并修复帖子详情页主帖备注重复注入与排版错位问题。

---

## 核心特性

- **全场景备注展示**：支持时间线信息流、帖子详情页主帖、回复列表、引用推文、转推来源、正文 `@handle`、用户主页、关注/粉丝列表、悬停名片与右侧推荐栏。
- **新版 X.com UI 深度适配**：
  - 兼容新版 `.x-middot-group` 单行作者头，以及详情页主帖的上下两行堆叠作者头。
  - 修复详情页主帖底部时间/查看数栏误触发转推检测导致的**备注重复显示、拆散名字与蓝V、头部折行**问题。
  - 备注标签自动追加在主帖作者名行尾（蓝V徽章之后），保持单行对齐。
  - 同区域去重清理，避免动态刷新与 SPA 路由切换后出现残留或重复标签。
- **保留全部原有功能**：本地备注管理、别名/标签搜索、分组颜色、WebDAV 云同步（均由 `Note_Obj.js` 与 Tampermonkey 本地存储提供）。
- **无痛升级**：保留上游 `@name` 与 `@namespace`，老用户直接安装即可无缝继承全部已有备注数据。
- **零隐私残留**：本仓库仅包含纯脚本代码，不含任何个人备注、账号信息或 WebDAV 凭据。

---

## 安装方式

1. 浏览器安装油猴扩展（[Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)）。
2. 点击下方一键安装链接：

   👉 **[点击安装 / 更新 `x-twitter-user-notes.user.js`](https://raw.githubusercontent.com/ifascloud/x-twitter-user-notes-newui/main/x-twitter-user-notes.user.js)**

3. 在弹出的扩展确认页点击 **安装 / 更新**，刷新 `x.com` 即可生效。

---

## 更新日志

### `6.2.2-newui-full` (2026-12-28)
- 修复帖子详情页主帖（两行堆叠头）中 `reprintANote` 误将底部 `.x-middot-group` 时间栏当成主作者头、导致备注重复注入 2 次且拆散蓝V换行的问题。
- 重构 `newExtractUserFromArticle`，按 DOM 顺序识别单行头与详情页堆叠头，并将备注精准追加到第 1 行横向容器末尾。
- `applyTagSafe` 增加同区域去重逻辑；`blockquoteNote` / `homepageAtNote` 同步排除主帖作者头。
- 更新 `@downloadURL` / `@updateURL` 指向本仓库，避免自动更新回退至未适配新版 UI 的上游版本。

---

## 隐私与安全说明

- 所有备注数据均仅保存在浏览器本地的油猴扩展存储中（可选自行配置 WebDAV 同步）。
- 脚本仅在 `x.com` 与 `twitter.com` 页面运行，不包含任何统计、埋点或第三方数据上报。

---

## 致谢与协议

- 上游原作者：[pana](https://greasyfork.org/zh-CN/users/193133-pana)（GreasyFork #404587）
- 依赖库：[Note_Obj.js](https://github.com/LightAPIs/greasy-fork-library)
- 本项目遵循上游协议，采用 **[GNU General Public License v3.0 or later](./LICENSE)** 开源。
