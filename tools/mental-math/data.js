/* ============================================================
   Calculia — Restar y Cálculo Mental (hub page): data.

   The four activities of the hub. `slug` is the folder of the activity; `name` and `detail`
   are keys in strings.<locale>.js. Each card opens its own page (tools/<slug>/); the hub
   shows no practice of its own.
   ============================================================ */
var DATA = {
  activities: [
    { slug: 'mental-math-anchors', picto: '🖐️', name: 'activity.anchors.name', detail: 'activity.anchors.detail' },
    { slug: 'mental-math-subtract', picto: '➖', name: 'activity.restar.name', detail: 'activity.restar.detail' },
    { slug: 'mental-math-head', picto: '🧠', name: 'activity.cabeza.name', detail: 'activity.cabeza.detail' },
    { slug: 'mental-math-groups', picto: '🧱', name: 'activity.groups.name', detail: 'activity.groups.detail' }
  ]
};
