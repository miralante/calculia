/* ============================================================
   Calculia — Diagramas de Ben — datos
   A Ben diagram has two circles. Each circle is a rule about
   everyday objects: an object is inside the circle when it follows the
   rule. Each object has a flag for every rule it follows (fruit, animal,
   red, yellow, flies), a theme (the kind of thing it is) and a picture.
   The flags are tested in app.js; the words are in strings.<locale>.js.

   The explanation draws the circles with fruits and red things.
   Its eight objects sit in fixed spots (app.js, SLOTS), two per region.
   Its slides are:
     sets     the diagram with the objects in place (no taps)
     pick     the user taps the objects of the region `mode`:
              'union' (in either circle), 'inter' (in both) or
              'outside' (in neither).

   Test: the test draws one pair of rules from `pairs` and `quota` objects from
   each of its four regions (ten in all). The objects change from round to round,
   and app.js prefers a different theme for each object of a round, so the test
   does not repeat itself. The user says where each object goes (see app.js).

   The pictures are drawn here, as SVG, in one style: a 100 × 100 box, a dark
   outline of 3 units and flat colours. They are not emoji, so they look the
   same on every device.
   ============================================================ */

/* One picture: the drawing `body` inside the 100 × 100 box, with the outline. */
function art(body) {
  return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
    '<g stroke="#33302e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' + body + '</g></svg>';
}

var DATA = {
  /* The rules of the explanation: the first circle and the second circle. */
  sets: { a: 'fruit', b: 'red' },

  /* The objects of the explanation, two per region (see app.js, SLOTS). */
  example: {
    ab: ['apple', 'strawberry'],
    a: ['banana', 'grapes'],
    b: ['firetruck', 'balloon'],
    out: ['ball', 'frog']
  },

  concepts: [
    { id: 'sets', kind: 'sets' },
    { id: 'union', kind: 'pick', mode: 'union' },
    { id: 'inter', kind: 'pick', mode: 'inter' },
    { id: 'outside', kind: 'pick', mode: 'outside' }
  ],

  /* The pairs of rules the game draws from. */
  pairs: [
    { a: 'fruit', b: 'red' },
    { a: 'fruit', b: 'yellow' },
    { a: 'animal', b: 'flies' },
    { a: 'animal', b: 'red' },
    { a: 'animal', b: 'yellow' }
  ],

  /* Objects per region in each round of the test: ten in all. The smallest region of the
     pairs (both rules, 'ab') has two objects, so it gets two. */
  quota: { a: 3, ab: 2, b: 3, out: 2},

  /* The objects. A flag is true when the object follows that rule.
     `theme` is the kind of thing it is: a round prefers one object of each theme. */
  objects: [
    /* Fruit */
    { id: 'apple', theme: 'fruit', fruit: true, red: true, pic: art(
      '<path d="M50 34 C36 24 16 30 16 54 C16 76 32 90 50 84 C68 90 84 76 84 54 C84 30 64 24 50 34 Z" fill="#e0463c"/>' +
      '<path d="M50 34 Q50 24 56 16" fill="none"/>' +
      '<path d="M50 30 Q52 14 66 12 Q62 26 50 30 Z" fill="#4caf50"/>' +
      '<ellipse cx="30" cy="54" rx="4" ry="9" fill="#fff" stroke="none" opacity=".6"/>') },
    { id: 'strawberry', theme: 'fruit', fruit: true, red: true, pic: art(
      '<path d="M50 90 C30 82 18 64 22 46 C26 34 74 34 78 46 C82 64 70 82 50 90 Z" fill="#e0463c"/>' +
      '<path d="M28 40 L40 46 L50 36 L60 46 L72 40 L64 32 L50 30 L36 32 Z" fill="#4caf50"/>' +
      '<g fill="#fff3c4" stroke="none"><circle cx="36" cy="56" r="2"/><circle cx="50" cy="54" r="2"/><circle cx="64" cy="56" r="2"/><circle cx="42" cy="68" r="2"/><circle cx="58" cy="68" r="2"/><circle cx="50" cy="78" r="2"/></g>') },
    { id: 'banana', theme: 'fruit', fruit: true, yellow: true, pic: art(
      '<path d="M16 26 Q22 74 84 74 Q90 72 84 66 Q44 66 34 28 Q32 22 24 22 Q18 22 16 26 Z" fill="#f5c242"/>' +
      '<path d="M84 66 L90 58" fill="none" stroke="#8d5a3b" stroke-width="4"/>') },
    { id: 'lemon', theme: 'fruit', fruit: true, yellow: true, pic: art(
      '<circle cx="16" cy="54" r="4" fill="#f5c242"/><circle cx="84" cy="54" r="4" fill="#f5c242"/>' +
      '<ellipse cx="50" cy="54" rx="34" ry="24" fill="#f5c242"/>' +
      '<path d="M52 32 Q58 16 74 18 Q66 30 52 32 Z" fill="#4caf50"/>' +
      '<ellipse cx="38" cy="44" rx="6" ry="3" fill="#fff" stroke="none" opacity=".6" transform="rotate(-20 38 44)"/>') },
    { id: 'grapes', theme: 'fruit', fruit: true, pic: art(
      '<path d="M50 34 L50 22" fill="none"/>' +
      '<path d="M50 24 Q62 10 76 18 Q64 28 50 24 Z" fill="#4caf50"/>' +
      '<g fill="#8e63c9"><circle cx="40" cy="44" r="8"/><circle cx="58" cy="44" r="8"/><circle cx="32" cy="60" r="8"/><circle cx="50" cy="60" r="8"/><circle cx="68" cy="60" r="8"/><circle cx="42" cy="76" r="8"/><circle cx="60" cy="76" r="8"/></g>') },

    /* Animals */
    { id: 'dog', theme: 'animals', animal: true, pic: art(
      '<path d="M24 56 Q10 46 14 34" fill="none" stroke="#c98a52" stroke-width="6"/>' +
      '<rect x="30" y="68" width="8" height="18" rx="3" fill="#c98a52"/><rect x="60" y="68" width="8" height="18" rx="3" fill="#c98a52"/>' +
      '<ellipse cx="50" cy="60" rx="28" ry="16" fill="#c98a52"/>' +
      '<circle cx="74" cy="42" r="14" fill="#c98a52"/>' +
      '<ellipse cx="68" cy="32" rx="6" ry="11" fill="#8d5a3b" transform="rotate(20 68 32)"/>' +
      '<ellipse cx="86" cy="50" rx="7" ry="5" fill="#e8c39e"/>' +
      '<circle cx="90" cy="48" r="2.5" fill="#33302e"/>' +
      '<circle cx="76" cy="38" r="2.5" fill="#33302e" stroke="none"/>') },
    { id: 'cat', theme: 'animals', animal: true, pic: art(
      '<path d="M76 64 Q94 62 90 44" fill="none" stroke="#9aa3ad" stroke-width="7"/>' +
      '<rect x="32" y="68" width="8" height="16" rx="3" fill="#9aa3ad"/><rect x="60" y="68" width="8" height="16" rx="3" fill="#9aa3ad"/>' +
      '<ellipse cx="50" cy="62" rx="26" ry="16" fill="#9aa3ad"/>' +
      '<circle cx="32" cy="46" r="15" fill="#9aa3ad"/>' +
      '<path d="M19 40 L20 22 L34 33 Z" fill="#9aa3ad"/><path d="M34 33 L44 22 L45 40 Z" fill="#9aa3ad"/>' +
      '<circle cx="26" cy="45" r="2.5" fill="#33302e" stroke="none"/><circle cx="38" cy="45" r="2.5" fill="#33302e" stroke="none"/>' +
      '<path d="M30 51 L34 51 L32 54 Z" fill="#e0463c"/>') },
    { id: 'frog', theme: 'animals', animal: true, pic: art(
      '<ellipse cx="18" cy="78" rx="9" ry="6" fill="#4caf50"/><ellipse cx="82" cy="78" rx="9" ry="6" fill="#4caf50"/>' +
      '<ellipse cx="50" cy="62" rx="32" ry="20" fill="#4caf50"/>' +
      '<circle cx="34" cy="40" r="10" fill="#fff"/><circle cx="66" cy="40" r="10" fill="#fff"/>' +
      '<circle cx="35" cy="41" r="4" fill="#33302e" stroke="none"/><circle cx="65" cy="41" r="4" fill="#33302e" stroke="none"/>' +
      '<path d="M30 62 Q50 76 70 62" fill="none"/>') },
    { id: 'chick', theme: 'animals', animal: true, yellow: true, pic: art(
      '<path d="M44 80 L44 90 M58 80 L58 90" fill="none" stroke="#f08a24" stroke-width="3"/>' +
      '<ellipse cx="50" cy="60" rx="28" ry="22" fill="#f5c242"/>' +
      '<circle cx="54" cy="36" r="16" fill="#f5c242"/>' +
      '<ellipse cx="40" cy="62" rx="11" ry="8" fill="#e0ad2a"/>' +
      '<path d="M68 36 L82 40 L68 44 Z" fill="#f08a24"/>' +
      '<circle cx="60" cy="32" r="2.5" fill="#33302e" stroke="none"/>') },
    { id: 'crab', theme: 'animals', animal: true, red: true, pic: art(
      '<path d="M30 62 L14 72 M30 70 L20 84 M70 62 L86 72 M70 70 L80 84" fill="none"/>' +
      '<circle cx="16" cy="44" r="10" fill="#e0463c"/><circle cx="84" cy="44" r="10" fill="#e0463c"/>' +
      '<path d="M42 48 L40 34 M58 48 L60 34" fill="none"/>' +
      '<circle cx="40" cy="32" r="4" fill="#fff"/><circle cx="60" cy="32" r="4" fill="#fff"/>' +
      '<ellipse cx="50" cy="60" rx="28" ry="16" fill="#e0463c"/>') },
    { id: 'bird', theme: 'animals', animal: true, flies: true, pic: art(
      '<path d="M44 74 L44 86 M58 74 L58 86" fill="none" stroke="#f08a24" stroke-width="3"/>' +
      '<path d="M26 52 L8 42 L12 62 Z" fill="#3b8fd9"/>' +
      '<ellipse cx="50" cy="58" rx="24" ry="18" fill="#3b8fd9"/>' +
      '<circle cx="72" cy="40" r="13" fill="#3b8fd9"/>' +
      '<path d="M34 56 Q46 38 62 52 Q50 64 34 56 Z" fill="#9fd3f7"/>' +
      '<path d="M83 38 L94 42 L83 46 Z" fill="#f08a24"/>' +
      '<circle cx="76" cy="36" r="2.5" fill="#33302e" stroke="none"/>') },
    { id: 'butterfly', theme: 'animals', animal: true, flies: true, pic: art(
      '<path d="M48 48 Q28 14 14 26 Q8 44 48 50 Z" fill="#f4a6b8"/><path d="M52 48 Q72 14 86 26 Q92 44 52 50 Z" fill="#f4a6b8"/>' +
      '<path d="M48 54 Q30 58 24 78 Q40 86 48 60 Z" fill="#c9a6e6"/><path d="M52 54 Q70 58 76 78 Q60 86 52 60 Z" fill="#c9a6e6"/>' +
      '<path d="M49 40 Q44 26 38 24 M51 40 Q56 26 62 24" fill="none"/>' +
      '<rect x="47" y="40" width="6" height="42" rx="3" fill="#33302e"/>' +
      '<g fill="#fff" stroke="none"><circle cx="26" cy="36" r="4"/><circle cx="74" cy="36" r="4"/></g>') },
    { id: 'bee', theme: 'animals', animal: true, yellow: true, flies: true, pic: art(
      '<ellipse cx="42" cy="32" rx="10" ry="7" fill="#e8f7ff"/><ellipse cx="58" cy="32" rx="10" ry="7" fill="#e8f7ff"/>' +
      '<path d="M20 58 L8 54 L20 50 Z" fill="#33302e"/>' +
      '<ellipse cx="46" cy="60" rx="28" ry="17" fill="#f5c242"/>' +
      '<path d="M36 46 L36 72 M52 44 L52 76" fill="none" stroke="#33302e" stroke-width="6"/>' +
      '<circle cx="76" cy="58" r="10" fill="#f5c242"/>' +
      '<circle cx="80" cy="54" r="2.5" fill="#33302e" stroke="none"/>') },
    { id: 'ladybug', theme: 'animals', animal: true, red: true, flies: true, pic: art(
      '<path d="M32 58 L20 52 M32 68 L18 72 M68 58 L80 52 M68 68 L82 72" fill="none"/>' +
      '<circle cx="50" cy="58" r="24" fill="#e0463c"/>' +
      '<circle cx="50" cy="32" r="10" fill="#33302e"/>' +
      '<path d="M50 36 L50 82" fill="none" stroke-width="2"/>' +
      '<g fill="#33302e" stroke="none"><circle cx="40" cy="54" r="4"/><circle cx="60" cy="54" r="4"/><circle cx="42" cy="68" r="4"/><circle cx="58" cy="68" r="4"/></g>') },
    { id: 'fish', theme: 'animals', animal: true, pic: art(
      '<path d="M72 50 L92 34 L92 66 Z" fill="#f08a24"/>' +
      '<path d="M40 34 Q48 20 60 34 Z" fill="#f08a24"/>' +
      '<ellipse cx="46" cy="50" rx="28" ry="18" fill="#f08a24"/>' +
      '<circle cx="30" cy="46" r="5" fill="#fff"/><circle cx="30" cy="46" r="2.5" fill="#33302e" stroke="none"/>' +
      '<path d="M18 56 Q22 60 26 56" fill="none"/>') },

    /* Vehicles */
    { id: 'firetruck', theme: 'vehicles', red: true, pic: art(
      '<rect x="50" y="28" width="26" height="8" rx="2" fill="#cfd6dd"/>' +
      '<rect x="44" y="38" width="42" height="40" rx="4" fill="#e0463c"/>' +
      '<rect x="14" y="50" width="30" height="28" rx="6" fill="#e0463c"/>' +
      '<rect x="20" y="56" width="12" height="10" rx="2" fill="#9fd3f7"/>' +
      '<circle cx="30" cy="80" r="8" fill="#33302e"/><circle cx="74" cy="80" r="8" fill="#33302e"/>' +
      '<circle cx="30" cy="80" r="3" fill="#cfd6dd"/><circle cx="74" cy="80" r="3" fill="#cfd6dd"/>') },
    { id: 'taxi', theme: 'vehicles', yellow: true, pic: art(
      '<path d="M12 66 L12 56 Q12 52 18 50 L28 44 Q32 40 40 40 L62 40 Q70 40 74 44 L84 52 Q88 54 88 58 L88 66 Z" fill="#f5c242"/>' +
      '<path d="M30 52 L38 46 L50 46 L50 54 L30 54 Z" fill="#9fd3f7"/>' +
      '<path d="M54 46 L66 46 L74 54 L54 54 Z" fill="#9fd3f7"/>' +
      '<rect x="44" y="32" width="16" height="8" rx="2" fill="#fff"/>' +
      '<circle cx="30" cy="68" r="8" fill="#33302e"/><circle cx="72" cy="68" r="8" fill="#33302e"/>' +
      '<circle cx="30" cy="68" r="3" fill="#cfd6dd"/><circle cx="72" cy="68" r="3" fill="#cfd6dd"/>') },
    { id: 'plane', theme: 'vehicles', flies: true, pic: art(
      '<path d="M40 50 L58 50 L44 80 L32 80 Z" fill="#9fd3f7"/>' +
      '<path d="M16 46 L22 30 L30 30 L26 46 Z" fill="#9fd3f7"/>' +
      '<rect x="12" y="44" width="76" height="14" rx="7" fill="#f2f6fa"/>' +
      '<g fill="#3b8fd9" stroke="none"><circle cx="56" cy="51" r="2.5"/><circle cx="66" cy="51" r="2.5"/><circle cx="76" cy="51" r="2.5"/></g>') },
    { id: 'bicycle', theme: 'vehicles', pic: art(
      '<circle cx="26" cy="68" r="16" fill="none" stroke-width="4"/><circle cx="74" cy="68" r="16" fill="none" stroke-width="4"/>' +
      '<path d="M26 68 L44 42 L62 42 L74 68 M44 42 L52 68 L62 42 M40 34 L48 34" fill="none" stroke="#3b8fd9" stroke-width="4"/>') },
    { id: 'boat', theme: 'vehicles', pic: art(
      '<path d="M50 62 L50 16" fill="none"/>' +
      '<path d="M52 18 L52 58 L80 58 Z" fill="#fff"/>' +
      '<path d="M14 62 L86 62 L76 82 L24 82 Z" fill="#8d5a3b"/>') },

    /* Nature */
    { id: 'sunflower', theme: 'nature', yellow: true, pic: art(
      '<path d="M50 76 L50 96" fill="none" stroke="#4caf50" stroke-width="5"/>' +
      '<path d="M50 86 Q66 84 70 72 Q56 72 50 86 Z" fill="#4caf50"/>' +
      '<g fill="#f5c242"><circle cx="76" cy="46" r="9"/><circle cx="68" cy="64" r="9"/><circle cx="50" cy="72" r="9"/><circle cx="32" cy="64" r="9"/><circle cx="24" cy="46" r="9"/><circle cx="32" cy="28" r="9"/><circle cx="50" cy="20" r="9"/><circle cx="68" cy="28" r="9"/></g>' +
      '<circle cx="50" cy="46" r="15" fill="#8d5a3b"/>') },
    { id: 'tree', theme: 'nature', pic: art(
      '<rect x="42" y="58" width="16" height="32" rx="3" fill="#8d5a3b"/>' +
      '<circle cx="34" cy="52" r="16" fill="#4caf50"/><circle cx="66" cy="52" r="16" fill="#4caf50"/>' +
      '<circle cx="50" cy="38" r="22" fill="#4caf50"/>') },
    { id: 'rose', theme: 'nature', red: true, pic: art(
      '<path d="M50 62 L50 94" fill="none" stroke="#4caf50" stroke-width="4"/>' +
      '<path d="M50 80 Q38 72 34 78 Q42 88 50 80 Z" fill="#4caf50"/>' +
      '<path d="M50 88 Q62 82 66 88 Q58 94 50 88 Z" fill="#4caf50"/>' +
      '<g fill="#e0463c"><circle cx="38" cy="36" r="13"/><circle cx="62" cy="36" r="13"/><circle cx="38" cy="52" r="13"/><circle cx="62" cy="52" r="13"/></g>' +
      '<circle cx="50" cy="44" r="12" fill="#b71c1c"/>') },
    { id: 'mushroom', theme: 'nature', red: true, pic: art(
      '<rect x="40" y="52" width="20" height="32" rx="7" fill="#f5ead6"/>' +
      '<path d="M14 54 Q18 16 50 16 Q82 16 86 54 Q50 62 14 54 Z" fill="#e0463c"/>' +
      '<g fill="#fff"><circle cx="34" cy="36" r="5"/><circle cx="56" cy="28" r="4"/><circle cx="70" cy="44" r="4"/></g>') },
    { id: 'cloud', theme: 'nature', pic: art(
      '<path d="M28 72 Q12 72 14 58 Q16 46 30 48 Q34 30 50 32 Q62 20 74 32 Q88 34 86 50 Q96 58 88 72 Z" fill="#f2f6fa"/>') },

    /* Toys and games */
    { id: 'ball', theme: 'toys', pic: art(
      '<circle cx="50" cy="50" r="34" fill="#fff"/>' +
      '<path d="M50 36 L50 18 M62 45 L78 40 M57 59 L66 74 M43 59 L34 74 M38 45 L22 40" fill="none"/>' +
      '<polygon points="50,36 62,45 57,59 43,59 38,45" fill="#33302e"/>') },
    { id: 'balloon', theme: 'toys', red: true, flies: true, pic: art(
      '<path d="M50 72 Q44 82 52 92" fill="none"/>' +
      '<path d="M46 68 L54 68 L50 74 Z" fill="#e0463c"/>' +
      '<ellipse cx="50" cy="40" rx="22" ry="27" fill="#e0463c"/>' +
      '<ellipse cx="40" cy="30" rx="4" ry="9" fill="#fff" stroke="none" opacity=".6" transform="rotate(20 40 30)"/>') },
    { id: 'kite', theme: 'toys', flies: true, pic: art(
      '<path d="M50 88 Q58 92 50 98" fill="none" stroke-width="2"/>' +
      '<path d="M50 12 L80 40 L50 88 L20 40 Z" fill="#3b8fd9"/>' +
      '<path d="M50 12 L50 88 M20 40 L80 40" fill="none" stroke-width="2"/>') },
    { id: 'teddy', theme: 'toys', pic: art(
      '<circle cx="30" cy="28" r="9" fill="#8d5a3b"/><circle cx="70" cy="28" r="9" fill="#8d5a3b"/>' +
      '<ellipse cx="30" cy="70" rx="7" ry="10" fill="#8d5a3b"/><ellipse cx="70" cy="70" rx="7" ry="10" fill="#8d5a3b"/>' +
      '<ellipse cx="50" cy="74" rx="22" ry="18" fill="#8d5a3b"/>' +
      '<circle cx="50" cy="42" r="22" fill="#8d5a3b"/>' +
      '<ellipse cx="50" cy="50" rx="10" ry="8" fill="#e8c39e"/>' +
      '<ellipse cx="50" cy="46" rx="4" ry="3" fill="#33302e"/>' +
      '<g fill="#33302e" stroke="none"><circle cx="41" cy="36" r="3"/><circle cx="59" cy="36" r="3"/></g>') },
    { id: 'drum', theme: 'toys', red: true, pic: art(
      '<path d="M38 14 L54 46 M62 14 L46 46" fill="none" stroke="#8d5a3b" stroke-width="4"/>' +
      '<rect x="22" y="46" width="56" height="30" fill="#e0463c"/>' +
      '<ellipse cx="50" cy="76" rx="28" ry="8" fill="#e0463c"/>' +
      '<ellipse cx="50" cy="46" rx="28" ry="8" fill="#fff"/>') },

    /* Food */
    { id: 'cake', theme: 'food', pic: art(
      '<rect x="18" y="56" width="64" height="26" rx="5" fill="#f5d6a0"/>' +
      '<rect x="24" y="44" width="52" height="16" rx="5" fill="#f4a6b8"/>' +
      '<rect x="48" y="26" width="4" height="18" fill="#3b8fd9"/>' +
      '<ellipse cx="50" cy="22" rx="3.5" ry="6" fill="#f5c242"/>') },
    { id: 'pizza', theme: 'food', pic: art(
      '<path d="M12 32 Q50 14 88 32 L50 90 Z" fill="#f5d6a0"/>' +
      '<path d="M12 32 Q50 14 88 32" fill="none" stroke="#c98a52" stroke-width="7"/>' +
      '<g fill="#4caf50"><circle cx="38" cy="44" r="4"/><circle cx="60" cy="42" r="4"/><circle cx="50" cy="58" r="4"/></g>') },
    { id: 'carrot', theme: 'food', pic: art(
      '<path d="M50 44 Q42 28 34 24 Q40 36 50 44 Z" fill="#4caf50"/>' +
      '<path d="M50 44 Q50 26 62 18 Q58 34 50 44 Z" fill="#4caf50"/>' +
      '<path d="M50 44 Q56 30 70 30 Q62 40 50 44 Z" fill="#4caf50"/>' +
      '<path d="M50 94 L38 44 Q50 32 62 44 Z" fill="#f08a24"/>' +
      '<path d="M42 60 L50 58 M46 74 L54 72" fill="none" stroke-width="2"/>') },
    { id: 'icecream', theme: 'food', pic: art(
      '<path d="M34 54 L50 94 L66 54 Z" fill="#f5d6a0"/>' +
      '<path d="M40 64 L60 64 M44 74 L56 74" fill="none" stroke-width="2"/>' +
      '<circle cx="50" cy="40" r="22" fill="#f4a6b8"/>') },

    /* Things */
    { id: 'chair', theme: 'things', pic: art(
      '<rect x="28" y="16" width="44" height="40" rx="5" fill="#c98a52"/>' +
      '<rect x="22" y="54" width="56" height="10" rx="3" fill="#c98a52"/>' +
      '<rect x="28" y="64" width="7" height="26" fill="#8d5a3b"/><rect x="65" y="64" width="7" height="26" fill="#8d5a3b"/>') },
    { id: 'shoe', theme: 'things', red: true, pic: art(
      '<path d="M14 70 L14 48 Q14 44 18 44 L40 44 L52 56 L78 60 Q88 62 88 72 L88 74 L14 74 Z" fill="#e0463c"/>' +
      '<rect x="12" y="72" width="78" height="8" rx="3" fill="#f2f6fa"/>' +
      '<path d="M30 50 L38 56 M36 46 L44 52" fill="none"/>') },
    { id: 'umbrella', theme: 'things', red: true, pic: art(
      '<path d="M50 16 L50 84 Q50 94 42 92" fill="none"/>' +
      '<path d="M12 52 Q14 16 50 16 Q86 16 88 52 Q76 44 66 52 Q56 44 50 52 Q44 44 34 52 Q24 44 12 52 Z" fill="#e0463c"/>') },
    { id: 'hat', theme: 'things', pic: art(
      '<rect x="28" y="28" width="44" height="36" rx="6" fill="#3b8fd9"/>' +
      '<ellipse cx="50" cy="66" rx="38" ry="8" fill="#3b8fd9"/>' +
      '<rect x="28" y="54" width="44" height="6" fill="#fff"/>') },
    { id: 'clock', theme: 'things', pic: art(
      '<circle cx="50" cy="50" r="34" fill="#fff"/>' +
      '<path d="M50 50 L50 30 M50 50 L64 58" fill="none" stroke-width="4"/>' +
      '<g fill="#33302e" stroke="none"><circle cx="50" cy="22" r="2.5"/><circle cx="78" cy="50" r="2.5"/><circle cx="50" cy="78" r="2.5"/><circle cx="22" cy="50" r="2.5"/></g>') },
    { id: 'lamp', theme: 'things', yellow: true, pic: art(
      '<rect x="48" y="50" width="4" height="30" fill="#8d5a3b"/>' +
      '<path d="M28 30 L72 30 L84 52 L16 52 Z" fill="#f5c242"/>' +
      '<ellipse cx="50" cy="84" rx="18" ry="5" fill="#8d5a3b"/>') },
    { id: 'book', theme: 'things', pic: art(
      '<rect x="20" y="24" width="60" height="54" rx="4" fill="#3b8fd9"/>' +
      '<rect x="26" y="30" width="48" height="42" rx="2" fill="#fff"/>' +
      '<path d="M32 40 L68 40 M32 50 L68 50 M32 60 L60 60" fill="none" stroke-width="2"/>') }
  ]
};
