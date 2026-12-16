/* ============================================================
   Calculia — Patterns (reasoning).
   The series are in data.js (DATA[locale].levels). The three-stage flow builds the test,
   in the options mode: a series with a blank and three answers. The level rises with the
   rounds done (roundsByActivity, as in the flow). Errors are never punished.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'patterns';
  var PER_ROUND = 10;

  /* Spoken names of the symbols, for the audio button (per language) */
  var NAMES = {
    es: {
      '🔵': 'círculo azul', '🔴': 'círculo rojo', '🟢': 'círculo verde',
      '🟡': 'círculo amarillo', '🟣': 'círculo morado', '🟠': 'círculo naranja',
      '⭐': 'estrella', '🌙': 'luna', '☀️': 'sol', '☁️': 'nube',
      '🍎': 'manzana', '🍌': 'plátano', '🍇': 'uvas', '🍉': 'sandía',
      '🐱': 'gato', '🐶': 'perro', '🐰': 'conejo',
      '🔺': 'triángulo hacia arriba', '🔻': 'triángulo hacia abajo', '🔶': 'rombo',
      '🐟': 'pez', '🦋': 'mariposa', '🐝': 'abeja',
      '🌸': 'flor', '🍀': 'trébol', '🌵': 'cactus',
      '⚪': 'círculo pequeño', '🔘': 'círculo mediano', '⚫': 'círculo grande',
      '🎈': 'globo', '🧦': 'calcetín', '🎲': 'dado', '🐢': 'tortuga', '🦴': 'hueso', '🥕': 'zanahoria'
    },
    en: {
      '🔵': 'blue circle', '🔴': 'red circle', '🟢': 'green circle',
      '🟡': 'yellow circle', '🟣': 'purple circle', '🟠': 'orange circle',
      '⭐': 'star', '🌙': 'moon', '☀️': 'sun', '☁️': 'cloud',
      '🍎': 'apple', '🍌': 'banana', '🍇': 'grapes', '🍉': 'watermelon',
      '🐱': 'cat', '🐶': 'dog', '🐰': 'rabbit',
      '🔺': 'triangle pointing up', '🔻': 'triangle pointing down', '🔶': 'diamond',
      '🐟': 'fish', '🦋': 'butterfly', '🐝': 'bee',
      '🌸': 'flower', '🍀': 'clover', '🌵': 'cactus',
      '⚪': 'small circle', '🔘': 'medium circle', '⚫': 'large circle',
      '🎈': 'balloon', '🧦': 'sock', '🎲': 'dice', '🐢': 'turtle', '🦴': 'bone', '🥕': 'carrot'
    }
  };

  function t(key) { return App.i18n.t(key); }
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function readableText(symbol) {
    var loc = App.i18n.locale();
    var names = NAMES[loc] || NAMES.es;
    return names[symbol] || symbol;
  }

  /* Each level builds its series another way, so each has its hint: the one that says what
     to look at in THAT row. It never says what comes next. */
  function hintFor(level) {
    if (level.id === 2) return t('pistaGrupos');
    if (level.id === 3) return t('pistaNumeros');
    if (level.id === 4) return t('pistaCodigo');
    return t('pistaParejas');
  }

  function seriesHtml(pattern) {
    return pattern.map(function (s) {
      return '<span class="act-symbol' + (s === '❓' ? ' empty' : '') + '">' + s + '</span>';
    }).join('');
  }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    /* No slides here: there is nothing to review, so the test has no review button. */
    review: 'none',
    testVisualClass: 'serie',
    activities: [{ id: TOOL_ID, picto: '🔵', name: t('title'), detail: t('instruction'), levels: bank().levels }],
    /* The old progress counted the rounds in completedRounds only: those rounds are this
       activity's, so the level it had reached carries over. */
    prepareProgress: function (progress) {
      if (typeof progress.roundsByActivity[TOOL_ID] !== 'number') {
        progress.roundsByActivity[TOOL_ID] = progress.completedRounds || 0;
      }
    },
    buildRound: function (def, level) {
      return App.utils.shuffle(level.series).slice(0, PER_ROUND).map(function (item) {
        return { item: item, level: level };
      });
    },
    makeQuestion: function (entry) {
      var item = entry.item;
      return {
        prompt: t('whatNext'),
        hint: hintFor(entry.level),
        visual: seriesHtml(item.pattern),
        options: item.options.map(function (symbol, i) {
          return { html: symbol, aria: readableText(symbol), correct: i === item.correct };
        }),
        explanation: t('explicacionIncorrectaA') + readableText(item.options[item.correct]) + '.'
      };
    }
  });
})();
