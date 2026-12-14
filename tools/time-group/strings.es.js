/* ============================================================
   Calculia — Tiempo y reloj (grupo): textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '⏳ Tiempo y reloj',
    instruction: 'Elige qué quieres practicar',

    demo: { badge: 'Demo' },
    group: {
      units: { name: 'Unidades de tiempo', detail: 'Del siglo al segundo, con ejemplos de la vida real.' },
      clock: { name: 'El reloj', detail: '¿Qué hora es?' },
      moments: { name: 'Momentos del día', detail: 'Di si es de mañana, de tarde o de noche.' },
      elapsed: { name: '¿Cuánto tiempo pasa?', detail: 'Mira dos relojes y di cuánto tiempo pasa.' },
      convert: { name: 'Cambia de unidad', detail: 'Pasa horas a minutos, días a horas y más.' },
      durations: { name: '¿Cuánto tarda?', detail: '¿Cuánto dura cada cosa del día a día?' },
      timer: { name: 'Temporizador', detail: 'Mide 1 segundo, 1 minuto, 5 minutos… y avisa al acabar.' },
      compare: { name: '¿Cuál dura más?', detail: 'Compara tiempos escritos con unidades distintas.' },
      dates: { name: 'Leer fechas', detail: 'Lee 10/01/2025 y di el día, el mes y el año.' }
    }
  }, 'es');
})();
