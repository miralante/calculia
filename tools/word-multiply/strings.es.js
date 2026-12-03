/* ============================================================
   Calculia — Problemas de multiplicar: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '✖️ Problemas de multiplicar',
    instruction: 'Lee el problema y escribe la respuesta con los botones.',
    explain: '{a} × {b} = {r}: son {r} en total.',
    hint: '🤔 ¿Hay grupos iguales que se repiten? Entonces se multiplica.',
    typeAnswer: 'Escribe primero la respuesta con los botones.',
    checkAnswer: 'Comprobar la respuesta',
    eraseDigit: 'Borrar la última cifra',
    next: 'Siguiente →',
    endTitle: 'Has terminado',
    endSummary: 'Has acertado {n} de {total} a la primera. Ahora tienes {stars} {starsWord}.',
    btnMenu: 'Volver al inicio',

    problems: {
      1: 'Una caja tiene {a} huevos. Compras {b} cajas. ¿Cuántos huevos tienes?',
      2: 'En una clase hay {a} filas de {b} sillas. ¿Cuántas sillas hay?',
      3: 'Pides {a} pizzas y cada una tiene {b} trozos. ¿Cuántos trozos hay?',
      4: 'Hay {a} bicis y cada bici tiene {b} ruedas. ¿Cuántas ruedas hay?',
      5: 'Cada paquete tiene {a} lápices. Compras {b} paquetes. ¿Cuántos lápices compras?',
      6: 'Tienes {a} bolsas con {b} caramelos en cada una. ¿Cuántos caramelos tienes?',
      7: 'Hay {a} cajas de zumo con {b} zumos en cada una. ¿Cuántos zumos hay?',
      8: 'Tienes {a} estantes y {b} libros en cada uno. ¿Cuántos libros tienes?',
      9: 'Hay {a} peceras y {b} peces en cada una. ¿Cuántos peces hay?',
      10: 'Hay {a} grupos de {b} estrellas de papel. ¿Cuántas estrellas hay?'
    }
  }, 'es');
})();
