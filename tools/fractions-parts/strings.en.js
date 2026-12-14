/* ============================================================
   Calculia — Fractions texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Fractions and decimals',
    title: '🍕 Fractions',
    instructionMenu: 'Choose what you want to practise',
    btnBackToMenu: '← Other activities',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    leyendaPartesPintadasTxt: 'painted parts',
    leyendaPartesTotalTxt: 'parts in total',
    activity: {
      fracciones: { name: 'Fractions', detail: 'Parts of something.', instruction: 'A fraction is a part of something. Look at the painted parts of the figure.' },
      decimales: { name: 'Decimals', detail: 'Numbers with a point.', instruction: 'A decimal has a comma. The whole units come first, then the parts. If a cake has 10 parts, each part is 0.1.' },
      coma: { name: 'Put the decimal point', detail: 'Place the decimal point between the whole part and the decimals.', instruction: 'Tap a gap to place the comma. Leave as many decimal digits as the number says.' }
    },
    level: {                
      f1: 'Halves and quarters', f2: 'Thirds and sixths', f3: 'Which is bigger?', f4: 'Worth the same', f5: 'Add fractions', f6: 'Subtract fractions', d1: 'From pie to number', d2: 'From number to pie', d3: 'Halves and quarters' ,       f7: 'Adding different slices',
      f8: 'Taking away different slices',
      f9: 'A part of an amount',
      d4: 'Adding decimals',
      d5: 'Taking away decimals',
      d6: 'Fraction plus decimal',
      d7: 'Fraction minus decimal',
      d8: 'Which is more?',
},
    part: {
      '2': 'half',
      '3': 'a third',
      '4': 'a quarter'
    },
    thing: {
      sweets: 'sweets',
      apples: 'apples',
      coins: 'coins',
      pencils: 'pencils'
    },
    gen: {
      fractionsPrompt: 'Which part is painted?',
      fractionVisualAria: 'Figure with {den} parts. {num} are painted.',
      fractionAria: '{num} of {den} parts',
      compareFractionPrompt: 'Where is the bigger part painted?',
      mixFracAdd: 'How much do they come to? The slices are not the same size.',
      mixFracSub: 'How much is left? The slices are not the same size.',
      mixFracHint: 'Cut the big slices so they are all {den}ths.',
      mixFracAria: '{na} out of {da} and {nb} out of {db}.',
      fracOfPrompt: 'You have {total} {thing}. You take {part}. How many do you take?',
      fracOfHint: 'They are shared into {den} equal piles. Count one.',
      fracOfAria: '{den} piles of {each} things, with one marked.',
      decimalAdd: 'How much is {a} plus {b}?',
      decimalSub: 'How much is {a} minus {b}?',
      decimalOpHint: 'Each slice of the pie is 0.1. Count the slices.',
      decimalOpAria: '{a} and {b} drawn on pies of ten slices.',
      mixedAdd: 'How much is {a} plus {b}?',
      mixedSub: 'How much is {a} minus {b}?',
      mixedOpHint: 'One is written as a fraction and the other as a decimal. Both are pieces of cake. Count the pieces.',
      mixedOpAria: 'One pie with {a} and another with {b}.',
      whichIsMore: 'Which is more?',
      mixedCompareHint: 'One is written as a fraction and the other as a decimal. Look at how much pie is coloured in each one.',
      fraccionesEnunciado: 'Which part is painted?',
      fraccionesVisualAria: 'Figure with {den} parts. {num} are painted.',
      fraccionAria: '{num} of {den} parts',
      comparaFracEnunciado: 'Where is the bigger part painted?',
      equivalentesEnunciado: 'Which one is worth the same?',
      equivalentesPista: 'Look for the figure with the same amount painted.',
      sumaFracEnunciado: 'How much do the two parts add up to?',
      restaFracEnunciado: 'How much is left after taking away?',
      sumaFracPista: 'The parts are the same size. The bottom number does not change.',
      sumaFracAria: '{x} of {den} plus {y} of {den}.',
      restaFracAria: '{x} of {den} minus {y} of {den}.',
      decimalToNumberPrompt: 'Which decimal number is painted?',
      decimalToPicturePrompt: 'Which pie is this number worth?',
      decimalHintTenths: 'The pie has 10 parts. Each part is 0.1.',
      decimalHintParts: 'Look at how much is painted: half, a quarter or three quarters.',
      /* The hint that comes out when an answer is wrong. One per kind of
         question, and each one says what to look at or do with what is on
         screen: the single sentence it replaced ("Try again…") was the
         same for every question, so it said nothing. These never give the
         answer away — they give the strategy, which is what separates a
         Socratic hint from a spoiler. */
      socraticMixFrac: '🤔 «{elegida}» does not add pieces of the same size. Keep only the pieces that are equal.',
      socraticFracOf: '🤔 «{elegida}» does not count the marked group. Count only the pictures inside it.',
      socraticMixedOp: '🤔 «{elegida}» does not work the sum out right. Both numbers are tenths: look at the cakes.',
      socraticFracVsDecimal: '🤔 «{elegida}» is not what the cake shows. Count the coloured pieces, not the numbers.',
      socraticDecimalOp: '🤔 «{elegida}» does not add the parts well. Count the parts of each cake and add them.',
      socraticFracciones: '🤔 «{elegida}» is not the fraction of the cake. The top is the coloured part; the bottom is the total.',
      socraticComparaFrac: '🤔 «{elegida}» is not the cake with more coloured. Compare the two cakes.',
      socraticEquivalentes: '🤔 «{elegida}» is not equivalent. Compare how much is coloured in each shape.',
      socraticSumaFrac: '🤔 «{elegida}» does not add the pieces well. Both cakes have the same number of pieces.',
      socraticDecimalToPicture: '🤔 «{elegida}» does not have that amount coloured. Find the cake with that same amount.',
      socraticDecimalToNumber: '🤔 «{elegida}» is not the coloured part. See how much cake is coloured and give it a number.'
    },
    intro: {
      fracciones: {
        instruction: 'Before you play, look at how a fraction is read.',
        title: 'What a fraction is',
        text: 'A fraction tells you which part of something you take. It is written with two numbers, one above the other.',
        parts: 'This pie has 4 equal parts. Three are painted: that is three quarters.',
        notation: 'The top number counts the painted parts. The bottom number counts all the parts.',
        size: 'The more parts there are, the smaller each one is. A half is bigger than a quarter.',
        toReal: 'See it in real life →',
        prev: 'Previous',
        next: 'Next'
      },
      decimales: {
        instruction: 'Before you play, look at how a decimal is written.',
        title: 'What a decimal number is',
        text: 'A decimal is another way to write a part. It has a point. Whole units come first, then the parts.',
        whole: 'The whole part comes before the point. In 3.47 it is 3.',
        decimal: 'The decimal part comes after the point. In 3.47 it is 4 tenths and 7 hundredths.',
        tenths: 'A pie has 10 equal parts. Each part is 0.1. Three parts are 0.3.',
        point: 'The point separates the whole units from the parts. The 0 is the whole units and the 3 is tenths.',
        half: '0.5 is half of the pie. 0.25 is a quarter.',
        toReal: 'See it in real life →',
        prev: 'Previous',
        next: 'Next'
      }
    },
    real: {
      fracciones: {
        title: 'Fractions are all around us.',
        pizza: 'A pizza has 4 slices. If you eat 1, you eat a quarter: 1/4.',
        clock: 'A quarter of an hour is 15 minutes. Half an hour is 30 minutes.',
        money: 'Half of 10 € is 5 €.',
        bottle: 'A one-litre bottle filled to half has half a litre. That is 1/2.',
        continue: 'Start practising →',
        prev: 'Previous',
        next: 'Next'
      },
      decimales: {
        title: 'Decimals are all around us.',
        height: 'A person is 1.75 m tall. That is 1 whole metre and 0.75 m in decimals.',
        coins: 'A tin costs €3.47. That is 3 euros and 47 cents: €0.47 are decimals.',
        price: 'A loaf of bread costs 1.50 €. That is one euro and fifty cents.',
        milk: 'Half a litre of milk is 0.5 litres.',
        ribbon: 'A ribbon of 2.5 metres is two and a half metres.',
        candy: 'A sweet costs 0.20 €. That is twenty cents.',
        continue: 'Start practising →',
        prev: 'Previous',
        next: 'Next'
      }
    },
    /* Put the decimal point (activity 'coma'). {count} = decimal digits of
       the number; {k} = digits to the right of the point placed. */
    coma: {
      boardAria: 'Number to place the decimal point in',
      gapEmptyAria: 'Empty gap: drag the decimal point here or tap the gap.',
      gapFilledAria: 'Decimal point: drag it to another gap. Tap to remove it.',
      check: 'Check',
      promptDecimal: 'Put the decimal point in this number. It has {count} decimal digits.',
      promptDecimalOne: 'Put the decimal point in this number. It has 1 decimal digit.',
      detailDecimal: 'Drag the point to the gap where it goes. Tap the point to remove it.',
      missing: 'You have not placed the decimal point yet.',
      wrongHint: 'Move the point {moves} {direction}.',
      oneGap: 'one gap',
      manyGaps: '{n} gaps',
      moveLeft: 'to the left',
      moveRight: 'to the right',
      correctFormat: 'It is written: {n}',
      roundProgress: '{current} of {total}',
      reinforceTitle: 'Extra practice',
      reinforceIntro: 'Let us repeat the {n} exercises you got wrong until you get them all right.'
    },
    transfer: 'It helps you share equally and read prices with a point.'
  }, 'en');
})();
