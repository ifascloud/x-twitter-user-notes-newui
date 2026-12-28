# X(Twitter) - Add Notes to Users (New UI Full Adaptation)

> [简体中文](./README.md) | **English**

A maintained adaptation of the upstream userscript [pana / X(Twitter) - Add notes to the user (GreasyFork #404587)](https://greasyfork.org/scripts/404587), fully adapted for **X.com's new Tailwind / Base UI**, with fixes for duplicate note badges and broken header layout on tweet detail pages.

---

## Key Features

- **Full-Surface Note Rendering**: Displays user notes/aliases across the home timeline, tweet detail focal posts, replies, quote tweets, repost attribution lines, in-tweet `@handle` mentions, profile pages, follower/following lists, hover cards, and sidebar recommendations.
- **New X.com UI Support**:
  - Supports both single-row `.x-middot-group` headers (timeline/replies) and stacked two-row focal tweet headers on `/status/` detail pages.
  - Fixes a layout bug where the bottom timestamp/views bar (`.x-middot-group`) was misidentified as the main author header, causing **duplicate note tags, split verified badges, and broken multi-line headers**.
  - Places the focal tweet's note tag cleanly inline at the end of the author name row (after the verified badge).
  - Deduplicates stale tags within the same header root across SPA navigation and dynamic DOM updates.
- **All Upstream Features Preserved**: Local note management, tag/alias search, custom colors, and WebDAV sync (powered by `Note_Obj.js` and Tampermonkey storage).
- **Seamless Upgrade**: Keeps the original `@name` and `@namespace` so existing users keep 100% of their saved notes when upgrading.
- **Clean & Privacy-Safe**: Contains only script source code—zero personal notes, user handles, or WebDAV credentials.

---

## Installation

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open the direct install link below:

   👉 **[Install / Update `x-twitter-user-notes.user.js`](https://raw.githubusercontent.com/ifascloud/x-twitter-user-notes-newui/main/x-twitter-user-notes.user.js)**

3. Click **Install / Update** in your userscript manager and reload `x.com`.

---

## Changelog

### `6.2.2-newui-full` (2026-12-28)
- Fixed duplicate note injection and broken header wrapping on tweet detail focal posts caused by `reprintANote` anchoring on the bottom `.x-middot-group` timestamp bar.
- Updated `newExtractUserFromArticle` to recognize stacked two-row focal headers in DOM order and append notes inline at the end of the name row.
- Added header-scoped deduplication in `applyTagSafe`; excluded the focal author header in `blockquoteNote` and `homepageAtNote`.
- Pointed `@downloadURL` and `@updateURL` to this repository so auto-updates do not revert to upstream versions without new-UI support.

---

## Privacy & Security

- All notes are stored locally inside your browser's userscript manager storage (with optional user-configured WebDAV sync).
- Runs exclusively on `x.com` and `twitter.com` with no telemetry, analytics, or third-party tracking.

---

## Credits & License

- Upstream Author: [pana](https://greasyfork.org/zh-CN/users/193133-pana) (GreasyFork #404587)
- Library: [Note_Obj.js](https://github.com/LightAPIs/greasy-fork-library)
- Licensed under the **[GNU General Public License v3.0 or later](./LICENSE)**, matching the upstream license.
