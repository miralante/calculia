/* ============================================================
   Calculia — Números (grupo): textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔢 Los números',
    instruction: 'Elige qué quieres practicar',

    demo: { badge: 'Demo' },
    group: {
      types: { name: 'Tipos de números', detail: '¿Natural, entero, decimal o fracción?' },
      contar: { name: 'Contar números', detail: 'De uno en uno, de dos en dos, de 5 en 5…' },
      temperature: { name: 'Sube y baja', detail: 'Practica los números enteros: el ascensor y el termómetro del agua.' },
      unidades: { name: 'Unidades, decenas, centenas', detail: '¿Cuántas decenas y unidades tiene?' },
      ordinals: { name: 'Números ordinales', detail: 'Primero, segundo, tercero…' }
    }
  }, 'es');
})();
