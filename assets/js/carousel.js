/* ==========================================================================
   The explanation carousel wiring. ONE definition for every suite app.
   Canonical source: apptonomia/scripts/suite/carousel.js. Copied byte for byte into
   assets/js/carousel.js of each app (and into the new-app template) by
   apptonomia/scripts/suite/sync-whole-files.js. Never edit a copy by hand.

   Exposes window.App.utils.bindCarousel and window.App.utils.wrapIndex. Load it after
   assets/js/utils.js when the app has one: it adds to App.utils, it does not replace it.
   ========================================================================== */
(function () {
  'use strict';

  window.App = window.App || {};
  window.App.utils = window.App.utils || {};

  /* The explanation carousel of the hand-built pages: the ← and → buttons move back and forward,
     and a click (or Enter or Space) on the card moves forward. `step(delta)` moves the index and
     paints the card. Each activity keeps its own paint; this is the wiring every one of them had. */
  function bindCarousel(parts, step) {
    if (parts.prev) parts.prev.addEventListener('click', function () { step(-1); });
    if (parts.next) parts.next.addEventListener('click', function () { step(1); });
    if (parts.card) {
      parts.card.addEventListener('click', function () { step(1); });
      parts.card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          step(1);
        }
      });
    }
  }

  /* The index after moving `delta` cards in a carousel of `length` cards: it wraps around at both ends. */
  function wrapIndex(index, delta, length) {
    return (index + delta + length) % length;
  }

  window.App.utils.bindCarousel = bindCarousel;
  window.App.utils.wrapIndex = wrapIndex;
})();
