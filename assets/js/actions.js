/* ============================================================
   Calculia — the action registry: each button of a flow is defined once, here.

   An action has an id (for example 'restart') and a definition: the translation key
   of its label, the Spanish fallback text, its icon, its variant and its role.
   A page asks for the markup of an action for one of its own elements:

     App.actions.html('restart', 'introRestart')

   The second argument is the element id, which stays the page's own: the page
   shows the button by that id and wires its click there. The button starts hidden.
   The label is translated by App.i18n; data-i18n sits on its own span, so the
   translation does not remove the icon. The circular arrow is styled by the
   .btn-restart-icon rule of components.css.

   A 'flow' action is marked data-suite-flow-button, so suite-chrome.js moves it into
   the flow block (the row above the footer, beside the exit button).

   Only the 'restart' action is defined for now. More actions are added with
   App.actions.define(id, def) once they are migrated (design docs, §3.7).
   ============================================================ */
(function () {
  var RESTART_ICON = '<svg class="btn-restart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/><polyline points="23 4 23 10 17 10"/></svg>';

  /* The classes of each variant: 'primary' takes the activity's accent, 'secondary' the neutral look. */
  var VARIANTS = { primary: 'btn', secondary: 'btn btn-secondary' };

  var actions = {};

  /* def: { label, text, icon, variant, role }. label is the translation key, text the fallback. */
  function define(id, def) {
    actions[id] = def;
  }

  /* The markup of an action for the element elementId of a page. */
  function html(actionId, elementId) {
    var def = actions[actionId];
    if (!def) {
      console.error('calculia: no action named "' + actionId + '"');
      return '';
    }
    var flow = def.role === 'flow' ? ' data-suite-flow-button' : '';
    return '<button type="button" class="' + VARIANTS[def.variant] + ' hidden"' + flow + ' id="' + elementId + '">' +
      def.icon + '<span data-i18n="' + def.label + '">' + def.text + '</span></button>';
  }

  App.actions = { define: define, html: html };

  define('restart', {
    label: 'ui.startOver',
    text: 'Empezar otra vez',
    icon: RESTART_ICON,
    variant: 'secondary',
    role: 'flow'
  });
})();
