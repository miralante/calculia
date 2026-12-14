/* ============================================================
   Calculia — Stories texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '📖 Stories',
    instruction: 'Tap the panels in the correct order, from first to last.',
    startButton: 'Start practising →',
    nivelDescripcion: '{n} panels',
    orderLabel: 'Your order',
    panelsLabel: 'Panels',
    vinetaAria: 'Panel',
    finalTitulo: 'Round complete!',
    endTitle: 'Round complete!',
    btnMenu: 'Back to start',
    endSummary: 'You sorted {n} stories. You now have {stars} {starsWord}.',
    pista: '🤔 «{elegida}» is not the panel that comes first. Look at the panels: what is the beginning of the story?',
    /* ---- The Socratic hint ----
       `pista` stays as showHint()'s fallback: it was the same sentence
       for every story. This one says what to do with the panels of
       THIS story and never says which one comes first. */
    pistaOrden: '🤔 «{elegida}» cannot be the start. Think which panel goes first.',
    explanation: "❌ That is not the right order. Look at the panels again.",
    transfer: 'It helps you tell your day in order. It also helps you follow a story or a film.',
    historia: {
      'lavarse-manos': 'Washing hands',
      'tostar-pan': 'Toasting bread',
      'dia-noche': 'Day turns into night',
      'flor-crece': 'A flower grows',
      'vestir-piernas': 'Putting on socks and trousers',
      crecer: 'Growing up',
      'lavar-ropa': 'Washing clothes',
      bocadillo: 'Making a sandwich',
      tarta: 'Making a cake',
      dormir: 'Going to bed',
      'dia-lluvia': 'A rainy day',
      'plantar-arbol': 'Planting a tree',
      compra: 'Doing the shopping',
      'fiesta-cumpleanos': 'A birthday party',
      'freir-huevo': 'Frying an egg',
      'ir-colegio': 'Going to school',
      'ciclo-agua': 'The water cycle',
      'tarta-cumpleanos': 'Making a birthday cake',
      'dia-completo': 'A full day',
      'semilla-fruto': 'From seed to fruit',
      'preparar-bocadillo': 'Preparing and eating a sandwich',
      'lavar-guardar-ropa': 'Washing and putting away clothes'
    }
  }, 'en');
})();
