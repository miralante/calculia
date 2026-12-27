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
      /* The Socratic hint of the practice: one per way of telling two decimals apart (number-sort.js, methodOf). */
      socratic: {
        whole: 'Mira lo que va antes de la coma. ¿Cuál es más pequeño? Por ejemplo: 2,9 es más pequeño que 3,1.',
        tenths: 'Las dos tienen la misma parte entera. Mira las décimas: ¿cuál tiene menos? Por ejemplo: 3,4 es más pequeño que 3,7.',
        hundredths: 'Las dos tienen las mismas décimas. Mira las centésimas: ¿cuál es menor? Por ejemplo: 2,46 es más pequeño que 2,49.'
      }
    },

    level: {
      halves: { name: 'Decimales redondos', detail: '1,0 · 1,5 · 2,0 · 2,5…' },
      tenths: { name: 'Décimas', detail: '1,3 · 0,7 · 2,6…' },
      roundHundredths: { name: 'Centésimas redondas', detail: '1,25 · 0,75 · 2,05…' },
      all: { name: 'Todos los decimales', detail: 'Cualquier decimal con dos cifras.' }
    },

    concept: {
      6: { title: 'De menor a mayor', text: 'Primero va el más pequeño. Al final, el más grande.' },
      7: { title: 'De mayor a menor', text: 'Primero va el más grande. Al final, el más pequeño.' },
      8: { title: 'El signo <', text: 'El pico de < siempre apunta al número más pequeño.' },
      1: { title: 'La parte entera y la decimal', text: 'En 3,47, la parte entera es 3. Los decimales, 47, son 4 décimas y 7 centésimas.' },
      2: { title: 'La coma separa', text: 'La coma separa la parte entera de los decimales.\n2,5 está entre el 2 y el 3.' },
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
