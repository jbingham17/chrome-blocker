// LinkedIn Content Blocker
// Allowlist approach: only individual posts/articles (plus login, settings,
// and messaging) can be viewed. The feed, profiles, activity pages, company
// pages, search, notifications, jobs, etc. are all blocked.

(function() {
  'use strict';

  // Paths that stay usable. Everything else is blocked.
  const ALLOWED = [
    /^\/posts\/[^/]+/i,                   // a single post
    /^\/feed\/update\/[^/]+/i,            // a single post (feed permalink)
    /^\/embed\/feed\/update\/[^/]+/i,
    /^\/pulse\/[^/]+/i,                   // a single article
    /^\/messaging\b/i,                    // DMs
    /^\/(login|logout|signup|checkpoint|uas|authwall)\b/i,
    /^\/(mypreferences|psettings|settings)\b/i,
  ];

  function isBlockedPage() {
    const path = window.location.pathname;
    return !ALLOWED.some((re) => re.test(path));
  }

  const BLOCKER_ID = 'linkedin-blocker-overlay';

  function applyBlock() {
    if (document.getElementById(BLOCKER_ID)) return;

    const overlay = document.createElement('div');
    overlay.id = BLOCKER_ID;
    overlay.style.cssText = `
      position: fixed;
      top: 52px;
      left: 0;
      width: 100vw;
      height: calc(100vh - 52px);
      background: #f3f2ef;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    overlay.innerHTML = `
      <div style="
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        text-align: center;
        padding: 40px;
        background: #fff;
        border-radius: 8px;
        border: 1px solid #e0e0e0;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 400px;
      ">
        <div style="font-size: 24px; margin-bottom: 16px; color: #0a66c2;">Page Blocked</div>
        <div style="font-size: 20px; color: #666; margin-bottom: 20px;">The feed, profiles, and search are blocked to help you stay focused.</div>
        <div style="font-size: 14px; color: #666;">
          You can still open:<br>
          <span style="color: #0a66c2;">Direct links to individual posts and Messaging</span>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  function removeBlock() {
    const overlay = document.getElementById(BLOCKER_ID);
    if (overlay) overlay.remove();
  }

  // Check current page and apply/remove block accordingly
  function check() {
    if (!document.body) return;
    if (isBlockedPage()) {
      applyBlock();
    } else {
      removeBlock();
    }
  }

  // Poll the URL to catch all navigation (SPA, pushState, popstate, etc.)
  let lastUrl = '';
  function pollUrl() {
    const url = window.location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      check();
    }
    requestAnimationFrame(pollUrl);
  }

  // Start polling once body exists
  function init() {
    if (document.body) {
      check();
      pollUrl();
    } else {
      setTimeout(init, 10);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
