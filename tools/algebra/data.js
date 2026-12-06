/* ============================================================
   Calculia — Álgebra (hub page): data.

   The seven activities of the hub. `slug` is the folder of the activity; `name` and `detail`
   are keys in strings.<locale>.js. Each card opens its own page (tools/<slug>/); the hub
   shows no practice of its own.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'algebra-balance', picto: '⚖️', name: 'activity.balanza.name', detail: 'activity.balanza.detail' },
    { slug: 'algebra-letters', picto: '🔤', name: 'activity.letras.name', detail: 'activity.letras.detail' },
    { slug: 'algebra-graphs', picto: '📉', name: 'activity.graficas.name', detail: 'activity.graficas.detail' },
    { slug: 'algebra-two-scales', picto: '⚖️⚖️', name: 'activity.dosBalanzas.name', detail: 'activity.dosBalanzas.detail' },
    { slug: 'algebra-square', picto: '⬛', name: 'activity.cuadrado.name', detail: 'activity.cuadrado.detail' },
    { slug: 'algebra-tiles', picto: '🟦', name: 'activity.piezas.name', detail: 'activity.piezas.detail' },
    { slug: 'algebra-growth', picto: '📈', name: 'activity.crecer.name', detail: 'activity.crecer.detail' }
  ]
};
