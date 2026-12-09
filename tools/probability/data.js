/* ============================================================
   Calculia — Probabilidad — datos
   The explanation has six slides, each with a drawing (`kind`):
     bag       a bag of balls: `counts` per colour; `mark` outlines the balls of
               one colour; `caption` is 'possible' or 'favorable' (the count is
               worked out in app.js)
     fraction  one fraction: `num` over `den`, under a bag of `counts` (its
               `mark` colour is outlined) when it has one
     dice      a die of six faces; `face` is the one that counts
     scale     the line from 0 (impossible) to 1 (certain)
     compare   two fractions side by side, each under the same bag of `counts`
               with its own colour outlined: `list` of { color, num, den }
   The real-life examples (`real`) each have their own drawing: a die (`face`
   is the one that counts), a coin (`face` is 'heads' or 'tails') and a prize wheel
   (`prizes`: the ids of its prizes, one equal part each; the user spins it). The practice draws its bags from `colors` and
   `totals` (see app.js). The texts are in strings.<locale>.js
   (concept.<id>.title and .text; real.<id>.title and .text).
   ============================================================ */
var DATA = {
  colors: ['red', 'blue', 'green'],
  totals: [4, 5, 6, 7, 8, 9, 10],

  concepts: [
    { id: 'chance', kind: 'bag', counts: { red: 3, blue: 1 } },
    { id: 'possible', kind: 'bag', counts: { red: 3, blue: 1 }, caption: 'possible' },
    { id: 'favorable', kind: 'bag', counts: { red: 3, blue: 1 }, mark: 'red', caption: 'favorable' },
    { id: 'fraction', kind: 'fraction', num: 3, den: 4, counts: { red: 3, blue: 1 }, mark: 'red' },
    { id: 'compare', kind: 'compare', counts: { red: 3, blue: 1 }, list: [{ color: 'red', num: 3, den: 4 }, { color: 'blue', num: 1, den: 4 }] },
    { id: 'scale', kind: 'scale' }
  ],

  real: [
    { id: 'dice', kind: 'dice', face: 4 },
    { id: 'coin', kind: 'coin', face: 'heads' },
    { id: 'spinner', kind: 'spinner', prizes: ['book', 'ball', 'paints', 'cookie'] }
  ]
};
