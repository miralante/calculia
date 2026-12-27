/* ============================================================
   Calculia — Ordering numbers (positives): the data of its four pages (tools/order-positives-*).

   levels: from the simplest to any number. Each level says which
   numbers it draws (`pool`, see assets/js/number-sort.js) and which
   question types it asks (`types`). A level opens when the one before
   it has a round finished, so the practice goes up one step at a time.

   concepts: the explanation slides, one rule each. `visual` is either
   a row of chips ('chips') or a number line ('line').
   examples: everyday cases of the same comparison.
   Names and texts are in strings.<locale>.js.
   ============================================================ */
var ORDER_DATA = {
  perRound: 10,

  levels: [
    { id: 'simple', name: 'level.simple.name', detail: 'level.simple.detail',
      pool: { kind: 'single', sign: 1 },
      types: ['compare'] },
    { id: 'round', name: 'level.round.name', detail: 'level.round.detail',
      pool: { kind: 'round', sign: 1 },
      pools: [{ kind: 'single', sign: 1 }, { kind: 'round', sign: 1 }],
      types: ['compare'] },
    { id: 'lessRound', name: 'level.lessRound.name', detail: 'level.lessRound.detail',
      pool: { kind: 'lessRound', sign: 1 },
      pools: [{ kind: 'round', sign: 1 }, { kind: 'lessRound', sign: 1 }],
      types: ['compare'] },
    { id: 'all', name: 'level.all.name', detail: 'level.all.detail',
      pool: { kind: 'any', sign: 1 },
      pools: [{ kind: 'lessRound', sign: 1 }, { kind: 'any', sign: 1 }],
      types: ['compare'] }
  ],

  concepts: [
    { title: 'concept.5.title', text: 'concept.5.text',
      visual: { kind: 'line', from: 0, to: 10, step: 1, dec: 0, marks: [2, 5, 9] } },
    { title: 'concept.4.title', text: 'concept.4.text',
      visual: { kind: 'chips', dec: 0, values: [2, 5] } },
    { title: 'concept.1.title', text: 'concept.1.text',
      visual: { kind: 'chips', dec: 0, values: [9, 10, 100] } },
    { title: 'concept.2.title', text: 'concept.2.text',
      visual: { kind: 'chips', dec: 0, values: [213, 301] } },
    { title: 'concept.3.title', text: 'concept.3.text',
      visual: { kind: 'chips', dec: 0, values: [245, 263], muted: 1 } },
    { title: 'concept.6.title', text: 'concept.6.text',
      visual: { kind: 'chips', dec: 0, values: [100, 10, 9], greater: true } }
  ],

  examples: [
    { emoji: '🏷️', caption: 'real.price',
      visual: { kind: 'chips', dec: 0, values: [3, 12, 40], labels: ['3 €', '12 €', '40 €'] } },
    { emoji: '🏆', caption: 'real.score',
      visual: { kind: 'chips', dec: 0, values: [20, 15, 12], labels: ['20 puntos', '15 puntos', '12 puntos'], greater: true } },
    { emoji: '📚', caption: 'real.pages',
      visual: { kind: 'chips', dec: 0, values: [99, 150], labels: ['pág. 99', 'pág. 150'] } }
  ]
};
