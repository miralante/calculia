/* ============================================================
   Calculia — Primo o compuesto: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html. Primero los compuestos, luego los primos.
   Frases cortas, una idea por frase (UNE 153101). Los números que
   cambian en las preguntas van entre llaves: {a}, {b}, {m}, {n}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Divisores y múltiplos',
    title: '🔎 Primo o compuesto',
    btnMenu: 'Volver al inicio',

    ui: {
      product: '{k} × {d} = {m}'
    },

    /* La explicación: una idea por diapositiva. Los compuestos van primero. */
    concept: {
      composite: {
        title: 'Número compuesto',
        text: 'Toca un número de filas. Si no sobra ningún punto, es compuesto. El 6 sale en 2 filas de 3.'
      },
      compositeMult: {
        title: 'Se puede escribir como multiplicación',
        text: '4, 6, 8 y 9 se pueden multiplicar. Por ejemplo, 6 = 2 × 3. Todos son compuestos.'
      },
      compositeOther: {
        title: 'Si sale de otra forma, es compuesto',
        text: 'Toca un número de filas. El 15 cabe en 3 filas de 5. Por eso es compuesto.'
      },
      compositeGrid: {
        title: 'Encuentra los compuestos',
        text: 'Toca los números compuestos del 1 al 20. El 1 y los primos no son compuestos.'
      },
      prime: {
        title: 'Número primo',
        text: 'Toca un número de filas. El 7 solo cabe en 1 fila de 7. Por eso es primo.'
      },
      one: {
        title: 'El 1 no es primo ni compuesto',
        text: 'El 1 es un solo punto. No es primo ni compuesto.'
      },
      primeGrid: {
        title: 'Encuentra los primos',
        text: 'Toca los números primos del 1 al 20. Los compuestos y el 1 no son primos.'
      }
    },

    /* Las filas que el alumno elige en la diapositiva. */
    rows: {
      ask: '¿En cuántas filas lo pones?',
      aria: 'Poner en {r} filas',
      exact: '{n} = {r} × {c}. Sale exacto.',
      left: { one: 'Con {r} filas sobra 1 punto. No sale exacto.', other: 'Con {r} filas sobran {left} puntos. No sale exacto.' }
    },

    /* Los números que el alumno toca en la cuadrícula del 1 al 20. */
    grid: {
      startComposite: 'Toca los números compuestos.',
      startPrime: 'Toca los números primos.',
      found: 'Encontrados: {i} de {total}.',
      yesComposite: 'Sí. {n} = {a} × {b}. Es compuesto.',
      yesPrime: 'Sí. {n} es primo: solo tiene dos formas de ponerse en filas.',
      noPrime: 'No. {n} es primo: solo tiene dos formas de ponerse en filas.',
      noComposite: 'No. {n} = {a} × {b}. Es compuesto.',
      noOne: 'No. El 1 no es primo ni compuesto.',
      done: '¡Muy bien! Los has encontrado todos.'
    },

    /* El test: diez preguntas, una por pantalla. Cada pregunta da cuatro números para elegir. */
    quiz: {
      askPrime: '¿Cuál de estos números es primo?',
      askComposite: '¿Cuál de estos números es compuesto?',
      hintPrime: 'Un primo solo se divide entre 1 y él mismo.',
      hintComposite: 'Un compuesto se divide también entre otro número, además de 1 y él mismo.',
      primeRight: '{n} solo se divide entre 1 y {n}. Por eso es primo.',
      compositeRight: '{n} = {a} × {b}. Se divide también entre {a}. Por eso es compuesto.',
      optionAria: 'Elegir {n}'
    }
  }, 'es');
})();
