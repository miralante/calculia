/* ============================================================
   Calculia — Divisores: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   Frases cortas, una idea por frase (UNE 153101). Los números que
   cambian en las preguntas van entre llaves: {a}, {b}, {m}, {k}, {q}, {r}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Divisores y múltiplos',
    title: '➗ Divisores',
    btnMenu: 'Volver al inicio',

    ui: {
      visualAria: 'Dibujo o divisiones que muestran los divisores.',
      divide: '{n} ÷ {k} = {q}',
      divideRest: '{n} ÷ {k} = {q}, sobra {r}',
      exactTag: 'división entera',
      restTag: 'no es entera: sobra {r}',
    },

    /* La explicación: una idea por diapositiva. Las divisiones están en data.js. */
    intro: {
      1: { title: 'Un divisor divide exacto', text: '12 ÷ 3 = 4, no sobra nada. Por eso 3 es divisor de 12. En cambio 12 ÷ 5 sobra 2.' },
      2: { title: 'Divide el 12 entre 1, 2, 3…', text: 'Si la división sale exacta, es divisor. Si sobra, no lo es.' },
      3: { title: 'Ejemplo: divide el 6 entre 1, 2, 3…', text: 'Si la división sale exacta, es divisor. Si sobra, no lo es.' },
      4: { title: 'Ejemplo: divide el 8 entre 1, 2, 3…', text: 'Si la división sale exacta, es divisor. Si sobra, no lo es.' }
    },

    /* El test: diez preguntas, una por pantalla. Cada pregunta da un número y cuatro opciones. */
    quiz: {
      ask: 'Elige el número que divide exacto a {a}.',
      hint: 'Divide {a} entre cada número. El que sale exacto es divisor.',
      right: '{a} ÷ {b} = {q}. No sobra nada: {b} es divisor de {a}.',
      optionAria: 'Dividir {a} entre {b}'
    }
  }, 'es');
})();
