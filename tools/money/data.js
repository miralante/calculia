/* ============================================================
   Calculia — Dinero (hub page): data.

   The three activities of the hub. `slug` is the folder of the activity; `name` and `detail`
   are keys in strings.<locale>.js. Each card opens its own page (tools/<slug>/); the hub
   shows no practice of its own.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'money-enough', picto: '🛍️', name: 'activity.llega.name', detail: 'activity.llega.detail' },
    { slug: 'money-change', picto: '💰', name: 'activity.cambio.name', detail: 'activity.cambio.detail' },
    { slug: 'money-prices', picto: '💶', name: 'activity.decimales.name', detail: 'activity.decimales.detail' }
  ]
};
