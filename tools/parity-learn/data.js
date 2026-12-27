/* ============================================================
   Calculia — Pares e impares: Conoce los pares e impares (data).

   Una idea que se repite: un número es par si sus puntos van
   de dos en dos y no sobra ninguno; es impar si sobra uno.

   El test tiene tres partes, en este orden, y cada una enseña
   un paso más:

     1. dots    — puntos a la vista: se agrupan de dos en dos (0..24).
     2. numbers — el mismo criterio con el número escrito, sin dibujo
                  (0..99).
     3. big     — números grandes: no hace falta contar, basta con
                  mirar la última cifra (100..9999).

   Dentro de cada parte los valores no se repiten. Los colores de las bolas
   están en assets/js/families/parity/parity-shared.js.
   ============================================================ */

var DATA = {
  /* Color of the real-life drawings: one pair per drawing. */
  pairColor: '#1565C0',

  /* Ejemplos de la vida real (pantalla 2), en orden, uno por
     diapositiva. Cada id dibuja el número que dice su texto: dos
     zapatos y media docena de huevos (pares); una zapatilla (impar,
     sin anillo); un triciclo y un trébol (impares). El texto vive en
     strings.<locale>.js bajo real.<índice>. */
  examples: ['shoes', 'shoe', 'eggs', 'trike', 'clover'],

  /* Partes del test. count = preguntas de la parte; min/max = rango
     de valores. Las partes se hacen en el orden de esta lista. */
  blocks: [
    { id: 'dots',    kind: 'dots', count: 4, min: 0,   max: 24 },
    { id: 'numbers', kind: 'text', count: 3, min: 0,   max: 99 },
    { id: 'big',     kind: 'text', count: 3, min: 100, max: 9999 }
  ]
};
