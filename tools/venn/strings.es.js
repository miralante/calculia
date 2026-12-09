/* ============================================================
   Calculia — Diagramas de Ben: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html. La explicación va primero; luego el juego.
   Frases cortas, una idea por frase (UNE 153101). Los números que
   cambian van entre llaves: {a}, {b}, {n}, {s}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '⭕ Diagramas de Ben',
    btnMenu: 'Volver al inicio',
    instructionIntro: 'Toca los números y mira dónde van.',

    /* La explicación: una idea por diapositiva. */
    concept: {
      sets: {
        title: 'Diagrama de Ben',
        text: 'Cada círculo es un grupo. El círculo A son los números pares. El círculo B son los múltiplos de 3. El 6 está en los dos círculos. El 2 está solo en A: es par, pero no es múltiplo de 3. Este dibujo también se llama diagrama de Venn.'
      },
      union: {
        title: 'Unión: A ∪ B',
        text: 'La unión son los números que están en A, en B o en los dos. Toca los números de la unión.'
      },
      inter: {
        title: 'Intersección: A ∩ B',
        text: 'La intersección son los números que están en A y en B a la vez. Es la parte donde se cruzan los círculos. Toca los números de la intersección.'
      },
      outside: {
        title: 'Fuera de los círculos',
        text: 'Hay números que no están en ningún círculo. Toca los que están fuera de A y de B.'
      }
    },

    /* La leyenda de los dos círculos. */
    legend: 'A: {a}. B: {b}.',

    /* Las etiquetas de los dos círculos, encima del dibujo. */
    tag: {
      a: 'Conjunto A',
      b: 'Conjunto B'
    },

    /* Las reglas de los círculos (en plural, para la leyenda). */
    rule: {
      prime: 'números primos',
      odd: 'números impares',
      even: 'números pares',
      mult3: 'múltiplos de 3'
    },

    /* La frase que dice por qué un número está o no en cada círculo. */
    sentence: '{n} {ra} y {rb}.',
    pos: {
      prime: 'es primo',
      odd: 'es impar',
      even: 'es par',
      mult3: 'es múltiplo de 3'
    },
    neg: {
      prime: 'no es primo',
      odd: 'no es impar',
      even: 'no es par',
      mult3: 'no es múltiplo de 3'
    },

    /* Las preguntas de la explicación: tocar los números de una zona. */
    grid: {
      found: 'Encontrados: {i} de {total}.',
      done: '¡Muy bien! Los has encontrado todos.'
    },
    mode: {
      union: {
        start: 'Toca los números que están en A, en B o en los dos.',
        yes: 'Sí. {s} Por eso está en la unión.',
        no: 'No. {s} Por eso no está en la unión.'
      },
      inter: {
        start: 'Toca los números que están en A y en B a la vez.',
        yes: 'Sí. {s} Por eso está en la intersección.',
        no: 'No. {s} Por eso no está en la intersección.'
      },
      outside: {
        start: 'Toca los números que no están en ningún círculo.',
        yes: 'Sí. {s} Por eso está fuera de los dos círculos.',
        no: 'No. {s} Por eso no está fuera de los dos círculos.'
      }
    },

    /* El juego: las cuatro zonas del diagrama. */
    region: {
      a: 'Solo en A',
      ab: 'En A y B',
      b: 'Solo en B',
      out: 'Fuera de los dos'
    },
    game: {
      instruction: 'Toca el sitio donde va cada número.',
      ask: '¿Dónde va este número?',
      right: 'Sí. {s} Va en «{where}».',
      wrong: 'No. {s} Va en «{where}». Prueba otra vez.',
      done: '¡Muy bien! Los {total} números están en su sitio.',
      next: 'Otra ronda →'
    }
  }, 'es');
})();
