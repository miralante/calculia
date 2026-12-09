/* ============================================================
   Calculia — Probabilidad: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html. Primero la explicación, luego el juego.
   Frases cortas, una idea por frase (UNE 153101). Los números que
   cambian van entre llaves: {n}, {total}, {color}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🎯 Probabilidad',
    btnMenu: 'Volver al inicio',

    /* La explicación: una idea por diapositiva. */
    concept: {
      chance: {
        title: '¿Qué es la probabilidad?',
        text: 'Dice cuánto puede pasar algo. Se escribe con una fracción.'
      },
      possible: {
        title: 'Casos posibles',
        text: 'Son todo lo que puede salir. Al sacar una bola, puede salir cualquiera de estas.'
      },
      favorable: {
        title: 'Casos favorables',
        text: 'Son lo que queremos que salga. Si queremos una bola roja, contamos solo las rojas.'
      },
      fraction: {
        title: 'La probabilidad es una fracción',
        text: 'Arriba van los casos favorables. Abajo van los casos posibles. Aquí: 3 de 4 bolas son rojas, así que la probabilidad es 3/4.'
      },
      scale: {
        title: 'Entre 0 y 1',
        text: '0 quiere decir imposible. 1 quiere decir seguro. Cuanto más cerca de 1, más probable es.'
      },
      compare: {
        title: '¿Cuál es más probable?',
        text: '3/4 es mayor que 1/4. Sacar una bola roja es más probable que sacar una bola azul.'
      }
    },

    /* Casos reales: un ejemplo de la vida diaria por diapositiva. */
    real: {
      dice: {
        title: 'Sacar un 4',
        text: 'Un dado tiene 6 caras. Si queremos un 4, hay 1 caso favorable. Por eso la probabilidad es 1/6.'
      },
      bag: {
        title: 'Sacar una bola azul',
        text: 'Hay 2 bolas rojas y 3 azules. Si sacamos una, la probabilidad de que sea azul es 3/5.'
      },
      coin: {
        title: 'Cara o cruz',
        text: 'Una moneda tiene 2 caras. Si queremos cara, hay 1 caso favorable de 2 posibles. Por eso la probabilidad es 1/2.'
      },
      week: {
        title: 'Un día de la semana',
        text: 'La semana tiene 7 días. Si elegimos uno al azar, 2 son de fin de semana. Por eso la probabilidad es 2/7.'
      }
    },

    /* Los textos de los dibujos. */
    visual: {
      possible: '{n} casos posibles',
      favorable: '{n} casos favorables',
      fraction: 'Arriba: casos favorables. Abajo: casos posibles.',
      die: 'Sacar un {face}: 1 caso favorable de {n} posibles.',
      dieAria: 'Dado de seis caras. La cara {face} es la que cuenta.',
      draw: 'Sacar una bola {color}'
    },

    /* La recta de 0 a 1. */
    scale: {
      zero: 'Imposible',
      zeroEx: 'Sacar un 7 con un dado.',
      low: 'Poco probable',
      lowEx: '2 bolas rojas de 10.',
      half: 'Igual de probable',
      halfEx: 'Salir cara al lanzar una moneda.',
      high: 'Muy probable',
      highEx: '8 partes verdes de 10 en una ruleta.',
      one: 'Seguro',
      oneEx: 'Un número del 1 al 6 con un dado.'
    },

    /* Las bolas de la bolsa: el nombre del color, en singular y en plural. */
    bag: {
      aria: 'Bolsa con bolas de colores',
      one: { red: 'roja', blue: 'azul', green: 'verde' },
      many: { red: 'rojas', blue: 'azules', green: 'verdes' }
    },

    /* El juego «Saca una bola». */
    practice: {
      pick: 'Mira la bolsa. Elige la probabilidad.',
      ask: '¿Qué probabilidad hay de sacar una bola {color}?',
      optionAria: 'Probabilidad {n} de {d}',
      hint: 'No. Cuenta las bolas del color que piden. Luego cuenta todas las bolas.',
      rightOne: 'Sí. Hay 1 bola {color} de {total}. La probabilidad es 1/{total}.',
      rightMany: 'Sí. Hay {n} bolas {color} de {total}. La probabilidad es {n}/{total}.',
      same: '{n}/{total} es lo mismo que {sn}/{st}.',
      other: 'Otra bolsa'
    }
  }, 'es');
})();
