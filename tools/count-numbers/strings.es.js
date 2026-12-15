/* ============================================================
   Calculia — Contar números: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of each activity of the three-stage flow (explain.<activity>). */
    explain: {
      "uno": {
        "heading": "Antes de jugar, mira cómo se cuenta de uno en uno.",
        "slides": [
          {
            "title": "Cada número es uno más",
            "text": "Contar de uno en uno quiere decir sumar 1 cada vez."
          },
          {
            "title": "Mira el salto",
            "text": "Cuando cuentas, el siguiente número es el anterior más 1."
          }
        ],
        "real": {
          "title": "Contar de uno en uno en tu vida",
          "items": [
            {
              "icon": "🪜",
              "text": "Cada escalón de la escalera suma uno al número de escalones."
            },
            {
              "icon": "🪑",
              "text": "Las sillas de la clase se cuentan de una en una."
            },
            {
              "icon": "🍬",
              "text": "Los caramelos de la bolsa se cuentan uno a uno."
            }
          ]
        }
      },
      "dos": {
        "heading": "Antes de jugar, mira cómo se cuenta de dos en dos.",
        "slides": [
          {
            "title": "Saltos de dos",
            "text": "Contar de dos en dos quiere decir sumar 2 cada vez."
          },
          {
            "title": "Los pares",
            "text": "2, 4, 6, 8… son los números pares."
          }
        ],
        "real": {
          "title": "Contar de dos en dos en tu vida",
          "items": [
            {
              "icon": "👟",
              "text": "Los pares de zapatos se cuentan de dos en dos."
            },
            {
              "icon": "🧦",
              "text": "Los calcetines van por pares: dos en dos."
            },
            {
              "icon": "🥚",
              "text": "Una docena tiene seis grupos de dos huevos."
            }
          ]
        }
      },
      "tres": {
        "heading": "Antes de jugar, mira cómo se cuenta de tres en tres.",
        "slides": [
          {
            "title": "Saltos de tres",
            "text": "Contar de tres en tres quiere decir sumar 3 cada vez."
          },
          {
            "title": "El patrón",
            "text": "3, 6, 9, 12… cada número sube tres."
          }
        ],
        "real": {
          "title": "Contar de tres en tres en tu vida",
          "items": [
            {
              "icon": "🚲",
              "text": "Cada triciclo tiene tres ruedas: 3, 6, 9…"
            },
            {
              "icon": "🥛",
              "text": "Si pones los vasos de tres en tres: 3, 6, 9."
            },
            {
              "icon": "🔺",
              "text": "Cada triángulo tiene tres lados: 3, 6, 9…"
            }
          ]
        }
      },
      "cinco": {
        "heading": "Antes de jugar, mira cómo se cuenta de cinco en cinco.",
        "slides": [
          {
            "title": "Saltos de cinco",
            "text": "Contar de cinco en cinco quiere decir sumar 5 cada vez."
          },
          {
            "title": "La mano",
            "text": "Una mano tiene cinco dedos. Cada mano suma cinco."
          }
        ],
        "real": {
          "title": "Contar de cinco en cinco en tu vida",
          "items": [
            {
              "icon": "✋",
              "text": "Una mano tiene cinco dedos."
            },
            {
              "icon": "🕐",
              "text": "En el reloj, cada cinco minutos es un salto."
            },
            {
              "icon": "💶",
              "text": "Las monedas de cinco céntimos suben de cinco en cinco."
            }
          ]
        }
      },
      "marcos5": {
        "heading": "Antes de jugar, mira los marcos de cinco.",
        "slides": [
          {
            "title": "Un marco de cinco",
            "text": "Un marco es un grupo de cinco. Cuenta el marco entero de una vez."
          },
          {
            "title": "Un salto, un marco",
            "text": "Cada salto suma un marco completo: cinco números."
          }
        ],
        "real": {
          "title": "Marcos de cinco en tu vida",
          "items": [
            {
              "icon": "🖐️",
              "text": "Los cinco dedos son un marco: cuentas la mano entera."
            },
            {
              "icon": "🍪",
              "text": "Las galletas en cajas de cinco se cuentan por cajas."
            },
            {
              "icon": "🎯",
              "text": "Los puntos de un juego se cuentan de cinco en cinco."
            }
          ]
        }
      },
      "diez": {
        "heading": "Antes de jugar, mira cómo se cuenta de diez en diez.",
        "slides": [
          {
            "title": "Saltos de diez",
            "text": "Contar de diez en diez quiere decir sumar 10 cada vez."
          },
          {
            "title": "Cambia la decena",
            "text": "Al sumar 10, solo cambia la cifra de las decenas."
          }
        ],
        "real": {
          "title": "Contar de diez en diez en tu vida",
          "items": [
            {
              "icon": "🔟",
              "text": "Los diez dedos se cuentan de diez en diez."
            },
            {
              "icon": "🥚",
              "text": "Los huevos se venden en cajas de diez."
            },
            {
              "icon": "💶",
              "text": "Dos billetes de diez euros son veinte euros."
            }
          ]
        }
      },
      "cien": {
        "heading": "Antes de jugar, mira cómo se cuenta de cien en cien.",
        "slides": [
          {
            "title": "Saltos de cien",
            "text": "Contar de cien en cien quiere decir sumar 100 cada vez."
          },
          {
            "title": "Cambian las centenas",
            "text": "Al sumar 100, cambia la cifra de las centenas."
          }
        ],
        "real": {
          "title": "Contar de cien en cien en tu vida",
          "items": [
            {
              "icon": "🏫",
              "text": "Cien alumnos forman un grupo grande."
            },
            {
              "icon": "📚",
              "text": "Cien hojas forman un taco."
            },
            {
              "icon": "🎟️",
              "text": "Cien entradas se venden en bloques."
            }
          ]
        }
      },
      "mil": {
        "heading": "Antes de jugar, mira cómo se cuenta de mil en mil.",
        "slides": [
          {
            "title": "Saltos de mil",
            "text": "Contar de mil en mil quiere decir sumar 1.000 cada vez."
          },
          {
            "title": "Cambian los miles",
            "text": "Al sumar 1.000, cambia la cifra de los millares."
          }
        ],
        "real": {
          "title": "Contar de mil en mil en tu vida",
          "items": [
            {
              "icon": "🏟️",
              "text": "Un estadio tiene miles de asientos."
            },
            {
              "icon": "🚗",
              "text": "El cuentakilómetros de un coche sube de mil en mil."
            },
            {
              "icon": "💶",
              "text": "Mil euros son diez billetes de cien."
            }
          ]
        }
      },
      "millones": {
        "heading": "Antes de jugar, mira cómo se cuenta de millón en millón.",
        "slides": [
          {
            "title": "Un millón",
            "text": "Un millón tiene seis ceros: 1.000.000."
          },
          {
            "title": "Saltos de un millón",
            "text": "Contar de millón en millón quiere decir sumar un millón cada vez."
          }
        ],
        "real": {
          "title": "Millones en tu vida",
          "items": [
            {
              "icon": "🏙️",
              "text": "Una ciudad grande tiene más de un millón de habitantes."
            },
            {
              "icon": "🌍",
              "text": "La población de algunos países se cuenta en millones."
            },
            {
              "icon": "🎁",
              "text": "Un premio puede ser de un millón de euros."
            }
          ]
        }
      },
      "salto9": {
        "heading": "Antes de jugar, mira qué pasa cuando una cifra llega a 9.",
        "slides": [
          {
            "title": "El 9 salta a 0",
            "text": "Cuando una cifra llega a 9 y sube, vuelve a 0."
          },
          {
            "title": "La de al lado sube",
            "text": "La cifra de la izquierda sube una unidad. Así: 19, 20."
          }
        ],
        "real": {
          "title": "El salto del 9 en tu vida",
          "items": [
            {
              "icon": "⏰",
              "text": "El reloj pasa de las 9:59 a las 10:00."
            },
            {
              "icon": "🔢",
              "text": "En el cuentakilómetros, una cifra que llega a 9 vuelve a 0."
            },
            {
              "icon": "📅",
              "text": "El año 2019 pasa a 2020."
            }
          ]
        }
      },
      "decimales": {
        "heading": "Antes de jugar, mira cómo se cuentan los decimales.",
        "slides": [
          {
            "title": "Cada paso es una décima",
            "text": "Un decimal sube de una décima en una décima: 0,1, 0,2, 0,3…"
          },
          {
            "title": "Diez décimas son una unidad",
            "text": "Diez décimas forman un entero: 0,9 más 0,1 son 1."
          }
        ],
        "real": {
          "title": "Decimales en tu vida",
          "items": [
            {
              "icon": "💶",
              "text": "Un precio de 2,50 euros tiene céntimos."
            },
            {
              "icon": "📏",
              "text": "Diez milímetros son un centímetro."
            },
            {
              "icon": "🥛",
              "text": "Un litro son diez decilitros."
            }
          ]
        }
      },
      "centesimas": {
        "heading": "Antes de jugar, mira cómo se cuentan las centésimas.",
        "slides": [
          {
            "title": "Cada paso es una centésima",
            "text": "Una centésima es 0,01. El contador sube: 0,01, 0,02, 0,03…"
          },
          {
            "title": "Cien centésimas son un entero",
            "text": "Cien centésimas forman una unidad: 0,99 más 0,01 son 1."
          }
        ],
        "real": {
          "title": "Centésimas en tu vida",
          "items": [
            {
              "icon": "💶",
              "text": "Un céntimo es una centésima de euro."
            },
            {
              "icon": "📏",
              "text": "Un centímetro es una centésima de metro."
            },
            {
              "icon": "🏃",
              "text": "Las carreras se miden en centésimas de segundo."
            }
          ]
        }
      }
    },
    title: '🔢 Los números',
    /* The subtitle on the menu: this page's card in the numbers hub. */
    hubSubtitle: 'Contar números',
    instructionMenu: 'Elige cómo quieres contar',

    activity: {
      uno: { name: 'De uno en uno', detail: '1, 2, 3, 4…' },
      dos: { name: 'De dos en dos', detail: '2, 4, 6, 8…' },
      tres: { name: 'De tres en tres', detail: '3, 6, 9, 12…' },
      cinco: { name: 'De 5 en 5', detail: '5, 10, 15, 20…' },
      marcos5: { name: 'De 5 en 5 con marcos', detail: 'Un marco de 5 por salto' },
      diez: { name: 'De 10 en 10', detail: '10, 20, 30, 40…' },
      cien: { name: 'De 100 en 100', detail: '100, 200, 300…' },
      mil: { name: 'De 1.000 en 1.000', detail: '1.000, 2.000, 3.000…' },
      millones: { name: 'Contar millones', detail: '1.000.000, 2.000.000…' },
      salto9: { name: 'El salto del 9 al 0', detail: 'Cuando una cifra llega a 9, salta a 0.' },
      decimales: { name: 'Contar decimales', detail: '0,1 · 0,2 · 0,3…' },
      centesimas: { name: 'Contar centésimas', detail: '0,01 · 0,02 · 0,03…' }
    },

    /* Contador: la pantalla donde se ve el salto antes de jugar. */
    lineTotal: 'En total: {total}',

    /* Preguntas de la serie. */
    promptUp: 'Contamos de {step} en {step}. ¿Qué número sigue?',
    promptDown: 'Contamos hacia atrás de {step} en {step}. ¿Qué número sigue?',
    promptSaltoUp: '¿Qué número viene después?',
    promptSaltoDown: '¿Qué número viene antes?',
    seqAria: '{list} y un número que falta',
    legendSalto: 'Si una cifra llega a 9 y sube, pasa a 0. La cifra de su izquierda suma 1.',
    legendSaltoDown: 'Si una cifra baja de 0, pasa a 9. La cifra de su izquierda resta 1.',

    /* Pistas: nunca dan la respuesta, dicen qué mirar. */
    hintUp: 'Mira cuánto sube cada número. Repite ese mismo salto.',
    hintDown: 'Mira cuánto baja cada número. Repite ese mismo salto.',
    hintUpDigit: 'Mira la cifra de la derecha y cuenta hacia delante desde {last}. Repite el mismo salto.',
    hintDownDigit: 'Mira la cifra de la derecha y cuenta hacia atrás desde {last}. Repite el mismo salto.',
    hintSalto: 'Si una cifra llega a 9 y sube, pasa a 0. La de su izquierda suma 1.',
    hintSaltoDown: 'Si una cifra baja de 0, pasa a 9. La de su izquierda resta 1.',
    /* Pistas de las preguntas que cruzan la unidad (de ,9 a la unidad y de la unidad a ,1). */
    hintCruceUpNueve: 'Si los decimales llegan a {nines}, sube la unidad.',
    hintCruceUpUnidad: 'Justo después de la unidad, los decimales empiezan en {first}.',
    hintCruceDownNueve: 'Cuando la unidad baja, los decimales pasan a {nines}.',
    hintCruceDownUnidad: 'Si los decimales bajan a 0, la unidad se queda.',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',

    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',

    refuerzoTitulo: 'Refuerzo',
    refuerzoIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',

    /* Textos que lee el dibujo compartido de las cifras (assets/js/place-value.js). */
    grupoEtq: { 0: '', 1: 'miles', 2: 'millones', 3: 'mil millones', 4: 'billones' },
    leyendaUnidadesTxt: 'unidades',
    leyendaDecenasTxt: 'decenas',
    leyendaCentenasTxt: 'centenas'
  }, 'es');
})();
