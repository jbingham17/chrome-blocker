// X/Twitter Content Blocker
// Blocks only the home screen (For You, Following, and any other home tabs)
// and the Explore page (all of its tabs).
// Posts, profiles, search, notifications, etc. stay accessible.
// The actual hiding is done in x.css; this file tracks which page is showing.

(function() {
  'use strict';

  // Set on <html> to 'home' or 'explore' while that page is showing
  const BLOCKED_ATTR = 'data-signile-x-blocked';

  // The home screen. All of its tabs share the same URL.
  const HOME = /^\/(home\/?)?$/i;

  // Explore and its subroutes (/explore/tabs/...), but not handles like /explorer
  const EXPLORE = /^\/explore(\/|$)/i;

  // Dialogs that have their own URL but open on top of the previous page
  // (or on top of the home timeline when loaded directly).
  const DIALOG = /^\/(compose\/(post|tweet)|logout|i\/display|i\/keyboard_shortcuts)(\/|$)/i;

  let blocked = 'home'; // what a dialog sits on top of if it is the first page loaded

  function check() {
    const path = window.location.pathname;
    if (!DIALOG.test(path)) {
      blocked = HOME.test(path) ? 'home' : EXPLORE.test(path) ? 'explore' : null;
    }
    if (blocked) {
      document.documentElement.setAttribute(BLOCKED_ATTR, blocked);
    } else {
      document.documentElement.removeAttribute(BLOCKED_ATTR);
    }
  }

  // Poll the URL to catch all navigation (SPA, pushState, popstate, etc.)
  let lastUrl = '';
  function pollUrl() {
    const url = window.location.href;
    if (url !== lastUrl && document.documentElement) {
      lastUrl = url;
      check();
    }
    requestAnimationFrame(pollUrl);
  }

  // Start at document_start so a blocked page is marked before its content renders
  pollUrl();
})();
