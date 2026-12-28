// ==UserScript==
// @name                X(Twitter) - Add notes to the user
// @name:zh-CN          X(Twitter) - 为用户添加备注(别名/标签)
// @name:zh-TW          X(Twitter) - 為使用者新增備註(別名/標籤)
// @namespace           https://greasyfork.org/zh-CN/users/193133-pana
// @homepage            https://github.com/ifascloud/x-twitter-user-notes-newui
// @icon                data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjI0cHgiIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiBhcmlhLWxhYmVsbGVkYnk9Im5ld0ljb25UaXRsZSIgc3Ryb2tlPSJyZ2JhKDI5LDE2MSwyNDIsMS4wMCkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZmlsbD0ibm9uZSIgY29sb3I9InJnYmEoMjksMTYxLDI0MiwxLjAwKSI+IDx0aXRsZSBpZD0ibmV3SWNvblRpdGxlIj5OZXc8L3RpdGxlPiA8cGF0aCBkPSJNMTkgMTRWMjJIMi45OTk5N1Y0SDEzIi8+IDxwYXRoIGQ9Ik0xNy40NjA4IDQuMDM5MjFDMTguMjQxOCAzLjI1ODE3IDE5LjUwODIgMy4yNTgxNiAyMC4yODkyIDQuMDM5MjFMMjAuOTYwOCA0LjcxMDc5QzIxLjc0MTggNS40OTE4NCAyMS43NDE4IDYuNzU4MTcgMjAuOTYwOCA3LjUzOTIxTDExLjU4NTggMTYuOTE0MkMxMS4yMTA3IDE3LjI4OTMgMTAuNzAyIDE3LjUgMTAuMTcxNiAxNy41TDcuNSAxNy41TDcuNSAxNC44Mjg0QzcuNSAxNC4yOTggNy43MTA3MSAxMy43ODkzIDguMDg1NzkgMTMuNDE0MkwxNy40NjA4IDQuMDM5MjFaIi8+IDxwYXRoIGQ9Ik0xNi4yNSA1LjI1TDE5Ljc1IDguNzUiLz4gPC9zdmc+
// @version             6.2.2-newui-full
// @description         Add notes (aliases/tags) for users to help identify and search, and support WebDAV sync
// @description:zh-CN   为用户添加备注(别名/标签)功能，以帮助识别和搜索，并支持 WebDAV 同步功能（完整适配 X.com 新版 Tailwind/Base UI）
// @description:zh-TW   為使用者新增備註(別名/標籤)功能，以幫助識別和搜尋，並支援 WebDAV 同步功能
// @author              pana (upstream), ifascloud (new UI adaptation & fixes)
// @license             GNU General Public License v3.0 or later
// @compatible          chrome
// @compatible          firefox
// @match               *://x.com/*
// @match               *://*twitter.com/*
// @require             https://gcore.jsdelivr.net/gh/LightAPIs/greasy-fork-library@6b1f30399409fa89deb8a3696c2651afa3808afc/Note_Obj.js
// @connect             *
// @noframes
// @grant               GM_info
// @grant               GM_getValue
// @grant               GM_setValue
// @grant               GM_deleteValue
// @grant               GM_listValues
// @grant               GM_openInTab
// @grant               GM_addStyle
// @grant               GM_xmlhttpRequest
// @grant               GM_registerMenuCommand
// @grant               GM_unregisterMenuCommand
// @grant               GM_addValueChangeListener
// @grant               GM_removeValueChangeListener
// @downloadURL         https://raw.githubusercontent.com/ifascloud/x-twitter-user-notes-newui/main/x-twitter-user-notes.user.js
// @updateURL           https://raw.githubusercontent.com/ifascloud/x-twitter-user-notes-newui/main/x-twitter-user-notes.user.js
// ==/UserScript==

(function () {
  'use strict';
  const UPDATED = '2026-12-28';
  const TWITTER_ICON = {
    NOTE_GRAY: 'url(data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjI0cHgiIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiBhcmlhLWxhYmVsbGVkYnk9Im5ld0ljb25UaXRsZSIgc3Ryb2tlPSJyZ2IoMTAxLCAxMTksIDEzNCkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZmlsbD0ibm9uZSIgY29sb3I9InJnYigxMDEsIDExOSwgMTM0KSI+IDx0aXRsZSBpZD0ibmV3SWNvblRpdGxlIj5OZXc8L3RpdGxlPiA8cGF0aCBkPSJNMTkgMTRWMjJIMi45OTk5N1Y0SDEzIi8+IDxwYXRoIGQ9Ik0xNy40NjA4IDQuMDM5MjFDMTguMjQxOCAzLjI1ODE3IDE5LjUwODIgMy4yNTgxNiAyMC4yODkyIDQuMDM5MjFMMjAuOTYwOCA0LjcxMDc5QzIxLjc0MTggNS40OTE4NCAyMS43NDE4IDYuNzU4MTcgMjAuOTYwOCA3LjUzOTIxTDExLjU4NTggMTYuOTE0MkMxMS4yMTA3IDE3LjI4OTMgMTAuNzAyIDE3LjUgMTAuMTcxNiAxNy41TDcuNSAxNy41TDcuNSAxNC44Mjg0QzcuNSAxNC4yOTggNy43MTA3MSAxMy43ODkzIDguMDg1NzkgMTMuNDE0MkwxNy40NjA4IDQuMDM5MjFaIi8+IDxwYXRoIGQ9Ik0xNi4yNSA1LjI1TDE5Ljc1IDguNzUiLz4gPC9zdmc+)',
    NOTE_BLUE: 'url(data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjI0cHgiIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiBhcmlhLWxhYmVsbGVkYnk9Im5ld0ljb25UaXRsZSIgc3Ryb2tlPSJyZ2JhKDI5LDE2MSwyNDIsMS4wMCkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZmlsbD0ibm9uZSIgY29sb3I9InJnYmEoMjksMTYxLDI0MiwxLjAwKSI+IDx0aXRsZSBpZD0ibmV3SWNvblRpdGxlIj5OZXc8L3RpdGxlPiA8cGF0aCBkPSJNMTkgMTRWMjJIMi45OTk5N1Y0SDEzIi8+IDxwYXRoIGQ9Ik0xNy40NjA4IDQuMDM5MjFDMTguMjQxOCAzLjI1ODE3IDE5LjUwODIgMy4yNTgxNiAyMC4yODkyIDQuMDM5MjFMMjAuOTYwOCA0LjcxMDc5QzIxLjc0MTggNS40OTE4NCAyMS43NDE4IDYuNzU4MTcgMjAuOTYwOCA3LjUzOTIxTDExLjU4NTggMTYuOTE0MkMxMS4yMTA3IDE3LjI4OTMgMTAuNzAyIDE3LjUgMTAuMTcxNiAxNy41TDcuNSAxNy41TDcuNSAxNC44Mjg0QzcuNSAxNC4yOTggNy43MTA3MSAxMy43ODkzIDguMDg1NzkgMTMuNDE0MkwxNy40NjA4IDQuMDM5MjFaIi8+IDxwYXRoIGQ9Ik0xNi4yNSA1LjI1TDE5Ljc1IDguNzUiLz4gPC9zdmc+)'
  };
  const selector = {
    root: '#react-root',
    homepage: {
      id: 'div[data-testid="User-Name"] a[role="link"] > div[dir] > span',
      article: 'article',
      toolBar: '[tabindex="0"]:scope [role="group"][id]',
      showName: 'div[data-testid="User-Name"] a[role="link"] > div > div[dir] > span',
      reprintA: 'a[role][dir][id]',
      reprintName: '[data-testid="socialContext"] [dir]',
      at: '[data-testid="tweetText"]  a[dir][role="link"]',
      blockquote: 'div[aria-labelledby][id] div[id] div[role="link"]',
      blockquoteId: 'div[data-testid="User-Name"] div[tabindex] div[dir]',
      blockquoteShowName: 'div[data-testid="User-Name"] div[dir]'
    },
    userpage: {
      main: '.r-ttdzmv.r-1ifxtd0',
      id: '[data-testid="UserName"] div[tabindex] div[dir] > span',
      showName: '[data-testid="UserName"] div[dir] > span',
      follow: '.r-obd0qt.r-18u37iz.r-1w6e6rj.r-1h0z5md.r-dnmrzs'
    },
    comment: {
      toolBar: '[tabindex="-1"]:scope [role="group"][id]'
    },
    hover: {
      panel: 'div[data-testid="HoverCard"] > div > div',
      userAvatar: '[data-testid^="UserAvatar-Container-"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir] > span'
    },
    modal: {
      cell: '[aria-labelledby="modal-header"] [data-testid="UserCell"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir] > span'
    },
    follow: {
      cell: '[data-testid="cellInnerDiv"] [data-testid="UserCell"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir] > span'
    },
    rightRecommended: {
      cell: '[role="complementary"] [data-testid="UserCell"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir]'
    }
  };
  const nameSet = {
    blueTag: 'note-obj-twitter-blue-tag',
    noteBtn: 'note-obj-twitter-note-btn',
    panelBtn: 'note-obj-twitter-panel-btn',
    beforeFollowNoteBtn: 'note-obj-twitter-before-follow-note-btn',
    baseToolBarBtn: 'note-obj-twitter-base-tool-bar-btn',
    commentToolBarBtn: 'note-obj-twitter-comment-tool-bar-btn',
    hoverBtnNew: 'note-obj-twitter-hover-btn-new'
  };
  const style = `
    .${nameSet.blueTag} {
      background-color: #3c81df;
      color: #fff;
      display: inline-flex;
      align-items: center;
      padding: 2px 10px;
      line-height: 100%;
      border-radius: 50px;
      font-size: 13px;
      margin-left: 6px;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .${nameSet.noteBtn} {
      background-image: ${TWITTER_ICON.NOTE_GRAY};
      background-repeat: no-repeat;
      background-position: center;
      background-color: rgba(0, 0, 0, 0);
      border-bottom-left-radius: 9999px;
      border-bottom-right-radius: 9999px;
      border-top-left-radius: 9999px;
      border-top-right-radius: 9999px;
      transition-property: background-color, box-shadow;
      transition-duration: 0.2s;
    }
    .${nameSet.noteBtn}:hover {
      background-image: ${TWITTER_ICON.NOTE_BLUE};
      background-color: rgba(29, 161, 242, .1);
    }
    .${nameSet.panelBtn} {
      height: 32px;
      width: 32px;
      margin: 5px 0px 0px 0px;
      background-size: 28px auto;
      cursor: pointer !important;
      border-radius: 0px;
    }
    .${nameSet.panelBtn}:hover::after {
      content: "";
      display: flex;
      position: relative;
      background-color: rgba(29, 161, 242, .1);
      width: 48px;
      height: 48px;
      top: -8px;
      left: -8px;
      border-radius: 99px;
    }
    .${nameSet.hoverBtnNew} {
      height: 34px;
      width: 34px;
      background-image: ${TWITTER_ICON.NOTE_BLUE};
      background-repeat: no-repeat;
      background-size: 18px auto;
      background-position: center;
      cursor: pointer !important;
      border: 1px solid rgba(29, 161, 242, 0.85);
      border-radius: 9999px;
      background-color: rgba(0, 0, 0, 0);
      transition-property: background-color, box-shadow;
      transition-duration: 0.2s;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-right: 6px;
    }
    .${nameSet.hoverBtnNew}:hover {
      background-color: rgba(29, 161, 242, .15);
    }
    .${nameSet.beforeFollowNoteBtn} {
      height: 36px;
      width: 36px;
      background-image: ${TWITTER_ICON.NOTE_BLUE};
      background-repeat: no-repeat;
      background-size: 19px auto;
      background-position: center;
      margin-bottom: 12px;
      margin-right: 12px;
      cursor: pointer;
      border: 1px solid rgba(29, 161, 242, 1);
      border-bottom-left-radius: 9999px;
      border-bottom-right-radius: 9999px;
      border-top-left-radius: 9999px;
      border-top-right-radius: 9999px;
      background-color: rgba(0, 0, 0, 0);
      transition-property: background-color, box-shadow;
      transition-duration: 0.2s;
      flex-shrink: 0;
    }
    .${nameSet.beforeFollowNoteBtn}:hover {
      background-color: rgba(29, 161, 242, .1);
    }
    .${nameSet.baseToolBarBtn} {
      height: 18px;
      width: 18px;
      background-size: 20px auto;
      border-radius: 0px;
      margin: 0 12px;
      cursor: pointer;
      flex-shrink: 0;
    }
    .${nameSet.baseToolBarBtn}:hover::after {
      content: "";
      position: absolute;
      background-color: rgba(29, 161, 242, .1);
      width: 34px;
      height: 34px;
      top: -8px;
      right: 5px;
      border-radius: 99px;
    }
    .${nameSet.commentToolBarBtn} {
      height: 24px;
      width: 24px;
      margin: 10px 0px 0px 0px;
      background-size: 24px auto;
      border-radius: 0px;
      cursor: pointer;
      margin-left: 12px;
    }
    .${nameSet.commentToolBarBtn}:hover::after {
      content: "";
      position: absolute;
      background-color: rgba(29, 161, 242, .1);
      width: 38px;
      height: 38px;
      top: 3px;
      right: -2px;
      border-radius: 99px;
    }
    ${selector.homepage.showName}, ${selector.modal.showName} {
      white-space: normal;
    }
    .note-obj-add-frame-dialog button {
      text-align: center;
    }
    .note-obj-management-frame-save-content,
    .note-obj-management-frame-cancel-content,
    .note-obj-group-frame-save-content,
    .note-obj-group-frame-cancel-content {
      font-size: 12px;
    }`;

  const noteObj = new Note_Obj({
    id: 'myTwitterNote',
    script: {
      author: {
        name: 'pana',
        homepage: 'https://greasyfork.org/zh-CN/users/193133-pana'
      },
      url: 'https://greasyfork.org/scripts/404587',
      updated: UPDATED
    },
    style,
    changeEvent: changeEvent,
    settings: {
      showToolbarButton: {
        type: 'checkbox',
        lang: {
          en: 'Display the "Note" button in the toolbar below each tweet (if there is no such button in the user\'s hover information panel, this option can be turned on)',
          zhHans: '在每条推特下方的工具栏里显示"备注"按钮 (如果在用户的悬停信息面板里没有此按钮时，可以打开此选项)',
          zhHant: '在每條推特下方的工具欄裡顯示"備註"按鈕 (如果在使用者的懸停資訊面板裡沒有此按鈕時，可以開啟此按鈕)'
        },
        default: true,
        event: insertToolbarButtonEvent
      },
      disableInTweets: {
        type: 'checkbox',
        lang: {
          en: 'Disable replacing @user with @note in tweets',
          zhHans: '禁用将推文中的 @user 替换为 @note',
          zhHant: '禁用將推文中的 @user 替換為 @note'
        },
        default: false,
        event: disableInTweetsEvent
      }
    }
  });

  // 防止新版 X.com (React/Next.js 水合) 把 Note_Obj 的 Vue 挂载容器从 body 中清除
  const vueModule = document.querySelector('.note-obj-vue-module');
  function ensureVueMounted() {
    if (vueModule && !vueModule.isConnected && document.body) {
      document.body.appendChild(vueModule);
    }
  }
  if (vueModule) {
    const keepAliveObserver = new MutationObserver(ensureVueMounted);
    keepAliveObserver.observe(document.documentElement, { childList: true });
    if (document.body) {
      keepAliveObserver.observe(document.body, { childList: true });
    }
    document.addEventListener('click', e => {
      if (e.target && e.target.closest && e.target.closest('.' + Note_Obj.btnClassName)) {
        ensureVueMounted();
      }
    }, true);
  }

  const RESERVED_PATHS = new Set([
    'home', 'explore', 'notifications', 'messages', 'i', 'search', 'settings',
    'compose', 'bookmarks', 'lists', 'communities', 'premium', 'jobs', 'grok',
    'tos', 'privacy', 'login', 'signup', 'logout', 'hashtag', 'intent', 'explore',
    'who_to_follow', 'connect_people'
  ]);

  function atFilter(text) {
    return text.replace(/^@/, '');
  }
  function hrefComparator(href) {
    if (!/^\/[A-Za-z0-9_]{1,30}$/i.test(href)) return false;
    return !RESERVED_PATHS.has(href.slice(1).toLowerCase());
  }
  function isHandleText(text) {
    return /^@[A-Za-z0-9_]{1,30}$/.test(text);
  }
  function sameId(a, b) {
    return Boolean(a && b && a.toLowerCase() === b.toLowerCase());
  }
  function isNewUI() {
    return !document.querySelector(selector.root);
  }

  // --- 新版 X.com (Tailwind + Base UI) 适配辅助函数 ---

  function isAvatarLink(a) {
    if (!a) return false;
    if (a.getAttribute('tabindex') === '-1') return true;
    if (a.querySelector('.x-avatar, [class*="avatar"], [class*="Avatar"], [data-testid*="Avatar"]')) return true;
    const img = a.querySelector('img');
    if (img) {
      const src = img.getAttribute('src') || '';
      const alt = img.getAttribute('alt') || '';
      if (/profile_images|default_profile/i.test(src) || alt.startsWith('@')) return true;
      if (!a.querySelector('div[dir="auto"]')) return true;
    }
    return false;
  }

  function extractUserFromHeaderGroup(group) {
    if (!group) return null;
    // 方案1：标准链接（主推文作者 / 带链接的引用作者）
    const links = [...group.querySelectorAll('a[href^="/"]')];
    const nameLink = links.find(a => {
      const href = a.getAttribute('href') || '';
      if (!hrefComparator(href)) return false;
      if (isAvatarLink(a)) return false;
      const txt = a.textContent.trim();
      if (!txt || txt.startsWith('@')) return false;
      return true;
    });
    if (nameLink) {
      const eleId = (nameLink.getAttribute('href') || '').slice(1);
      const nameDiv = nameLink.querySelector('div[dir="auto"], span[dir="auto"], span') || nameLink;
      const eleName = nameDiv.textContent.trim();
      const container = nameLink.parentElement || nameDiv;
      return { eleId, eleName, nameLink, container };
    }

    // 方案2：无 <a> 链接的引用推文头（整个引用卡片是 div[role="link"]，内部只有 @handle 文本）
    const handleSpan = [...group.querySelectorAll('span, div')].find(el => {
      if (el.children.length > 0) return false;
      return isHandleText(el.textContent.trim());
    });
    if (handleSpan) {
      const eleId = handleSpan.textContent.trim().slice(1);
      let nameTarget = null;
      let cur = handleSpan;
      while (cur && cur !== group) {
        if (cur.previousElementSibling) {
          const cand = cur.previousElementSibling;
          const txt = cand.textContent.trim();
          if (txt && !txt.startsWith('@') && !cand.querySelector('img')) {
            nameTarget = cand;
            break;
          }
        }
        cur = cur.parentElement;
      }
      if (nameTarget) {
        return {
          eleId,
          eleName: nameTarget.textContent.trim(),
          nameLink: null,
          container: nameTarget
        };
      }
    }
    return null;
  }

  function findStackedHeaderRoot(ele, nameLink, eleId) {
    const handleLower = '@' + eleId.toLowerCase();
    let cur = nameLink.parentElement;
    for (let depth = 0; depth < 5 && cur && cur !== ele; depth++) {
      const hasHandle = [...cur.querySelectorAll('a[href^="/"], span, div')].some(el => {
        if (el === nameLink || nameLink.contains(el)) return false;
        if (el.tagName === 'A') {
          const h = (el.getAttribute('href') || '').toLowerCase();
          return h === '/' + eleId.toLowerCase() && el.textContent.trim().toLowerCase() === handleLower;
        }
        return el.children.length === 0 && el.textContent.trim().toLowerCase() === handleLower;
      });
      if (hasHandle) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function pickStackedNameRow(headerRoot, nameLink, eleId) {
    const handleLower = '@' + eleId.toLowerCase();
    let best = nameLink.parentElement || nameLink;
    let cur = nameLink.parentElement;
    while (cur && cur !== headerRoot) {
      if (!cur.textContent.toLowerCase().includes(handleLower)) {
        best = cur;
      } else {
        break;
      }
      cur = cur.parentElement;
    }
    // 若最外层 nameRow 是横向 flex 行（如 Name + 蓝V图标），把备注追加到行尾（蓝V之后）避免拆散名字与蓝V或折行
    try {
      const cs = window.getComputedStyle(best);
      if (cs && cs.display && cs.display.includes('flex') && cs.flexDirection !== 'column') {
        return { container: best, insertAfter: null };
      }
    } catch (_) {}
    if (best !== nameLink && best.contains(nameLink)) {
      return { container: best, insertAfter: null };
    }
    return { container: nameLink.parentElement || nameLink, insertAfter: nameLink };
  }

  function newExtractUserFromArticle(ele) {
    // 按 DOM 顺序定位主作者：兼容信息流/回复的单行 .x-middot-group 与详情页主帖的上下两行堆叠头
    const links = [...ele.querySelectorAll('a[href^="/"]')];
    for (const a of links) {
      const quoteCard = a.closest('[role="link"]');
      if (quoteCard && ele.contains(quoteCard) && quoteCard !== ele) continue;
      const href = a.getAttribute('href') || '';
      if (!hrefComparator(href)) continue;
      if (isAvatarLink(a)) continue;
      const txt = a.textContent.trim();
      if (!txt || txt.startsWith('@')) continue;

      const group = a.closest('.x-middot-group, [data-testid="User-Name"]');
      if (group && ele.contains(group)) {
        const info = extractUserFromHeaderGroup(group);
        if (info) {
          return { ...info, headerRoot: group, insertAfter: info.nameLink };
        }
      }

      const eleId = href.slice(1);
      const headerRoot = findStackedHeaderRoot(ele, a, eleId);
      if (headerRoot) {
        const nameDiv = a.querySelector('div[dir="auto"], span[dir="auto"], span') || a;
        const eleName = nameDiv.textContent.trim() || txt;
        const { container, insertAfter } = pickStackedNameRow(headerRoot, a, eleId);
        return { eleId, eleName, nameLink: a, container, headerRoot, insertAfter };
      }
    }

    // 兜底：无主作者 <a> 链接时退回检查首个带用户信息的 .x-middot-group / User-Name
    for (const g of ele.querySelectorAll('.x-middot-group, [data-testid="User-Name"]')) {
      const quoteCard = g.closest('[role="link"]');
      if (quoteCard && ele.contains(quoteCard) && quoteCard !== ele) continue;
      const info = extractUserFromHeaderGroup(g);
      if (info) return { ...info, headerRoot: g, insertAfter: info.nameLink };
    }
    return null;
  }

  function newExtractUserpage(photoLink) {
    const href = photoLink.getAttribute('href') || '';
    const m = href.match(/^\/([A-Za-z0-9_]{1,30})\/photo$/);
    if (!m) return null;
    const eleId = m[1];
    let headerRoot = photoLink.closest('div.flex.flex-col');
    if (!headerRoot || !headerRoot.textContent.toLowerCase().includes('@' + eleId.toLowerCase())) {
      let cur = photoLink.parentElement;
      for (let i = 0; i < 8 && cur && cur.tagName !== 'MAIN'; i++) {
        if (cur.textContent.toLowerCase().includes('@' + eleId.toLowerCase())) {
          headerRoot = cur;
          break;
        }
        cur = cur.parentElement;
      }
    }
    if (!headerRoot) return null;
    const actionBar =
      headerRoot.querySelector('div.justify-end.gap-2') ||
      headerRoot.querySelector('div[class*="justify-end"]') ||
      headerRoot.querySelector('button[data-testid*="follow"]')?.parentElement?.parentElement ||
      headerRoot.querySelector('a[href="/settings/profile"]')?.parentElement ||
      null;
    const handleSpan = [...headerRoot.querySelectorAll('span, div')].find(
      s => s.children.length === 0 && s.textContent.trim().toLowerCase() === '@' + eleId.toLowerCase()
    );
    let nameTarget = null;
    let eleName = '';
    if (handleSpan) {
      let row = handleSpan.parentElement;
      while (row && row !== headerRoot && !row.previousElementSibling) {
        row = row.parentElement;
      }
      if (row && row.previousElementSibling) {
        nameTarget = row.previousElementSibling;
        eleName = nameTarget.textContent.trim();
      }
    }
    return { eleId, eleName, headerRoot, actionBar, nameTarget };
  }

  function newFindToolbarShareSlot(ele) {
    const shareEl =
      ele.querySelector('button[data-engagement-action="share"]') ||
      ele.querySelector('[data-engagement-action="share"]');
    if (shareEl && shareEl.parentElement) return shareEl.parentElement;
    const group = ele.querySelector('[role="group"]');
    if (group && group.querySelector('[data-engagement-action]')) return group;
    return null;
  }

  function isOwnNoteNode(node) {
    if (!node || node.nodeType !== 1) return false;
    return (
      node.classList.contains(Note_Obj.tagClassName) ||
      node.classList.contains(Note_Obj.btnClassName) ||
      node.classList.contains('note-obj-vue-module')
    );
  }

  function hasForeignMutation(mutations) {
    for (const m of mutations) {
      for (const n of m.addedNodes) {
        if (n.nodeType === 1 && !isOwnNoteNode(n)) return true;
      }
      for (const n of m.removedNodes) {
        if (n.nodeType === 1 && !isOwnNoteNode(n)) return true;
      }
    }
    return false;
  }

  function applyTagSafe(eleId, container, afterNode, eleName, changeId, dedupRoot) {
    if (!container || !eleId) return;
    if (changeId && !sameId(changeId, eleId)) return;
    if (dedupRoot && dedupRoot.contains(container)) {
      dedupRoot.querySelectorAll('.' + Note_Obj.tagClassName).forEach(t => {
        if (!container.contains(t) && sameId(t.dataset.noteObjUserId, eleId)) {
          t.remove();
        }
      });
    }
    const desiredTag = noteObj.getUserTag(eleId);
    const existingTag = container.querySelector('.' + Note_Obj.tagClassName);
    if (!changeId) {
      if (!desiredTag && !existingTag) return;
      if (existingTag && sameId(existingTag.dataset.noteObjUserId, eleId) && existingTag.textContent === desiredTag) {
        return;
      }
    }
    const opts = {
      add: 'span',
      className: [nameSet.blueTag]
    };
    if (afterNode && afterNode.parentElement === container) {
      opts.after = afterNode;
    }
    noteObj.handler(eleId, container, undefined, opts, eleName);
    const inserted = container.querySelector('.' + Note_Obj.tagClassName);
    if (inserted) {
      inserted.dataset.noteObjUserId = eleId;
    }
  }

  function toolBarNoteButton(ele, state) {
    if (isNewUI()) {
      const info = newExtractUserFromArticle(ele);
      if (!info) return;
      const bar = newFindToolbarShareSlot(ele);
      if (!bar) return;
      const existing = bar.querySelector('.' + Note_Obj.btnClassName);
      if (state) {
        if (!existing) {
          const btn = noteObj.createNoteBtn(info.eleId, info.eleName, [nameSet.noteBtn, nameSet.baseToolBarBtn]);
          btn.style.position = 'relative';
          btn.dataset.noteObjUserId = info.eleId;
          bar.insertAdjacentElement('afterbegin', btn);
        }
      } else {
        existing && existing.remove();
      }
      return;
    }

    const eleId = noteObj.fn.getText(ele, selector.homepage.id, 'error', atFilter);
    if (eleId) {
      const eleName = noteObj.fn.getText(ele, selector.homepage.showName, 'info');
      const baseToolBar = noteObj.fn.query(ele, selector.homepage.toolBar, 'none');
      if (baseToolBar) {
        const baseToolBarBtn = noteObj.fn.query(baseToolBar, '.' + Note_Obj.btnClassName, 'none');
        if (state) {
          !baseToolBarBtn && baseToolBar.appendChild(noteObj.createNoteBtn(eleId, eleName, [nameSet.noteBtn, nameSet.baseToolBarBtn]));
        } else {
          baseToolBarBtn && baseToolBarBtn.remove();
        }
      }
      const commentToolBar = noteObj.fn.query(ele, selector.comment.toolBar, 'none');
      if (commentToolBar) {
        const commentToolBarBtn = noteObj.fn.query(commentToolBar, '.' + Note_Obj.btnClassName, 'none');
        if (state) {
          !commentToolBarBtn && commentToolBar.appendChild(noteObj.createNoteBtn(eleId, eleName, [nameSet.noteBtn, nameSet.commentToolBarBtn]));
        } else {
          commentToolBarBtn && commentToolBarBtn.remove();
        }
      }
    }
  }

  function homepageNote(ele, changeId) {
    if (isNewUI()) {
      const info = newExtractUserFromArticle(ele);
      if (!info) return;
      const afterNode = Object.prototype.hasOwnProperty.call(info, 'insertAfter') ? info.insertAfter : info.nameLink;
      applyTagSafe(info.eleId, info.container, afterNode, info.eleName, changeId, info.headerRoot);
      return;
    }

    const eleId = noteObj.fn.getText(ele, selector.homepage.id, 'error', atFilter);
    if (eleId) {
      if (changeId) {
        changeId === eleId && noteObj.handler(eleId, ele, selector.homepage.showName, {
          add: 'span',
          className: [nameSet.blueTag]
        });
      } else {
        const eleName = noteObj.fn.getText(ele, selector.homepage.showName, 'info');
        noteObj.handler(eleId, ele, selector.homepage.showName, {
          add: 'span',
          className: [nameSet.blueTag]
        }, eleName);
      }
    }
  }

  function reprintANote(ele, changeId) {
    if (isNewUI()) {
      const mainInfo = newExtractUserFromArticle(ele);
      const anchor = mainInfo?.headerRoot || mainInfo?.nameLink;
      if (!anchor) return;
      const links = [...ele.querySelectorAll('a[href^="/"]')];
      for (const a of links) {
        if (anchor.contains(a) || a.closest('.x-middot-group') || a.closest('[data-testid="User-Name"]')) continue;
        if (isAvatarLink(a)) continue;
        // 必须在主作者头之前（顶部转推/社交上下文行）
        if (!(a.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        const href = a.getAttribute('href') || '';
        if (!hrefComparator(href)) continue;
        const txt = a.textContent.trim();
        if (!txt || txt.startsWith('@')) continue;
        const eleId = href.slice(1);
        applyTagSafe(eleId, a, null, txt, changeId);
      }
      return;
    }

    const reprintA = noteObj.fn.queryAnchor(ele, selector.homepage.reprintA, 'info');
    if (reprintA) {
      const eleId = noteObj.fn.getIdFromUrl(reprintA.href);
      if (!changeId || changeId === eleId) {
        noteObj.handler(eleId, reprintA, selector.homepage.reprintName, {
          add: 'span',
          className: [nameSet.blueTag],
          offsetWidth: 30
        });
      }
    }
  }

  function blockquoteNote(ele, changeId) {
    if (isNewUI()) {
      const handled = new Set();
      const mainInfo = newExtractUserFromArticle(ele);
      const mainHeader = mainInfo?.headerRoot || null;
      // 1) 引用推文自身带有非主作者的 .x-middot-group / User-Name
      const groups = [...ele.querySelectorAll('.x-middot-group, [data-testid="User-Name"]')];
      for (const g of groups) {
        if (mainHeader && (g === mainHeader || mainHeader.contains(g) || g.contains(mainHeader))) continue;
        const info = extractUserFromHeaderGroup(g);
        if (info && info.container) {
          handled.add(info.container);
          applyTagSafe(info.eleId, info.container, info.nameLink, info.eleName, changeId);
        }
      }
      // 2) 兜底：无 .x-middot-group 的嵌套引用卡片（div[role="link"] 内含 @handle）
      const quoteCards = [...ele.querySelectorAll('[role="link"]')].filter(card => {
        if (mainHeader && (card.contains(mainHeader) || mainHeader.contains(card))) return false;
        return true;
      });
      for (const card of quoteCards) {
        const handleSpan = [...card.querySelectorAll('span, div')].find(
          el => el.children.length === 0 && isHandleText(el.textContent.trim())
        );
        if (!handleSpan) continue;
        if (handleSpan.closest('.x-middot-group, [data-testid="User-Name"]')) continue;
        const eleId = handleSpan.textContent.trim().slice(1);
        let cur = handleSpan;
        let nameTarget = null;
        while (cur && cur !== card) {
          if (cur.previousElementSibling) {
            const cand = cur.previousElementSibling;
            const txt = cand.textContent.trim();
            if (txt && !txt.startsWith('@') && !cand.querySelector('img')) {
              nameTarget = cand;
              break;
            }
          }
          cur = cur.parentElement;
        }
        if (nameTarget && !handled.has(nameTarget)) {
          handled.add(nameTarget);
          applyTagSafe(eleId, nameTarget, null, nameTarget.textContent.trim(), changeId);
        }
      }
      return;
    }

    const blockquote = noteObj.fn.query(ele, selector.homepage.blockquote, 'info');
    if (blockquote) {
      const blockquoteUser = noteObj.fn.query(blockquote, selector.homepage.blockquoteShowName);
      if (blockquoteUser) {
        const eleId = noteObj.fn.getText(blockquote, selector.homepage.blockquoteId, 'error', atFilter);
        if (!changeId || changeId === eleId) {
          noteObj.handler(eleId, blockquoteUser, undefined, {
            add: 'span',
            className: [nameSet.blueTag]
          });
        }
      }
    }
  }

  function homepageAtNote(ele, state, changeId) {
    if (isNewUI()) {
      const mainInfo = newExtractUserFromArticle(ele);
      const mainHeader = mainInfo?.headerRoot || null;
      for (const a of ele.querySelectorAll('a[href^="/"]')) {
        if (a.closest('.x-middot-group') || a.closest('[data-testid="User-Name"]')) continue;
        if (mainHeader && mainHeader.contains(a)) continue;
        const href = a.getAttribute('href') || '';
        if (hrefComparator(href) && a.textContent.trim().startsWith('@')) {
          const atUserId = href.slice(1);
          if (!changeId || sameId(changeId, atUserId)) {
            noteObj.handler(atUserId, a, undefined, {
              prefix: '@',
              restore: state
            });
          }
        }
      }
      return;
    }

    for (const atUser of noteObj.fn.queryAllAnchor(ele, selector.homepage.at, 'info')) {
      if (hrefComparator(atUser.getAttribute('href') || '')) {
        const atUserId = noteObj.fn.getIdFromUrl(atUser.href);
        if (!changeId || changeId === atUserId) {
          noteObj.handler(atUserId, atUser, undefined, {
            prefix: '@',
            restore: state
          });
        }
      }
    }
  }

  function userpageNote(ele, changeId) {
    if (isNewUI()) {
      const info = newExtractUserpage(ele);
      if (!info || !info.nameTarget) return;
      applyTagSafe(info.eleId, info.nameTarget, null, info.eleName, changeId);
      return;
    }

    const eleId = noteObj.fn.getText(ele, selector.userpage.id, 'error', atFilter);
    if (changeId) {
      changeId === eleId && noteObj.handler(eleId, ele, selector.userpage.showName, {
        add: 'span',
        className: [nameSet.blueTag]
      });
    } else {
      const eleName = noteObj.fn.getText(ele, selector.userpage.showName, 'info');
      noteObj.handler(eleId, ele, selector.userpage.showName, {
        add: 'span',
        className: [nameSet.blueTag]
      }, eleName);
    }
  }

  // --- 新版 UI：悬停卡片（Hover Card）适配 ---
  function extractNewUIHoverCard(container) {
    if (!container || container.nodeType !== 1) return null;
    if (container.classList.contains('note-obj-vue-module')) return null;
    if (container.closest('main, article, nav, header, .note-obj-vue-module')) return null;
    // 排除多用户列表弹窗（超过 1 个不同 @handle）
    const handleEls = [...container.querySelectorAll('span, div')].filter(
      el => el.children.length === 0 && isHandleText(el.textContent.trim())
    );
    if (!handleEls.length) return null;
    const uniqueHandles = new Set(handleEls.map(el => el.textContent.trim().slice(1).toLowerCase()));
    if (uniqueHandles.size !== 1) return null;

    const handleEl = handleEls[0];
    const handleLower = handleEl.textContent.trim().slice(1).toLowerCase();

    // 确认卡片里有对应的 profile 链接或 followers/following 链接（避免误伤纯文本 tooltip）
    const profileLinks = [...container.querySelectorAll('a[href^="/"]')].filter(a => {
      const href = a.getAttribute('href') || '';
      return hrefComparator(href) && href.slice(1).toLowerCase() === handleLower;
    });
    const hasStatLink = Boolean(
      container.querySelector('a[href$="/following"], a[href$="/followers"], a[href$="/verified_followers"]')
    );
    if (!profileLinks.length && !hasStatLink) return null;

    const eleId = profileLinks.length
      ? (profileLinks[0].getAttribute('href') || '').slice(1)
      : handleEl.textContent.trim().slice(1);

    // 寻找展示名链接/元素
    let nameLink = profileLinks.find(a => {
      if (isAvatarLink(a)) return false;
      const txt = a.textContent.trim();
      return txt && !txt.startsWith('@');
    }) || null;
    let nameContainer = nameLink ? (nameLink.parentElement || nameLink) : null;
    let eleName = nameLink ? nameLink.textContent.trim() : '';

    if (!nameContainer) {
      let row = handleEl.parentElement;
      for (let i = 0; i < 4 && row && row !== container && !row.previousElementSibling; i++) {
        row = row.parentElement;
      }
      if (row && row.previousElementSibling) {
        nameContainer = row.previousElementSibling;
        eleName = nameContainer.textContent.trim();
      }
    }

    // 寻找插入「备注」按钮的位置（优先放在 Follow 按钮前，其次头像旁）
    const followBtn = [...container.querySelectorAll('button')].find(b => {
      const t = (b.textContent || b.getAttribute('aria-label') || '').trim();
      return /(follow|关注|追蹤|フォロー|edit profile|编辑个人资料)/i.test(t) || /follow/i.test(b.getAttribute('data-testid') || '');
    }) || null;
    const avatarAnchor = profileLinks.find(a => a.querySelector('img')) || container.querySelector('img[alt^="@"]')?.closest('a') || null;

    return { eleId, eleName, nameLink, nameContainer, followBtn, avatarAnchor };
  }

  function processNewUIHoverCard(container, changeId) {
    const info = extractNewUIHoverCard(container);
    if (!info) return false;
    applyTagSafe(info.eleId, info.nameContainer, info.nameLink, info.eleName, changeId);

    const oldBtn = container.querySelector('.' + Note_Obj.btnClassName);
    if (!oldBtn || !sameId(oldBtn.dataset.noteObjUserId, info.eleId)) {
      oldBtn && oldBtn.remove();
      const btn = noteObj.createNoteBtn(info.eleId, info.eleName, [nameSet.hoverBtnNew]);
      btn.dataset.noteObjUserId = info.eleId;
      btn.addEventListener('click', e => e.preventDefault(), true);
      if (info.followBtn && info.followBtn.parentElement) {
        info.followBtn.insertAdjacentElement('beforebegin', btn);
      } else if (info.avatarAnchor) {
        info.avatarAnchor.insertAdjacentElement('afterend', btn);
      } else if (info.nameContainer) {
        info.nameContainer.appendChild(btn);
      }
    }
    container.dataset.noteObjHoverCard = info.eleId;
    return true;
  }

  function scanNewUIHoverCards(changeId) {
    const candidates = new Set();
    document.querySelectorAll('[data-testid="HoverCard"], [data-base-ui-portal], [data-floating-ui-portal], [role="dialog"]').forEach(el => candidates.add(el));
    if (document.body) {
      for (const child of document.body.children) {
        if (child.tagName === 'DIV' && !child.classList.contains('note-obj-vue-module') && !child.querySelector('main')) {
          candidates.add(child);
        }
      }
    }
    for (const el of candidates) {
      processNewUIHoverCard(el, changeId);
    }
  }

  // --- 新版 UI：通用用户列表适配（关注/粉丝、右侧推荐关注、点赞/转推弹窗、搜索用户） ---
  function getProfileHeaderRoots() {
    const roots = new Set();
    document.querySelectorAll('main a[href$="/photo"]').forEach(link => {
      const info = newExtractUserpage(link);
      if (info && info.headerRoot) roots.add(info.headerRoot);
    });
    return roots;
  }

  function scanNewUIUserLists(changeId) {
    const profileRoots = getProfileHeaderRoots();
    const scopes = [
      ...document.querySelectorAll('main, aside, [role="complementary"], [role="dialog"]')
    ];
    const processedContainers = new Set();

    for (const scope of scopes) {
      // 跳过单用户悬停卡片（由 processNewUIHoverCard 单独处理）
      if (scope.dataset && scope.dataset.noteObjHoverCard) continue;

      const handleEls = [...scope.querySelectorAll('span, div')].filter(el => {
        if (el.children.length > 0) return false;
        if (!isHandleText(el.textContent.trim())) return false;
        if (el.closest('article, nav, header, .note-obj-vue-module')) return false;
        for (const pr of profileRoots) {
          if (pr.contains(el)) return false;
        }
        return true;
      });

      for (const handleEl of handleEls) {
        const handleLower = handleEl.textContent.trim().slice(1).toLowerCase();
        // 向上查找包含该用户展示名的紧致容器（不超过 4 层，且不跨越多个用户）
        let row = handleEl.parentElement;
        let nameLink = null;
        let nameContainer = null;
        let eleId = handleEl.textContent.trim().slice(1);
        let eleName = '';

        for (let depth = 0; depth < 4 && row && row !== scope; depth++) {
          const matchingLinks = [...row.querySelectorAll('a[href^="/"]')].filter(a => {
            const href = a.getAttribute('href') || '';
            return hrefComparator(href) && href.slice(1).toLowerCase() === handleLower;
          });
          const candidateLink = matchingLinks.find(a => {
            if (isAvatarLink(a)) return false;
            const txt = a.textContent.trim();
            return txt && !txt.startsWith('@');
          });
          if (candidateLink) {
            eleId = (candidateLink.getAttribute('href') || '').slice(1);
            nameLink = candidateLink;
            nameContainer = candidateLink.parentElement || candidateLink;
            eleName = candidateLink.textContent.trim();
            break;
          }
          // 兜底：无链接的用户行，取 handle 块前面的兄弟作为展示名
          if (row.previousElementSibling) {
            const prev = row.previousElementSibling;
            const txt = prev.textContent.trim();
            if (txt && !txt.startsWith('@') && !prev.querySelector('img')) {
              nameContainer = prev;
              eleName = txt;
              break;
            }
          }
          row = row.parentElement;
        }

        if (nameContainer && !processedContainers.has(nameContainer)) {
          processedContainers.add(nameContainer);
          applyTagSafe(eleId, nameContainer, nameLink, eleName, changeId);
        }
      }
    }
  }

  function followNote(ele, changeId) {
    spanItemNote(ele, selector.follow.id, selector.follow.showName, changeId);
  }
  function rightRecommendedNote(ele, changeId) {
    spanItemNote(ele, selector.rightRecommended.id, selector.rightRecommended.showName, changeId);
  }
  function modalNote(ele, changeId) {
    spanItemNote(ele, selector.modal.id, selector.modal.showName, changeId);
  }
  function spanItemNote(ele, idSelector, nameSelector, changeId) {
    const eleId = noteObj.fn.getUrlId(ele, idSelector);
    if (!changeId || changeId === eleId) {
      noteObj.handler(eleId, ele, nameSelector, {
        add: 'span',
        className: [nameSet.blueTag]
      });
    }
  }
  function disableInTweetsEvent(status) {
    noteObj.fn.queryAll(selector.homepage.article, 'none').forEach(ele => {
      homepageAtNote(ele, status);
    });
  }
  function insertToolbarButtonEvent(status) {
    noteObj.fn.queryAll(selector.homepage.article, 'none').forEach(ele => {
      toolBarNoteButton(ele, status);
    });
  }
  function changeEvent(changeId) {
    noteObj.fn.queryAll(selector.homepage.article, 'none').forEach(ele => {
      homepageNote(ele, changeId);
      reprintANote(ele, changeId);
      blockquoteNote(ele, changeId);
      homepageAtNote(ele, noteObj.getOtherConfig().disableInTweets === true, changeId);
    });
    if (isNewUI()) {
      document.querySelectorAll('main a[href$="/photo"]').forEach(ele => {
        userpageNote(ele, changeId);
      });
      scanNewUIHoverCards(changeId);
      scanNewUIUserLists(changeId);
      return;
    }
    noteObj.fn.queryAll(selector.userpage.main).forEach(ele => {
      userpageNote(ele, changeId);
    });
    noteObj.fn.queryAll(selector.follow.cell, 'info').forEach(ele => {
      followNote(ele, changeId);
    });
    noteObj.fn.queryAll(selector.rightRecommended.cell).forEach(ele => {
      rightRecommendedNote(ele, changeId);
    });
    noteObj.fn.queryAll(selector.modal.cell, 'info').forEach(ele => {
      modalNote(ele, changeId);
    });
  }

  function initNewUI(rootDom) {
    const arriveOption = {
      fireOnAttributesModification: true,
      existing: true
    };
    const showToolbar = () => noteObj.getOtherConfig().showToolbarButton === true;
    const disableAt = () => noteObj.getOtherConfig().disableInTweets === true;

    const processArticle = ele => {
      toolBarNoteButton(ele, showToolbar());
      homepageNote(ele);
      reprintANote(ele);
      blockquoteNote(ele);
      if (!disableAt()) {
        homepageAtNote(ele, false);
      }
    };

    noteObj.arrive(rootDom, 'article', arriveOption, ele => {
      processArticle(ele);
    });

    noteObj.arrive(rootDom, 'main a[href$="/photo"]', arriveOption, photoLink => {
      const renderUserpage = () => {
        const info = newExtractUserpage(photoLink);
        if (!info) return;
        if (info.actionBar) {
          const oldBtn = info.actionBar.querySelector('.' + Note_Obj.btnClassName);
          oldBtn && oldBtn.remove();
          const btn = noteObj.createNoteBtn(info.eleId, info.eleName, [nameSet.beforeFollowNoteBtn]);
          btn.style.marginBottom = '0';
          btn.style.marginRight = '0';
          btn.dataset.noteObjUserId = info.eleId;
          info.actionBar.insertAdjacentElement('afterbegin', btn);
        }
        userpageNote(photoLink);
      };
      renderUserpage();
      const ob = new MutationObserver(() => renderUserpage());
      ob.observe(photoLink, { attributes: true, attributeFilter: ['href'] });
    });

    // 防抖扫描悬停卡片 + 用户列表（关注/粉丝/右侧推荐/弹窗）
    let listScanTimer = null;
    const scheduleScan = (delay = 120) => {
      if (listScanTimer) return;
      listScanTimer = setTimeout(() => {
        listScanTimer = null;
        scanNewUIHoverCards();
        scanNewUIUserLists();
      }, delay);
    };

    // 针对 Base UI / Floating UI 悬停卡片做低延迟监听（含复用 portal 节点切换用户）
    const observedPortals = new WeakSet();
    const watchPortal = node => {
      if (!node || node.nodeType !== 1 || observedPortals.has(node)) return;
      if (node.classList.contains('note-obj-vue-module')) return;
      observedPortals.add(node);
      processNewUIHoverCard(node);
      const portalOb = new MutationObserver(mutations => {
        if (!hasForeignMutation(mutations)) return;
        processNewUIHoverCard(node);
        scheduleScan(80);
      });
      portalOb.observe(node, { childList: true, subtree: true });
    };

    if (document.body) {
      for (const child of document.body.children) {
        if (child.tagName === 'DIV' && !child.querySelector('main')) {
          watchPortal(child);
        }
      }
      const bodyOb = new MutationObserver(mutations => {
        let shouldScan = false;
        for (const m of mutations) {
          for (const added of m.addedNodes) {
            if (added.nodeType !== 1) continue;
            if (added.classList && added.classList.contains('note-obj-vue-module')) continue;
            if (!added.querySelector || !added.querySelector('main')) {
              watchPortal(added);
            }
            shouldScan = true;
          }
        }
        if (shouldScan) scheduleScan(60);
      });
      bodyOb.observe(document.body, { childList: true });
    }

    // 监听弹窗、右侧栏、以及非推文列表页的新增内容
    noteObj.arrive(rootDom, '[role="dialog"], aside, [role="complementary"]', arriveOption, el => {
      watchPortal(el);
      scheduleScan(80);
    });

    // 监听 main 内非 article 的列表渲染（如关注/粉丝/搜索用户页滚动加载）
    const mainEl = document.querySelector('main');
    if (mainEl) {
      const mainOb = new MutationObserver(mutations => {
        if (hasForeignMutation(mutations)) {
          scheduleScan(150);
        }
      });
      mainOb.observe(mainEl, { childList: true, subtree: true });
    }

    // 初次扫描
    scheduleScan(200);
  }

  function init() {
    const rootDom = document.querySelector(selector.root);
    if (rootDom === null) {
      const fallbackRoot = document.body || document.documentElement;
      if (fallbackRoot) {
        initNewUI(fallbackRoot);
      }
      return;
    }

    const arriveOption = {
      fireOnAttributesModification: true,
      existing: true
    };
    noteObj.arrive(rootDom, selector.homepage.article, arriveOption, ele => {
      toolBarNoteButton(ele, noteObj.getOtherConfig().showToolbarButton === true);
      homepageNote(ele);
      reprintANote(ele);
      blockquoteNote(ele);
      const disableInTweets = noteObj.getOtherConfig().disableInTweets === true;
      if (!disableInTweets) {
        homepageAtNote(ele, disableInTweets);
      }
    });
    noteObj.arrive(rootDom, selector.userpage.main, arriveOption, ele => {
      const eleId = noteObj.fn.getText(ele, selector.userpage.id, 'error', atFilter);
      if (eleId) {
        const eleName = noteObj.fn.getText(ele, selector.userpage.showName, 'info');
        let followNoteBtn;
        const userpageFollow = noteObj.fn.query(ele, selector.userpage.follow);
        if (userpageFollow) {
          followNoteBtn = noteObj.createNoteBtn(eleId, eleName, [nameSet.beforeFollowNoteBtn, 'css-901oao']);
          userpageFollow.insertAdjacentElement('afterbegin', followNoteBtn);
        }
        const userIdChange = new MutationObserver(() => {
          const newUserId = noteObj.fn.getText(ele, selector.userpage.id, 'error', atFilter);
          if (newUserId) {
            noteObj.handler('', ele, selector.userpage.showName, {
              add: 'span',
              className: [nameSet.blueTag]
            });
            const newUserName = noteObj.fn.getText(ele, selector.userpage.showName, 'info');
            if (followNoteBtn) {
              followNoteBtn.remove();
              followNoteBtn = noteObj.createNoteBtn(newUserId, newUserName, [nameSet.beforeFollowNoteBtn, 'css-901oao']);
              userpageFollow && userpageFollow.insertAdjacentElement('afterbegin', followNoteBtn);
            }
            noteObj.handler(newUserId, ele, selector.userpage.showName, {
              add: 'span',
              className: [nameSet.blueTag]
            }, newUserName);
          }
        });
        const obId = noteObj.fn.query(ele, selector.userpage.id);
        obId && userIdChange.observe(obId, {
          subtree: true,
          characterData: true
        });
      }
      userpageNote(ele);
    });
    noteObj.arrive(rootDom, selector.follow.cell, arriveOption, ele => {
      followNote(ele);
    });
    noteObj.arrive(rootDom, selector.rightRecommended.cell, arriveOption, ele => {
      rightRecommendedNote(ele);
    });
    noteObj.arrive(rootDom, selector.modal.cell, arriveOption, ele => {
      modalNote(ele);
    });
    noteObj.arrive(rootDom, selector.hover.panel, arriveOption, ele => {
      const eleId = noteObj.fn.getUrlId(ele, selector.hover.id);
      if (eleId) {
        const userShowNameText = noteObj.fn.getText(ele, selector.hover.showName, 'info');
        const userAvatar = noteObj.fn.query(ele, selector.hover.userAvatar);
        userAvatar && userAvatar.after(noteObj.createNoteBtn(eleId, userShowNameText, [nameSet.noteBtn, nameSet.panelBtn]));
        noteObj.handler(eleId, ele, selector.hover.showName, {
          add: 'span',
          className: [nameSet.blueTag]
        }, userShowNameText);
      }
    });
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  }
})();
