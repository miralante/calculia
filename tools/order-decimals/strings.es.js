/* ============================================================
   Calculia — Ordenar decimales: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Ordenar números',
    title: '🔹 Ordenar decimales',
    instructionIntro: 'Pon los decimales de menor a mayor.',
    transfer: 'Lo usas para comparar tiempos, precios y pesos con céntimos y décimas.',

    ui: {
      realLabel: 'Los decimales están en la vida real.',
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
      hintSmallest: 'Mira primero la parte entera, lo que va antes de la coma. Si es igual, compara las décimas, y después las centésimas.',
      hintSmallestNeg: 'Todos son negativos. El que está más lejos del cero es el más pequeño.',
      hintLargest: 'Mira primero la parte entera, lo que va antes de la coma. El que tiene la parte entera mayor es el más grande. Si empatan, compara las décimas.',
      hintLargestNeg: 'Todos son negativos. El que está más cerca del cero es el más grande.',
      hintOrder: 'Busca primero el número con la parte entera más pequeña. Si empatan, mira las décimas.',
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
      /* The Socratic hint of the practice: one per way of telling two decimals apart (number-sort.js, methodOf). */
      socratic: {
        whole: 'Mira primero lo que hay antes de la coma. ¿Cuál tiene la parte entera más pequeña? Por ejemplo, 2,9 es más pequeño que 3,1, porque 2 es menos que 3.',
        tenths: 'Las dos tienen la misma parte entera. Mira la primera cifra después de la coma, las décimas. ¿Cuál tiene menos décimas? Por ejemplo, 3,4 es más pequeño que 3,7.',
        hundredths: 'Las dos tienen la misma parte entera y las mismas décimas. Mira la segunda cifra después de la coma, las centésimas. ¿Cuál es más pequeña ahí? Por ejemplo, 2,46 es más pequeño que 2,49.'
      }
    },

    level: {
      halves: { name: 'Decimales redondos', detail: '1,0 · 1,5 · 2,0 · 2,5…' },
      tenths: { name: 'Décimas', detail: '1,3 · 0,7 · 2,6…' },
      roundHundredths: { name: 'Centésimas redondas', detail: '1,25 · 0,75 · 2,05…' },
      all: { name: 'Todos los decimales', detail: 'Cualquier decimal con dos cifras.' }
    },

    concept: {
      6: { title: 'De menor a mayor', text: 'Ordenar es poner primero el más pequeño.\nAl final va el más grande.\nEn la fila, lo que está a la izquierda es más pequeño.' },
      7: { title: 'De mayor a menor', text: 'De mayor a menor es poner primero el más grande.\nAl final va el más pequeño.\nEn la fila, lo que está a la derecha es más grande.' },
      8: { title: 'El signo <', text: 'El signo < es como un pico.\nEl pico siempre apunta al número más pequeño.\nEn 2,5 < 3,2, el pico apunta al 2,5.' },
      1: { title: 'La parte entera y la decimal', text: 'En 3,47, la parte entera es 3.\nEs lo que va antes de la coma.\nLa parte decimal es 47: 4 décimas y 7 centésimas.\nCada cifra decimal vale menos que la anterior.' },
      2: { title: 'La coma separa', text: 'La coma separa la parte entera de la parte decimal.\n2,5 está en medio, entre el 2 y el 3.' },
      3: { title: 'Primero la parte entera', text: 'Mira primero lo que hay antes de la coma.\n3,9 es más pequeño que 4,1, aunque tenga más décimas.' },
      4: { title: 'Si empatan, las décimas', text: 'Si la parte entera es igual, mira las décimas.\n3,4 es más pequeño que 3,7.' },
      5: { title: 'Si empatan, las centésimas', text: 'Si también empatan las décimas, mira las centésimas.\n2,46 es más pequeño que 2,49.' }
    },

    real: {
      race: 'Carrera: 9,85 segundos tarda menos que 9,92 segundos.',
      price: 'Precios: 1,25 € es menos que 1,5 €.',
      weight: 'Pesos: 2,75 kg pesa menos que 2,8 kg.',
      milk: 'Litros: 0,5 litros es menos que 0,75 litros.'
    }
  }, 'es');
})();
