/* ============================================================
   Calculia — Sube y baja — texts (ES)
   Locale-specific file. Loaded from index.html.
   Keys mirror strings.en.js one to one.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: '🔢 Los números',
    title: '🌡️ Sube y baja',

    menu: {
      intro: '¿Qué quieres practicar?'
    },

    /* Shared by both games. */
    game: {
      targetText:   'Objetivo: {target}',

      /* The order: "Orden 2 de 6", then "Sube 4 grados" with its arrow. */
      orderUp:      'Sube {n} {unit}',
      orderDown:    'Baja {n} {unit}',

      /* Names of the step buttons, read by screen readers. */
      stepUp:       'Subir {n} {unit}',
      stepDown:     'Bajar {n} {unit}',

      /* Live line, only when the player goes past the target. */
      liveOverUp:   'Te has pasado. Sube.',
      liveOverDown: 'Te has pasado. Baja.',

      /* Result, shown when the marker reaches the target. The praise is the
         shared one (App.feedback.success), so it says the same in every app. */
      nextOrder:    'Sigue así →',
      finishRound:  '🏁 Terminar la ronda'
    },

    /* Game 1: the elevator. */
    elev: {
      name:    'Ascensor',
      detail:  'Sube y baja entre el sótano y las plantas.',
      unitCount: { one: 'planta', other: 'plantas' },

      /* Floor names: 0 is the ground floor; negative floors are the basement. */
      groundLabel:   'planta baja',
      basementLabel: 'sótano {n}',
      floorLabel:    'planta {n}',


      resultCrossUp:   'Has subido y has pasado la planta baja.',
      resultCrossDown: 'Has bajado y has pasado la planta baja.',
      resultGround:    'Estás en la planta baja.',
      resultBasement:  'Estás bajo el suelo, en el sótano.',
      resultUpper:     'Estás sobre el suelo.'
    },

    /* Game 2: the water thermometer. */
    water: {
      name:    'Termómetro del agua',
      detail:  'Sube y baja la temperatura del agua: hielo, agua o vapor.',
      unitCount: { one: 'grado', other: 'grados' },


      stateIce:    'hielo',
      stateLiquid: 'agua líquida',
      stateSteam:  'vapor',

      /* What happened in the trip. The water changes of state at the two
         marks of the thermometer: at 0 °C and at 100 °C. */
      resultCrossFreezeUp:   'Has pasado los 0 °C: el hielo se derrite.',
      resultCrossFreezeDown: 'Has pasado los 0 °C: el agua se congela.',
      resultCrossBoilUp:     'Has pasado los 100 °C: el agua hierve y sale vapor.',
      resultCrossBoilDown:   'Has pasado los 100 °C: el vapor se condensa.',
      resultNoCross:         'El agua no ha cambiado de estado.',
      resultStateIce:    'El agua está congelada: hielo.',
      resultStateLiquid: 'El agua está líquida.',
      resultStateSteam:  'El agua está en forma de vapor.',

      /* The distance to the target, while the marker moves: how far it went and how far is left. */
      remainStart: 'Te faltan {n} {unit}.',
      remainUp:    'Has subido {n} {unit}. Te faltan {left} {leftUnit}.',
      remainDown:  'Has bajado {n} {unit}. Te faltan {left} {leftUnit}.',
      remainOver:  'Te has pasado {n} {unit}.',

      /* The live line, while the marker moves: the water changes of state. */
      liveMelt:     'El hielo se derrite: el agua ya es líquida.',
      liveBoil:     'El agua hierve: ya sale vapor.',
      liveCondense: 'El vapor se condensa: ya es agua líquida.',
      liveFreeze:   'El agua se congela: ya es hielo.'
    }
  }, 'es');
})();
