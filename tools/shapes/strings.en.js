/* ============================================================
   Calculia — Shapes texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   Shape and solid names live in 'shape.*' and 'solid.*': app.js looks
   them up by the id data.js uses, so adding a shape means adding its id
   here and in both languages.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔷 Shapes',
    instructionIntro: 'Look at the shapes.',
    introFlatTitle: 'Flat shape',
    introFlatText: 'It is smooth, like a drawing on paper.',
    introSideTitle: 'Side',
    introSideText: 'It is a straight line around the edge.',
    /* "Vertex" is the geometry word and "corner" the everyday one. Both are
       said, because the child hears one of them out on the street and
       needs the other one for the test. */
    introCornerTitle: 'Vertex',
    introCornerText: 'It is the corner of the shape: where two sides meet.',
    introPerimeterTitle: 'Perimeter',
    introPerimeterText: 'It is going all the way round the shape along the edge: you add up all its sides.',
    introAreaTitle: 'Area',
    introAreaText: 'It is all of the inside: the surface you stand on.',
    introVolumeTitle: 'Volume',
    introVolumeText: 'It is the space inside, the part you can fill with things.',
    introSymmetryTitle: 'Symmetry',
    introSymmetryText: 'It is that the shape folds into two halves that match exactly.',
    introSimilarityTitle: 'Similarity',
    introSimilarityText: 'It is the same shape at another size: bigger or smaller.',
    introAreaSquareTitle: 'Square',
    introAreaSquareText: 'Its area is side × side.',
    introAreaRectangleTitle: 'Rectangle',
    introAreaRectangleText: 'Its area is base × height.',
    introAreaTriangleTitle: 'Triangle',
    introAreaTriangleText: 'Its area is (base × height) ÷ 2. It is half of a rectangle with the same base and height.',
    introEquilateralTitle: 'Equilateral',
    introEquilateralText: 'Its 3 sides are the same length.',
    introIsoscelesTitle: 'Isosceles',
    introIsoscelesText: 'It has 2 sides the same length.',
    introScaleneTitle: 'Scalene',
    introScaleneText: 'Its 3 sides are all different.',
    introRightTitle: 'Right',
    introRightText: 'It has one square corner, like the corner of a sheet of paper.',
    introAcuteTitle: 'Acute',
    introAcuteText: 'All 3 of its corners are narrower than the corner of a sheet of paper.',
    introObtuseTitle: 'Obtuse',
    introObtuseText: 'It has one corner wider than the corner of a sheet of paper.',
    introCountSquareTitle: 'Square',
    introCountSquareText: 'Count the little squares inside, row by row.',
    introCountRectangleTitle: 'Rectangle',
    introCountRectangleText: 'Count its little squares inside: how many are in each row, and how many rows there are.',
    introCountTriangleTitle: 'Triangle',
    introCountTriangleText: 'The squares cut by the diagonal are halves. Two halves make one whole square, so the triangle covers half of the square.',
    introSolidTitle: 'Solid',
    introSolidText: 'It is not flat. You can hold it, like a ball.',
    /* Screen texts (shared by the flow engine, assets/js/activity-flow.js). */
    ui: {
      seeReal: 'See it in real life →',
      realLabel: 'Shapes are all around us',
      newRound: 'New round →',
      hint: '🤔 Try again. Look at the picture calmly.',
      menuInstruction: 'Choose what you want to practise.',
      menuTitle: 'Shapes and solids',
      menuText: 'The theory, the test and two more activities.'
    },
    /* The test sheet shows every question at once. The person picks an
       option for each one, then taps "Check" to verify them all.
       "New round" re-shuffles and starts again without going through
       the end screen. */
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    shape: {
      circle: 'circle',
      square: 'square',
      triangle: 'triangle',
      rectangle: 'rectangle',
      rhombus: 'rhombus',
      trapezoid: 'trapezoid',
      pentagon: 'pentagon',
      hexagon: 'hexagon',
      octagon: 'octagon'
    },
    solid: {
      cube: 'cube',
      sphere: 'sphere',
      cylinder: 'cylinder',
      rectangularPrism: 'rectangular prism',
      triangularPrism: 'triangular prism',
      pyramid: 'pyramid',
      cone: 'cone'
    },
    /* The names of the triangle kinds. They are said in full ("equilateral
       triangle") because they are the answer to the question, not a title. */
    triKind: {
      equilateral: 'equilateral triangle',
      isosceles: 'isosceles triangle',
      scalene: 'scalene triangle',
      right: 'right triangle',
      acute: 'acute triangle',
      obtuse: 'obtuse triangle'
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
        circle: 'The clock is shaped like a circle.',
        triangle: 'The warning sign is shaped like a triangle.',
        square: 'A small window can be shaped like a square.',
        rectangle: 'The door is shaped like a rectangle.',
        rhombus: 'The kite is shaped like a rhombus.',
        trapezoid: 'Seen from the side, a beach bucket looks like a trapezoid.',
        pentagon: 'The shield is shaped like a pentagon.',
        hexagon: 'The cells in a honeycomb are hexagons.',
        octagon: 'The stop sign is shaped like an octagon.',
        cube: 'The die is shaped like a cube.',
        rectangularPrism: 'The cereal box is shaped like a rectangular prism.',
        triangularPrism: 'The tent is shaped like a triangular prism.',
        pyramid: 'An Egyptian pyramid.',
        sphere: 'The ball is shaped like a sphere.',
        cylinder: 'The tin can is shaped like a cylinder.',
        cone: 'The ice-cream cone is shaped like a cone.'
      }
    },
    activity: {
      formas: { name: 'Shapes test', detail: 'One test with all shapes and solids.' },
      teoria: { name: 'The shapes', detail: 'The ideas and the gallery of shapes, no test.' },
      mitad: { name: 'Fold in half', detail: 'Does it match or not, and is a figure moved or turned?' },
      semejanza: { name: 'Similar figures', detail: 'Find the figure with the same shape.' }
    },
    /* The theory closes by itself, with its star, and goes back to the menu. */
    teoria: {
      done: 'You have seen all the shapes.'
    },
    /* The activity «Fold in half»: the explanation and the examples that are
       its own. The texts come from the Geometry version, where this
       activity came from: the instruction about folding on the middle line
       and the difference between moving a figure and turning it. */
    fold: {
      headingFold: 'Imagine you fold the drawing on the middle line.',
      headingMoved: 'The same figure, in two ways.',
      matchTitle: 'The two halves match',
      matchText: 'If they match exactly, the figure is symmetric.',
      nomatchTitle: 'The two halves do not match',
      nomatchText: 'If something is left over on one side, it is not symmetric.',
      startTitle: 'The figure',
      startText: 'This is the figure to start with.',
      movedTitle: 'Moved',
      movedText: 'Somewhere else: it still faces the same way.',
      turnedTitle: 'Turned',
      turnedText: 'Turned around: it faces another way.',
      real: {
        window: 'The window: folded on the line, its two halves match.',
        butterfly: 'The butterfly: its two wings are the same.',
        glove: 'The gloves: the right one is the left one turned around.'
      }
    },
    /* The activity «Similar figures»: the explanation and the examples that
       are its own. Two figures are similar when they have the same shape,
       even if one of them is bigger. */
    semejanza: {
      headingConcept: 'Two similar figures have the same shape, even if they are not the same size.',
      headingQuestion: 'Look for the figure that looks like the big one: the one with the same shape.',
      sameShapeTitle: 'The same shape',
      sameShapeText: 'The big triangle and the small triangle: they are similar, because they have the same shape.',
      otherShapeTitle: 'Another shape',
      otherShapeText: 'The triangle and the square: they are not similar, because the triangle has three sides and the square four.',
      questionTitle: 'Which one is similar?',
      questionText: 'The big figure is a triangle. The one in the middle is the similar one: it has the same shape, even if it is smaller.',
      real: {
        circle: 'The big clock and the small clock: both of them are circles.',
        triangle: 'The big sign and the small sign: both of them are triangles.',
        square: 'The big window and the small window: both of them are squares.'
      }
    },
    level: {
    },
    net: {
      cube: { name: 'cube', gloss: '6 squares' },
      prism: { name: 'prism', gloss: '2 triangles and 3 rectangles' },
      pyramid: { name: 'pyramid', gloss: '1 square and 4 triangles' }
    },
    gen: {
      howManyFaces: 'This is a {name} opened up. How many faces has it got?',
      facesHint: 'Count the pieces in the drawing: each one is a face.',
      netAria: 'A {name} opened up, with its {n} faces.',
      fromNet: 'If you fold this drawing, which solid do you get?',
      netHint: 'Look at the shape of each piece and how many there are.',
      netPiecesAria: 'A solid opened up, with {n} pieces.',
      shapeNamePrompt: 'Which shape is it?',
      sidesPrompt: 'How many sides does it have?',
      cornersPrompt: 'How many vertices does it have?',
      perimeterPrompt: 'Each side is {side} cm long. How long is the perimeter?',
      /* The area is not counted here yet: the question is which part of the
         shape it is, and the two wrong answers are exactly what it gets
         confused with — the edge just counted and the vertices. */
      areaPrompt: 'Which part of this shape is its area?',
      areaAria: 'A flat shape with the inside hatched.',
      areaEdge: 'The outside edge',
      areaInside: 'All of the inside',
      areaCorners: 'The vertices',
      volumePrompt: 'Which of these solids takes up more room?',
      volumeAria: 'Three solids of different sizes: a {name} and two smaller ones.',
      symmetryPrompt: 'Which way do you fold a {name} so the two halves match?',
      axis: {
        vertical: 'Folded on the vertical line',
        horizontal: 'Folded on the horizontal line',
        diagonal: 'Folded on the diagonal line'
      },
      similarPrompt: 'Which figure is similar?',
      similarConceptAria: 'Two figures: a big triangle and a small one.',
      similarQuestionAria: 'A big figure and three small figures of the same size.',
      solidToNamePrompt: 'What shape is this object?',
      solidToObjectPrompt: 'Which of these objects is a {name}?',
      triangleAria: 'A triangle.',
      triangleSidesPrompt: 'What kind of triangle is it, by its sides?',
      triangleAnglesPrompt: 'What kind of triangle is it, by its angles?',
      areaCalcPrompt: 'What is the area of this {name}? Answer in cm².',
      cmValue: '{n} cm',
      sideLabel: 'side',
      baseLabel: 'base',
      heightLabel: 'height',
      /* The hint shown after a mistake. One per question type, and each one
         says what to do with the figure being looked at: the single
         sentence it replaced ("Try again. Look at the picture calmly") was
         the same for all 50 questions, so it said nothing. These give the
         concrete strategy for the figure on screen, never the answer —
         which is what separates a Socratic hint from a spoiler. */
      socraticSides: '🤔 Count the sides one by one, without skipping any.',
      socraticCorners: '🤔 Count the marked dots one by one, without skipping any.',
      socraticName: '🤔 Count the sides of the figure one by one. The number you get is the name of the shape.',
      socraticPerimeter: '🤔 The perimeter is the sum of all the sides. If every side is the same length, multiply side × sides.',
      socraticArea: '🤔 The area is everything inside the border, not the outside edge or the corners.',
      socraticVolume: '🤔 Look at the size of the three solids: the biggest one takes up the most space.',
      socraticSymmetry: '🤔 Fold along each line and see which one leaves both halves exactly the same.',
      socraticSimilar: '🤔 The similar figure has the same shape, it does not have to be the same size.',
      socraticFaces: '🤔 Count the pieces in the drawing one by one: each piece is one face of the solid.',
      socraticNet: '🤔 Fold each piece in your head: what solid comes out when it closes up?',
      socraticSolid: '🤔 Look at the shape of the object, not what it is used for or its colour.',
      socraticTriangleSides: '🤔 Look at the marks on the sides: sides with the same mark are the same length. A side with no mark is different from the others.',
      socraticTriangleAngles: '🤔 Look at the widest corner. If it is like the corner of a sheet of paper, it is right; if it is wider, it is obtuse; if all three are narrower, it is acute.',
      socraticAreaCalc: '🤔 Multiply the two measures. If it is a triangle, divide the result by 2.',
      foldPrompt: 'If you fold along the line, do the two sides match?',
      foldPickPrompt: 'Which of the two matches when folded along the line?',
      foldHint: 'Look at one side of the line, then at the other.',
      foldAria: 'A figure drawn on a grid, with its fold line.',
      foldOption: 'One of the two figures.',
      foldYes: 'Yes',
      foldNo: 'No',
      socraticFold: '🤔 Fold the drawing along the line and see if anything sticks out.',
      socraticFoldPick: '🤔 Imagine folding each drawing along its line and compare them.',
      whichMoved: 'Which is the same figure, only moved somewhere else?',
      movedHint: 'Moved, it still faces the same way. Turned, it faces another way.',
      movedAria: 'A figure drawn on a grid.',
      ariaMoved: 'The same figure moved somewhere else.',
      ariaTurned: 'The figure turned.',
      ariaFlipped: 'The figure the wrong way round, as in a mirror.',
      socraticMoved: '🤔 Look for the drawing that faces the same way as the first one.',
      /* The explanation: the one read on a right answer and the one shown on
         the second wrong try. One per kind of question, with the numbers of
         the question itself inside, so the drawing, the hint and the
         explanation cannot disagree. */
      explainFaces: 'The {name} has {n} faces: they are the {n} pieces in the drawing.',
      explainNet: 'Folding that net makes a {name}.',
      explainName: 'It is a {name}: it has {n} sides.',
      explainNameCircle: 'It is a circle: it has no straight sides and no corners.',
      explainSides: 'The {name} has {n} sides.',
      explainCorners: 'The {name} has {n} corners.',
      explainPerimeter: 'The {name} has {n} sides of {side} cm: {n} × {side} = {total} cm.',
      explainArea: 'The area is the surface inside the figure; the outline is the perimeter.',
      explainTriEquilateral: 'All three sides are the same length: that is why it is equilateral.',
      explainTriIsosceles: 'Two sides are the same length and the third one is different: that is why it is isosceles.',
      explainTriScalene: 'All three sides are different lengths: that is why it is scalene.',
      explainTriRight: 'It has a right angle (90°): that is why it is a right triangle.',
      explainTriAcute: 'Its three angles are smaller than 90°: that is why it is acute.',
      explainTriObtuse: 'It has an angle bigger than 90°: that is why it is obtuse.',
      explainAreaCalc: 'The area is base × height: {base} cm × {height} cm = {area} cm².',
      explainAreaCalcTriangle: 'The triangle is half: ({base} cm × {height} cm) ÷ 2 = {area} cm².',
      explainVolume: 'The {name} is the biggest of the three: that is why it takes up more room.',
      explainSymmetry: 'Folded along the vertical line, the two halves of the {name} match exactly.',
      explainSimilar: 'The big figure is a {name}: the answer is the one with that same shape.',
      explainSolidName: 'That object is a {name}.',
      explainSolidObject: 'That object is a {name}: it has that same shape.',
      explainFoldYes: 'Folded along the line, the two halves match exactly.',
      explainFoldNo: 'Folded along the line, a piece sticks out on one of the sides.',
      explainFoldPick: 'Only one of the two drawings folds exactly in half: in the other one a piece sticks out.',
      explainMoved: 'The moved figure still faces the same way: only its place changed.'
    },
    transfer: 'This will help you understand signs and drawings, and describe what something is like when you need to explain it.'
  }, 'en');
})();
