// Shared scroll lock (used by LinkedIn)
// Stops the page from scrolling by mouse wheel, trackpad, touch, or keyboard.
// You can still click links and type in text fields.

(function() {
  'use strict';

  if (window.__signileNoScroll) return;
  window.__signileNoScroll = true;

  const SCROLL_KEYS = new Set([
    ' ', 'Spacebar', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'
  ]);

  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    return el.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]') !== null;
  }

  function block(e) {
    if (isEditable(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
  }

  const opts = { passive: false, capture: true };
  window.addEventListener('wheel', block, opts);
  window.addEventListener('touchmove', block, opts);

  window.addEventListener('keydown', (e) => {
    if (!SCROLL_KEYS.has(e.key)) return;
    if (isEditable(e.target) || isEditable(document.activeElement)) return;
    e.preventDefault();
    e.stopPropagation();
  }, { capture: true });
})();
