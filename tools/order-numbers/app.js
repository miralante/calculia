/* ============================================================
   Calculia — Ordering numbers (group page).
   Lists the activities of this group as links. Nothing is
   practised here: each activity has its own round.
   ============================================================ */
(function () {
  'use strict';

  var menu = App.utils.$('#activitiesMenu');
  var grid = document.createElement('div');
  grid.className = 'menu-grid';
  DATA.activities.forEach(function (act) {
    var link = document.createElement('a');
    link.className = 'btn-activity';
    link.href = '../' + act.slug + '/' + (act.sub ? '?sub=' + act.sub : '');
    link.innerHTML = '<span>' + App.i18n.t(act.name) + '</span>' +
      '<span class="detail-card">' + App.i18n.t(act.detail) + '</span>';
    /* The pictogram goes in as text, never as markup: some of them are signs
       (the comparison one is «< > =») and the browser would read a raw «<»
       as the start of a tag. */
    var picto = document.createElement('span');
    picto.className = 'picto';
    picto.setAttribute('aria-hidden', 'true');
    picto.textContent = act.picto;
    link.insertBefore(picto, link.firstChild);
    grid.appendChild(link);
  });
  menu.appendChild(grid);
})();
