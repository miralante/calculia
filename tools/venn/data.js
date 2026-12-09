/* ============================================================
   Calculia — Diagramas de Ben — datos
   A Ben diagram has two circles, A and B. Each circle is a rule about
   everyday objects: an object is inside the circle when it follows the
   rule. Each object has a flag for every rule it follows (fruit, animal,
   red, yellow, flies). The flags are tested in app.js; the words are in
   strings.<locale>.js.

   The explanation draws the circles with A = fruits and B = red things.
   Its eight objects sit in fixed spots (app.js, SLOTS), two per region.
   Its slides are:
     sets     the diagram with the objects in place (no taps)
     pick     the user taps the objects of the region `mode`:
              'union' (in A, in B or in both), 'inter' (in both) or
              'outside' (in neither).

   Practice: the game draws one pair of rules from `pairs` and `perRegion`
   objects from each of its four regions (eight in all). The objects change
   from round to round, so the game does not repeat itself. The user says
   where each object goes (see app.js).
   ============================================================ */
var DATA = {
  /* The rules of the explanation: circle A and circle B. */
  sets: { a: 'fruit', b: 'red' },

  /* The objects of the explanation, two per region (see app.js, SLOTS). */
  example: {
    ab: ['apple', 'strawberry'],
    a: ['banana', 'grapes'],
    b: ['firetruck', 'balloon'],
    out: ['ball', 'frog']
  },

  concepts: [
    { id: 'sets', kind: 'sets' },
    { id: 'union', kind: 'pick', mode: 'union' },
    { id: 'inter', kind: 'pick', mode: 'inter' },
    { id: 'outside', kind: 'pick', mode: 'outside' }
  ],

  /* The pairs of rules the game draws from. */
  pairs: [
    { a: 'fruit', b: 'red' },
    { a: 'fruit', b: 'yellow' },
    { a: 'animal', b: 'flies' },
    { a: 'animal', b: 'red' },
    { a: 'animal', b: 'yellow' }
  ],

  /* Objects per region in each round of the game. */
  perRegion: 2,

  /* The objects. A flag is true when the object follows that rule. */
  objects: [
    { id: 'apple', emoji: '🍎', fruit: true, red: true },
    { id: 'strawberry', emoji: '🍓', fruit: true, red: true },
    { id: 'banana', emoji: '🍌', fruit: true, yellow: true },
    { id: 'lemon', emoji: '🍋', fruit: true, yellow: true },
    { id: 'grapes', emoji: '🍇', fruit: true },
    { id: 'dog', emoji: '🐶', animal: true },
    { id: 'cat', emoji: '🐱', animal: true },
    { id: 'frog', emoji: '🐸', animal: true },
    { id: 'bird', emoji: '🐦', animal: true, flies: true },
    { id: 'butterfly', emoji: '🦋', animal: true, flies: true },
    { id: 'bee', emoji: '🐝', animal: true, flies: true, yellow: true },
    { id: 'chick', emoji: '🐥', animal: true, yellow: true },
    { id: 'crab', emoji: '🦀', animal: true, red: true },
    { id: 'ladybug', emoji: '🐞', animal: true, red: true },
    { id: 'firetruck', emoji: '🚒', red: true },
    { id: 'balloon', emoji: '🎈', red: true },
    { id: 'taxi', emoji: '🚕', yellow: true },
    { id: 'sunflower', emoji: '🌻', yellow: true },
    { id: 'ball', emoji: '⚽' },
    { id: 'chair', emoji: '🪑' },
    { id: 'plane', emoji: '✈️', flies: true },
    { id: 'kite', emoji: '🪁', flies: true }
  ]
};
