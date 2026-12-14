/* ============================================================
   Calculia — Diagramas de Venn: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html. La explicación va primero; luego el juego.
   Frases cortas, una idea por frase (UNE 153101). Los datos que
   cambian van entre llaves: {a}, {b}, {name}, {s}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: 'Diagramas de Venn',
    btnMenu: 'Volver al inicio',
    instructionIntro: 'Toca las cosas y mira dónde van.',

    /* La explicación: una idea por diapositiva. */
    concept: {
      sets: {
        title: 'Diagrama de Ben',
        text: 'Un círculo son las frutas. El otro son las cosas rojas. La manzana está en los dos.'
      },
      union: {
        title: 'Unión',
        text: 'La unión son todas las cosas de los círculos. Toca esas cosas.'
      },
      inter: {
        title: 'Intersección',
        text: 'La intersección son las cosas de los dos círculos. Es la parte donde se cruzan. Toca esas cosas.'
      },
      outside: {
        title: 'Fuera de los círculos',
        text: 'Hay cosas que no están en ningún círculo. Toca esas cosas.'
      }
    },

    /* La leyenda de los dos círculos. */
    legend: 'Los círculos son: {a} y {b}.',

    /* Las etiquetas de los dos círculos, encima del dibujo: el nombre de la regla. */
    tag: {
      fruit: 'Fruta',
      animal: 'Animal',
      red: 'Rojo',
      yellow: 'Amarillo',
      flies: 'Voladores'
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
      kite: 'La cometa',
      fish: 'El pez',
      boat: 'El barco',
      bicycle: 'La bicicleta',
      tree: 'El árbol',
      rose: 'La rosa',
      mushroom: 'La seta',
      cloud: 'La nube',
      teddy: 'El osito',
      drum: 'El tambor',
      cake: 'La tarta',
      pizza: 'La pizza',
      carrot: 'La zanahoria',
      icecream: 'El helado',
      shoe: 'El zapato',
      umbrella: 'El paraguas',
      hat: 'El sombrero',
      clock: 'El reloj',
      lamp: 'La lámpara',
      book: 'El libro'
    },

    /* Las preguntas de la explicación: tocar las cosas de una zona. */
    grid: {
      found: 'Has encontrado {i} de {total}.',
      done: 'Las has encontrado todas.'
    },
    mode: {
      union: {
        start: 'Toca las cosas que están en algún círculo.',
        yes: 'Está en algún círculo. {s}',
        no: 'No está en ningún círculo. {s}'
      },
      inter: {
        start: 'Toca las cosas que están en los dos círculos.',
        yes: 'Está en los dos círculos. {s}',
        no: 'No está en los dos círculos. {s}'
      },
      outside: {
        start: 'Toca las cosas que no están en ningún círculo.',
        yes: 'Está fuera de los dos. {s}',
        no: 'No está fuera de los dos. {s}'
      }
    },

    /* El juego: las cuatro zonas del diagrama. {a} y {b} son las reglas (plural). */
    region: {
      a: 'Solo {a}',
      ab: 'En los dos',
      b: 'Solo {b}',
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
