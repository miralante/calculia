/* ============================================================
   Calculia — Textos de Datos y gráficos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Los nombres de conjuntos y categorías van en 'set.*' y 'cat.*':
   app.js los busca por el id que usa data.js, así que añadir un
   conjunto es añadir su id aquí y en los dos idiomas.
   Los números NO están aquí: viven una sola vez en data.js.
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      "dosCosas": {
        "heading": "Antes de jugar, mira qué pasa con dos cosas a la vez.",
        "slides": [
          {
            "title": "Suben juntas",
            "text": "Si los puntos suben a la derecha, las dos cosas crecen juntas."
          },
          {
            "title": "Van al revés",
            "text": "Si una sube y la otra baja, van al revés."
          }
        ],
        "real": {
          "title": "Dos cosas en tu vida",
          "items": [
            {
              "icon": "🌡️",
              "text": "Cuando hace más calor, se venden más helados."
            },
            {
              "icon": "📚",
              "text": "Más horas de estudio suele dar mejores notas."
            },
            {
              "icon": "🚗",
              "text": "Cuanta más velocidad, menos tiempo tardas en llegar."
            }
          ]
        }
      },
      "despues": {
        "heading": "Antes de jugar, mira qué queda en la bolsa.",
        "slides": [
          {
            "title": "Qué queda",
            "text": "Si sacas una bola y no la devuelves, queda una menos."
          },
          {
            "title": "Cuenta lo que queda",
            "text": "Mira la bolsa antes y después. Cuenta las bolas que quedan."
          }
        ],
        "real": {
          "title": "Quitar en tu vida",
          "items": [
            {
              "icon": "🍪",
              "text": "Te comes una galleta de la caja: quedan menos."
            },
            {
              "icon": "💶",
              "text": "Gastas un euro: te queda un euro menos."
            },
            {
              "icon": "🎈",
              "text": "Se explota un globo: quedan menos globos."
            }
          ]
        }
      },
      "combinaciones": {
        "heading": "Antes de jugar, mira cuántas formas hay de vestirse.",
        "slides": [
          {
            "title": "Muchas formas",
            "text": "Una camiseta y un pantalón pueden ir juntos de varias maneras."
          },
          {
            "title": "Cuenta todos",
            "text": "Cuenta las combinaciones una a una, sin repetir ninguna."
          }
        ],
        "real": {
          "title": "Combinar en tu vida",
          "items": [
            {
              "icon": "🍦",
              "text": "Un helado de dos sabores tiene varias mezclas posibles."
            },
            {
              "icon": "🍕",
              "text": "Una pizza con dos ingredientes tiene varias combinaciones."
            },
            {
              "icon": "🧦",
              "text": "Con varios calcetines puedes formar muchos pares."
            }
          ]
        }
      },
      "reparto": {
        "heading": "Antes de jugar, mira cómo están de separados los datos.",
        "slides": [
          {
            "title": "Mismo total, distinto reparto",
            "text": "Dos grupos pueden tener el mismo total y estar muy separados."
          },
          {
            "title": "Mira los extremos",
            "text": "Mira dónde empiezan y dónde acaban las marcas. Así ves qué tan separados están."
          }
        ],
        "real": {
          "title": "Repartos en tu vida",
          "items": [
            {
              "icon": "🍰",
              "text": "Cuando repartes una tarta, cada trozo debe ser parecido."
            },
            {
              "icon": "🏀",
              "text": "Los puntos de un equipo pueden caer en pocas o en muchas personas."
            },
            {
              "icon": "🏠",
              "text": "Dos casas con la misma luz pueden gastar muy distinto."
            }
          ]
        }
      },
      "pictograma": {
        "heading": "Antes de jugar, mira cómo se lee un pictograma.",
        "slides": [
          {
            "title": "Un dibujo, una cosa",
            "text": "Cada dibujo vale una cosa. Cuenta los dibujos de cada fila."
          },
          {
            "title": "La fila más larga",
            "text": "La fila con más dibujos tiene más cosas."
          }
        ],
        "real": {
          "title": "Pictogramas en tu vida",
          "items": [
            {
              "icon": "🚉",
              "text": "Las señales de la estación cuentan los trenes con dibujos."
            },
            {
              "icon": "🌤️",
              "text": "El tiempo muestra el sol o la lluvia de cada día."
            },
            {
              "icon": "🍎",
              "text": "Un dibujo de manzana puede valer una fruta."
            }
          ]
        }
      },
      "barras": {
        "heading": "Antes de jugar, mira cómo se lee un gráfico de barras.",
        "slides": [
          {
            "title": "La altura dice el valor",
            "text": "Mira hasta dónde llega cada barra."
          },
          {
            "title": "Lee la escala",
            "text": "La escala dice cuánto vale cada raya. Lee el valor donde acaba la barra."
          }
        ],
        "real": {
          "title": "Barras en tu vida",
          "items": [
            {
              "icon": "🗳️",
              "text": "Las votaciones de clase se dibujan con barras."
            },
            {
              "icon": "🌧️",
              "text": "Los gráficos de lluvia por mes usan barras."
            },
            {
              "icon": "🛒",
              "text": "Los precios de varias tiendas se comparan con barras."
            }
          ]
        }
      },
      "tabla": {
        "heading": "Antes de jugar, mira cómo se lee una tabla.",
        "slides": [
          {
            "title": "Filas y columnas",
            "text": "Busca la fila y la columna. Donde se cruzan está el número."
          },
          {
            "title": "Solo números",
            "text": "Una tabla dice lo mismo que el gráfico, pero solo con números."
          }
        ],
        "real": {
          "title": "Tablas en tu vida",
          "items": [
            {
              "icon": "🧾",
              "text": "El recibo del supermercado es una tabla."
            },
            {
              "icon": "🚌",
              "text": "El horario del autobús es una tabla de horas."
            },
            {
              "icon": "🏆",
              "text": "La tabla de la liga dice los puntos de cada equipo."
            }
          ]
        }
      },
      "media": {
        "heading": "Antes de jugar, mira qué es repartir a partes iguales.",
        "slides": [
          {
            "title": "Lo mismo para todos",
            "text": "Repartir a partes iguales es dar lo mismo a cada uno."
          },
          {
            "title": "Así se llama la media",
            "text": "Si juntas todo y lo repartes entre todos, cada uno recibe la media."
          }
        ],
        "real": {
          "title": "Repartir en tu vida",
          "items": [
            {
              "icon": "🍬",
              "text": "Si tienes 12 caramelos y sois 4, cada uno recibe 3."
            },
            {
              "icon": "💶",
              "text": "Pagar un regalo entre varios: cada uno pone lo mismo."
            },
            {
              "icon": "🍕",
              "text": "Compartir una pizza entera a partes iguales."
            }
          ]
        }
      },
      "probabilidad": {
        "heading": "Antes de jugar, mira qué puede pasar.",
        "slides": [
          {
            "title": "Seguro",
            "text": "Si todo lo que hay en la bolsa es de ese color, sacarlo es seguro."
          },
          {
            "title": "Imposible",
            "text": "Si no hay ningún objeto de ese color, sacarlo es imposible."
          }
        ],
        "real": {
          "title": "Probabilidad en tu vida",
          "items": [
            {
              "icon": "🌧️",
              "text": "Mañana puede llover o no llover."
            },
            {
              "icon": "🎲",
              "text": "Al lanzar un dado, puede salir un 6."
            },
            {
              "icon": "🕐",
              "text": "Es seguro que el día tiene 24 horas."
            }
          ]
        }
      }
    },
    hubTitle: 'Datos y gráficos',
    title: '📊 Datos y gráficos',
    instructionMenu: 'Elige qué quieres practicar',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    chance: {
      certain: 'Seguro',
      possible: 'Puede ser',
      impossible: 'Imposible'
    },
    set: {
      fruit: 'La fruta de la cesta.',
      pets: 'Los animales de la clase.',
      weather: 'El tiempo de estos días.',
      transport: 'Cómo viene la gente.',
      drinks: 'Lo que se ha bebido hoy.',
      books: 'Los libros leídos cada día.',
      goals: 'Los goles de cada equipo.',
      visitors: 'La gente que ha venido.',
      plants: 'Las plantas de cada sitio.',
      sweets: 'Los caramelos de cada uno.',
      marbles: 'Las canicas de cada uno.',
      cards: 'Los cromos de cada uno.',
      stickers: 'Las pegatinas de cada uno.'
    },
    cat: {
      apple: 'manzanas',
      banana: 'plátanos',
      orange: 'naranjas',
      dog: 'perros',
      cat: 'gatos',
      fish: 'peces',
      sun: 'días de sol',
      rain: 'días de lluvia',
      cloud: 'días de nubes',
      bus: 'en autobús',
      bike: 'en bici',
      walk: 'andando',
      water: 'agua',
      milk: 'leche',
      juice: 'zumo',
      monday: 'el lunes',
      tuesday: 'el martes',
      wednesday: 'el miércoles',
      teamRed: 'el equipo rojo',
      teamBlue: 'el equipo azul',
      teamGreen: 'el equipo verde',
      morning: 'por la mañana',
      noon: 'al mediodía',
      evening: 'por la tarde',
      garden: 'en el jardín',
      balcony: 'en el balcón',
      window: 'en la ventana',
      ana: 'Ana',
      luis: 'Luis',
      sara: 'Sara',
      red: 'una bola roja',
      blue: 'una bola azul',
      green: 'una bola verde',
      yellow: 'una bola amarilla'
    },
    activity: {
      dosCosas: { name: 'Dos cosas a la vez', detail: 'Suben juntas o no.', instruction: 'Si los puntos suben juntos, las dos cosas crecen juntas. Si una sube y la otra baja, van al revés.' },
      despues: { name: 'Y después', detail: 'Lo que queda en la bolsa.', instruction: 'Si no devuelves una bola, queda una menos. Están dibujadas la bolsa antes y después. Cuenta lo que queda.' },
      combinaciones: { name: 'Combinaciones', detail: 'Cuántas salen.', instruction: 'Hay muchos modos de vestirse. Aquí están todos dibujados: cuéntalos.' },
      reparto: { name: 'Juntos o repartidos', detail: 'Cómo están de separados.', instruction: 'Dos grupos pueden tener lo mismo y estar muy separados. Mira dónde empiezan y dónde acaban las marcas.' },
      pictograma: { name: 'Pictogramas', detail: 'Un dibujo, una cosa.', instruction: 'Cada dibujo es una cosa. Cuenta los dibujos de cada fila. La fila más larga tiene más.' },
      barras: { name: 'Gráfico de barras', detail: 'Leer la altura.', instruction: 'En un gráfico de barras, mira hasta dónde llega cada barra y lee su número. La más larga tiene más.' },
      tabla: { name: 'Tablas', detail: 'Solo números.', instruction: 'Una tabla dice lo mismo que el gráfico, pero solo con números. Se busca la fila y se lee su número.' },
      media: { name: 'Repartir igual', detail: 'Que todos tengan lo mismo.', instruction: 'Repartir a partes iguales es dar lo mismo a cada uno. A eso se le llama la media.' },
      probabilidad: { name: '¿Puede pasar?', detail: 'Seguro, puede ser o imposible.', instruction: 'Si todo lo que hay en la bolsa es de ese color, sacarlo es seguro. Si no hay ninguno, es imposible.' }
    },
    level: {
    },
    together: {
      up: 'Cuando una sube, la otra sube',
      down: 'Cuando una sube, la otra baja'
    },
    cloud: {
      heightAge: { a: 'la edad', b: 'la altura' },
      studyMarks: { a: 'las horas de estudio', b: 'la nota' },
      priceSales: { a: 'el precio', b: 'lo que se vende' },
      coldIceCream: { a: 'el frío', b: 'los helados que se venden' }
    },
    gen: {
      scatterPrompt: 'Se han medido {a} y {b}. ¿Qué pasa?',
      scatterHint: 'Mira los puntos de izquierda a derecha: ¿suben o bajan?',
      scatterAria: 'Una nube de {n} puntos.',
      afterDraw: 'Sacas {thing} y no la devuelves. ¿Cuántas quedan de ese color?',
      afterHint: 'Cuenta las de ese color en la bolsa de después.',
      afterAria: 'La bolsa antes y después, con {n} de ese color al final.',
      before: 'Antes',
      after: 'Después',
      howManyOutfits: 'Tienes {tops} prendas de arriba y {bottoms} de abajo. ¿De cuántas maneras distintas puedes vestirte?',
      outfitsHint: 'Están dibujadas todas. Cuéntalas.',
      outfitsAria: '{n} combinaciones dibujadas.',
      whichSpread: '¿Cuál de los dos grupos está más repartido?',
      whichTight: '¿Cuál de los dos grupos está más junto?',
      spreadHint: 'Mira de dónde a dónde llegan las marcas de cada fila.',
      spreadAria: 'Dos filas de marcas sobre la misma recta del 1 al 10.',
      groupA: 'El de arriba',
      groupB: 'El de abajo',
      twoDraws: 'Hay {n} colores en la bolsa. Sacas una bola, la devuelves y sacas otra. ¿Cuántos resultados pueden salir?',
      twoDrawsHint: 'Están dibujadas todas las parejas posibles. Cuéntalas.',
      coinsResultAria: 'Las {n} parejas que pueden salir.',
      howMany: '¿Cuántos hay de {thing}?',
      whichMost: '¿De cuál hay más?',
      whichLeast: '¿De cuál hay menos?',
      mostRepeated: '¿Cuál es el que más se repite?',
      shareEqually: 'Si todos tienen lo mismo, ¿cuánto le toca a cada uno?',
      shareHint: 'Junta todo y reparte de uno en uno.',
      chanceOf: 'Sacas una bola de la bolsa sin mirar. ¿Puedes sacar {thing}?',
      moreLikely: 'Sacas una bola de la bolsa sin mirar. ¿Qué es más probable que salga?',
      moreLikelyHint: 'De lo que hay más, sale más veces.',
      bagAria: 'Una bolsa con {n} bolas.',
      whenMore: '¿Cuándo hubo más {a} que {b}?',
      whenSame: '¿Cuándo hubo lo mismo de las dos cosas?',
      pairHint: 'En cada fila hay dos barras. Compara la de arriba con la de abajo.',
      pairAria: 'Un gráfico con dos series: {a} y {b}.',
      rangePrompt: 'Desde la marca más baja hasta la más alta, ¿cuántos pasos hay?',
      rangeHint: 'Cuenta desde la primera marca hasta la última.',
      rangeAria: 'Marcas en una línea, desde el {low} hasta el {high}.',
      chanceNumber: 'Sacas una bola sin mirar. ¿Qué probabilidad hay de que sea {thing}?',
      chanceNumberHint: 'Cuenta cuántas hay de esa clase, y cuántas hay en total.',
      outOf: '{k} de {n}',
      countRow: 'Cuenta los dibujos de esa fila.',
      readScale: 'Mira hasta dónde llega la barra y lee el número de abajo.',
      readTable: 'Busca la fila y lee su número.',
      colThing: 'Qué',
      colHowMany: 'Cuántos',
      /* La pista que sale al fallar. Una por tipo de pregunta, y todas
         dicen qué mirar o qué hacer con lo que hay en pantalla: la frase
         única que había antes («Prueba otra vez…») era la misma para
         todas las preguntas, así que no decía nada. Estas no dan la
         respuesta —dan la estrategia—, que es lo que distingue una
         pista socrática de un spoiler. */
      socraticScatter: '🤔 «{elegida}» no describe bien la nube. Compara el primer punto con el último.',
      socraticAfterDraw: '🤔 «{elegida}» no cuenta lo que queda. Mira la segunda bolsa: ya falta una pieza.',
      socraticOutfits: '🤔 «{elegida}» no cuadra con la rejilla. Cuenta las parejas fila a fila.',
      socraticSpread: '🤔 «{elegida}» no es la línea más dispersa. Mira cuál tiene las marcas más separadas.',
      socraticTwoDraws: '🤔 «{elegida}» no cuenta todas las parejas. Cuéntalas una a una en la rejilla.',
      socraticReadRow: '🤔 «{elegida}» no es la cuenta de esa fila. Cuenta sus dibujos de uno en uno.',
      socraticExtremeRow: '🤔 «{elegida}» no es la fila que buscas. Compara todas las filas, sin saltarte ninguna.',
      socraticReadBar: '🤔 «{elegida}» no coincide con la barra. Compárala con la escala de al lado.',
      socraticExtremeBar: '🤔 «{elegida}» no es la barra que buscas. Compara todas las barras por su altura.',
      socraticReadTable: '🤔 «{elegida}» no es el número de esa fila. Busca la fila y lee el número de su derecha.',
      socraticMode: '🤔 «{elegida}» no es la que más se repite. Mira qué fila aparece más veces.',
      socraticShare: '🤔 «{elegida}» no reparte bien el total. Junta lo de cada fila y reparte entre todas.',
      socraticChance: '🤔 «{elegida}» no describe bien la bolsa. Mira si esa pieza está dentro.',
      socraticTwoSeries: '🤔 «{elegida}» no compara bien las barras. Compara las dos del mismo grupo.',
      socraticRange: '🤔 «{elegida}» no es la diferencia. Busca la marca más alta y la más baja.',
      socraticChanceNumber: '🤔 «{elegida}» no es el número de la bolsa. Cuenta primero las de ese color.',
      socraticMoreLikely: '🤔 «{elegida}» no es el grupo con más. Compara los dos grupos de la bolsa.'
    },
    transfer: 'Te servirá para entender los gráficos de las noticias.'
  }, 'es');
})();
