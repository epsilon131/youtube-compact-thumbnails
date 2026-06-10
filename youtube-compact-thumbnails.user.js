// ==UserScript==
// @name         YouTube Compact Grid
// @namespace    https://github.com/epsilon131/youtube-compact-thumbnails/upload
// @version      0.0.1
// @description  Shrinks YouTube thumbnails and fits more videos per row
// @author       eikhren
// @match        https://www.youtube.com/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  // --- Change this to set how many columns you want (e.g. 5, 6, 7, 8) ---
  const COLUMNS = 4;
  // -----------------------------------------------------------------------

  const pct = (100 / COLUMNS).toFixed(4);

  GM_addStyle(`
  ytd-rich-grid-renderer {
    --ytd-rich-grid-items-per-row: ${COLUMNS} !important;
    --ytd-rich-grid-slim-items-per-row: ${COLUMNS} !important;
  }

  ytd-rich-grid-row #contents.ytd-rich-grid-row {
    display: flex !important;
    flex-wrap: wrap !important;
  }

  ytd-rich-item-renderer.ytd-rich-grid-row {
    width: ${pct}% !important;
    max-width: ${pct}% !important;
    min-width: 0 !important;
    margin-top: 8px !important;
    margin-bottom: 8px !important;
  }

  #contents.ytd-rich-grid-renderer > ytd-rich-grid-row {
  margin-bottom: 0 !important;
  }

  ytd-rich-item-renderer #details {
    padding: 8px 0 0 !important;
  }

  ytd-rich-item-renderer #video-title.ytd-rich-grid-media {
    font-size: 13px !important;
    line-height: 1.4em !important;
  }

  ytd-rich-item-renderer #metadata-line {
    font-size: 12px !important;
  }

  ytd-rich-item-renderer ytd-channel-name {
    font-size: 12px !important;
  }

  ytd-rich-item-renderer #avatar-container {
    width: 28px !important;
    margin-right: 8px !important;
  }

  ytd-rich-item-renderer #avatar-container yt-img-shadow,
  ytd-rich-item-renderer #avatar-container img {
    width: 28px !important;
    height: 28px !important;
  }
  `);

  // YouTube re-applies --ytd-rich-grid-items-per-row via JS on load and resize.
  // We observe the renderer element and forcefully reset it every time it changes.
  function lockColumns(renderer) {
    renderer.style.setProperty('--ytd-rich-grid-items-per-row', COLUMNS, 'important');
    renderer.style.setProperty('--ytd-rich-grid-slim-items-per-row', COLUMNS, 'important');

    new MutationObserver(() => {
      const cur = renderer.style.getPropertyValue('--ytd-rich-grid-items-per-row');
      if (cur && cur.trim() !== String(COLUMNS)) {
        renderer.style.setProperty('--ytd-rich-grid-items-per-row', COLUMNS, 'important');
        renderer.style.setProperty('--ytd-rich-grid-slim-items-per-row', COLUMNS, 'important');
      }
    }).observe(renderer, { attributes: true, attributeFilter: ['style'] });
  }

  // Wait for ytd-rich-grid-renderer to appear, then lock it.
  // Also re-runs on YouTube's soft navigations (SPA page changes).
  let locked = null;
  new MutationObserver(() => {
    const renderer = document.querySelector('ytd-rich-grid-renderer');
    if (renderer && renderer !== locked) {
      locked = renderer;
      lockColumns(renderer);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

})();
