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
      picto: '5️⃣', tipo: 'secuencia', step: 5, min: 5, max: 50,
      levels: [{ id: 'cinco1', dir: 'both' }]
    },

    /* De diez en diez: cambia la cifra de las decenas. */
    diez: {
      picto: '🔟', tipo: 'secuencia', step: 10, min: 10, max: 100,
      levels: [{ id: 'diez1', dir: 'both' }]
    },

    /* De cien en cien: cambia la cifra de las centenas. */
    cien: {
      picto: '💯', tipo: 'secuencia', step: 100, min: 100, max: 1000,
      levels: [{ id: 'cien1', dir: 'both' }]
    },

    /* De mil en mil: cambia la cifra de los miles. */
    mil: {
      picto: '🏦', tipo: 'secuencia', step: 1000, min: 1000, max: 10000,
      levels: [{ id: 'mil1', dir: 'both' }]
    },

    /* Contar millones: el salto es un millón entero. */
    millones: {
      picto: '🌐', tipo: 'secuencia', step: 1000000, min: 1000000, max: 10000000,
      levels: [{ id: 'millones1', dir: 'both' }]
    },

    /* El salto del 9 al 0: la serie acaba en una cifra que llega a 9 y la
       que falta es la que la lleva (9 → 10, 19 → 20, 99 → 100, 999 → 1000).
       `limites` son los números a los que se llega dando ese salto. */
    salto9: {
      picto: '🔄', tipo: 'salto9', step: 1, min: 1, max: 10000,
      limites: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 1000, 10000],
      levels: [{ id: 'salto9_1', dir: 'both' }]
    },

    /* Contar decimales: de décima en décima. Los valores son décimas
       (places 1) y el contador va de 0,1 en 0,1 desde un entero. */
    decimales: {
      picto: '📏', tipo: 'decimal', places: 1, step: 1, min: 1, max: 100,
      levels: [{ id: 'decimales1', dir: 'both' }]
    },

    /* Contar centésimas: la misma pantalla, de centésima en centésima
       (places 2). El contador va de 0,01 en 0,01. */
    centesimas: {
      picto: '🔍', tipo: 'decimal', places: 2, step: 1, min: 1, max: 1000,
      levels: [{ id: 'centesimas1', dir: 'both' }]
    }
  }
};
