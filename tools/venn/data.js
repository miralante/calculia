/* ============================================================
   Calculia — Diagramas de Ben — datos
   A Ben diagram (Venn) has two circles, A and B. Each circle is a rule:
   a number is inside the circle when it follows the rule. Here the rules
   are numbers: 'prime', 'odd', 'even' and 'mult3' (multiples of 3). The
   rules are tested in app.js; their words are in strings.<locale>.js.

   The explanation draws the circles with A = even numbers and B = multiples
   of 3, so the intersection is only 6 and 12 (fewer numbers in the middle),
   with the numbers 1 … universe placed in fixed spots (app.js, POSITIONS).
   Its slides are:
     sets     the diagram with the numbers in place (no taps)
     pick     the user taps the numbers of the region `mode`:
              'union' (in A, in B or in both), 'inter' (in both) or
              'outside' (in neither).

   Practice: the game draws one pair of rules from `pairs` and up to
   `perRound` numbers from 1 … max; the user says in which region each
   number goes (see app.js).
   ============================================================ */
var DATA = {
  universe: 12,

  /* The rules of the explanation: circle A and circle B. */
  sets: { a: 'even', b: 'mult3' },

  concepts: [
    { id: 'sets', kind: 'sets' },
    { id: 'union', kind: 'pick', mode: 'union' },
    { id: 'inter', kind: 'pick', mode: 'inter' },
    { id: 'outside', kind: 'pick', mode: 'outside' }
  ],

  /* The pairs of rules the game draws from. */
  pairs: [
    { a: 'prime', b: 'odd', max: 12 },
    { a: 'prime', b: 'even', max: 12 },
    { a: 'even', b: 'mult3', max: 12 },
    { a: 'odd', b: 'mult3', max: 12 }
  ],

  perRound: 8
};
