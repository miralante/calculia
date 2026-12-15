/* ============================================================
   Calculia — Textos de Números Romanos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html según App.i18n.locale().
   ============================================================
   Flujo (assets/js/activity-flow.js, modo 'options'): explicación
   (introCard y los símbolos), ejemplos de la vida real (los
   números romanos famosos), recordatorio (la tabla I/V/X y las
   reglas) y test (una pregunta por pantalla). Las claves de
   ui.hintPrefix, ui.wrongPrefix y ui.rightPrefix sobrescriben los
   textos por defecto del motor para las pistas y la explicación.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "🏛️ Números Romanos",
    "instruction": "Aprende los números romanos y úsalos para reconocer los siglos.",

    /* ---------- Explicación ---------- */
    "introTitle": "Qué son los números romanos",
    "introText": "Un sistema antiguo que aún se usa en relojes y monumentos.",

    /* ---------- Vida real: números romanos famosos ---------- */
    "introFamousTitle": "Un número romano famoso",
    "famousNext": "Aprender la regla →",

    /* ---------- Recordatorio (el valor de cada letra) ---------- */
    "referenceTitle": "Recuerda el valor de cada letra",
    "referenceText": "Delante de una mayor, resta. Detrás, suma.",
    "referenceNext": "Empezar a practicar →",
    "symbol{I}": "I vale 1",
    "symbol{V}": "V vale 5",
    "symbol{X}": "X vale 10",
    "ruleSubtract": "Si una letra menor va DELANTE de una mayor, resta:",
    "ruleAdd": "Si va DETRÁS, suma:",

    /* ---------- Preguntas ---------- */
    "whichNumber": "¿Qué número es?",
    "whichCenturyNumber": "¿En qué siglo estamos?",
    "whichRoman": "¿Qué número romano es este?",
    "whichMonarchNumber": "¿Qué número tiene su nombre?",
    "centuryRomanLabel": "Siglo {roman}",

    /* Textos del flujo para cada respuesta: la pista de la primera
       equivocación, la explicación de la segunda y la confirmación
       de la correcta. */
    "ui": {
      "hintPrefix": "🤔 Pista: ",
      "wrongPrefix": "❌ No es ese. Fíjate en los colores: ",
      "rightPrefix": "✅ ¡Correcto! "
    },

    /* Pistas Socráticas por letra: guían la mecánica en vez de repetir el número. */
    "pistaI":  "«{elegida}» no es la cantidad: ¿cuántas I ves? ¿Cuánto vale cada I?",
    "pistaV":  "«{elegida}» no cuadra: ¿hay una V? ¿Cuánto vale?",
    "pistaX":  "«{elegida}» no cuadra: ¿hay una X? ¿Cuánto vale?",
    "pistaIV": "«{elegida}» no es la lectura: una I va DELANTE de una V. ¿Suma o resta?",
    "pistaIX": "«{elegida}» no es la lectura: una I va DELANTE de una X. ¿Suma o resta?",
    "pistaXI": "«{elegida}» no suma bien: hay una X y una I detrás. ¿Cuánto suman 10 + 1?",
    "pistaGeneral": "«{elegida}» no es la lectura: cuenta letra a letra. ¿Cuáles suman y cuáles restan?",

    /* Símbolos de la explicación: cada letra con su rol y un ejemplo de uso.
       Las menciones de letras usan los marcadores {I}, {V}, {X}; app.js los
       sustituye por spans coloreados (azul, verde, naranja), y la I que resta
       en IV e IX va en rojo. */
    "carousel": {
      "i": { "label": "I", "caption": "La {I} vale {i}." },
      "v": { "label": "V", "caption": "La {V} vale {v}." },
      "x": { "label": "X", "caption": "La {X} vale {x}." },
      "iv": { "label": "IV", "caption": "Si la {I} va delante, resta: {v} − {i} = {i4}." },
      "ix": { "label": "IX", "caption": "Si la {I} va delante, resta: {x} − {i} = {i9}." },
      "vi": { "label": "VI", "caption": "Si la {I} va detrás, suma: {v} + {i} = {i6}." },
      "xi": { "label": "XI", "caption": "Si la {I} va detrás, suma: {x} + {i} = {i11}." }
    },

    /* Números romanos famosos. Cada frase termina en ":"; la fórmula
       coloreada ("10+10=20, 20+1=21") se genera en stages.js a partir del
       número romano. */
    "famous": {
      "century19": "En el siglo XIX se inventó el teléfono:",
      "century20": "El siglo XX, el de la llegada a la Luna:",
      "century21": "El siglo en que vivimos:",
      "clock11": "En muchos relojes, las 11 se marcan así:",
      "clock12": "En muchos relojes, las 12 se marcan así:",
      "carlos3": "Rey de España. Las tres {I} suman:",
      "isabel2": "Reina de España. Las dos {I} suman:",
      "felipe6": "Rey de España desde 2014. La {I} suma:",
      "henry8": "Rey de Inglaterra. Las {I} suman:"
    },

    /* Ordinales para siglos y monarcas (el audio de la pregunta los usa en
       lugar de leer las letras, que sonaría como 'uve-ié'). */
    "ordinales": {
      "1": "primero",  "2": "segundo",   "3": "tercero",   "4": "cuarto",
      "5": "quinto",   "6": "sexto",     "7": "séptimo",   "8": "octavo",
      "9": "noveno",   "10": "décimo",   "11": "undécimo", "12": "duodécimo",
      "13": "decimotercero", "14": "decimocuarto", "15": "decimoquinto",
      "16": "decimosexto",   "17": "decimoséptimo","18": "decimoctavo",
      "19": "decimonoveno",  "20": "vigésimo",    "21": "vigésimo primero"
    },
    /* Cardinales 1-21 para el modo numberToRoman: el enunciado es un número
       decimal y se pronuncia como cardinal ("diecinueve"). */
    "cardinales": {
      "1": "uno",     "2": "dos",      "3": "tres",     "4": "cuatro",
      "5": "cinco",   "6": "seis",     "7": "siete",    "8": "ocho",
      "9": "nueve",   "10": "diez",    "11": "once",    "12": "doce",
      "13": "trece",  "14": "catorce", "15": "quince",  "16": "dieciséis",
      "17": "diecisiete", "18": "dieciocho", "19": "diecinueve",
      "20": "veinte", "21": "veintiuno"
    },

    /* Contexto por siglo y por monarca (texto que acompaña a la pregunta). */
    "centuryContext": {
      "5":  "En el siglo V cayó el Imperio Romano de Occidente.",
      "15": "En el siglo XV, Cristóbal Colón llegó a América.",
      "18": "En el siglo XVIII reinó el Rey Carlos III.",
      "19": "En el siglo XIX reinaron Fernando VII e Isabel II.",
      "20": "En el siglo XX, las personas pisaron la Luna por primera vez.",
      "21": "El siglo XXI es el siglo en que vivimos. Empezó en el año 2001."
    },
    "monarchContext": {
      "m1": "Isabel I fue Reina de Castilla. Ayudó a preparar el viaje de Cristóbal Colón a América.",
      "m2": "Isabel II fue Reina de España en el siglo XIX.",
      "m3": "Carlos III fue Rey de España en el siglo XVIII.",
      "m4": "Felipe IV fue Rey de España. En su corte trabajó el pintor Velázquez.",
      "m5": "Felipe V fue el primer Rey Borbón de España.",
      "m6": "Felipe VI es el Rey de España desde el año 2014.",
      "m7": "Fernando VII fue Rey de España en el siglo XIX.",
      "m8": "Alfonso VIII fue Rey de Castilla en la Edad Media."
    }
  }, 'es');
})();
