/* ============================================================
   Calculia — Numbers (group page): data.

   The activities grouped under "Números". `slug` is the folder
   of the activity; `name` and `detail` are keys in
   strings.<locale>.js.

   Each activity is its own page (tools/<slug>/), listed here at the same level as the others.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'los-numeros', picto: '🔢', name: 'group.types.name', detail: 'group.types.detail' },
    { slug: 'count-numbers', picto: '🧮', name: 'group.contar.name', detail: 'group.contar.detail' },
    { slug: 'temperature', demo: true, picto: '🌡️', name: 'group.temperature.name', detail: 'group.temperature.detail' },
    { slug: 'numbers-units', demo: true, picto: '🧱', name: 'group.unidades.name', detail: 'group.unidades.detail' },
    { slug: 'ordinals', picto: '🥇', name: 'group.ordinals.name', detail: 'group.ordinals.detail' }
  ]
};
