/* ============================================================
   Calculia — Datos y gráficos (hub page): data.

   The nine activities of the hub. `slug` is the folder of the activity; `name` and `detail`
   are keys in strings.<locale>.js. Each card opens its own page (tools/<slug>/); the hub
   shows no practice of its own.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'charts-pictogram', picto: '🖼️', name: 'activity.pictograma.name', detail: 'activity.pictograma.detail' },
    { slug: 'charts-bars', picto: '📊', name: 'activity.barras.name', detail: 'activity.barras.detail' },
    { slug: 'charts-tables', picto: '🧾', name: 'activity.tabla.name', detail: 'activity.tabla.detail' },
    { slug: 'charts-share', picto: '⚖️', name: 'activity.media.name', detail: 'activity.media.detail' },
    { slug: 'charts-chance', picto: '🎲', name: 'activity.probabilidad.name', detail: 'activity.probabilidad.detail' },
    { slug: 'charts-outfits', picto: '👕', name: 'activity.combinaciones.name', detail: 'activity.combinaciones.detail' },
    { slug: 'charts-spread', picto: '↔️', name: 'activity.reparto.name', detail: 'activity.reparto.detail' },
    { slug: 'charts-scatter', picto: '💫', name: 'activity.dosCosas.name', detail: 'activity.dosCosas.detail' },
    { slug: 'charts-after-draw', picto: '🔁', name: 'activity.despues.name', detail: 'activity.despues.detail' }
  ]
};
