/* ============================================================
   Calculia — Dinero (hub page).
   Lists the three activities as links, each one on its own page, and the note that points to
   The Wallet. Nothing is practised here.
   ============================================================ */
(function () {
  'use strict';

  App.hub.paint(DATA.activities);

  var note = document.createElement('p');
  note.className = 'extra-note';
  note.innerHTML = App.i18n.t('notaMonedero', {
    link: '<a href="../wallet/">' + App.i18n.t('notaMonederoLink') + '</a>'
  });
  App.utils.$('#screenMenu').appendChild(note);
})();
