/* ============================================================
   Calculia — Números (grupo): textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔢 Los números',
    instruction: 'Elige qué quieres practicar',

    notaTablas: '🔢 Para contar, sumar y multiplicar, ve a {link}.',
    notaTablasLink: 'Tablas',
    demo: { badge: 'Demo' },
    group: {
      types: { name: 'Tipos de números', detail: 'Naturales, enteros, decimales y fracciones.' },
      contar: { name: 'Contar números', detail: 'De uno en uno, de dos en dos, de 5 en 5…' },
      temperature: { name: 'Sube y baja', detail: 'Números bajo cero: el ascensor y el termómetro del agua.' },
      unidades: { name: 'Unidades, decenas, centenas', detail: '¿Qué número es?' },
      ordinals: { name: 'Números ordinales', detail: 'Primero, segundo, tercero…' }
    }
  }, 'es');
})();
