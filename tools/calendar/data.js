/* ============================================================
   Calculia — El Calendario (hub page): data.

   The four activities of the hub. `slug` is the folder of the activity; `name` and `detail`
   are keys in strings.<locale>.js. Each card opens its own page (tools/<slug>/); the hub
   shows no practice of its own.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'calendar-week', picto: '📅', name: 'activity.semana.name', detail: 'activity.semana.detail' },
    { slug: 'calendar-months', picto: '🗓️', name: 'activity.meses.name', detail: 'activity.meses.detail' },
    { slug: 'calendar-seasons', picto: '🌸', name: 'activity.estaciones.name', detail: 'activity.estaciones.detail' },
    { slug: 'calendar-units', picto: '⏳', name: 'activity.unidades.name', detail: 'activity.unidades.detail' }
  ]
};
