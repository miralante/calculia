/* ============================================================
   Calculia — Ordenar fracciones: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   Las fracciones se escriben como 1/2, 3/4… El engine las
   compara en su valor, nunca por la forma de escribirlas.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Ordenar números',
    title: '🍰 Ordenar fracciones',
    instructionIntro: 'Pon las fracciones de menor a mayor.',
    transfer: 'Sirve para saber qué parte es más grande. Por ejemplo, en una pizza o una tarta.',

    ui: {
      realLabel: 'Las fracciones están en la vida real.',
    },

    /* Questions. {a}, {b}, {rel} are filled in by the engine. The
       comparison is the only question type of this activity. */
    q: {
      promptCompare: '¿Qué signo va entre las dos fracciones?',
      relLess: 'más pequeño que',
      relGreater: 'más grande que',
      relEqual: 'igual a',
      compareAria: 'Dos fracciones: {a} y {b}. ¿Qué signo va entre ellas?',
      explainCompare: '{a} es {rel} {b}.',
      hintCompare: '🤔 Mira qué fracción tiene una parte más grande del entero. Con el mismo denominador, gana la que tiene más partes.',
      /* The Socratic hint of the practice: one per way of telling two fractions apart (number-sort.js, methodOf). */
      socratic: {
        sameDen: 'Las dos tienen el mismo número de abajo. ¿Cuál tiene menos partes? Por ejemplo: 1/4 es más pequeño que 3/4, porque tiene menos partes.',
        sameNum: 'Las dos tienen el mismo número de arriba. ¿Cuál tiene las partes más grandes? Por ejemplo: 2/3 es mayor que 2/5.',
        parts: 'Las dos son distintas. Mira qué figura ocupa más. Por ejemplo: 3/4 es mayor que 1/2.'
      },
    },

    level: {
      halves: { name: 'Mitades y cuartos', detail: '1/2 · 1/4 · 3/4…' },
      thirds: { name: 'Tercios y sextos', detail: '1/3 · 2/6 · 5/6…' },
      eighths: { name: 'Octavos y quintos', detail: '1/8 · 2/5 · 7/10…' },
      all: { name: 'Todas las fracciones', detail: 'Cualquier fracción más pequeña que un entero.' }
    },

    concept: {
      5: { title: 'De menor a mayor', text: 'Ordenar es poner primero la fracción más pequeña. Al final va la más grande. En la fila, la menos pintada va primero.' },
      6: { title: 'De mayor a menor', text: 'De mayor a menor, pon primero la fracción más grande. Al final va la más pequeña. En la fila, la más pintada va primero.' },
      7: { title: 'El signo <', text: 'El signo < es como un pico.\nEl pico siempre apunta a la fracción más pequeña.\nEn 1/4 < 1/2, el pico apunta al 1/4.' },
      1: { title: 'El denominador', text: 'En 1/4, el 4 dice en cuántas partes se divide el entero. Cuantas más partes hay, más pequeña es cada una. Por ejemplo: 1/2 es mayor que 1/4.' },
      2: { title: 'Mismo numerador', text: 'Si tienen el mismo numerador, gana la que tiene partes más grandes. Por ejemplo: 2/3 es mayor que 2/5.' },
      3: { title: 'Mismo denominador', text: 'Si las dos tienen el mismo denominador, compara los numeradores.\n1/4 es más pequeño que 3/4, porque tiene menos partes.' },
      4: { title: 'Fracciones iguales', text: '1/2 y 2/4 son la misma cantidad.\nDos cuartos juntos forman una mitad.\nPor eso 1/2 = 2/4.' }
    },

    real: {
      pizza: 'Pizza: 1/3 de pizza es menos que 1/2 de pizza.',
      cake: 'Tarta: 3/4 de tarta es más que 1/2 de tarta.',
      hour: 'Tiempo: 1/4 de hora son 15 minutos; 1/2 hora son 30 minutos.',
      chocolate: 'Chocolate: 1/4 de barra es menos que 1/2 de barra.'
    }
  }, 'es');
})();
