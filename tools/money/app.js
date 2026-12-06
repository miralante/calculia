/* ============================================================
   Calculia — Dinero (hub page).
   Lists the three activities as links, each one on its own page, and the note that points to
   The Wallet. Nothing is practised here.
   ============================================================ */
(function () {
  'use strict';

  var menu = App.utils.$('#screenMenu');
  var grid = document.createElement('div');
  grid.className = 'menu-grid';
  DATA.activities.forEach(function (act) {
    var link = document.createElement('a');
    link.className = 'btn-activity';
    link.href = '../' + act.slug + '/';
    link.innerHTML = '<span class="picto" aria-hidden="true">' + act.picto + '</span>' +
      '<span>' + App.i18n.t(act.name) + '</span>' +
      '<span class="detail-card">' + App.i18n.t(act.detail) + '</span>';
    grid.appendChild(link);
  });
  menu.appendChild(grid);

  var note = document.createElement('p');
  note.className = 'extra-note';
  note.innerHTML = App.i18n.t('notaMonedero')
    .replace('{link}', '<a href="../wallet/">' + App.i18n.t('notaMonederoLink') + '</a>');
  menu.appendChild(note);
})();
