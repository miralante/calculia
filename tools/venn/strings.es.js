/* ============================================================
   Calculia — Diagramas de Ben: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html. La explicación va primero; luego el juego.
   Frases cortas, una idea por frase (UNE 153101). Los datos que
   cambian van entre llaves: {a}, {b}, {name}, {s}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '⭕ Diagramas de Ben',
    btnMenu: 'Volver al inicio',
    instructionIntro: 'Toca las cosas y mira dónde van.',

    /* La explicación: una idea por diapositiva. */
    concept: {
      sets: {
        title: 'Diagrama de Ben',
        text: 'El círculo A son las frutas. El círculo B son las cosas rojas. La manzana está en los dos.'
      },
      union: {
        title: 'Unión: A ∪ B',
        text: 'La unión son las cosas de A, de B o de los dos. Toca esas cosas.'
      },
      inter: {
        title: 'Intersección: A ∩ B',
        text: 'La intersección son las cosas de A y de B. Es la parte donde se cruzan los círculos. Toca esas cosas.'
      },
      outside: {
        title: 'Fuera de los círculos',
        text: 'Hay cosas que no están en ningún círculo. Toca esas cosas.'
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
      fruit: 'frutas',
      animal: 'animales',
      red: 'cosas rojas',
      yellow: 'cosas amarillas',
      flies: 'cosas que vuelan'
    },

    /* La frase que dice por qué una cosa está o no en cada círculo. */
    sentence: '{name} {ra} y {rb}.',
    pos: {
      fruit: 'es una fruta',
      animal: 'es un animal',
      red: 'tiene color rojo',
      yellow: 'tiene color amarillo',
      flies: 'puede volar'
    },
    neg: {
      fruit: 'no es una fruta',
      animal: 'no es un animal',
      red: 'no tiene color rojo',
      yellow: 'no tiene color amarillo',
      flies: 'no puede volar'
    },

    /* Los nombres de las cosas, con su artículo. */
    obj: {
      apple: 'La manzana',
      strawberry: 'La fresa',
      banana: 'El plátano',
      lemon: 'El limón',
      grapes: 'La uva',
      dog: 'El perro',
      cat: 'El gato',
      frog: 'La rana',
      bird: 'El pájaro',
      butterfly: 'La mariposa',
      bee: 'La abeja',
      chick: 'El pollito',
      crab: 'El cangrejo',
      ladybug: 'La mariquita',
      firetruck: 'El camión',
      balloon: 'El globo',
      taxi: 'El taxi',
      sunflower: 'El girasol',
      ball: 'La pelota',
      chair: 'La silla',
      plane: 'El avión',
      kite: 'La cometa'
    },

    /* Las preguntas de la explicación: tocar las cosas de una zona. */
    grid: {
      found: 'Has encontrado {i} de {total}.',
      done: 'Las has encontrado todas.'
    },
    mode: {
      union: {
        start: 'Toca las cosas que están en A o en B.',
        yes: 'Está en la unión. {s}',
        no: 'No está en la unión. {s}'
      },
      inter: {
        start: 'Toca las cosas que están en A y en B.',
        yes: 'Está en la intersección. {s}',
        no: 'No está en la intersección. {s}'
      },
      outside: {
        start: 'Toca las cosas que no están en ningún círculo.',
        yes: 'Está fuera de los dos. {s}',
        no: 'No está fuera de los dos. {s}'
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
      instruction: 'Toca el sitio de cada cosa.',
      ask: '¿Dónde va esta cosa?',
      right: 'Va en «{where}». {s}',
      wrong: 'No va en «{where}». {s}',
      done: 'Las {total} cosas están en su sitio.',
      next: 'Otra ronda →'
    }
  }, 'es');
})();
