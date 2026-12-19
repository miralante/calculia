/* ============================================================
   Calculia — Up and down — texts (EN)
   Locale-specific file. Loaded from index.html.
   Keys mirror strings.es.js one to one.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: '🔢 The numbers',
    title: '🌡️ Up and down',

    menu: {
      intro: 'What do you want to practice?'
    },

    /* Shared by both games. */
    game: {
      targetText:   'Target: {target}',

      /* The order: "Order 2 of 6", then "Go up 4 degrees" with its arrow. */
      orderUp:      'Go up {n} {unit}',
      orderDown:    'Go down {n} {unit}',

      /* Names of the step buttons, read by screen readers. */
      stepUp:       'Go up {n} {unit}',
      stepDown:     'Go down {n} {unit}',

      /* Live line, only when the player goes past the target. */
      liveOverUp:   'You went too far. Go up.',
      liveOverDown: 'You went too far. Go down.',

      /* Result, shown when the marker reaches the target. The praise is the
         shared one (App.feedback.success), so it says the same in every app. */
      nextOrder:    'Keep going →',
      finishRound:  '🏁 Finish the round'
    },

    /* Game 1: the elevator. */
    elev: {
      name:    'Elevator',
      detail:  'Go up and down between the basement and the floors.',
      unitCount: { one: 'floor', other: 'floors' },

      /* Floor names: 0 is the ground floor; negative floors are the basement. */
      groundLabel:   'ground floor',
      basementLabel: 'basement {n}',
      floorLabel:    'floor {n}',


      resultCrossUp:   'You went up and passed the ground floor.',
      resultCrossDown: 'You went down and passed the ground floor.',
      resultGround:    'You are on the ground floor.',
      resultBasement:  'You are below ground, in the basement.',
      resultUpper:     'You are above ground.'
    },

    /* Game 2: the water thermometer. */
    water: {
      name:    'Water thermometer',
      detail:  'Raise and lower the temperature of the water: ice, water or steam.',
      unitCount: { one: 'degree', other: 'degrees' },


      stateIce:    'ice',
      stateLiquid: 'liquid water',
      stateSteam:  'steam',

      /* What happened in the trip. The water changes of state at the two
         marks of the thermometer: at 0 °C and at 100 °C. */
      resultCrossFreezeUp:   'You passed 0 °C: the ice melts.',
      resultCrossFreezeDown: 'You passed 0 °C: the water freezes.',
      resultCrossBoilUp:     'You passed 100 °C: the water boils and turns to steam.',
      resultCrossBoilDown:   'You passed 100 °C: the steam condenses.',
      resultNoCross:         'The water has not changed of state.',
      resultStateIce:    'The water is frozen: ice.',
      resultStateLiquid: 'The water is liquid.',
      resultStateSteam:  'The water is steam.',

      /* The distance to the target, while the marker moves: how far it went and how far is left. */
      remainStart: 'You have {n} {unit} to go.',
      remainUp:    'You went up {n} {unit}. {left} {leftUnit} to go.',
      remainDown:  'You went down {n} {unit}. {left} {leftUnit} to go.',
      remainOver:  'You went past it by {n} {unit}.',

      /* The live line, while the marker moves: the water changes of state. */
      liveMelt:     'The ice melts: the water is liquid now.',
      liveBoil:     'The water boils: it is steam now.',
      liveCondense: 'The steam condenses: it is liquid water now.',
      liveFreeze:   'The water freezes: it is ice now.'
    }
  }, 'en');
})();
