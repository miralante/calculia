/* ============================================================
   Calculia — Venn diagrams: texts (EN)
   Language-specific file. Same keys as strings.es.js.
   Loaded from index.html. The explanation comes first, then the game.
   Short sentences, one idea per sentence (easy read). The data that
   change in the game go between braces: {a}, {b}, {name}, {s}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: 'Venn diagrams',
    btnMenu: 'Back to home',
    instructionIntro: 'Tap the things and see where they go.',

    /* The explanation: one idea per slide. */
    concept: {
      sets: {
        title: 'Venn diagram',
        text: 'One circle is for fruits. The other is for red things. The apple is in both.'
      },
      union: {
        title: 'Union',
        text: 'The union is all the things in the circles. Tap those things.'
      },
      inter: {
        title: 'Intersection',
        text: 'The intersection is the things in both circles. It is the part where the circles cross. Tap those things.'
      },
      outside: {
        title: 'Outside the circles',
        text: 'Some things are not in any circle. Tap those things.'
      }
    },

    /* The legend of the two circles. */
    legend: 'The circles are: {a} and {b}.',

    /* The labels of the two circles, above the drawing: the name of the rule. */
    tag: {
      fruit: 'Fruit',
      animal: 'Animal',
      red: 'Red',
      yellow: 'Yellow',
      flies: 'Flyers'
    },

    /* The rules of the circles (plural, for the legend). */
    rule: {
      fruit: 'fruits',
      animal: 'animals',
      red: 'red things',
      yellow: 'yellow things',
      flies: 'things that fly'
    },

    /* The sentence that says why a thing is or is not in each circle. */
    sentence: '{name} {ra} and {rb}.',
    pos: {
      fruit: 'is a fruit',
      animal: 'is an animal',
      red: 'is red',
      yellow: 'is yellow',
      flies: 'can fly'
    },
    neg: {
      fruit: 'is not a fruit',
      animal: 'is not an animal',
      red: 'is not red',
      yellow: 'is not yellow',
      flies: 'cannot fly'
    },

    /* The names of the things, with their article. */
    obj: {
      apple: 'The apple',
      strawberry: 'The strawberry',
      banana: 'The banana',
      lemon: 'The lemon',
      grapes: 'The grapes',
      dog: 'The dog',
      cat: 'The cat',
      frog: 'The frog',
      bird: 'The bird',
      butterfly: 'The butterfly',
      bee: 'The bee',
      chick: 'The chick',
      crab: 'The crab',
      ladybug: 'The ladybird',
      firetruck: 'The fire engine',
      balloon: 'The balloon',
      taxi: 'The taxi',
      sunflower: 'The sunflower',
      ball: 'The ball',
      chair: 'The chair',
      plane: 'The plane',
      kite: 'The kite',
      fish: 'The fish',
      boat: 'The boat',
      bicycle: 'The bicycle',
      tree: 'The tree',
      rose: 'The rose',
      mushroom: 'The mushroom',
      cloud: 'The cloud',
      teddy: 'The teddy bear',
      drum: 'The drum',
      cake: 'The cake',
      pizza: 'The pizza',
      carrot: 'The carrot',
      icecream: 'The ice cream',
      shoe: 'The shoe',
      umbrella: 'The umbrella',
      hat: 'The hat',
      clock: 'The clock',
      lamp: 'The lamp',
      book: 'The book'
    },

    /* The taps of the explanation: the things of one region. */
    grid: {
      found: 'Found: {i} of {total}.',
      done: 'You have found them all.'
    },
    mode: {
      union: {
        start: 'Tap the things that are in a circle.',
        yes: 'It is in a circle. {s}',
        no: 'It is in no circle. {s}'
      },
      inter: {
        start: 'Tap the things that are in both circles.',
        yes: 'It is in both circles. {s}',
        no: 'It is not in both circles. {s}'
      },
      outside: {
        start: 'Tap the things that are in no circle.',
        yes: 'It is outside both. {s}',
        no: 'It is not outside both. {s}'
      }
    },

    /* The game: the four regions of the diagram. {a} and {b} are the rules (plural). */
    region: {
      a: 'Only {a}',
      ab: 'In both',
      b: 'Only {b}',
      out: 'Outside both'
    },
    game: {
      instruction: 'Tap the place of each thing.',
      ask: 'Where does this thing go?',
      right: 'It goes in “{where}”. {s}',
      wrong: 'It does not go in “{where}”. {s}',
      done: 'All {total} things are in their place.',
      next: 'Another round →'
    }
  }, 'en');
})();
