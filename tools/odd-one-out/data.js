/* ============================================================
   Datos: ¿Qué no encaja? (razonamiento — coherencia temática).
   Formato: DATA[locale] = { perRound, levels: [{ id,
     descKey, stars, grupos: [{ common: string[2], intruso }] }] }
   'comunes' son 2 pictos del mismo grupo; 'intruso' es el que no
   pertenece y el que hay que touch (3 opciones en pantalla en total).
   Los pictos son emojis: iguales en es/en (la coherencia es visual,
   no lingüística). descKey apunta al texto registrado en strings.js
   (App.i18n.t) que sirve de name de la actividad.
   Para ampliar: añadir grupos, y cada picto nuevo a DRAWING_NAMES. app.js usa DATA[App.i18n.locale()].
   ============================================================ */
const LEVELS = [
  {
    id: 1,
    descKey: 'nivel1Desc',
    stars: 1,
    groups: [
      { common: ['🐶', '🐱'], oddOne: '👕' },
      { common: ['🍎', '🍞'], oddOne: '🚗' },
      { common: ['🚗', '🚌'], oddOne: '🍎' },
      { common: ['👕', '👖'], oddOne: '🐶' },
      { common: ['🎸', '🥁'], oddOne: '🍌' },
      { common: ['🍎', '🍌'], oddOne: '🚌' },
      { common: ['🛏️', '🪑'], oddOne: '🐱' },
      { common: ['⚽', '🏀'], oddOne: '🧦' },
      { common: ['🔨', '🔧'], oddOne: '🍇' },
      { common: ['☕', '🧃'], oddOne: '⚽' },
      { common: ['🐝', '🦋'], oddOne: '🎸' },
      { common: ['🌸', '🌹'], oddOne: '🔨' },
      { common: ['📺', '💻'], oddOne: '🌹' },
      { common: ['🐦', '🦅'], oddOne: '📺' },
      { common: ['🍰', '🍩'], oddOne: '🦅' }
    ]
  },
  {
    id: 2,
    descKey: 'nivel2Desc',
    stars: 2,
    groups: [
      { common: ['🍎', '🍌'], oddOne: '🥕' },
      { common: ['🥕', '🥦'], oddOne: '🍎' },
      { common: ['🐶', '🐱'], oddOne: '🦁' },
      { common: ['🦁', '🐘'], oddOne: '🐶' },
      { common: ['🧥', '🧣'], oddOne: '👕' },
      { common: ['👕', '🩳'], oddOne: '🧥' },
      { common: ['🚗', '🚌'], oddOne: '✈️' },
      { common: ['✈️', '🚁'], oddOne: '🚗' },
      { common: ['⚽', '🏀'], oddOne: '🏊' },
      { common: ['🏊', '🤿'], oddOne: '⚽' },
      { common: ['🎸', '🎻'], oddOne: '🥁' },
      { common: ['🥁', '🎹'], oddOne: '🎸' },
      { common: ['🍦', '🍧'], oddOne: '🍰' },
      { common: ['🍰', '🥧'], oddOne: '🍦' },
      { common: ['🐦', '🦅'], oddOne: '🐟' }
    ]
  },
  {
    id: 3,
    descKey: 'nivel3Desc',
    stars: 3,
    groups: [
      { common: ['🍎', '🍓'], oddOne: '🍌' },
      { common: ['🍌', '🍋'], oddOne: '🍓' },
      { common: ['🐦', '🦋'], oddOne: '🐟' },
      { common: ['🐟', '🐬'], oddOne: '🦋' },
      { common: ['🧊', '❄️'], oddOne: '🔥' },
      { common: ['🔥', '☀️'], oddOne: '❄️' },
      { common: ['🍳', '🍽️'], oddOne: '🧼' },
      { common: ['🧼', '🧴'], oddOne: '🍳' },
      { common: ['🧦', '👟'], oddOne: '🎩' },
      { common: ['🎩', '👒'], oddOne: '🧦' },
      { common: ['🍍', '🥭'], oddOne: '🍎' },
      { common: ['🍎', '🍐'], oddOne: '🍍' },
      { common: ['🐮', '🐷'], oddOne: '🦁' },
      { common: ['🦁', '🐯'], oddOne: '🐮' },
      { common: ['🚲', '🏍️'], oddOne: '🚗' }
    ]
  }
];

/* The name of each drawing, [es, en]: a screen reader says it for the option. */
const DRAWING_NAMES = {
  '🐶': ['Perro', 'Dog'],
  '🐱': ['Gato', 'Cat'],
  '👕': ['Camiseta', 'T-shirt'],
  '🍎': ['Manzana', 'Apple'],
  '🍞': ['Pan', 'Bread'],
  '🚗': ['Coche', 'Car'],
  '🚌': ['Autobús', 'Bus'],
  '👖': ['Pantalón', 'Trousers'],
  '🎸': ['Guitarra', 'Guitar'],
  '🥁': ['Tambor', 'Drum'],
  '🍌': ['Plátano', 'Banana'],
  '🛏️': ['Cama', 'Bed'],
  '🪑': ['Silla', 'Chair'],
  '⚽': ['Balón de fútbol', 'Football'],
  '🏀': ['Balón de baloncesto', 'Basketball'],
  '🧦': ['Calcetines', 'Socks'],
  '🔨': ['Martillo', 'Hammer'],
  '🔧': ['Llave inglesa', 'Spanner'],
  '🍇': ['Uvas', 'Grapes'],
  '☕': ['Café', 'Coffee'],
  '🧃': ['Zumo', 'Juice'],
  '🐝': ['Abeja', 'Bee'],
  '🦋': ['Mariposa', 'Butterfly'],
  '🌸': ['Flor rosa', 'Pink flower'],
  '🌹': ['Rosa', 'Rose'],
  '📺': ['Televisor', 'Television'],
  '💻': ['Ordenador', 'Computer'],
  '🐦': ['Pájaro', 'Bird'],
  '🦅': ['Águila', 'Eagle'],
  '🍰': ['Tarta', 'Cake'],
  '🍩': ['Rosquilla', 'Doughnut'],
  '🥕': ['Zanahoria', 'Carrot'],
  '🥦': ['Brócoli', 'Broccoli'],
  '🦁': ['León', 'Lion'],
  '🐘': ['Elefante', 'Elephant'],
  '🧥': ['Abrigo', 'Coat'],
  '🧣': ['Bufanda', 'Scarf'],
  '🩳': ['Pantalón corto', 'Shorts'],
  '✈️': ['Avión', 'Plane'],
  '🚁': ['Helicóptero', 'Helicopter'],
  '🏊': ['Nadar', 'Swimming'],
  '🤿': ['Bucear', 'Diving'],
  '🎻': ['Violín', 'Violin'],
  '🎹': ['Piano', 'Piano'],
  '🍦': ['Helado de cucurucho', 'Ice cream cone'],
  '🍧': ['Granizado', 'Shaved ice'],
  '🥧': ['Pastel', 'Pie'],
  '🐟': ['Pez', 'Fish'],
  '🍓': ['Fresa', 'Strawberry'],
  '🍋': ['Limón', 'Lemon'],
  '🐬': ['Delfín', 'Dolphin'],
  '🧊': ['Hielo', 'Ice'],
  '❄️': ['Copo de nieve', 'Snowflake'],
  '🔥': ['Fuego', 'Fire'],
  '☀️': ['Sol', 'Sun'],
  '🍳': ['Sartén con huevo', 'Frying pan with egg'],
  '🍽️': ['Plato y cubiertos', 'Plate and cutlery'],
  '🧼': ['Jabón', 'Soap'],
  '🧴': ['Bote de crema', 'Lotion bottle'],
  '👟': ['Zapatilla', 'Trainer'],
  '🎩': ['Sombrero de copa', 'Top hat'],
  '👒': ['Sombrero de paja', 'Straw hat'],
  '🍍': ['Piña', 'Pineapple'],
  '🥭': ['Mango', 'Mango'],
  '🍐': ['Pera', 'Pear'],
  '🐮': ['Vaca', 'Cow'],
  '🐷': ['Cerdo', 'Pig'],
  '🐯': ['Tigre', 'Tiger'],
  '🚲': ['Bicicleta', 'Bicycle'],
  '🏍️': ['Moto', 'Motorbike']
};

function namesOf(side) {
  const names = {};
  Object.keys(DRAWING_NAMES).forEach(function (picto) { names[picto] = DRAWING_NAMES[picto][side]; });
  return names;
}

const DATA = {
  es: { perRound: 10, levels: LEVELS, names: namesOf(0) },
  en: { perRound: 10, levels: LEVELS, names: namesOf(1) }
};
