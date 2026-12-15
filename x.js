// X/Twitter Content Blocker
// Blocks only the home screen (For You, Following, and any other home tabs).
// Posts, profiles, search, notifications, etc. stay accessible.
// The actual hiding is done in x.css; this file tracks which page is showing.

(function() {
  'use strict';

  const HOME_ATTR = 'data-signile-x-home';

  // The home screen. All of its tabs share the same URL.
  const HOME = /^\/(home\/?)?$/i;

  // Dialogs that have their own URL but open on top of the previous page
  // (or on top of the home timeline when loaded directly).
  const DIALOG = /^\/(compose\/(post|tweet)|logout|i\/display|i\/keyboard_shortcuts)(\/|$)/i;

  let onHome = true; // what a dialog sits on top of if it is the first page loaded

  function check() {
    const path = window.location.pathname;
    if (!DIALOG.test(path)) {
      onHome = HOME.test(path);
    }
    document.documentElement.toggleAttribute(HOME_ATTR, onHome);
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

  // Start at document_start so the home screen is marked before the feed renders
  pollUrl();
})();
