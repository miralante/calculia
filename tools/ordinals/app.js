/* ============================================================
   Calculia — Números ordinales.

   Usa la plantilla compartida (assets/js/engine/activity-flow.js, modo
   'options'), igual que Pares e impares:
     1. explicación: la carrera de llegada y la serie, con ← →;
     2. ejemplos de la vida real: el podio, la clasificación, la cola y
        el edificio;
     3. recordatorio: la serie entera y la regla;
     4. test: diez preguntas, una por pantalla, con su cierre.

   Este fichero dice qué pregunta sale: la fila de animales con la
   meta delante y un lugar señalado, la pregunta de quién está en un
   lugar, y los modos de texto (cifra ↔ palabra). Los dibujos están en
   screens.js, los datos en data.js y los textos en strings.<locale>.js.

   Dos decisiones que conviene no deshacer sin pensarlo:
   - Las opciones falsas son los LUGARES VECINOS (target±1), no números
     cualesquiera. El error real de un ordinal es contar desde el otro
     extremo o empezar por cero.
   - El recordatorio avisa de que no hay un "lugar cero": la meta no es
     el puesto número cero.

   Y una regla sobre las dos formas del ordinal (cifra y palabra):
   - La pregunta de LUGAR (positionToName) muestra las dos en cada
     opción: es el modo en que se pregunta "¿qué lugar ocupa?", y el
     niño necesita verlas juntas para aprender que son la misma cosa.
   - En los modos donde la cifra ES la respuesta (ordinalToDigit) o
     donde la palabra ES la respuesta (digitToOrdinal) no se añade la
     otra forma: se regalaría el ejercicio. Y en la pregunta de quién
     está en un lugar las opciones son animales: no hay ordinal que
     enseñar.
   ============================================================ */
(function () {
  'use strict';

  var t = App.i18n.t;
  var rint = App.utils.rint;
  var V = App.ordinalsVisuals;
  var abbrev = V.abbrev;

  /* La opción de un ordinal, en las DOS formas: la cifra y la palabra.
     La cifra se construye en runtime (abbrev) porque check.js (6.1) prohíbe
     por substring las formas abreviadas en todo lo que se sirve al
     navegador: en el fuente solo puede aparecer la función.
     El nombre accesible lleva las dos, en el mismo orden en que se ven,
     para que contenga el texto visible (WCAG 2.5.3). */
  function ordinalOption(n) {
    var figure = abbrev(n);
    var word = t('ord.' + n + 'Name');
    return {
      html: '<span class="opt-figure ' + ordinalByN(n).cls + '">' + figure + '</span>' +
            '<span class="opt-word">' + word + '</span>',
      aria: figure + ' ' + word
    };
  }

  /* Etiqueta de cada ejemplo de la vida real (la que va bajo el dibujo). */
  var REAL_LABEL = {
    podio: 'podiumLabel',
    clasificacion: 'classificationLabel',
    cola: 'queueLabel',
    edificio: 'buildingLabel'
  };

  /* La fila del test: n animales, la meta al frente y, si se pregunta el
     lugar, una flecha sobre el que se señala. */
  function buildQueue(itemsCount, target, showPointer) {
    var row = App.utils.shuffle(DATA.queueMembers.slice()).slice(0, itemsCount);
    var pointerRow = showPointer
      ? '<div class="queue-row queue-pointers" aria-hidden="true">' +
        '<span class="queue-start-spacer"></span>' +
        row.map(function (_, i) {
          return '<span class="queue-pointer">' + (i + 1 === target ? '⬇️' : '') + '</span>';
        }).join('') +
        '</div>'
      : '';
    var queue = '<div class="queue-row" aria-hidden="true">' +
      '<span class="queue-start queue-goal">' + t('queueGoal') + '</span>' +
      row.map(function (m) { return '<span class="queue-member">' + m + '</span>'; }).join('') +
      '</div>';
    return { row: row, html: pointerRow + queue };
  }

  /* Lugares vecinos de 'target' dentro de una fila de 'total': primero el
     anterior y el siguiente. */
  function nearbyPlaces(target, total) {
    var out = [];
    [target - 1, target + 1, target - 2, target + 2].forEach(function (p) {
      if (p >= 1 && p <= total && p !== target && out.indexOf(p) === -1) out.push(p);
    });
    return out;
  }

  /* Vecinos de un ordinal dentro de la serie que se enseña. Un vecino fuera
     de esa serie (13, 21…) no tiene palabra en el diccionario. */
  function neighbourOrdinals(n) {
    var list = DATA.presentedOrdinals;
    var i = list.indexOf(n);
    var out = [];
    if (i > 0) out.push(list[i - 1]);
    if (i >= 0 && i < list.length - 1) out.push(list[i + 1]);
    return out;
  }

  /* El ordinal que pregunta una entrada: en los modos de fila es el lugar
     ('target'), en los de texto y cifra es 'n'. Dos preguntas con el mismo
     ordinal preguntan lo mismo, aunque cambie el modo o el largo de la fila. */
  function entryValue(entry) {
    return entry.target || entry.n;
  }

  /* Todas las preguntas posibles de los modos del test. */
  function candidateEntries() {
    var out = [];
    DATA.modes.forEach(function (mode) {
      if (mode.pool) {
        mode.pool.forEach(function (n) { out.push({ mode: mode.mode, n: n }); });
      } else {
        for (var p = 1; p <= mode.items; p++) {
          out.push({ mode: mode.mode, items: mode.items, target: p });
        }
      }
    });
    return out;
  }

  /* Las preguntas del test: se barajan todas las posibles y se toman las
     primeras cuyo ordinal no haya salido ya. Así ninguna pregunta se
     repite, ni seguida ni en otra diapositiva del mismo test. */
  function buildEntries() {
    return App.utils.drawUnique(candidateEntries(), entryValue, DATA.perRound);
  }

  /* Pregunta de fila: "¿qué lugar ocupa el que señala la flecha?" o
     "¿quién está en el tercer lugar?". */
  function queueQuestion(entry) {
    var asking = entry.mode === 'positionToName';
    var q = buildQueue(entry.items, entry.target, asking);
    var places = nearbyPlaces(entry.target, entry.items).slice(0, 2);
    var placeWord = t('ord.' + entry.target + 'Name');
    var placeName = t('ord.' + entry.target + 'Place');
    var list;
    var prompt, explanation, visualAria;
    if (asking) {
      prompt = t('qPosition');
      var right = ordinalOption(entry.target);
      list = [{ html: right.html, aria: right.aria, correct: true }].concat(places.map(function (p) {
        var other = ordinalOption(p);
        return { html: other.html, aria: other.aria, correct: false };
      }));
      /* La explicación también dice las dos formas: es donde se refuerza
         la regla de la pregunta. */
      explanation = t('explainPosition', { ord: placeWord + ' (' + abbrev(entry.target) + ')' });
      visualAria = t('queueAria', { n: entry.items, pos: entry.target });
    } else {
      var member = q.row[entry.target - 1];
      prompt = t('qMember', { place: placeName });
      list = [{ html: '<span class="queue-member">' + member + '</span>', aria: member, correct: true }]
        .concat(places.map(function (p) {
          var other = q.row[p - 1];
          return { html: '<span class="queue-member">' + other + '</span>', aria: other, correct: false };
        }));
      explanation = t('explainMember', { place: placeName, animal: member });
      visualAria = t('queueAriaLabel', { n: entry.items });
    }
    return {
      prompt: prompt,
      visual: q.html,
      visualAria: visualAria,
      legend: t('queueHint'),
      hint: function (chosen) { return asking ? t('hintPosition', { elegida: chosen }) : t('hintMember', { elegida: chosen }); },
      explanation: explanation,
      options: App.utils.shuffle(list)
    };
  }

  /* "Tercero" → ¿qué número es? */
  function ordinalToDigitQuestion(entry) {
    var word = t('ord.' + entry.n + 'Name');
    var list = [{ html: String(entry.n), aria: String(entry.n), correct: true }]
      .concat(neighbourOrdinals(entry.n).map(function (p) {
        return { html: String(p), aria: String(p), correct: false };
      }));
    return {
      prompt: t('qOrdinalToDigit'),
      visual: '<span class="big-word ' + ordinalByN(entry.n).cls + '">' + word + '</span>',
      visualAria: word,
      legend: '',
      hint: function (chosen) { return t('hintOrdinalToDigit', { elegida: chosen }); },
      explanation: t('explainOrdinalToDigit', { ord: word, n: entry.n }),
      options: App.utils.shuffle(list)
    };
  }

  /* 3 → ¿qué ordinal es? */
  function digitToOrdinalQuestion(entry) {
    var word = t('ord.' + entry.n + 'Name');
    var list = [{ html: word, aria: word, correct: true }]
      .concat(neighbourOrdinals(entry.n).map(function (p) {
        var other = t('ord.' + p + 'Name');
        return { html: other, aria: other, correct: false };
      }));
    return {
      prompt: t('qDigitToOrdinal'),
      visual: '<span class="big-digit">' + abbrev(entry.n) + '</span>',
      visualAria: abbrev(entry.n),
      legend: '',
      hint: function (chosen) { return t('hintDigitToOrdinal', { elegida: chosen }); },
      explanation: t('explainDigitToOrdinal', { n: entry.n, ord: word }),
      options: App.utils.shuffle(list)
    };
  }

  function makeQuestion(entry) {
    if (entry.mode === 'positionToName' || entry.mode === 'nameToMember') return queueQuestion(entry);
    if (entry.mode === 'ordinalToDigit') return ordinalToDigitQuestion(entry);
    return digitToOrdinalQuestion(entry);
  }

  /* La explicación: la carrera de llegada y luego cada ordinal de la serie. */
  var INTRO = [{ visual: { kind: 'race' } }].concat(DATA.carousel.map(function (n) {
    return { visual: { kind: 'ordinal', n: n } };
  }));

  var REAL = DATA.real.map(function (r) { return { visual: r }; });

  App.activityFlow.setup({
    toolId: 'ordinals',
    test: 'options',
    socratic: true,
    /* Sin botón de repaso: la regla ya se lee en el recordatorio, antes del test. */
    review: 'none',
    testVisuals: true,
    testVisualClass: 'quiz-shown',
    introHeading: function () { return t('instruction'); },
    introCard: function () { return { title: t('introTitle'), text: t('introText') }; },
    intro: INTRO,
    /* La explicación no lleva título ni texto bajo cada diapositiva: la
       cifra y la palabra ya están en el dibujo. */
    introCopy: function () { return { title: null, text: null }; },
    visualHtml: function (spec) { return V.intro(spec); },
    real: REAL,
    /* El nombre del ejemplo va como título, encima del dibujo. */
    realTitle: function (i) { return t(REAL_LABEL[DATA.real[i].id]); },
    realText: function () { return null; },
    /* Desde los ejemplos, el botón abre el recordatorio: se llama «Recuerda». */
    realContinueKey: 'realContinue',
    realVisualHtml: function (spec) { return V.real(spec); },
    reminder: {
      title: function () { return t('reminderTitle'); },
      html: function () { return V.reminder(); },
      next: function () { return t('start'); }
    },
    /* The title is the hub («Los números»); this activity's own name goes to the subtitle. */
    subtitleName: function () { return t('title'); },
    buildRound: buildEntries,
    makeQuestion: makeQuestion
  });
})();
