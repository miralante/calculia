/* ============================================================
   Calculia — Probabilidad: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html. Primero la explicación, luego el juego.
   Frases muy cortas, una idea por frase (UNE 153101). Los números que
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
        text: 'Dice si algo puede pasar. Se escribe como una fracción.'
      },
      possible: {
        title: 'Casos posibles',
        text: 'Son todo lo que puede salir.'
      },
      favorable: {
        title: 'Casos favorables',
        text: 'Son lo que queremos que salga. Si queremos una bola roja, contamos solo las rojas.'
      },
      fraction: {
        title: 'Es una fracción',
        text: 'Arriba: casos favorables. Abajo: casos posibles. Aquí hay 3 bolas rojas de 4, así que 3/4.'
      },
      scale: {
        title: 'Entre 0 y 1',
        text: '0 es imposible. 1 es seguro. Cuanto más cerca de 1, más probable.'
      },
      compare: {
        title: '¿Cuál es más probable?',
        text: '3/4 es más que 1/4. Sacar roja es más probable que sacar azul.'
      }
    },

    /* Casos reales: un ejemplo de la vida diaria por diapositiva. */
    real: {
      dice: {
        title: 'Sacar un 4',
        text: 'Un dado tiene 6 caras. Queremos un 4: 1 caso de 6. Entonces, 1/6.'
      },
      coin: {
        title: 'Cara o cruz',
        text: 'Una moneda de 1 euro tiene 2 lados: cara y cruz. Queremos que salga cara: 1 de 2 lados. Entonces, 1/2.'
      },
      spinner: {
        title: 'Girar la ruleta de regalos',
        text: 'La ruleta tiene {total} regalos. Queremos un regalo concreto: 1 caso de {total}. Entonces, 1/{total}.'
      }
    },

    /* Los regalos de la ruleta. */
    prize: {
      book: 'Libro',
      ball: 'Pelota',
      paints: 'Pinturas',
      cookie: 'Galleta',
      puzzle: 'Puzle',
      balloon: 'Globo',
      sticker: 'Pegatina',
      medal: 'Medalla'
    },

    /* Los textos de los dibujos. */
    visual: {
      possible: '{n} casos posibles',
      favorable: '{n} casos favorables',
      die: 'Sacar un {face}: 1 de {n} caras.',
      dieAria: 'Dado de seis caras. La cara {face} es la que cuenta.',
      coinHeads: 'Cara',
      coinTails: 'Cruz',
      coinSymbol: '€',
      coinUnit: 'EURO',
      coin: 'Cara: 1 de 2 lados.',
      coinAria: 'Moneda de 1 euro con dos lados: cara y cruz. Queremos el lado de cara.',
      spinner: 'Cada regalo: 1 de {total} partes.',
      spinnerAria: 'Ruleta de {total} regalos. Cada regalo tiene una parte igual.',
      spin: 'Girar',
      spinAria: 'Girar la ruleta',
      spinResult: 'Te ha tocado: {prize}.',
      countAria: 'Número de regalos',
      countLess: 'Quitar un regalo',
      countMore: 'Añadir un regalo',
      count: '{n} regalos',
      draw: 'Sacar una bola {color}'
    },

    /* La recta de 0 a 1. */
    scale: {
      zero: 'Imposible',
      low: 'Poco probable',
      half: 'Igual de probable',
      high: 'Muy probable',
      one: 'Seguro'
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
      hint: 'Cuenta otra vez. Primero las bolas del color que piden, luego todas.',
      rightOne: 'Hay 1 bola {color} de {total}. La probabilidad es 1/{total}.',
      rightMany: 'Hay {n} bolas {color} de {total}. La probabilidad es {n}/{total}.',
      rightNone: 'No hay ninguna bola {color}. La probabilidad es 0/{total}: es imposible.',
      rightAll: 'Todas las bolas son {color}. La probabilidad es {total}/{total}: es seguro.',
      other: 'Otra bolsa'
    }
  }, 'es');
})();
