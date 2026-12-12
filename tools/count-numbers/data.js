/* ============================================================
   Calculia — Contar números — datos
   Formato:
   - DATA.activities[id]: picto, tipo, step, min, max y levels[]. Cada
     nivel: { id, dir }. Cada juego tiene un único nivel con dir 'both':
     sube y baja dentro de la misma ronda (cada pregunta sube o baja al
     azar, y el contador tiene los dos botones). Los valores 'up' y 'down'
     siguen valiendo si un juego quiere un solo sentido.
     Object.keys(DATA.activities) fija el orden del menú.
   - El `tipo` elige el generador de preguntas de app.js:
       'secuencia' — una serie de cuatro números y el que falta.
       'salto9'    — la misma serie, pero el número que falta está justo
                     después de una cifra que llega a 9 (9 → 10, 99 → 100).
       'decimal'   — la misma serie, contada de décima en décima (places 1)
                     o de centésima en centésima (places 2). Aquí los valores
                     son la unidad más pequeña: con places 1, 1 es 0,1 y 20
                     es 2,0; con places 2, 1 es 0,01. Cada ronda tiene una
                     pregunta que cruza de ,9 a la unidad y otra que cruza de
                     la unidad a ,1 (ver app.js).
   - `step` es el salto; `min` y `max` el primer y el último número con los
     que puede empezar una serie hacia delante. Hacia atrás la serie sale
     de max + 4 · step para que los cinco números entren en el rango.
   Ningún resultado está guardado: la serie, el número que falta y las
   opciones los calcula app.js con estos números, así que el dibujo y la
   respuesta no pueden decir cosas distintas.
   Los textos NO están aquí: viven en strings.<locale>.js.
   ============================================================ */
var DATA = {
  perRound: 10,

  activities: {
    /* De uno en uno: el salto más pequeño. */
    uno: {
      picto: '1️⃣', tipo: 'secuencia', step: 1, min: 1, max: 20, line: true,
      levels: [{ id: 'uno1', dir: 'both' }]
    },

    /* De dos en dos: los números pares. */
    dos: {
      picto: '2️⃣', tipo: 'secuencia', step: 2, min: 2, max: 20, line: true,
      levels: [{ id: 'dos1', dir: 'both' }]
    },

    /* De tres en tres: los múltiplos de 3. */
    tres: {
      picto: '3️⃣', tipo: 'secuencia', step: 3, min: 3, max: 30, line: true,
      levels: [{ id: 'tres1', dir: 'both' }]
    },

    /* De cinco en cinco: los números que acaban en 0 o en 5. */
    cinco: {
      picto: '5️⃣', tipo: 'secuencia', step: 5, min: 5, max: 50, line: true,
      levels: [{ id: 'cinco1', dir: 'both' }]
    },

    /* De cinco en cinco con marcos: cada salto es un marco de cinco puntos. */
    marcos5: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><rect x="2" y="11" width="36" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><g fill="currentColor"><circle cx="8" cy="20" r="2.6"/><circle cx="14.5" cy="20" r="2.6"/><circle cx="20" cy="20" r="2.6"/><circle cx="25.5" cy="20" r="2.6"/><circle cx="32" cy="20" r="2.6"/></g></svg>',
      tipo: 'secuencia', step: 5, min: 5, max: 50, frame: 5, line: true,
      levels: [{ id: 'marcos51', dir: 'both' }]
    },

    /* De diez en diez: cambia la cifra de las decenas. */
    diez: {
      picto: '🔟', tipo: 'secuencia', step: 10, min: 10, max: 100,
      levels: [{ id: 'diez1', dir: 'both' }]
    },

    /* De cien en cien: cambia la cifra de las centenas. */
    cien: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><rect x="2" y="7" width="36" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="20" y="26" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">100</text></svg>', tipo: 'secuencia', step: 100, min: 100, max: 1000,
      levels: [{ id: 'cien1', dir: 'both' }]
    },

    /* De mil en mil: cambia la cifra de los miles. */
    mil: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 0h3.2v3.2h-3.2zM4 0h3.2v3.2h-3.2zM8 0h3.2v3.2h-3.2zM12 0h3.2v3.2h-3.2zM16 0h3.2v3.2h-3.2zM20 0h3.2v3.2h-3.2zM24 0h3.2v3.2h-3.2zM28 0h3.2v3.2h-3.2zM32 0h3.2v3.2h-3.2zM36 0h3.2v3.2h-3.2zM0 4h3.2v3.2h-3.2zM4 4h3.2v3.2h-3.2zM8 4h3.2v3.2h-3.2zM12 4h3.2v3.2h-3.2zM16 4h3.2v3.2h-3.2zM20 4h3.2v3.2h-3.2zM24 4h3.2v3.2h-3.2zM28 4h3.2v3.2h-3.2zM32 4h3.2v3.2h-3.2zM36 4h3.2v3.2h-3.2zM0 8h3.2v3.2h-3.2zM4 8h3.2v3.2h-3.2zM8 8h3.2v3.2h-3.2zM12 8h3.2v3.2h-3.2zM16 8h3.2v3.2h-3.2zM20 8h3.2v3.2h-3.2zM24 8h3.2v3.2h-3.2zM28 8h3.2v3.2h-3.2zM32 8h3.2v3.2h-3.2zM36 8h3.2v3.2h-3.2zM0 12h3.2v3.2h-3.2zM4 12h3.2v3.2h-3.2zM8 12h3.2v3.2h-3.2zM12 12h3.2v3.2h-3.2zM16 12h3.2v3.2h-3.2zM20 12h3.2v3.2h-3.2zM24 12h3.2v3.2h-3.2zM28 12h3.2v3.2h-3.2zM32 12h3.2v3.2h-3.2zM36 12h3.2v3.2h-3.2zM0 16h3.2v3.2h-3.2zM4 16h3.2v3.2h-3.2zM8 16h3.2v3.2h-3.2zM12 16h3.2v3.2h-3.2zM16 16h3.2v3.2h-3.2zM20 16h3.2v3.2h-3.2zM24 16h3.2v3.2h-3.2zM28 16h3.2v3.2h-3.2zM32 16h3.2v3.2h-3.2zM36 16h3.2v3.2h-3.2zM0 20h3.2v3.2h-3.2zM4 20h3.2v3.2h-3.2zM8 20h3.2v3.2h-3.2zM12 20h3.2v3.2h-3.2zM16 20h3.2v3.2h-3.2zM20 20h3.2v3.2h-3.2zM24 20h3.2v3.2h-3.2zM28 20h3.2v3.2h-3.2zM32 20h3.2v3.2h-3.2zM36 20h3.2v3.2h-3.2zM0 24h3.2v3.2h-3.2zM4 24h3.2v3.2h-3.2zM8 24h3.2v3.2h-3.2zM12 24h3.2v3.2h-3.2zM16 24h3.2v3.2h-3.2zM20 24h3.2v3.2h-3.2zM24 24h3.2v3.2h-3.2zM28 24h3.2v3.2h-3.2zM32 24h3.2v3.2h-3.2zM36 24h3.2v3.2h-3.2zM0 28h3.2v3.2h-3.2zM4 28h3.2v3.2h-3.2zM8 28h3.2v3.2h-3.2zM12 28h3.2v3.2h-3.2zM16 28h3.2v3.2h-3.2zM20 28h3.2v3.2h-3.2zM24 28h3.2v3.2h-3.2zM28 28h3.2v3.2h-3.2zM32 28h3.2v3.2h-3.2zM36 28h3.2v3.2h-3.2zM0 32h3.2v3.2h-3.2zM4 32h3.2v3.2h-3.2zM8 32h3.2v3.2h-3.2zM12 32h3.2v3.2h-3.2zM16 32h3.2v3.2h-3.2zM20 32h3.2v3.2h-3.2zM24 32h3.2v3.2h-3.2zM28 32h3.2v3.2h-3.2zM32 32h3.2v3.2h-3.2zM36 32h3.2v3.2h-3.2zM0 36h3.2v3.2h-3.2zM4 36h3.2v3.2h-3.2zM8 36h3.2v3.2h-3.2zM12 36h3.2v3.2h-3.2zM16 36h3.2v3.2h-3.2zM20 36h3.2v3.2h-3.2zM24 36h3.2v3.2h-3.2zM28 36h3.2v3.2h-3.2zM32 36h3.2v3.2h-3.2zM36 36h3.2v3.2h-3.2z"/></svg>', tipo: 'secuencia', step: 1000, min: 1000, max: 10000,
      levels: [{ id: 'mil1', dir: 'both' }]
    },

    /* Contar millones: el salto es un millón entero. */
    millones: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 0h3.2v3.2h-3.2zM4 0h3.2v3.2h-3.2zM8 0h3.2v3.2h-3.2zM12 0h3.2v3.2h-3.2zM16 0h3.2v3.2h-3.2zM20 0h3.2v3.2h-3.2zM24 0h3.2v3.2h-3.2zM28 0h3.2v3.2h-3.2zM32 0h3.2v3.2h-3.2zM36 0h3.2v3.2h-3.2zM0 4h3.2v3.2h-3.2zM4 4h3.2v3.2h-3.2zM8 4h3.2v3.2h-3.2zM12 4h3.2v3.2h-3.2zM16 4h3.2v3.2h-3.2zM20 4h3.2v3.2h-3.2zM24 4h3.2v3.2h-3.2zM28 4h3.2v3.2h-3.2zM32 4h3.2v3.2h-3.2zM36 4h3.2v3.2h-3.2zM0 8h3.2v3.2h-3.2zM4 8h3.2v3.2h-3.2zM8 8h3.2v3.2h-3.2zM12 8h3.2v3.2h-3.2zM16 8h3.2v3.2h-3.2zM20 8h3.2v3.2h-3.2zM24 8h3.2v3.2h-3.2zM28 8h3.2v3.2h-3.2zM32 8h3.2v3.2h-3.2zM36 8h3.2v3.2h-3.2zM0 12h3.2v3.2h-3.2zM4 12h3.2v3.2h-3.2zM8 12h3.2v3.2h-3.2zM12 12h3.2v3.2h-3.2zM16 12h3.2v3.2h-3.2zM20 12h3.2v3.2h-3.2zM24 12h3.2v3.2h-3.2zM28 12h3.2v3.2h-3.2zM32 12h3.2v3.2h-3.2zM36 12h3.2v3.2h-3.2zM0 16h3.2v3.2h-3.2zM4 16h3.2v3.2h-3.2zM8 16h3.2v3.2h-3.2zM12 16h3.2v3.2h-3.2zM16 16h3.2v3.2h-3.2zM20 16h3.2v3.2h-3.2zM24 16h3.2v3.2h-3.2zM28 16h3.2v3.2h-3.2zM32 16h3.2v3.2h-3.2zM36 16h3.2v3.2h-3.2zM0 20h3.2v3.2h-3.2zM4 20h3.2v3.2h-3.2zM8 20h3.2v3.2h-3.2zM12 20h3.2v3.2h-3.2zM16 20h3.2v3.2h-3.2zM20 20h3.2v3.2h-3.2zM24 20h3.2v3.2h-3.2zM28 20h3.2v3.2h-3.2zM32 20h3.2v3.2h-3.2zM36 20h3.2v3.2h-3.2zM0 24h3.2v3.2h-3.2zM4 24h3.2v3.2h-3.2zM8 24h3.2v3.2h-3.2zM12 24h3.2v3.2h-3.2zM16 24h3.2v3.2h-3.2zM20 24h3.2v3.2h-3.2zM24 24h3.2v3.2h-3.2zM28 24h3.2v3.2h-3.2zM32 24h3.2v3.2h-3.2zM36 24h3.2v3.2h-3.2zM0 28h3.2v3.2h-3.2zM4 28h3.2v3.2h-3.2zM8 28h3.2v3.2h-3.2zM12 28h3.2v3.2h-3.2zM16 28h3.2v3.2h-3.2zM20 28h3.2v3.2h-3.2zM24 28h3.2v3.2h-3.2zM28 28h3.2v3.2h-3.2zM32 28h3.2v3.2h-3.2zM36 28h3.2v3.2h-3.2zM0 32h3.2v3.2h-3.2zM4 32h3.2v3.2h-3.2zM8 32h3.2v3.2h-3.2zM12 32h3.2v3.2h-3.2zM16 32h3.2v3.2h-3.2zM20 32h3.2v3.2h-3.2zM24 32h3.2v3.2h-3.2zM28 32h3.2v3.2h-3.2zM32 32h3.2v3.2h-3.2zM36 32h3.2v3.2h-3.2zM0 36h3.2v3.2h-3.2zM4 36h3.2v3.2h-3.2zM8 36h3.2v3.2h-3.2zM12 36h3.2v3.2h-3.2zM16 36h3.2v3.2h-3.2zM20 36h3.2v3.2h-3.2zM24 36h3.2v3.2h-3.2zM28 36h3.2v3.2h-3.2zM32 36h3.2v3.2h-3.2zM36 36h3.2v3.2h-3.2z"/></svg>', tipo: 'secuencia', step: 1000000, min: 1000000, max: 10000000,
      levels: [{ id: 'millones1', dir: 'both' }]
    },

    /* El salto del 9 al 0: la serie acaba en una cifra que llega a 9 y la
       que falta es la que la lleva (9 → 10, 19 → 20, 99 → 100, 999 → 1000).
       `limites` son los números a los que se llega dando ese salto. */
    salto9: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><rect x="1.5" y="16" width="15" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="9" y="30.5" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">9</text><path d="M9 15 C11 1 29 1 31 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M27.5 11.5 L31 15.5 L34.5 11.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="23.5" y="16" width="15" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="31" y="30.5" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">0</text></svg>', tipo: 'salto9', step: 1, min: 1, max: 10000,
      limites: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 1000, 10000],
      levels: [{ id: 'salto9_1', dir: 'both' }]
    },

    /* Contar decimales: de décima en décima. Los valores son décimas
       (places 1) y el contador va de 0,1 en 0,1 desde un entero. */
    decimales: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><text x="20" y="11" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">1</text><path fill="currentColor" d="M0 15h3.2v12h-3.2zM4 15h3.2v12h-3.2zM8 15h3.2v12h-3.2z"/><path fill="none" stroke="currentColor" stroke-width="0.6" d="M12 15h3.2v12h-3.2zM16 15h3.2v12h-3.2zM20 15h3.2v12h-3.2zM24 15h3.2v12h-3.2zM28 15h3.2v12h-3.2zM32 15h3.2v12h-3.2zM36 15h3.2v12h-3.2z"/><text x="20" y="39" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">10</text></svg>', tipo: 'decimal', places: 1, step: 1, min: 1, max: 100,
      levels: [{ id: 'decimales1', dir: 'both' }]
    },

    /* Contar centésimas: la misma pantalla, de centésima en centésima
       (places 2). El contador va de 0,01 en 0,01. */
    centesimas: {
      picto: '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true" focusable="false"><text x="14" y="9" font-size="8" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">1</text><path fill="currentColor" d="M3.00 12.00h2v2h-2zM5.50 12.00h2v2h-2zM8.00 12.00h2v2h-2zM10.50 12.00h2v2h-2zM13.00 12.00h2v2h-2zM15.50 12.00h2v2h-2zM18.00 12.00h2v2h-2zM20.50 12.00h2v2h-2zM23.00 12.00h2v2h-2zM25.50 12.00h2v2h-2zM3.00 14.50h2v2h-2zM5.50 14.50h2v2h-2zM8.00 14.50h2v2h-2zM10.50 14.50h2v2h-2zM13.00 14.50h2v2h-2zM15.50 14.50h2v2h-2zM18.00 14.50h2v2h-2zM20.50 14.50h2v2h-2zM23.00 14.50h2v2h-2zM25.50 14.50h2v2h-2zM3.00 17.00h2v2h-2zM5.50 17.00h2v2h-2zM8.00 17.00h2v2h-2zM10.50 17.00h2v2h-2zM13.00 17.00h2v2h-2zM15.50 17.00h2v2h-2zM18.00 17.00h2v2h-2zM20.50 17.00h2v2h-2zM23.00 17.00h2v2h-2zM25.50 17.00h2v2h-2zM3.00 19.50h2v2h-2z"/><path fill="none" stroke="currentColor" stroke-width="0.4" d="M5.50 19.50h2v2h-2zM8.00 19.50h2v2h-2zM10.50 19.50h2v2h-2zM13.00 19.50h2v2h-2zM15.50 19.50h2v2h-2zM18.00 19.50h2v2h-2zM20.50 19.50h2v2h-2zM23.00 19.50h2v2h-2zM25.50 19.50h2v2h-2zM3.00 22.00h2v2h-2zM5.50 22.00h2v2h-2zM8.00 22.00h2v2h-2zM10.50 22.00h2v2h-2zM13.00 22.00h2v2h-2zM15.50 22.00h2v2h-2zM18.00 22.00h2v2h-2zM20.50 22.00h2v2h-2zM23.00 22.00h2v2h-2zM25.50 22.00h2v2h-2zM3.00 24.50h2v2h-2zM5.50 24.50h2v2h-2zM8.00 24.50h2v2h-2zM10.50 24.50h2v2h-2zM13.00 24.50h2v2h-2zM15.50 24.50h2v2h-2zM18.00 24.50h2v2h-2zM20.50 24.50h2v2h-2zM23.00 24.50h2v2h-2zM25.50 24.50h2v2h-2zM3.00 27.00h2v2h-2zM5.50 27.00h2v2h-2zM8.00 27.00h2v2h-2zM10.50 27.00h2v2h-2zM13.00 27.00h2v2h-2zM15.50 27.00h2v2h-2zM18.00 27.00h2v2h-2zM20.50 27.00h2v2h-2zM23.00 27.00h2v2h-2zM25.50 27.00h2v2h-2zM3.00 29.50h2v2h-2zM5.50 29.50h2v2h-2zM8.00 29.50h2v2h-2zM10.50 29.50h2v2h-2zM13.00 29.50h2v2h-2zM15.50 29.50h2v2h-2zM18.00 29.50h2v2h-2zM20.50 29.50h2v2h-2zM23.00 29.50h2v2h-2zM25.50 29.50h2v2h-2zM3.00 32.00h2v2h-2zM5.50 32.00h2v2h-2zM8.00 32.00h2v2h-2zM10.50 32.00h2v2h-2zM13.00 32.00h2v2h-2zM15.50 32.00h2v2h-2zM18.00 32.00h2v2h-2zM20.50 32.00h2v2h-2zM23.00 32.00h2v2h-2zM25.50 32.00h2v2h-2zM3.00 34.50h2v2h-2zM5.50 34.50h2v2h-2zM8.00 34.50h2v2h-2zM10.50 34.50h2v2h-2zM13.00 34.50h2v2h-2zM15.50 34.50h2v2h-2zM18.00 34.50h2v2h-2zM20.50 34.50h2v2h-2zM23.00 34.50h2v2h-2zM25.50 34.50h2v2h-2z"/><text x="34" y="24" font-size="8" font-weight="700" text-anchor="middle" fill="currentColor" font-family="sans-serif">10</text></svg>', tipo: 'decimal', places: 2, step: 1, min: 1, max: 1000,
      levels: [{ id: 'centesimas1', dir: 'both' }]
    }
  }
};
