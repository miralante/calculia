/* ============================================================
   Calculia — the «Empezar otra vez» button: one definition for every use.

   The explanation and the real-life stages of the flow (activity-flow.js) and
   Los números (tools/los-numeros) each have a restart button. They all build it
   here, so the icon, the label and the classes are written once.

   App.restartButton.html(id) returns the markup of the button with that id. The
   button starts hidden: the page shows it on the last slide or example and wires
   its click. The label is translated by App.i18n; data-i18n sits on its own span,
   so the translation does not remove the icon. The circular arrow is styled by
   the .btn-restart-icon rule of components.css.

   «Empezar otra vez» is a flow button: it is marked data-suite-flow-button, so
   suite-chrome.js moves it into the flow block (the row above the footer, beside
   «Salir»), where it takes the same size as the other flow buttons.
   ============================================================ */
(function () {
  var ICON = '<svg class="btn-restart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/><polyline points="23 4 23 10 17 10"/></svg>';

  App.restartButton = {
    html: function (id) {
      return '<button type="button" class="btn btn-secondary hidden" data-suite-flow-button id="' + id + '">' +
        ICON + '<span data-i18n="ui.startOver">Empezar otra vez</span></button>';
    }
  };
})();
