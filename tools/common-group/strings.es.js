/* ============================================================
   Calculia — Divisores y múltiplos (grupo): textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '➗ Divisores y múltiplos',
    instruction: 'Elige qué quieres practicar',

    demo: { badge: 'Demo' },
    group: {
      factor: { name: 'Factorización', detail: 'Descompón un número en sus factores primos.' },
      multiples: { name: 'Múltiplos', detail: '¿Qué números salen al multiplicar?' },
      divisors: { name: 'Divisores', detail: '¿Qué números caben en otro sin resto?' },
      primes: { name: 'Primo o compuesto', detail: 'Descubre si un número es primo o compuesto.' },
      divisibility: { name: 'Divisibilidad', detail: 'Trucos para saber si se divide exacto.' },
      divisor: { name: 'Máximo común divisor', detail: 'El mayor número que divide a los dos.' },
      multiple: { name: 'Mínimo común múltiplo', detail: 'El primer número que aparece en las tablas de los dos.' }
    }
  }, 'es');
})();
