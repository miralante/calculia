/* ============================================================
   Calculia — Ordering numbers (group page): data.

   The activities that are grouped under "Ordenar números".
   `slug` is the folder of the activity; `sub` (optional) is the
   sub-activity id of tools/<slug>/ (?sub=<id>); `name` and `detail`
   are keys in strings.<locale>.js.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'numbers', sub: 'comparar', picto: '< > =', name: 'group.comparar.name', detail: 'group.comparar.detail' },
    { slug: 'order-positives', picto: '🔢', name: 'group.positives.name', detail: 'group.positives.detail' },
    { slug: 'order-negatives', picto: '➖', name: 'group.negatives.name', detail: 'group.negatives.detail' },
    { slug: 'order-fractions', picto: '🍰', name: 'group.fractions.name', detail: 'group.fractions.detail' },
    { slug: 'order-decimals', picto: '🔹', name: 'group.decimals.name', detail: 'group.decimals.detail' }
  ]
};
