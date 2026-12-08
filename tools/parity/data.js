/* ============================================================
   Calculia — Pares e impares (hub page): data.

   The three activities of the hub. `slug` is the folder of the activity; `name`
   and `detail` are keys in strings.<locale>.js. Each card opens its own page
   (tools/<slug>/); the hub shows no practice of its own.

   `picto` is the picture of the card. The two activities that group numbers
   draw the very tile of the game (the tile of the numbers, 9 and 10), so they
   add `tile` with the number of the tile and the card draws it with
   App.parity.tile(). The activity that explains the rule keeps its emoji.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'parity-learn', picto: '🧦🧦', name: 'group.conoce.name', detail: 'group.conoce.detail' },
    { slug: 'parity-group-basic', picto: '9️⃣', tile: 9, name: 'group.agrupaBasic.name', detail: 'group.agrupaBasic.detail' },
    { slug: 'parity-group-big', picto: '🔟', tile: 10, name: 'group.agrupaBig.name', detail: 'group.agrupaBig.detail' }
  ]
};
