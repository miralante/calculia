/* ============================================================
   Calculia — Contar en grupos (Restar y Cálculo Mental): data, no logic and no text.

   groups     the counting groups. `size` is how many things a group holds and `cls` its colour,
              always a token of the module and never the only sign: the name is written too.
   slides     the order of the explanation: the powers of ten first, then the two dozens. The
              person knows the ten before the hundred, and the hundred before the dozen.
   real       real situations, one per group: famous.<factKey> in strings.<locale>.js.
   scenes     the same situations as the context of a question: scene.<id>.
   rules      the worked examples of the reminder: count and multiply, and a dozen is not ten.
   perRound   questions of a test: ten, like every test (diseno.md §14).
   steps      the three steps of the menu. Every finished round of a step goes up one of its
              levels, so each level changes one thing only; the last step mixes all of them.

   The kinds of question (`mode`):
     groupToNumber, dozenToNumber   "4 decenas" -> 40
     numberToGroup, numberToDozen   40 -> "4 decenas"
     digitValue                     the coloured digit of a number -> what it is worth
   'unit' is explained but never asked in the first steps: "how many units are in 4" has its
   answer in the question. The dozens come last: a dozen is NOT ten, the mix-up worth practising.
   ============================================================ */
var DATA = {
  perRound: 10,

  groups: [
    { id: 'unit',      size: 1,    cls: 'grp-unit' },
    { id: 'ten',       size: 10,   cls: 'grp-ten' },
    { id: 'hundred',   size: 100,  cls: 'grp-hundred' },
    { id: 'thousand',  size: 1000, cls: 'grp-thousand' },
    { id: 'halfDozen', size: 6,    cls: 'grp-halfdozen' },
    { id: 'dozen',     size: 12,   cls: 'grp-dozen' }
  ],

  slides: ['unit', 'ten', 'hundred', 'thousand', 'halfDozen', 'dozen'],

  real: [
    { group: 'dozen',     factKey: 'huevos' },
    { group: 'halfDozen', factKey: 'medioHuevos' },
    { group: 'ten',       factKey: 'dedos' },
    { group: 'hundred',   factKey: 'siglo' },
    { group: 'thousand',  factKey: 'concierto' }
  ],

  scenes: [
    { id: 'huevos',    group: 'dozen' },
    { id: 'cajaMedia', group: 'halfDozen' },
    { id: 'manos',     group: 'ten' },
    { id: 'siglo',     group: 'hundred' },
    { id: 'gradas',    group: 'thousand' }
  ],

  rules: {
    multiply: [{ count: 3, group: 'ten' }, { count: 4, group: 'hundred' }, { count: 5, group: 'ten' }],
    dozen: [{ count: 2, group: 'dozen' }, { count: 3, group: 'halfDozen' }, { count: 2, group: 'ten' }]
  },

  steps: [
    {
      id: 'learn', icon: '📚', stars: 2,
      levels: [
        { id: 'learn1', mode: 'groupToNumber', pools: ['ten'], maxCount: 9 },
        { id: 'learn2', mode: 'numberToGroup', pools: ['ten'], maxCount: 9 },
        { id: 'learn3', mode: 'groupToNumber', pools: ['ten', 'hundred'], maxCount: 9 }
      ]
    },
    {
      id: 'apply', icon: '🧩', stars: 3,
      levels: [
        { id: 'apply1', mode: 'digitValue', positions: ['ten', 'hundred'] },
        { id: 'apply2', mode: 'digitValue', positions: ['ten', 'hundred', 'thousand'] },
        { id: 'apply3', mode: 'dozenToNumber', pools: ['halfDozen', 'dozen'], maxCount: 6 },
        { id: 'apply4', mode: 'numberToDozen', pools: ['halfDozen', 'dozen'], maxCount: 6 }
      ]
    },
    { id: 'test', icon: '🎲', stars: 2 }
  ]
};
