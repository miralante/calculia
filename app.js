/* ============================================================
   Calculia — Landing page.
   Language selector, total stars, and the greeting audio button.
   ============================================================ */
(function () {
  'use strict';

  /* The language is not switched from this file: it lives in the shared
     header dropdown (assets/js/locale-picker.js), which calls
     App.i18n.setLocale() on this page. The pair of #btnIdiomaEs /
     #btnIdiomaEn buttons is gone, so there is no selector left to paint
     or to wire here. */

  var totalEl = document.getElementById('totalStars');
  var total = App.storage.totalStars();
  App.chrome.paintStars(total, totalEl);
  totalEl.title = App.i18n.t('yourStars');

  // Re-apply translations now that strings.<locale>.js have registered their
  // keys (App.i18n.apply() in i18n.js ran before they were loaded).
  App.i18n.apply();

  /* Language change without a reload (repaint standard). The picker is deferred, so the
     page registers its repaint after DOMContentLoaded: the picker has run by then. */
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.LocalePicker || typeof window.LocalePicker.repaint !== 'function') return;
    window.LocalePicker.repaint(function () {
      totalEl.title = App.i18n.t('yourStars');
      App.chrome.paintStars(App.storage.totalStars(), totalEl);
    });
  });
})();
