/* ============================================================
   Calculia — Numbers (group page).
   Lists the two number activities as links. Nothing is
   practised here: each activity has its own round.
   ============================================================ */
(function () {
  'use strict';

  var menu = App.utils.$('#screenMenu');
  var grid = document.createElement('div');
  grid.className = 'menu-grid';
  DATA.activities.forEach(function (act) {
    var link = document.createElement('a');
    link.className = 'btn-activity';
    link.href = '../' + act.slug + '/' + (act.sub ? '?sub=' + act.sub : '');
    link.innerHTML = '<span class="picto" aria-hidden="true">' + act.picto + '</span>' +
      '<span>' + App.i18n.t(act.name) + '</span>' +
      '<span class="detail-card">' + App.i18n.t(act.detail) + '</span>' +
      (act.demo ? '<span class="demo-badge">' + App.i18n.t('demo.badge') + '</span>' : '');
    grid.appendChild(link);
  });
  menu.appendChild(grid);

  var note = document.createElement('p');
  note.className = 'extra-note';
  note.innerHTML = App.i18n.t('notaTablas')
    .replace('{link}', '<a href="../math-tables/">' + App.i18n.t('notaTablasLink') + '</a>');
  menu.appendChild(note);
})();
