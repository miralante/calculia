/* ============================================================
   Calculia — Ordenar negativos: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Ordenar números',
    title: '➖ Ordenar negativos',
    instructionIntro: 'Pon los números negativos de menor a mayor.',
    transfer: 'Lo usas para leer un termómetro o los pisos de un parking.',

    ui: {
      realLabel: 'Los números negativos están en la vida real.',
    },

    /* Questions. {a}, {b}, {v}, {list}, {row} are filled in by the engine. */
    q: {
      promptSmallest: '¿Cuál es el número más pequeño?',
      promptLargest: '¿Cuál es el número más grande?',
      promptOrder: '¿Qué fila va de menor a mayor?',
      promptBetween: '¿Cuál de estos números va entre {a} y {b}?',
      promptMissing: '¿Qué número falta en la fila?',
      promptCompare: '¿Qué signo va entre los dos números?',
      relLess: 'más pequeño que',
      relGreater: 'más grande que',
      relEqual: 'igual a',
      compareAria: 'Dos números: {a} y {b}. ¿Qué signo va entre ellos?',
      explainCompare: '{a} es {rel} {b}.',
      hintCompare: '🤔 Mira cuál de los dos está más a la derecha en la recta de números. Con negativos, el que está más cerca del cero es el mayor.',
      rowAria: 'Fila de números: {row}. Falta el número del hueco.',
      hintSmallest: 'Mira cuántas cifras tiene cada número. El que tiene menos cifras suele ser el más pequeño.',
      hintSmallestNeg: 'Todos son negativos. El que está más lejos del cero es el más pequeño.',
      hintLargest: 'Mira cuántas cifras tiene cada número. El que tiene más cifras suele ser el más grande.',
      hintLargestNeg: 'Todos son negativos. El que está más cerca del cero es el más grande.',
      hintOrder: 'Busca primero el número más pequeño de la lista. ¿Qué fila lo pone al principio?',
      hintOrderNeg: 'Todos son negativos. El que está más lejos del cero va primero.',
      hintBetween: 'Busca el número que es más grande que {a} y más pequeño que {b}.',
      hintMissing: 'Mira el número de la izquierda y el de la derecha del hueco. ¿Cuál cabe entre los dos?',
      explainSmallest: '{v} es el más pequeño.',
      explainSmallestNeg: '{v} es el más pequeño: está más lejos del cero.',
      explainLargest: '{v} es el más grande.',
      explainLargestNeg: '{v} es el más grande: está más cerca del cero.',
      explainOrder: 'De menor a mayor: {list}.',
      explainBetween: '{v} está entre {a} y {b}.',
      explainMissing: 'Va {v}. La fila, de menor a mayor: {list}.',
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). Here "far from zero" is the rule. */
      socratic: {
        digits: 'Mira cuántas cifras tiene cada número. ¿Cuál está más lejos del cero? Por ejemplo, −100 tiene más cifras que −20, y está más lejos del cero, así que es más pequeño.',
        first: 'Los dos tienen las mismas cifras. Mira la primera. ¿Cuál está más lejos del cero? Por ejemplo, en −30 y −20, el 3 es más grande que el 2, así que −30 es más pequeño.',
        next: 'Los dos empiezan igual. Mira la siguiente cifra, de izquierda a derecha, la primera en la que cambian. ¿Cuál está más lejos del cero? Por ejemplo, en −25 y −21, el 5 es más grande que el 1, así que −25 es más pequeño.'
      }
    },

    level: {
      simple: { name: 'Negativos sencillos', detail: 'Del −1 al −9.' },
      round: { name: 'Negativos redondos', detail: '−10, −30, −200, −500…' },
      lessRound: { name: 'Negativos menos redondos', detail: '−110, −120, −220, −1100…' },
      all: { name: 'Todos los negativos', detail: 'Cualquier número negativo.' }
    },

    concept: {
      1: { title: 'Bajo cero', text: 'Los números negativos están a la izquierda del cero.\nSon más pequeños que cero.' },
      2: { title: 'Más lejos, más pequeño', text: 'Entre negativos, el que está más lejos del cero es el más pequeño.\n−9 es más pequeño que −2.' },
      3: { title: 'Más cifras, más lejos', text: 'Si un negativo tiene más cifras, está más lejos del cero.\nPor eso −100 es más pequeño que −20.' },
      4: { title: 'El signo <', text: 'El signo < es como un pico.\nEl pico siempre apunta al número más pequeño.\nEn −30 < −5, el pico apunta al −30.' },
      5: { title: 'El cero separa', text: 'Cualquier negativo es más pequeño que cero.\nCero es más pequeño que cualquier número positivo.' },
      6: { title: 'De menor a mayor', text: 'Ordenar es poner primero el más pequeño.\nEntre negativos, el más pequeño está más lejos del cero.\nAl final va el que está más cerca del cero.' },
      7: { title: 'De mayor a menor', text: 'De mayor a menor es poner primero el más grande.\nEntre negativos, el más grande está más cerca del cero.\nAl final va el que está más lejos del cero.' }
    },

    real: {
      thermometer: 'Termómetro: −10 °C marca menos temperatura que −2 °C.',
      parking: 'Parking: el sótano −3 tiene menos altura que el −1.'
    }
  }, 'es');
})();
