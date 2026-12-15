/* ============================================================
   Calculia — Múltiplos: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   Frases cortas, una idea por frase (UNE 153101). Los números que
   cambian en las preguntas van entre llaves: {a}, {b}, {m}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Divisores y múltiplos',
    title: '🧮 Múltiplos',
    btnMenu: 'Volver al inicio',

    ui: {
      division: '{T} ÷ {d} = {q}',
      remainder: 'sobra {r}',
      yes: 'Sí',
      no: 'No',
      visualAria: 'Dibujo o multiplicaciones que muestran los múltiplos.',
      multipleTag: 'múltiplo de {d}',
    },

    /* La explicación: una idea por diapositiva. Las líneas están en data.js. */
    intro: {
      1: { title: '¿Qué es un múltiplo?', text: 'Un múltiplo de 3 sale al multiplicar 3 por otro número. Por ejemplo, 3 × 2 = 6. Por eso 6 es múltiplo de 3.' },
      2: { title: 'Multiplica el 3 por 1, 2, 3, 4…', text: 'Cada línea es una multiplicación. El resultado marcado es un múltiplo de 3.' },
      3: { title: 'Multiplica el 5 por 1, 2, 3…', text: 'Cada línea es una multiplicación. El resultado marcado es un múltiplo de 5.' },
      4: { title: 'Ejemplo: multiplica el 2 por 1, 2, 3…', text: 'Cada línea es una multiplicación. El resultado marcado es un múltiplo de 2.' },
      5: { title: 'Ejemplo: multiplica el 3 por 1, 2, 3…', text: 'Cada línea es una multiplicación. El resultado marcado es un múltiplo de 3.' }
    },

    /* El test: diez preguntas, una por pantalla. Cada pregunta da cuatro números para elegir. */
    quiz: {
      ask: '¿Cuál de estos números es múltiplo de {d}?',
      hint: 'Multiplica {d} por 1, 2, 3… y mira cuál sale.',
      right: '{m} = {d} × {k}. Por eso {m} es múltiplo de {d}.',
      optionAria: 'Elegir {b}'
    }
  }, 'es');
})();
