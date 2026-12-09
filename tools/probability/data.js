/* ============================================================
   Calculia — Probabilidad — datos
   The explanation has seven slides, each with a drawing (`kind`):
     bag       a bag of balls: `counts` per colour; `mark` outlines the balls of
               one colour; `caption` is 'possible' or 'favorable' (the count is
               worked out in app.js)
     fraction  one fraction: `num` over `den`
     dice      a die of six faces; `face` is the one that counts
     scale     the line from 0 (impossible) to 1 (certain)
     compare   two fractions side by side: `list` of { color, num, den }
   The practice draws its bags from `colors` and `totals` (see app.js).
   The texts are in strings.<locale>.js (concept.<id>.title and .text).
   ============================================================ */
var DATA = {
  colors: ['red', 'blue', 'green'],
  totals: [4, 5, 6, 7, 8, 9, 10],

  concepts: [
    { id: 'chance', kind: 'bag', counts: { red: 3, blue: 1 } },
    { id: 'possible', kind: 'bag', counts: { red: 3, blue: 1 }, caption: 'possible' },
    { id: 'favorable', kind: 'bag', counts: { red: 3, blue: 1 }, mark: 'red', caption: 'favorable' },
    { id: 'fraction', kind: 'fraction', num: 3, den: 4 },
    { id: 'dice', kind: 'dice', face: 4 },
    { id: 'scale', kind: 'scale' },
    { id: 'compare', kind: 'compare', list: [{ color: 'red', num: 3, den: 4 }, { color: 'blue', num: 1, den: 4 }] }
  ]
};
