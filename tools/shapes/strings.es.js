/* ============================================================
   Calculia — Textos de Formas (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Los nombres de formas y cuerpos van en 'shape.*' y 'solid.*': app.js
   los busca por el id que usa data.js, así que añadir una forma es
   añadir su id aquí y en los dos idiomas.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔷 Formas',
    instructionIntro: 'Mira las formas.',
    introFlatTitle: 'Forma plana',
    introFlatText: 'Es lisa, como un dibujo en el papel.',
    introSideTitle: 'Lado',
    introSideText: 'Es una línea recta del borde.',
    /* "Vértice" es el nombre de geometría y "esquina" el de cada día: los
       dos se dicen, porque el niño oye uno en la calle y lo necesita en el
       test. */
    introCornerTitle: 'Vértice',
    introCornerText: 'Es la esquina de la forma: donde se juntan dos lados.',
    introPerimeterTitle: 'Perímetro',
    introPerimeterText: 'Es dar la vuelta a la forma por el borde: se suman todos sus lados.',
    introAreaTitle: 'Área',
    introAreaText: 'Es todo lo de dentro: la superficie que pisas al ponerte encima.',
    introVolumeTitle: 'Volumen',
    introVolumeText: 'Es el hueco que hay dentro y que se puede llenar de cosas.',
    introSymmetryTitle: 'Simetría',
    introSymmetryText: 'Es que la forma se dobla en dos mitades iguales.',
    introSimilarityTitle: 'Semejanza',
    introSimilarityText: 'Es la misma forma a otro tamaño: más grande o más pequeña.',
    introAreaSquareTitle: 'Cuadrado',
    introAreaSquareText: 'Su área es lado × lado.',
    introAreaRectangleTitle: 'Rectángulo',
    introAreaRectangleText: 'Su área es base × altura.',
    introAreaTriangleTitle: 'Triángulo',
    introAreaTriangleText: 'Su área es (base × altura) ÷ 2. Es la mitad de un rectángulo con la misma base y altura.',
    introEquilateralTitle: 'Equilátero',
    introEquilateralText: 'Sus 3 lados miden lo mismo.',
    introIsoscelesTitle: 'Isósceles',
    introIsoscelesText: 'Tiene 2 lados iguales.',
    introScaleneTitle: 'Escaleno',
    introScaleneText: 'Sus 3 lados son distintos.',
    introRightTitle: 'Rectángulo',
    introRightText: 'Tiene una esquina recta, como la de una hoja de papel.',
    introAcuteTitle: 'Acutángulo',
    introAcuteText: 'Sus 3 esquinas son más cerradas que la de una hoja de papel.',
    introObtuseTitle: 'Obtusángulo',
    introObtuseText: 'Tiene una esquina más abierta que la de una hoja de papel.',
    introCountSquareTitle: 'Cuadrado',
    introCountSquareText: 'Cuenta los cuadraditos de dentro, fila a fila.',
    introCountRectangleTitle: 'Rectángulo',
    introCountRectangleText: 'Cuenta sus cuadraditos de dentro: cuántos hay en cada fila y cuántas filas hay.',
    introCountTriangleTitle: 'Triángulo',
    introCountTriangleText: 'Los cuadraditos cortados por la diagonal son medios. Dos medios forman uno entero, así que el triángulo cubre la mitad del cuadrado.',
    introSolidTitle: 'Cuerpo',
    introSolidText: 'No es plana. Es como una pelota que puedes coger.',
    /* Textos de la pantalla (los comparte el motor assets/js/activity-flow.js). */
    ui: {
      seeReal: 'Ver en la vida real →',
      realLabel: 'Las formas están a nuestro alrededor',
      hint: '🤔 Prueba otra vez. Mira el dibujo con calma.',
      menuInstruction: 'Elige qué quieres practicar.',
      menuTitle: 'Formas y cuerpos',
      menuText: 'La teoría, la prueba y dos actividades más.'
    },
    /* La hoja de prueba muestra todas las preguntas a la vez. La persona
       va eligiendo una opción por pregunta y al final pulsa "Comprobar"
       para que se verifique todo. "Otra ronda" re-baraja y vuelve a
       empezar sin pasar por la pantalla de fin. */
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    shape: {
      circle: 'círculo',
      square: 'cuadrado',
      triangle: 'triángulo',
      rectangle: 'rectángulo',
      rhombus: 'rombo',
      trapezoid: 'trapecio',
      pentagon: 'pentágono',
      hexagon: 'hexágono',
      octagon: 'octágono'
    },
    solid: {
      cube: 'cubo',
      sphere: 'esfera',
      cylinder: 'cilindro',
      rectangularPrism: 'prisma rectangular',
      triangularPrism: 'prisma triangular',
      pyramid: 'pirámide',
      cone: 'cono'
    },
    /* Los nombres de los tipos de triángulo. Van completos ("triángulo
       equilátero") porque son la respuesta de la pregunta, no un título. */
    triKind: {
      equilateral: 'triángulo equilátero',
      isosceles: 'triángulo isósceles',
      scalene: 'triángulo escaleno',
      right: 'triángulo rectángulo',
      acute: 'triángulo acutángulo',
      obtuse: 'triángulo obtusángulo'
    },
    gallery: {
      flat: {
        circle: '{name}',
        triangle: '{name}',
        square: '{name}',
        rectangle: '{name}',
        rhombus: '{name}',
        trapezoid: '{name}',
        pentagon: '{name}',
        hexagon: '{name}',
        octagon: '{name}'
      },
      solid: {
        cube: '{name}',
        rectangularPrism: '{name}',
        triangularPrism: '{name}',
        pyramid: '{name}',
        sphere: '{name}',
        cylinder: '{name}',
        cone: '{name}'
      },
      real: {
        circle: 'El reloj tiene forma de círculo.',
        triangle: 'La señal de peligro tiene forma de triángulo.',
        square: 'Una ventana pequeña puede tener forma de cuadrado.',
        rectangle: 'La puerta tiene forma de rectángulo.',
        rhombus: 'La cometa tiene forma de rombo.',
        trapezoid: 'El cubo de playa, visto de lado, parece un trapecio.',
        pentagon: 'El escudo tiene forma de pentágono.',
        hexagon: 'Las celdas del panal tienen forma de hexágono.',
        octagon: 'La señal de stop tiene forma de octágono.',
        cube: 'El dado tiene forma de cubo.',
        rectangularPrism: 'La caja de cereales tiene forma de prisma rectangular.',
        triangularPrism: 'La tienda tiene forma de prisma triangular.',
        pyramid: 'Una pirámide egipcia.',
        sphere: 'La pelota tiene forma de esfera.',
        cylinder: 'La lata tiene forma de cilindro.',
        cone: 'El cucurucho tiene forma de cono.'
      }
    },
    activity: {
      formas: { name: 'Prueba de formas', detail: 'Una prueba con todas las formas y cuerpos.' },
      teoria: { name: 'Las formas', detail: 'Los conceptos y la galería de las formas, sin prueba.' },
      mitad: { name: 'Doblar por la mitad', detail: 'Si coincide o no, y si una figura está movida o girada.' },
      semejanza: { name: 'Figuras semejantes', detail: 'Busca la figura que tiene la misma forma.' }
    },
    /* La teoría: se cierra sola, con su estrella, y vuelve al menú. */
    teoria: {
      done: 'Ya has visto todas las formas.'
    },
    /* La actividad «Doblar por la mitad»: la explicación y los ejemplos que
       son suyos. Los textos vienen de la versión de Geometría, de donde
       came esta actividad: la instrucción de doblar por la raya del medio y
       la diferencia entre mover una figura y girarla. */
    fold: {
      headingFold: 'Imagina que doblas el dibujo por la raya del medio.',
      headingMoved: 'La misma figura, de dos maneras.',
      matchTitle: 'Las dos mitades coinciden',
      matchText: 'Si coinciden exactamente, la figura es simétrica.',
      nomatchTitle: 'Las dos mitades no coinciden',
      nomatchText: 'Si sobra algo por un lado, la figura no es simétrica.',
      startTitle: 'La figura',
      startText: 'Esta es la figura de partida.',
      movedTitle: 'Movida',
      movedText: 'Cambiada de sitio: sigue mirando igual.',
      turnedTitle: 'Girada',
      turnedText: 'Girada: mira hacia otro lado.',
      real: {
        window: 'La ventana: al doblarla por la raya, las dos mitades coinciden.',
        butterfly: 'La mariposa: sus dos alas son iguales.',
        glove: 'Los guantes: el de la derecha es el del revés.'
      }
    },
    /* La actividad «Figuras semejantes»: la explicación y los ejemplos que
       son suyos. Dos figuras son semejantes cuando tienen la misma forma,
       aunque una sea más grande que la otra. */
    semejanza: {
      headingConcept: 'Dos figuras semejantes tienen la misma forma, aunque midan distinto.',
      headingQuestion: 'Busca la figura que se parece a la grande: la que tiene la misma forma.',
      sameShapeTitle: 'La misma forma',
      sameShapeText: 'El triángulo grande y el triángulo pequeño: son semejantes, porque tienen la misma forma.',
      otherShapeTitle: 'Otra forma',
      otherShapeText: 'El triángulo y el cuadrado: no son semejantes, porque el triángulo tiene tres lados y el cuadrado cuatro.',
      questionTitle: '¿Cuál es la semejante?',
      questionText: 'La figura grande es un triángulo. La del medio es la semejante: tiene la misma forma, aunque sea más pequeña.',
      real: {
        circle: 'El reloj grande y el reloj pequeño: los dos son círculos.',
        triangle: 'La señal grande y la señal pequeña: las dos son triángulos.',
        square: 'La ventana grande y la ventana pequeña: las dos son cuadrados.'
      }
    },
    level: {
    },
    net: {
      cube: { name: 'cubo', gloss: '6 cuadrados' },
      prism: { name: 'prisma', gloss: '2 triángulos y 3 rectángulos' },
      pyramid: { name: 'pirámide', gloss: '1 cuadrado y 4 triángulos' }
    },
    gen: {
      howManyFaces: 'Este es un {name} abierto. ¿Cuántas caras tiene?',
      facesHint: 'Cuenta las piezas del dibujo: cada una es una cara.',
      netAria: 'Un {name} abierto, con sus {n} caras.',
      fromNet: 'Si doblas este dibujo, ¿qué cuerpo sale?',
      netHint: 'Mira qué forma tiene cada pieza y cuántas hay.',
      netPiecesAria: 'Un cuerpo abierto, con {n} piezas.',
      shapeNamePrompt: '¿Qué forma es?',
      sidesPrompt: '¿Cuántos lados tiene?',
      cornersPrompt: '¿Cuántos vértices tiene?',
      perimeterPrompt: 'Cada lado mide {side} cm. ¿Cuánto mide el perímetro?',
      /* El área todavía no se cuenta aquí: se pregunta por la parte de la
         forma que es, y las dos opciones falsas son justo por lo que se
         confunde — el borde que se acaba de contar y los vértices. */
      areaPrompt: '¿Qué parte de esta forma es su área?',
      areaAria: 'Una forma plana con la parte de dentro rayada.',
      areaEdge: 'El borde de fuera',
      areaInside: 'Todo lo de dentro',
      areaCorners: 'Los vértices',
      volumePrompt: '¿Cuál de estos cuerpos ocupa más sitio?',
      volumeAria: 'Tres cuerpos de distinto tamaño: un {name} y dos más pequeños.',
      symmetryPrompt: '¿Por dónde se dobla un {name} para que las dos mitades coincidan?',
      axis: {
        vertical: 'Doblada por la raya vertical',
        horizontal: 'Doblada por la raya horizontal',
        diagonal: 'Doblada por la raya diagonal'
      },
      similarPrompt: '¿Cuál es la figura semejante?',
      similarConceptAria: 'Dos figuras: un triángulo grande y otro pequeño.',
      similarQuestionAria: 'Una figura grande y tres figuras pequeñas del mismo tamaño.',
      solidToNamePrompt: '¿Qué forma tiene este objeto?',
      solidToObjectPrompt: '¿Cuál de estos objetos es un {name}?',
      triangleAria: 'Un triángulo.',
      triangleSidesPrompt: '¿Qué tipo de triángulo es según sus lados?',
      triangleAnglesPrompt: '¿Qué tipo de triángulo es según sus ángulos?',
      areaCalcPrompt: '¿Cuánto mide el área de este {name}? Responde en cm².',
      cmValue: '{n} cm',
      sideLabel: 'lado',
      baseLabel: 'base',
      heightLabel: 'altura',
      /* La pista que sale al fallar. Una por tipo de pregunta, y todas
         dicen qué hacer con la figura que se está mirando: la frase
         única que había antes («Prueba otra vez. Mira el dibujo con
         calma») era la misma para las 50 preguntas, así que no decía
         nada. Estas no dan la respuesta —dan la estrategia concreta—,
         que es lo que distingue una pista socrática de un spoiler. */
      socraticSides: '🤔 Cuenta los lados uno por uno, sin saltarte ninguno.',
      socraticCorners: '🤔 Cuenta los puntos marcados uno por uno, sin saltarte ninguno.',
      socraticName: '🤔 Cuenta los lados de la figura uno por uno. El número que te salga es el nombre de la forma.',
      socraticPerimeter: '🤔 El perímetro es la suma de todos los lados. Si cada lado mide lo mismo, multiplica lado por lados.',
      socraticArea: '🤔 El área es todo lo que está dentro del borde, no el borde de fuera ni los vértices.',
      socraticVolume: '🤔 Mira el tamaño de los tres cuerpos: el más grande es el que más sitio ocupa.',
      socraticSymmetry: '🤔 Dobla por cada raya y mira en cuál quedan las dos mitades exactamente iguales.',
      socraticSimilar: '🤔 La figura semejante tiene la misma forma, no hace falta que sea del mismo tamaño.',
      socraticFaces: '🤔 Cuenta las piezas del dibujo una por una: cada pieza es una cara del cuerpo.',
      socraticNet: '🤔 Dobla cada pieza en la cabeza: ¿qué cuerpo sale cuando se cierra?',
      socraticSolid: '🤔 Fíjate en la forma del objeto, no en para qué se usa ni en su color.',
      socraticTriangleSides: '🤔 Mira las marcas de los lados: los que tienen la misma marca miden lo mismo. Si un lado no tiene marca, es distinto de los demás.',
      socraticTriangleAngles: '🤔 Mira la esquina más abierta. Si es como la de una hoja de papel, es rectángulo; si es más abierta, es obtusángulo; si las tres son más cerradas, es acutángulo.',
      socraticAreaCalc: '🤔 Multiplica las dos medidas. Si es un triángulo, divide el resultado entre 2.',
      foldPrompt: 'Si doblas por la raya, ¿coinciden los dos lados?',
      foldPickPrompt: '¿Cuál de las dos coincide al doblarla por la raya?',
      foldHint: 'Mira un lado de la raya y luego el otro.',
      foldAria: 'Una figura dibujada en una cuadrícula, con su raya de doblar.',
      foldOption: 'Una de las dos figuras.',
      foldYes: 'Sí',
      foldNo: 'No',
      socraticFold: '🤔 Dobla el dibujo por la raya y mira si sobra algo en un lado.',
      socraticFoldPick: '🤔 Imagina que doblas cada dibujo por su raya y compáralos.',
      whichMoved: '¿Cuál es la misma figura, solo movida de sitio?',
      movedHint: 'Movida sigue mirando igual. Girada mira hacia otro lado.',
      movedAria: 'Una figura dibujada en una cuadrícula.',
      ariaMoved: 'La misma figura movida de sitio.',
      ariaTurned: 'La figura girada.',
      ariaFlipped: 'La figura del revés, como en un espejo.',
      socraticMoved: '🤔 Busca el dibujo que mira hacia el mismo lado que el primero.',
      /* La explicación: la que se lee al acertar y la que sale al fallar por
         segunda vez. Una por tipo de pregunta, con los números de la propia
         pregunta dentro, para que el dibujo, la pista y la explicación no
         puedan discrepar. */
      explainFaces: 'El {name} tiene {n} caras: son las {n} piezas del dibujo.',
      explainNet: 'Al plegar ese desarrollo sale un {name}.',
      explainName: 'Es un {name}: tiene {n} lados.',
      explainNameCircle: 'Es un círculo: no tiene lados rectos ni vértices.',
      explainSides: 'El {name} tiene {n} lados.',
      explainCorners: 'El {name} tiene {n} vértices: son las esquinas.',
      explainPerimeter: 'El {name} tiene {n} lados de {side} cm: {n} × {side} = {total} cm.',
      explainArea: 'El área es la superficie de dentro de la figura; el borde de fuera es el perímetro.',
      explainTriEquilateral: 'Los tres lados miden lo mismo: por eso es equilátero.',
      explainTriIsosceles: 'Dos lados miden lo mismo y el tercero es distinto: por eso es isósceles.',
      explainTriScalene: 'Los tres lados miden distinto: por eso es escaleno.',
      explainTriRight: 'Tiene un ángulo recto (90°): por eso es rectángulo.',
      explainTriAcute: 'Sus tres ángulos son menores de 90°: por eso es acutángulo.',
      explainTriObtuse: 'Tiene un ángulo mayor de 90°: por eso es obtusángulo.',
      explainAreaCalc: 'El área es base × altura: {base} cm × {height} cm = {area} cm².',
      explainAreaCalcTriangle: 'El triángulo es la mitad: ({base} cm × {height} cm) ÷ 2 = {area} cm².',
      explainVolume: 'El {name} es el más grande de los tres: por eso ocupa más sitio.',
      explainSymmetry: 'Al doblar por la raya vertical, las dos mitades del {name} quedan exactamente iguales.',
      explainSimilar: 'La figura grande es un {name}: la respuesta es la que tiene esa misma forma.',
      explainSolidName: 'Ese objeto es un {name}.',
      explainSolidObject: 'Ese objeto es un {name}: tiene su misma forma.',
      explainFoldYes: 'Al doblar por la raya, las dos mitades quedan exactamente iguales.',
      explainFoldNo: 'Al doblar por la raya, sobra un trozo en uno de los lados.',
      explainFoldPick: 'Solo uno de los dos dibujos se dobla justo por la mitad: en el otro sobra un trozo.',
      explainMoved: 'La figura movida sigue mirando hacia el mismo lado: solo ha cambiado de sitio.'
    },
    transfer: 'Esto te servirá para entender señales y dibujos, y para decir cómo es algo cuando lo tengas que explicar.'
  }, 'es');
})();
