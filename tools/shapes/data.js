/* ============================================================
   Calculia — Formas — datos
   Formato:
   - DATA.activities[id]: picto y levels[]. Cada nivel: { id, tipo,
     ...config }. El tipo elige el generador de preguntas en app.js.
     Object.keys(DATA.activities) fija el orden del menú.
     Una subactividad puede además declarar sus propias diapositivas
     (intro), sus propios ejemplos de la vida real (real), sus
     encabezados (headings) y el prefijo de sus textos (texts): con eso
     explica lo suyo antes de su prueba, en vez de enseñar la
     explicación de la actividad madre. Y al revés: `noIntro` la manda
     directa a su ronda (la prueba sin explicación) y `noTest` la cierra
     sola, sin preguntas (la teoría).
   - DATA.sides: cuántos lados y cuántos vértices tiene cada forma
     plana. Es un dato, no se calcula, para que el dibujo, la aclaración
     de la galería, el perímetro y la respuesta correcta no puedan
     desincronizarse.
   - DATA.solids: cada cuerpo con objetos reales que lo son de verdad.
     Un dado es un cubo; una caja NO (es un prisma), así que no está.
     Esa precisión importa: una respuesta "casi" enseña algo falso.
   Los nombres de formas, actividades y levels NO están aquí: son
   texto y viven en strings.js.
   ============================================================ */
var DATA = {
  perRound: 10,

  gallery: [
    { id: 'circle', type: 'flat', object: '🕒' },
    { id: 'triangle', type: 'flat', object: '⚠️' },
    { id: 'square', type: 'flat', object: '⬛' },
    { id: 'rectangle', type: 'flat', object: '🚪' },
    { id: 'rhombus', type: 'flat', object: '🪁' },
    { id: 'trapezoid', type: 'flat', object: '🥛' },
    { id: 'pentagon', type: 'flat', object: '🛡️' },
    { id: 'hexagon', type: 'flat', object: '🐝' },
    { id: 'octagon', type: 'flat', object: '🛑' },
    { id: 'cube', type: 'solid', object: '🎲' },
    { id: 'rectangularPrism', type: 'solid', object: '📦' },
    { id: 'triangularPrism', type: 'solid', object: '⛺' },
    { id: 'pyramid', type: 'solid', object: '🏜️' },
    { id: 'sphere', type: 'solid', object: '⚽' },
    { id: 'cylinder', type: 'solid', object: '🥫' },
    { id: 'cone', type: 'solid', object: '🍦' }
  ],

  activities: {
    /* La teoría: las diapositivas y los ejemplos de la galería, sin prueba.
       Se cierra sola —una estrella y la vuelta al menú—, porque las preguntas
       son la otra entrada del menú. Sin `levels`: una actividad sin niveles
       no tiene ronda que sortear. */
    teoria: {
      picto: '📖',
      noTest: true
    },

    /* La prueba: las preguntas de las formas y los cuerpos. Sin explicación
       delante: esa es la teoría, la otra entrada del menú. `noIntro` la
       manda directa a la ronda. */
    formas: {
      picto: '🔷',
      noIntro: true,
      levels: [
        {
          id: 'test',
          tipo: 'mixed',
          questions: [
            { id: 'name-circle', tipo: 'shapeName', shape: 'circle' },
            { id: 'name-triangle', tipo: 'shapeName', shape: 'triangle' },
            { id: 'name-square', tipo: 'shapeName', shape: 'square' },
            { id: 'name-rectangle', tipo: 'shapeName', shape: 'rectangle' },
            { id: 'name-rhombus', tipo: 'shapeName', shape: 'rhombus' },
            { id: 'name-trapezoid', tipo: 'shapeName', shape: 'trapezoid' },
            { id: 'name-pentagon', tipo: 'shapeName', shape: 'pentagon' },
            { id: 'name-hexagon', tipo: 'shapeName', shape: 'hexagon' },
            { id: 'name-octagon', tipo: 'shapeName', shape: 'octagon' },
            { id: 'sides-triangle', tipo: 'shapeCount', count: 'sides', shape: 'triangle' },
            { id: 'sides-square', tipo: 'shapeCount', count: 'sides', shape: 'square' },
            { id: 'sides-rectangle', tipo: 'shapeCount', count: 'sides', shape: 'rectangle' },
            { id: 'sides-rhombus', tipo: 'shapeCount', count: 'sides', shape: 'rhombus' },
            { id: 'sides-trapezoid', tipo: 'shapeCount', count: 'sides', shape: 'trapezoid' },
            { id: 'sides-pentagon', tipo: 'shapeCount', count: 'sides', shape: 'pentagon' },
            /* Solo un ejemplo de contar vértices: la pregunta se repite
               con una forma distinta cada ronda (la elige draw() entre
               las mismas formas con lados). El aviso de "cuenta los
               puntos" se quedó en la pista socrática para no ensanchar
               la pantalla durante el test. */
            { id: 'corners', tipo: 'shapeCount', count: 'corners',
              shapes: ['triangle', 'square', 'rectangle', 'rhombus', 'trapezoid', 'pentagon'] },
            /* El perímetro: el lado se da en la pregunta y el total sale de
               multiplicarlo por los lados que tiene la forma, así que
               aquí no hay ningún número que se pueda desincronizar del
               dibujo. Solo formas regulares —todos sus lados miden lo
               mismo—, porque en un rectángulo o un trapecio el lado no
               es uno solo: app.js lo comprueba al arrancar y avisa. */
            { id: 'perimeter-triangle', tipo: 'shapePerimeter', shape: 'triangle', side: 2 },
            { id: 'perimeter-square', tipo: 'shapePerimeter', shape: 'square', side: 2 },
            { id: 'perimeter-rhombus', tipo: 'shapePerimeter', shape: 'rhombus', side: 2 },
            { id: 'perimeter-pentagon', tipo: 'shapePerimeter', shape: 'pentagon', side: 2 },
            { id: 'perimeter-hexagon', tipo: 'shapePerimeter', shape: 'hexagon', side: 2 },
            { id: 'perimeter-octagon', tipo: 'shapePerimeter', shape: 'octagon', side: 2 },
            /* Los cuatro conceptos nuevos se preguntan aquí en su forma de
               reconocer, no de calcular: contar cuadraditos es de
               `geometry` y medir un lado es de `similar`. Lo que se
               comprueba es que el niño sabe a qué parte de la figura o del
               cuerpo se está llamando con cada palabra.
               El área no se repite: es la misma pregunta con cualquier
               forma, así que una basta. */
            { id: 'area-inside', tipo: 'shapeArea' },
            /* Los triángulos se preguntan por sus lados y por sus ángulos. La
               figura es de un tipo y las tres respuestas son los tres de su
               familia, así que las falsas son confusiones reales. */
            { id: 'triangle-sides', tipo: 'triangleKind', basis: 'sides' },
            { id: 'triangle-angles', tipo: 'triangleKind', basis: 'angles' },
            /* El área por fórmula: lado por lado, base por altura, y el
               triángulo con la mitad. Las respuestas falsas son lo que más se
               confunde: el perímetro, la suma de las dos medidas y, en el
               triángulo, olvidarse de dividir entre 2. Las medidas son
               distintas en cada pregunta para que no se memoricen. */
            { id: 'area-square-calc', tipo: 'shapeAreaCalc', shape: 'square', side: 5 },
            { id: 'area-rectangle-calc', tipo: 'shapeAreaCalc', shape: 'rectangle', base: 5, height: 3 },
            { id: 'area-triangle-calc', tipo: 'shapeAreaCalc', shape: 'triangle', base: 6, height: 4 },
            { id: 'volume-cube', tipo: 'solidVolume', solid: 'cube', against: ['sphere', 'cone'] },
            { id: 'volume-cylinder', tipo: 'solidVolume', solid: 'cylinder', against: ['cone', 'sphere'] },
            { id: 'volume-cone', tipo: 'solidVolume', solid: 'cone', against: ['cube', 'cylinder'] },
            /* Solo figuras con un único eje vertical: un cuadrado o un
               hexágono tienen también el horizontal y la pregunta no
               tendría una sola respuesta. app.js lo comprueba al arrancar. */
            { id: 'symmetry-triangle', tipo: 'shapeSymmetry', shape: 'triangle' },
            { id: 'symmetry-pentagon', tipo: 'shapeSymmetry', shape: 'pentagon' },
            { id: 'symmetry-trapezoid', tipo: 'shapeSymmetry', shape: 'trapezoid' },
            /* Las tres opciones se dibujan al mismo tamaño, así que solo la
               forma las distingue: elegir la mayor o la menor sería otra
               pregunta. */
            { id: 'similar-square', tipo: 'shapeSimilar', shape: 'square', against: ['triangle', 'hexagon'] },
            { id: 'similar-pentagon', tipo: 'shapeSimilar', shape: 'pentagon', against: ['rectangle', 'octagon'] },
            { id: 'similar-octagon', tipo: 'shapeSimilar', shape: 'octagon', against: ['rhombus', 'triangle'] },
            { id: 'solid-cube', tipo: 'solidName', dir: 'toName', solid: 'cube' },
            { id: 'solid-sphere', tipo: 'solidName', dir: 'toName', solid: 'sphere' },
            { id: 'solid-cylinder', tipo: 'solidName', dir: 'toName', solid: 'cylinder' },
            { id: 'solid-rectangular-prism', tipo: 'solidName', dir: 'toName', solid: 'rectangularPrism' },
            { id: 'solid-triangular-prism', tipo: 'solidName', dir: 'toName', solid: 'triangularPrism' },
            { id: 'solid-pyramid', tipo: 'solidName', dir: 'toName', solid: 'pyramid' },
            { id: 'solid-cone', tipo: 'solidName', dir: 'toName', solid: 'cone' },
            { id: 'faces-cube', tipo: 'solidParts', net: 'cube' },
            { id: 'faces-prism', tipo: 'solidParts', net: 'prism' }
            /* "Si doblas este dibujo, ¿qué cuerpo sale?" (fromNet) y
               "¿Cuántas caras tiene este [cuerpo] abierto?" sobre la
               pirámide (solidParts con `net: pyramid`) se quitaron de
               la prueba porque para el usuario tipo resultaban
               demasiado difíciles: el desarrollo está abierto, hay
               que imaginarse el pliegue —en fromNet para identificar
               el cuerpo, en solidParts-pyramid para contar 4
               triángulos iguales y 1 cuadrado y no liarse con los
               lados que parecen 5 caras distintas— y la cabeza no
               siempre lo gira con la misma facilidad. El cubo y el
               prisma se quedaron porque su red es más reconocible
               (cuadrados y rectángulos, no triángulos y cuadrados
               alternando). Las piezas (generador fromNet, app.js
               `netSvg()`, `gen.fromNet`/`gen.netHint`/
               `gen.netPiecesAria`) siguen en su sitio por si una
               actividad futura quiere traer la mecánica de vuelta
               sin refactorizar. */
          ]
        }
      ]
    },

    /* Doblar por la mitad: una subactividad de Formas, con su propia
       explicación y sus propios ejemplos (como Operaciones: cada actividad
       explica lo suyo antes de su prueba; sin esto enseña la explicación de
       Formas y parece la misma actividad). Sus preguntas son las que
       traía de Geometría, con sus generadores (foldYesNo, foldPick,
       movedOrTurned). Cada pregunta es una figura dibujada cuadradito a
       cuadradito; si coincide al doblarla se decide mirando el dibujo,
       nunca se guarda aquí. Va en una sola hoja, como la prueba de Formas. */
    mitad: {
      picto: '🦋',
      texts: 'fold',
      headings: ['fold.headingFold', 'fold.headingMoved'],
      intro: [
        { visual: { fold: 'match' }, aria: 'gen.foldAria' },
        { visual: { fold: 'moved' }, aria: 'gen.movedAria' }
      ],
      real: [
        { visual: { id: 'window', object: '🖼️' } },
        { visual: { id: 'butterfly', object: '🦋' } },
        { visual: { id: 'glove', object: '🧤' } }
      ],
      levels: [
        {
          id: 'mitad',
          tipo: 'mixed',
          questions: [
            { id: 'fold-1', tipo: 'foldYesNo' },
            { id: 'fold-2', tipo: 'foldYesNo' },
            { id: 'fold-3', tipo: 'foldYesNo' },
            { id: 'pick-1', tipo: 'foldPick' },
            { id: 'pick-2', tipo: 'foldPick' },
            { id: 'moved-1', tipo: 'movedOrTurned' },
            { id: 'moved-2', tipo: 'movedOrTurned' },
            { id: 'fold-4', tipo: 'foldYesNo' },
            { id: 'pick-3', tipo: 'foldPick' },
            { id: 'moved-3', tipo: 'movedOrTurned' }
          ]
        }
      ]
    },

    /* Buscar figuras semejantes: otra subactividad de Formas, con su propia
       explicación, sus propios ejemplos y su propia ronda (como Operaciones:
       cada actividad explica lo suyo antes de su prueba; sin esto enseña la
       explicación de Formas y parece la misma actividad).
       La diferencia con «Doblar por la mitad» es que aquí la pregunta es de
       una sola figura: cuál de las tres opciones tiene la MISMA forma que la
       figura grande. Las tres opciones se dibujan del mismo tamaño, así que
       el tamaño no puede ser la respuesta: solo la forma. */
    semejanza: {
      picto: '🔍',
      texts: 'semejanza',
      headings: ['semejanza.headingConcept', 'semejanza.headingQuestion'],
      intro: [
        { visual: { similar: 'concept' }, aria: 'gen.similarConceptAria' },
        { visual: { similar: 'question' }, aria: 'gen.similarQuestionAria' }
      ],
      /* Los ejemplos de la vida real son el mismo objeto dos veces, uno
         grande y otro pequeño: dos figuras de la misma forma a distinto
         tamaño, que es justo lo que la actividad explica. */
      real: [
        { visual: { id: 'circle', object: '🕒', twice: true } },
        { visual: { id: 'triangle', object: '⚠️', twice: true } },
        { visual: { id: 'square', object: '⬛', twice: true } }
      ],
      levels: [
        {
          id: 'semejanza',
          tipo: 'mixed',
          /* Diez preguntas: una por cada forma plana, y el cuadrado repetido
             con otras opciones para que no se memorize la respuesta. Las dos
             falsas de cada una nunca tienen los mismos lados que la buena
             (un cuadrado y un rectángulo se parecen demasiado), y app.js lo
             comprueba al arrancar. */
          questions: [
            { id: 'sim-triangle', tipo: 'shapeSimilar', shape: 'triangle', against: ['pentagon', 'hexagon'] },
            { id: 'sim-square', tipo: 'shapeSimilar', shape: 'square', against: ['triangle', 'pentagon'] },
            { id: 'sim-rectangle', tipo: 'shapeSimilar', shape: 'rectangle', against: ['triangle', 'hexagon'] },
            { id: 'sim-rhombus', tipo: 'shapeSimilar', shape: 'rhombus', against: ['triangle', 'pentagon'] },
            { id: 'sim-trapezoid', tipo: 'shapeSimilar', shape: 'trapezoid', against: ['triangle', 'hexagon'] },
            { id: 'sim-pentagon', tipo: 'shapeSimilar', shape: 'pentagon', against: ['triangle', 'octagon'] },
            { id: 'sim-hexagon', tipo: 'shapeSimilar', shape: 'hexagon', against: ['square', 'pentagon'] },
            { id: 'sim-octagon', tipo: 'shapeSimilar', shape: 'octagon', against: ['triangle', 'pentagon'] },
            { id: 'sim-circle', tipo: 'shapeSimilar', shape: 'circle', against: ['square', 'triangle'] },
            { id: 'sim-square-2', tipo: 'shapeSimilar', shape: 'square', against: ['hexagon', 'octagon'] }
          ]
        }
      ]
    }
  },

  /* El círculo no aparece en los niveles de contar ni en los de perímetro:
     no tiene lados rectos ni vértices, y responder "0" —o medir su
     contorno como una suma de lados— enseñaría a contar algo que no
     está. Su perímetro sí se puede medir, pero por la curva, y eso es
     otra actividad. */
  sides: {
    triangle:  { sides: 3, corners: 3 },
    square:    { sides: 4, corners: 4 },
    rectangle: { sides: 4, corners: 4 },
    rhombus:   { sides: 4, corners: 4 },
    trapezoid: { sides: 4, corners: 4 },
    pentagon:  { sides: 5, corners: 5 },
    hexagon:   { sides: 6, corners: 6 },
    octagon:   { sides: 8, corners: 8 }
  },

  solids: [
    { id: 'cube', objects: ['🎲', '🧊'] },
    { id: 'rectangularPrism', objects: ['📦', '📕'] },
    { id: 'triangularPrism', objects: ['⛺'] },
    { id: 'pyramid', objects: ['🏜️'] },
    { id: 'sphere', objects: ['⚽', '🏀', '🌍'] },
    { id: 'cylinder', objects: ['🥫', '🛢️'] },
    { id: 'cone', objects: ['🍦', '🚧'] }
  ],

  /* Cuerpos con caras planas, por sus piezas. `faces` es cuántas caras
     tiene y `net` cómo se dibuja abierto: cada letra es una pieza del
     desarrollo, fila a fila.
     - 'S' es un cuadrado, 'R' un rectángulo, 'T' un triángulo.
     - '.' es un hueco.
     - `solid` es el cuerpo que sale al plegar ese desarrollo. Sirve para
       que la aclaración de la galería y el test no puedan discrepar sobre
       cuántas caras tiene: app.js compara ese texto con `faces` al arrancar.
     Ni el nombre ni el número de caras se deducen del dibujo: app.js
     comprueba al arrancar que las piezas del desarrollo son tantas como
     las caras, para que el dibujo y la respuesta no puedan discrepar. */
  nets: [
    { id: 'cube', solid: 'cube', faces: 6, rows: ['.S..', 'SSSS', '.S..'] },
    { id: 'prism', solid: 'triangularPrism', faces: 5, rows: ['.T.', 'RRR', '.T.'] },
    { id: 'pyramid', solid: 'pyramid', faces: 5, rows: ['.T.', 'TST', '.T.'] }
  ],

  /* Figuras para doblar por la mitad, cuadradito a cuadradito: '#' pintado
     y '.' vacío. Si coinciden al doblarlas NO está guardado: app.js lo
     comprueba mirando las filas, que es lo que se le pide a quien juega. */
  folds: [
    { id: 'cross', rows: ['.##.', '####', '####', '.##.'] },
    { id: 'tree', rows: ['..##..', '.####.', '######', '..##..'] },
    { id: 'cup', rows: ['#....#', '#....#', '######', '.####.'] },
    { id: 'arrow', rows: ['..##..', '.####.', '##..##', '..##..'] },
    { id: 'house', rows: ['..##..', '.####.', '######', '#.##.#'] },
    { id: 'flag', rows: ['####', '####', '##..', '##..'] },
    { id: 'step', rows: ['#...', '##..', '###.', '####'] },
    { id: 'hook', rows: ['####', '#...', '#...', '###.'] },
    { id: 'wave', rows: ['##..##', '.####.', '##....', '####..'] },
    { id: 'lean', rows: ['####', '###.', '#...', '#...'] }
  ],

  /* Figuras para distinguir mover de girar. Ninguna es igual girada o al
     revés, o la pregunta tendría dos respuestas. app.js lo comprueba. */
  movedFigures: [
    { id: 'step3', rows: ['#..', '##.', '###'] },
    { id: 'hook3', rows: ['##.', '#..', '#.#'] },
    { id: 'flag3', rows: ['###', '#..', '#..'] },
    { id: 'zig3', rows: ['##.', '.##', '..#'] }
  ]
};
