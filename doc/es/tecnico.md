# Información técnica

> Documentación para desarrolladores que quieran entender, mantener o
> ampliar Calculia. El alcance de producto y las reglas de accesibilidad
> viven en [`spec.md`](spec.md); este documento es solo arquitectura.

---

## 1. Restricciones técnicas no negociables

Las comunes están en §C. Lo propio:

- **Estilo ES5**: `var`, funciones clásicas y funciones autoejecutadas con `'use strict'`. Los identificadores y los
  comentarios van en inglés; los textos, en su idioma.
- **El service worker se registra desde cada punto de entrada**, no solo desde la portada. Así Safari puede abrir una
  subpágina directamente.

## 2. Arquitectura

```
calculia/
├── index.html             # Nivel 0: Cantidades, Ordinales, Romanos, Formas y Escala
├── styles.css             #   CSS de la landing, junto a index.html
├── app.js                 #   lógica de la landing, junto a index.html
├── strings.<locale>.js    #   textos de la landing, es/en, junto a index.html
├── assets/                # Nivel 1: NÚCLEO COMPARTIDO
│   ├── css/tokens.css     #   variables de diseño (colores, tipografía, táctil)
│   ├── css/base.css       #   reset, fuentes autoalojadas, foco visible
│   ├── css/components.css #   componentes reutilizables (.btn, .card, …)
│   ├── js/utils.js        #   window.App.utils
│   ├── js/i18n.js         #   window.App.i18n
│   ├── js/tts.js          #   window.App.tts
│   ├── js/storage.js      #   window.App.storage
│   ├── js/feedback.js     #   window.App.feedback
│   ├── js/actions.js      #   window.App.actions (registro de los botones de acción: «Empezar otra vez»)
│   ├── js/                #   (en su raíz: lo que puede cargar cualquier página y las copias comunes de la suite)
│   ├── js/engine/         #   los motores de las actividades: activity-flow*, activity-family, activity-core, play-round
│   ├── js/families/<f>/   #   los datos, el modelo y el adaptador que comparten las páginas de una familia (algebra, money, order…)
│   ├── js/strings/<g>/    #   los textos que comparten varias páginas
│   ├── fonts/              #   woff2 autoalojadas (Atkinson Hyperlegible, Nunito)
│   └── img/logo.svg       #   icono de la app (también icono PWA)
├── tools/<slug>/          # Nivel 2: una carpeta por ACTIVIDAD (28 en total)
│   ├── index.html         #   estructura y carga de assets
│   ├── app.js             #   solo lógica
│   ├── data.js             #   solo datos
│   ├── strings.es.js      #   texto en español
│   ├── strings.en.js      #   texto en inglés
│   └── styles.css         #   estilos específicos únicamente
├── legal/                 # Página de protección de datos (enlazada en cada pie)
├── manifest.json          # PWA
├── sw.js                  # Service worker: lista de caché + VERSION
└── _headers                # Cabeceras de caché y seguridad de Cloudflare
```

Misma arquitectura de tres niveles que Apptonomia, acotada a 30 actividades. La portada `index.html` enlaza todas las actividades salvo los hijos de los hubs de grupo (Números, Comunes, Tiempo, Números ordinales), a los que se llega desde su hub. No hay página `dev/`: `scripts/checks/catalog.js` falla si aparece. La lista de slugs vive en `scripts/checks/check.js`.

### 2.1 `assets/` — núcleo compartido, conservado entero

Este núcleo se migró desde Apptonomia **sin recortar ninguna función**
(solo se renombró: prefijo de storage `apptonomia:` → `calculia:`,
`Apptonomia` → `Calculia` en comentarios/textos/`document.title`). A
diferencia del proyecto hermano de una sola actividad Teclatlon —que
pudo eliminar funciones sin usar con seguridad porque solo el código de
una actividad llamaba al núcleo—, Calculia tiene 14 actividades
distintas, y entre todas usan casi cada rincón de la API:

- `App.dinero` (`money.js`): usado por El Monedero para dibujar y
  razonar sobre monedas y billetes de euro.
- `App.i18n.data()`: usado por
  varias actividades (p. ej. Los Números, Adivinanzas, El Monedero, El
  Reloj, Números Romanos, Patrones, Historias, ¿Qué no encaja?) cuyo
  `data.js` es neutral en idioma y recibe el texto fusionado desde
  `strings.<locale>.js`.
- `App.feedback.lockUntilAck()`: usado por actividades tipo quiz para
  bloquear las opciones restantes tras un fallo y ocultarlas mientras se
  muestra la pista; "Entendido" las vuelve a mostrar (una pausa de lectura,
  nunca un bloqueo de progreso). La pausa se lee en este orden: primero el
  mensaje del intento (el bloque de respuesta), después la pista o la
  explicación, y el botón "Entendido" a la derecha de esa misma fila. El
  bloque de ayuda ocupa todo el ancho de su columna y su texto va alineado a
  la izquierda (`.explanation` en `assets/css/components.css`). El orden lo
  fija el envoltorio de `lockUntilAck` en `assets/js/feedback.js`, fuera del
  bloque compartido con la plantilla de la suite: el bloque compartido mueve
  la pausa hasta donde estaban las respuestas, y el envoltorio deja el
  mensaje del intento encima de ella.
- `App.feedback.hintText(pista, elegida)`: el texto de una pista socrática.
  Si la pista nombra la respuesta que se acaba de probar, es una función que
  la recibe y la pasa a `t()`: `hint: function (chosen) { return t('clave',
  { elegida: chosen }); }`. Sin texto, recibe «esta opción».
- En la repetición de refuerzo, al acertar se mantiene el mensaje positivo,
  pero se oculta la explicación con la respuesta para reducir la carga visual.
- `App.storage.estrellasTotales()` / `.listaToolIds()`: usado por
  `index.html` (estrellas totales) y el cajón del engranaje (borrar el
  progreso).

Antes de eliminar algo de `assets/js/`, busca con grep cada
`tools/<slug>/app.js` para encontrar quién lo llama — no asumas que una
función está muerta solo porque no la usa obviamente la actividad que
estás mirando.

#### 2.1.1 La fila de acciones de un test (`App.activityFlow.actionRowHtml`)

Cada test pone sus botones de acción («Otra ronda →», «← Volver al menú»,
«Repasar…») en una fila **debajo de la tarjeta de la pregunta**, nunca encima.
La fila se construye en un único sitio, `actionRowHtml(actions)` en
`assets/js/engine/activity-flow.js`:

```js
App.activityFlow.actionRowHtml([
  { id: 'newRound', key: 'ui.newRound', text: 'Otra ronda →' },
  { id: 'testBack', key: 'ui.menuBack', text: '← Volver al menú' },
  { id: 'orderNext', key: 'order.next', text: 'Otra ronda →', hidden: true }
]);
```

Cada acción es `{ id, key, text, hidden }`: el id del elemento, la clave i18n
de su texto, el texto hasta que i18n lo rellena, y si empieza oculta. La fila
es un `<div class="round-actions stack">` de botones secundarios. El botón
principal de la pregunta (`#btnNext`, `#orderCheck`) queda fuera de ella.

Quién la usa:

- el test de opciones (`assets/js/engine/activity-flow-options.js`, `testOptionsHtml`):
  «Otra ronda» y «← Volver al menú» cuando el menú va primero; si no, el botón
  de repasar; el «Repasar la regla» de la regla va el último;
- el juego de ordenar (`assets/js/families/order/number-sort-game.js`, `MARKUP`): «Otra ronda»
  y «← Repasar la explicación». Ese archivo construye su marcado al cargarse, por
  eso las cuatro páginas de ordenar cargan `activity-flow.js` antes que él.

Orden: «Otra ronda» primero (el paso siguiente), «← Volver al menú» segundo, y el
de repasar el último (la salida secundaria hacia la explicación).

Fuera de la fila, a propósito: el juego de agrupar de Pares e impares (`tools/parity-group-basic` y
`tools/parity-group-big`, código compartido en `assets/js/families/parity/parity-group.js`) tiene
un único botón principal, ya debajo de su respuesta; y los botones de las
diapositivas de explicación (`introBack`) pertenecen a la explicación, no a un test.

Lo comprueba `npm run test:action-row` (`scripts/browser/action-row-smoke.js`):
cada página de test debe tener sus acciones dentro de `.round-actions`, debajo de
la tarjeta de la pregunta. Un id de acción nuevo hay que añadirlo a `ACTION_IDS` del smoke.

#### 2.1.2 Tipos de página y la sección de menú

Una página es una **actividad** (`body data-suite-kind="activity"`), que hace
una actividad y tiene su propia sección, o una página **home** o **hub**
(`data-suite-kind="home"` o `"hub"`), que lista tarjetas de actividad. La lista
de tarjetas es la sección `#screenMenu`; una página de actividad no tiene
`#screenMenu` ni `#activitiesMenu`. Los hubs enlazan cada tarjeta a la carpeta
de su actividad (`../<slug>/`).

Lo comprueba `scripts/checks/screen-menu.js` (lo ejecuta `check.js`, con
`npm run lint`). Las páginas que todavía listan varias actividades están en
su lista `LEGACY` hasta que cada una se divida en un hub y una página por
actividad; la comprobación falla si una entrada ya no lista actividades, así
que la lista se reduce con cada división.

**El esquema de división** (portada → hub → actividad, para todas las apps
salvo Sinonimia y Ludia): el hub es una página `data-suite-kind="hub"` cuyo
`#screenMenu` lista sus páginas de actividad; cada actividad tiene su carpeta y
su página. Las actividades que comparten código lo guardan en un módulo
compartido bajo `assets/js/`, no en la carpeta de una actividad. Pares e impares
es la primera división: `tools/parity/` es el hub (3 tarjetas desde `data.js`),
`tools/parity-learn/` es «Conoce» (una actividad con su explicación y su test), y
`tools/parity-group-basic/` y `tools/parity-group-big/` son el juego de agrupar,
ambos sobre `assets/js/families/parity/parity-group.js`. Sus piezas compartidas son
`assets/js/families/parity/parity-shared.js` (colores, palabras, puntos, el texto de la
explicación) y `assets/css/parity.css`. Lo comprueban `npm run test:parity-split`
(`scripts/browser/parity-split-test.js`) y `npm run test:parity-ui`.

Álgebra sigue el mismo esquema con siete actividades. El hub es tools/algebra/ y cada actividad tiene su página (tools/algebra-balance/ y las otras seis). El motor, los datos y los dibujos compartidos están en assets/js/families/algebra/ y assets/css/algebra.css; la clave de progreso sigue siendo algebra. El Calendario sigue el mismo esquema con cuatro actividades: el hub es tools/calendar/ y las páginas son tools/calendar-*/, con assets/js/families/calendar/ y assets/css/calendar.css compartidos. Datos y gráficos sigue el mismo esquema con nueve actividades: el hub es tools/charts/ y las páginas son tools/charts-*/, con assets/js/families/charts/ y assets/css/charts.css compartidos. Fracciones sigue el mismo esquema con tres actividades: el hub es tools/fractions-measures/ y las páginas son tools/fractions-parts/, fractions-decimals/ y fractions-decimal-point/, con assets/js/families/fractions/ y assets/css/fractions.css compartidos. Geometría sigue el mismo esquema con dos actividades: el hub es tools/geometry/ y las páginas son tools/geometry-angles/ y tools/geometry-sides/, con assets/js/families/geometry/geometry-activity.js y assets/js/families/geometry/geometry-data.js compartidos. Cálculo de cabeza sigue el mismo esquema con tres modos: el hub es tools/head-math/ y las páginas son tools/head-math-steps/, head-math-decompose/ y head-math-divide/, con assets/js/families/head-math/head-math-activity.js y assets/js/families/head-math/head-math-data.js compartidos. Medidas sigue el mismo esquema con dos actividades: el hub es tools/measures/ y las páginas son tools/measures-basics/ y tools/measures-ladder/, con assets/js/families/measures/measures-activity.js y assets/js/families/measures/measures-data.js compartidos. Cálculo mental (mental-math) sigue el mismo esquema con cuatro actividades: el hub es tools/mental-math/ y las páginas son tools/mental-math-anchors/, tools/mental-math-subtract/, tools/mental-math-head/ y tools/mental-math-groups/. Las tres páginas planas comparten assets/js/families/mental-math/mental-math-activity.js y assets/js/families/mental-math/mental-math-model.js, y comparten assets/js/families/mental-math/mental-math-data.js y assets/css/mental-math.css. Dinero (money) sigue el mismo esquema con tres actividades: el hub es tools/money/ y las páginas son tools/money-enough/, tools/money-change/ y tools/money-prices/. Comparten assets/js/families/money/money-activity.js, assets/js/families/money/money-data.js y assets/css/money.css. Números (numbers) tiene dos actividades y no tiene hub: sus páginas son tools/numbers-units/ y tools/numbers-compare/, que enlazan directamente los hubs de grupo tools/numbers-group/ y tools/order-numbers/. Comparten assets/js/families/numbers/numbers-model.js, assets/js/families/numbers/numbers-typing.js, assets/js/families/numbers/numbers-counter.js, assets/js/families/numbers/numbers-data.js y assets/css/numbers.css.

**Lo que comparten las páginas de una familia.** El `data.js` de una página solo dice qué actividad y qué nivel es; los datos están en `assets/js/families/<familia>/<familia>-data.js`. Los textos están en `assets/js/strings/<grupo>/strings.<idioma>.js`, y la página carga de ahí los dos idiomas en lugar de tener su propio par. `scripts/checks/structure.js` falla si dos páginas tienen el mismo fichero de textos, si un grupo tiene menos de dos páginas o si una página tiene las dos cosas. Un fichero nuevo se añade a `sw.js` con `node scripts/dev/sync-sw-files.js`.

#### Módulos propios de Calculia

Qué ofrece cada módulo y quién lo usa:

| Módulo | Superficie | Lo usan | Compatibilidad |
|---|---|---|---|
| `feedback.js` (retroalimentación) | `App.feedback.{success, encourage, celebrate}` | la ronda de cada actividad | `celebrate` es la única pantalla de cierre |
| `feedback.js` (refuerzo) | `App.reinforce`: `start, add, consume, clear, banner`; `App.reinforce.session`: `begin, active, position, total, nextItem, miss, finish` | el test de opciones (activo por defecto), la ronda compartida (`clock`, `quantities`, `puzzle`, `stories`) y la práctica escrita de `numbers-units` | la mini-ronda repite los fallos; una sesión por ronda |
| `activity-flow.js`, `activity-flow-round.js`, `activity-flow-judge.js`, `activity-flow-options.js`, `activity-flow-gallery.js` (flujo de tres etapas) | `App.activityFlow.setup(config)`; modos `options` (test pregunta a pregunta) y `gallery` (solo diapositivas) | las actividades del flujo y los adaptadores de familia de abajo | `options`: refuerzo, retroalimentación socrática, repaso. `gallery`: sin test ni refuerzo. Cada etapa es opcional |
| `play-round.js` | `App.playRound.create({ toolId, levels?, items, show, reinforce? })` | `puzzle`, `stories`, `clock`, `quantities`, `math-tables` | La ronda de las actividades con mecánica propia (§2.2.4.3) |
| `activity-family.js` | `App.activityFamily`: `adapter({ toolId, data, generators, slideVisual?, visualHtml? })` para una familia con una página por actividad, `menu({ toolId, data, generate, onRound? })` para una página con menú, `openFromLink(ids)` para `?sub=<id>`, y las piezas `levelRound`, `explained`, `realIcon` | los adaptadores de familia de abajo, `count-numbers`, `operations`, `percent`, `problems` | el único sitio que convierte los textos (`explain.<id>`), los niveles y los generadores en la configuración del flujo |
| adaptadores de familia: `money-activity.js`, `geometry-activity.js`, `algebra-activity.js` (con `algebra-questions.js`), `calendar-activity.js`, `charts-activity.js`, `measures-activity.js`, `mental-math-activity.js`, `fractions-activity.js` (con `fractions-generators.js`) | `App.<familia>Activity.start(id, levelIndex?)`: construye la configuración del flujo de una familia desde sus datos | las páginas de nivel de cada familia y su hub | un nivel por página; sin `levelIndex` se juegan todos los niveles de la actividad |
| `hub.js` | `App.hub.paint(activities, demoLabel?)`: las tarjetas de una página hub | todos los hubs (lo comprueba `scripts/checks/screen-menu.js`) | una actividad puede llevar `sub`, `hash`, `tile` y `demo` |
| `numbers-model.js` | `App.numbersModel.GENERATORS` | `numbers-units`, `numbers-compare` | generadores de preguntas para `makeQuestion` del flujo |
| `number-sort.js` (con `number-sort-game.js`) | `App.numberSort.setup({...})`: las actividades de ordenar, delegadas en `App.activityFlow` | las familias de ordenar (`order-*`) | el juego todavía no tiene refuerzo |
| `place-value.js` | `App.placeValue`: `digits, paintNumber, paintSign, legendHtml, legendText, repeat` | las páginas de contar, fracciones, medidas y números | solo color y estilos (`assets/css/place-value.css`); independiente del flujo |

### 2.2 Nivel 2 — Actividades (`tools/<slug>/`)

Cada actividad es autónoma e independiente (su propia clave de storage,
sin importar nada de otra carpeta `tools/`, funciona si abres su
`index.html` directamente) — mismo contrato que en Apptonomia. Consulta
el comentario de cabecera de `data.js` de cada actividad para su formato
de datos específico.

#### 2.2.1 Aleatoriedad de preguntas y opciones (contrato)

Por diseño, **toda actividad baraja el orden de las preguntas** dentro
de una ronda **y baraja las opciones de respuesta** de cada pregunta.
El barajado se hace con `App.utils.shuffle(...)` (Fisher–Yates en
`assets/js/utils.js`); nunca con `sort(() => Math.random() - 0.5)`,
que está sesgado y produce listas no uniformes.

Hay **un único motor de barajado** para toda la suite: `assets/js/shuffle-engine.js`
(`App.shuffle`), copia del canónico `apptonomia/scripts/suite/shuffle-engine.js`
(lo lleva `sync-whole-files.js`). Lo usan el motor de test (`activity-flow-round.js`
baraja la ronda al empezar, y `activity-flow-options.js` las opciones de cada pregunta al pintarla) y las
actividades con otra mecánica: `App.shuffle.list`, `App.shuffle.options` y
`App.shuffle.draw(batería, n)` (n tipos distintos de la batería, en orden al azar).
Ninguna app escribe su propio barajado. La clave `keepOrder` (en la actividad o en una
pregunta) desactiva ese barajado y solo se usa en las excepciones de esta sección. El
motor no sabe de qué trata cada pregunta: las excepciones se declaran, no se dejan al
criterio de la actividad.

La razón es que el orden fijo enseña la **posición** del botón, no el
contenido: el mismo niño que pasa una ronda entera en la que la
respuesta correcta siempre estaba abajo a la izquierda fallaría la
misma ronda si la lista apareciera barajada. Barajar a cada ronda
fuerza a leer el contenido y a comprobar antes de pulsar.

Excepciones documentadas (no se baraja porque el orden es intrínseco al
contenido, no una distracción):

- **Pares Sí/No** (por ejemplo `wallet` → «¿Está bien el cambio?»): el
  orden natural Sí/No es la convención y barajarlo confunde sin añadir
  ningún reto.
- **Líneas numéricas** (por ejemplo `wallet` → "aproximadamente,
  ¿cuánto cuesta?" con tres importes consecutivos): barajar una recta
  la convierte en una distracción sin pista visual, que es justo lo que
  la línea numérica intenta evitar.
- **Piezas de puzzle** (`puzzle`, `stories`): se barajan las piezas
  disponibles, pero la "pregunta" es la imagen completa y su orden de
  pintado es siempre de izquierda a derecha.

`temperature` queda fuera de este contrato porque su mecánica no es de
opción múltiple y la ronda no tiene orden que barajar (cada orden sale de la
posición anterior).

#### 2.2.2 Implementación

Cada `tools/<slug>/app.js` aplica el contrato con uno de estos dos
patrones (ambos válidos):

- **Opciones**: `App.utils.shuffle([correcto].concat(distractores))`
  dentro del generador de la pregunta, o
  `App.utils.shuffle(p.options).forEach(...)` al pintar.
- **Preguntas**: `draw(key, list)` (un bolsa sin repetición dentro de
  la ronda, con refill al acabarse) cuando la actividad elige una forma
  concreta por pregunta; o `App.utils.shuffle(list).slice(0, N)` cuando
  la ronda toma N elementos de un pool mayor.

Un check en `scripts/checks/check.js` (sección 5, "Estructura de la ronda")
comprueba que toda actividad con preguntas de opción múltiple baraja
las opciones y que toda actividad con un pool mayor que la ronda baraja
el orden. Las actividades mecánicas (`puzzle`, `stories`,
`odd-one-out`) y `temperature` están excluidas del check.

#### 2.2.2.1 Partir una actividad grande (`model.js`, `comma.js`)

Una actividad cuyo código crece se parte según lo que hace:

- `model.js` guarda el código que no toca la página: los generadores de
  preguntas, los dibujos como texto HTML, los números en palabras, las reglas
  de nivel. Se puede comprobar en Node. Publica sus nombres como
  `App.<nombre>Model`.
- `app.js` conserva la página: el DOM, el flujo y los eventos. Lee los nombres
  del modelo mediante alias al principio del fichero.
- Un ejercicio con estado y eventos propios va a su propio fichero, como una
  fábrica `App.<nombre>(host)`. La página le pasa lo que necesita (el progreso
  compartido, `save`, `paintStars`, las pantallas, el número de aciertos) en el
  objeto `host`, así el ejercicio no entra en el resto de la actividad. El
  ejercicio de la coma de Fracciones y medidas es el ejemplo.

`model.js`, `comma.js`, `screens.js`, `counter.js` y `art.js` son los únicos
ficheros extra que puede tener una actividad (`EXTRA_MODULES` en
`scripts/checks/check.js`). Cada uno aparece en `sw.js` y lo carga `index.html` antes
de `app.js`. `art.js` guarda los dibujos (`shapes`): SVG como texto, publicado
como `App.shapesArt`, que `model.js` lee mediante alias.

#### 2.2.2.2 Estilos compartidos y la regla de deriva

`assets/css/components.css` es la única definición de un componente compartido
(`.option-btn`, `.feedback`, `.tool-header h1`, …). `assets/css/activity-flow.css`
añade solo lo que necesitan las pantallas del flujo, y sus reglas que tocan un
componente van con `:where(#activity)`: no suman especificidad y el orden en
cascada no cambia.

El `styles.css` de una actividad puede añadir propiedades que el componente no
fija, y puede colorear su acento con `color: var(--mod-…)` (su identidad). No
puede cambiar un valor que el componente ya fija: eso es deriva.
`node scripts/checks/css-drift.js` lista cada override de ese tipo; las copias idénticas
se eliminan. Las copias de opción y de respuesta que el informe sigue marcando
(divisibility-test, math-tables, multiples, prime-composite) mantienen
el aspecto del flujo en páginas que no usan el motor: es una decisión por página
(migrarlas al motor o mantener la variante), no algo que el script cambie.

El carrusel de explicación (la tarjeta ← → de las diapositivas y de los ejemplos)
está definido una sola vez, en `assets/css/suite-base.css`, la plantilla de la suite
(`.carousel-*`, `.intro-buttons`).
Su cableado es `App.utils.bindCarousel` y `App.utils.wrapIndex` en `utils.js`.
La comprobación 18 (`scripts/checks/design.js`) rechaza una copia de esas reglas
en el `styles.css` de una actividad. Ver [diseno.md](diseno.md) §3.3.

#### 2.2.3 Flujo de tres etapas (`assets/js/engine/activity-flow.js`)

Las actividades con explicación en diapositivas, vida real y test
(`App.activityFlow`) no repiten el flujo: `app.js` aporta sus datos,
sus dibujos (`visualHtml`), la baraja de cada ronda (`buildRound`, que
sigue llamando a `App.utils.shuffle`) y el generador de preguntas
(`makeQuestion`). El motor monta las pantallas en `<div id="activity">`
y gestiona estrellas, progreso guardado y la pantalla de logros. Los estilos
genéricos están en `assets/css/activity-flow.css` y los dibujos
compartidos de una familia en su propio fichero (p. ej.
`assets/css/common-factors.css`). Así un cambio de diseño del flujo se
hace en un único sitio. Todas las pruebas usan `test: 'options'`: una
pregunta cada vez, y la pantalla de logros cierra la ronda. El modo `test: 'sheet'` se eliminó: ninguna actividad lo
usa.

En el modo `options`, `socratic: true` da la retroalimentación socrática
de `scale` (primer fallo, pista; segundo, explicación; las demás
opciones se bloquean hasta «Entendido»), `review: 'rule'` pone «Repasar
la regla» bajo la pregunta, `introCard` añade una tarjeta sobre las
diapositivas .

**Todas las actividades del modo `options` son socráticas.** El ritmo es el de
la suite (producto.md §4): al fallar sale la pista en el bloque de ayuda, las
respuestas quedan ocultas y «Entendido» las devuelve para poder volver a
intentar; al fallar por segunda vez se publica la explicación. Por eso cada
pregunta necesita su `explanation`: una pregunta sin ella repetiría la pista,
porque un «La respuesta es: » vacío no le dice nada a quien responde
(`assets/js/engine/activity-flow-judge.js`).

Las actividades de orden (`order-*`) usan las etapas del motor a través de
`App.numberSort.startLevel`; su práctica es el juego de ordenar
(`number-sort-game.js`, como `ownTest`), no una ronda de preguntas. `operation-concepts` cumple la regla de la pantalla
final: sin botón de salida (la salida es el «← Volver» de la cabecera); «Otra ronda» vive dentro del test.

#### 2.2.3.1 Los ficheros del test, y el test sin etapa de vida real

El modo `options` está en tres ficheros, que se cargan en este orden después de `activity-flow.js`:

| Fichero | Qué decide |
|---|---|
| `activity-flow-round.js` (`App.activityFlow.round`) | Las diez preguntas de una ronda, su orden, el refuerzo de los fallos y el final de la ronda |
| `activity-flow-judge.js` (`App.activityFlow.judge`) | Qué hacen un acierto y un fallo: la estrella, la pista, la explicación y la pausa. Un solo camino para una opción y para un número escrito; `socratic` es la política, y la tabla de la cabecera del fichero dice qué cambia |
| `activity-flow-options.js` (`App.activityFlow.modes.options`) | La pantalla del test, cómo se pinta una pregunta y el paso entre el test, las diapositivas y el menú |

Las opciones que acepta `setup` están documentadas en las cabeceras de `activity-flow.js` y de cada
modo. `scripts/browser/question-data-test.js` falla si una página pasa una que no está ahí.

Una actividad sin etapa de vida real usa el mismo modo:

- En un menú, una entrada puede llevar su propio `skipReal: true` (Potencias en
  Operaciones, cuyas entradas tienen cada una sus diapositivas); sus diapositivas
  llevan entonces a la práctica propia de la entrada (`ownTest` de la entrada, en
  vez de rondas de preguntas).
- `skipReal: true` hace que las diapositivas de explicación lleven directamente
  al test. El botón bajo las diapositivas dice «Empezar a practicar», y la etapa
  de vida real no se muestra. Usan esta opción Múltiplos, Primo o compuesto y
  Divisibilidad.
- La práctica propia de Potencias cierra con su propia pantalla de resultados: la
  pantalla de logros (`celebrate`) toma `<main>` mientras está, así que tapa la
  práctica; el botón «A por más» es su enganche `after`
  (`celebrate(mensaje, after, línea)`), y al cerrarlo sale la pantalla de los
  resultados con las tres potencias de la ronda.

#### 2.2.3.2 Una pregunta por diapositiva, y la pantalla de logro

Cada prueba muestra **una pregunta por diapositiva** (el modo `'options'` de `assets/js/engine/activity-flow-options.js`). La explicación, los ejemplos de vida real y la prueba son las mismas tres etapas en toda actividad. La prueba es una diapositiva por pregunta, cada una con su propia comprobación, y la ronda termina en la pantalla de logro. El antiguo modo `sheet`, que mostraba la ronda entera en una página, fue sustituido por `'options'`. Desde entonces, `date-format`, `lines`, `primes`, `time-convert`, `shapes`, `time-compare` y `time-durations` también usan `'options'`, y ninguna actividad usa `test: 'sheet'`.

La pantalla de logro es la única pantalla de cierre de una ronda. Cada ronda termina en la pantalla de logro (`App.feedback.celebrate`; el bloque de la suite está en `assets/js/feedback.js`, y el canónico en `apptonomia/scripts/suite/celebrate.js`): una felicitación, la línea de progreso (`App.feedback.starsGoal`) y el botón **«A por más»**, que empieza otra ronda. No hay temporizador ni pantalla final aparte (`screenEnd`, `screenFinish`, `endNextStep`, `#endSummary`): no volver a introducirlos. La cabecera «← Volver» sigue siendo la única salida. Los flujos dan esta pantalla gratis: `activity-flow-round.js` y `activity-flow-gallery.js` cierran con ella. Una práctica propia dentro del flujo (`ownTest`) cierra su ronda con `ctx.closeRound({ star, onAgain, … })` (`activity-flow.js`), que la cuenta en `completedRounds` y en `roundsByActivity`, la guarda y muestra esta pantalla; las opciones están documentadas en el propio motor. Una página sin el flujo cuenta la ronda con `App.activityCore.countRound(progress)` y la cierra con `App.activityCore.celebrate(progress, toolId, clave, again)`; `again` empieza la ronda siguiente con «A por más». Ninguna actividad suma `completedRounds` a mano.

La pantalla de logro lleva solo la felicitación corta (la estrella y, como mucho, `feedback.success`, «¡Muy bien!») más la línea de progreso. La explicación y su lista se quedan en la página, nunca en el mensaje de logro. `scripts/checks/check-achievement.js` (una copia de `apptonomia/scripts/suite/check-achievement.js` de la suite) falla cuando una llamada a `celebrate(...)` incluye la explicación.

#### 2.2.3.3 El modo hoja eliminado (referencia)

El modo hoja (`'sheet'`, con `assets/js/activity-flow-sheet.js` y `assets/js/sheet-test.js`) se eliminó: ninguna actividad lo usaba. Estas notas describen cómo funcionaba, como referencia para una futura prueba de ronda completa:

- `checkAnswers` se niega a verificar mientras haya al menos una pregunta sin contestar. La hoja hace scroll a la primera tarjeta sin contestar, la sacude y vuelve sin actualizar el progreso. El botón **Comprobar** verifica cada respuesta en su sitio: las respuestas correctas se bloquean con ✅, y una pregunta fallida muestra su pista socrática, nunca la respuesta correcta, y queda abierta para otro intento (producto.md §4). **Otra ronda** empieza de nuevo sin pasar por un `screenEnd`. Las estrellas y los contadores de ronda se puntúan solo en el primer **Comprobar**; los reintentos no suman estrellas.
- `startRound` genera de antemano todas las preguntas del nivel mediante `GENERATORS` y las baraja una vez. El orden de las opciones dentro de cada pregunta ya lo aleatorizan los generadores, así que la hoja tenía dos capas de aleatoriedad: el orden de las preguntas (por ronda) y el orden de las opciones (fijo al generarse). La misma clave se pasa a `App.utils.drawRoundReset()` al inicio de cada ronda.
- `progress.stars` aumenta en `roundCorrect` (el número de respuestas correctas, no de preguntas contestadas) cuando `checkAnswers` tiene éxito. `progress.completedRounds` aumenta en 1 en ese mismo evento. `#screenEnd` ya no se alcanza entre rondas.
- `children` es una palabra prohibida en este repositorio (ver el término `children` en `scripts/checks/check.js`), así que el acceso al DOM usa `querySelectorAll('.test-sheet-card')`, no `.children`.
- La ronda de Formas eliminó las dos preguntas que pedían plegar mentalmente una plantilla abierta: `fromNet` y `solidParts` con `net: 'pyramid'`. Eran demasiado difíciles para la persona usuaria objetivo. Sus generadores y sus cadenas se conservan en su sitio; ver el bloque de comentario en `tools/shapes/data.js`.

#### 2.2.4 Esqueletos de actividad: general, enseñar–vida real–test y juegos

Cada actividad se construye en dos capas. El **esqueleto general** es la parte
que comparten todas: la cáscara de la página, los datos y los textos, la ronda,
las estrellas y la pantalla final. Encima va una **familia de flujo**, que se
elige antes que nada:

- **A. Enseñar → vida real → test**: diapositivas de explicación, ejemplos de
  vida real y un test. Lo construye el motor compartido (`App.activityFlow`).
- **B. Juego**: rondas de elementos con retroalimentación inmediata y sin
  etapa de explicación (puzzles, selectores, secuencias, adivinanzas).
  Se comparte mediante `App.playRound` (2.2.4.3), `App.reinforce` y
  `App.activityCore`.
  Un test escrito a mano (la práctica de escritura y lectura de `numbers-units`)
  hace su mini-ronda con `App.reinforce.session`: `miss(clave, dato)` anota un
  elemento fallado, y `finish(done)` arranca la mini-ronda al acabar la ronda (o
  llama a `done` en el acto).

Añadir una actividad consiste en elegir su familia y rellenar sus datos y su
mecánica. Las reglas de abajo son lo que el código ya hace; donde una familia
todavía no tiene motor compartido, la sección lo dice.

##### 2.2.4.1 Esqueleto general (toda actividad)

| Capa | Qué contiene | Quién la posee |
|---|---|---|
| Cáscara de página | `index.html`: cabecera (enlace de volver, título, estrellas), pie y orden de scripts. Las páginas del motor inyectan sus etapas en `<div id="activity">`. | Esqueleto; la actividad solo enumera sus scripts |
| Datos | `data.js`: números, disposiciones, especificaciones de diapositivas, `perRound`, tipos de pregunta; independiente del idioma | Actividad |
| Textos | `strings.es.js` y `strings.en.js` (`App.i18n.register`), en la carpeta de la página o, si dos páginas o más tienen los mismos textos, en `assets/js/strings/<grupo>/`. Ningún texto en `app.js`. | Actividad; las claves deben coincidir en ambos idiomas |
| Lógica | `app.js`: generación de la ronda, creadores de preguntas, dibujos. Los ficheros grandes se parten en `model.js` (y módulos extra), ver 2.2.2.1 | Actividad |
| Progreso | `App.storage` bajo la clave de la actividad: `stars`, `completedRounds` y `roundsByActivity` para los menús | Esqueleto (ayudas en `App.activityCore`) |
| Ronda | `buildRound` devuelve los tipos de pregunta de la ronda, barajados. `makeQuestion(tipo)` devuelve `{ prompt, hint, options, explanation }`, con opciones `[{ html, aria, correct }]` (contrato en 2.2.1) | Actividad |
| Retroalimentación | Acierto: una estrella y la explicación. Fallo: la pista, y la opción se apaga. Nunca se castiga. `App.feedback` para el tono y los bloqueos | Esqueleto |
| Pantalla de logros | Sin pantalla final: la pantalla de logros (`celebrate`, en `feedback.js`) cierra la ronda con la felicitación, «Ya tienes X · A por las Y» y el botón «A por más», que empieza otra ronda. El «← Volver» de la cabecera sale de la actividad. | Esqueleto (regla de la pantalla de logros en `CLAUDE.md`) |
| Ayudas compartidas | `App.utils` (`fill`, `rint`, `pick`, `shuffle`, `numericOptions(correct, wrongs, options?)`, …). Las copias locales están prohibidas para los nombres de `scripts/checks/check.js` | Núcleo |

El contrato en todas las familias: sin temporizadores, sin vidas, sin
puntuación negativa, y cada error lleva a una pista y a otro intento.

##### 2.2.4.2 Familia A: enseñar → vida real → test (`App.activityFlow`)

El motor tiene tres etapas, cada una opcional en las formas que se indican:

1. **Explicación**: `intro` es una lista de diapositivas `{ visual }`. El título
   y el texto salen de `intro.<n>.title` e `intro.<n>.text` (o de `introCopy`).
   Las flechas se paran en la primera y en la última diapositiva, y una barra de progreso muestra la posición.
2. **Vida real** (opcional): `real` es una lista de ejemplos `{ visual }`, con
   `realVisualHtml` o `visualHtml` y el texto de `realText` o `real.<n>`.
   Se omite con `skipReal: true`.
3. **Test**: una pregunta cada vez (`options`, el modo por defecto y el único
   que usan las actividades), una estrella por cada acierto, y una pantalla
   final. El modo `sheet` (la ronda entera en una hoja) se eliminó: ninguna actividad lo usaba.

Las tres etapas comparten **una sola barra de progreso** (la de la pantalla
`#screenLearn`). El cromo compartido (`suite-chrome.js`) mueve cada
`[data-suite-progress]` a su propia fila bajo la cabecera y la muestra con la
pantalla en la que estaba (su `<section>`); como las tres etapas son bloques de
la misma sección, una barra por etapa se verían dos a la vez bajo la cabecera. La
barra es de la pantalla y cada etapa la pinta (`paintBar`), así que muestra la
posición dentro de la etapa visible. La puerta `npm run test:progress-bars`
comprueba, en todas las herramientas del flujo y en tiempo de ejecución, que
nunca hay dos barras a la vez.

Las claves de configuración que lee el motor:

| Clave | Significado |
|---|---|
| `toolId` | Clave de almacenamiento, y el progreso de la actividad |
| `intro`, `real` | Diapositivas y ejemplos (`real: []` cuando no hay etapa de vida real) |
| `visualHtml(spec)` | HTML de un dibujo (diapositivas; los ejemplos también, salvo `realVisualHtml`) |
| `introCopy`, `introVisualAria`, `realText` | Textos y etiquetas que dependen de la diapositiva |
| `introHeading`, `introCard` | Línea sobre las diapositivas, y una tarjeta encima de ellas |
| `buildRound(def, level)`, `makeQuestion(tipo, índice, def)` | La ronda y sus preguntas |
| `test` | `'options'` (por defecto, una pregunta cada vez), o `'gallery'` (solo diapositivas) |
| `levelName` | Etiqueta del nivel en el test (las actividades de orden) |
| `socratic` | Primer fallo: pista. Segundo fallo: explicación. Las demás opciones se bloquean hasta «Entendido» |
| `keepOrder` | `true`: no se baraja ni la ronda ni las opciones (§2.2.1). Solo para las excepciones declaradas; una pregunta puede llevarla para sus opciones |
| `review` | `'back'` (por defecto), `'rule'` (repasar la regla bajo la pregunta) o `'none'`. Sin diapositivas ni `introCard` no hay botón `'back'`, así que esas páginas no lo indican |
| `reinforce` | Las preguntas falladas se repiten en una mini-ronda hasta acertarlas todas (`App.reinforce`). Activo por defecto en todo test de opciones; `reinforce: false` lo desactiva |
| `activities`, `menuPlacement` | Un menú de actividades, primero (por defecto) o después de los ejemplos; cada actividad puede tener sus propias diapositivas y ejemplos |
| `skipReal` | Las diapositivas llevan directamente al test (botón «Empezar a practicar») |
| `reminder` | `{ title(), html(), next() }`: una tarjeta con la regla, leída otra vez entre los ejemplos de la vida real y el test. El botón de después inicia el test (`startTest` del modo) |
| `explanationVisual` (en una pregunta) | HTML que se pinta bajo el texto de la explicación (la retroalimentación socrática y la respuesta acertada). El texto sigue en `explanation`; esto es para un dibujo o una fórmula |
| `testVisuals`, `testVisualClass` | Un dibujo en cada pregunta del test |
| `prepareProgress`, `slideProgress`, `menuBackKey` | Conversión del progreso, barras de progreso, etiqueta del menú |
| `typedAnswers`, `audio` | Opciones del test: un número escrito en vez de opciones (`question.input = { answer }`) y una pregunta leída en voz alta con un botón para oírla otra vez (`question.speak`) |
| `test: 'gallery'` | Solo diapositivas, sin test: la última diapositiva lleva el botón que termina la actividad, y la pantalla de logros da una estrella por página. Un modo puede pintar más una diapositiva (`paintIntro`) |
| `practice`, `practiceKey` (modo galería) | La actividad tiene su propia práctica: el botón de la última diapositiva dice «Empezar a practicar» (`practiceKey`, por defecto `ui.startTest`) y la abre en vez de terminar la actividad. La práctica vive en las pantallas propias de la actividad (`extraScreens`, `extraMarkup`) y la cierra ella misma: la estrella y la pantalla de logros son suyas |
| `extraMarkup`, `extraScreens`, `open(ctx)` de la entrada | Pantallas propias de una actividad: marcado añadido a la página, pantallas que el motor oculta y muestra, y una entrada del menú que inicia su propio flujo |

Qué variante de la familia A encaja con cada actividad:

- **Flujo completo con vida real**: `common-multiple`, `common-divisor`, `operation-concepts`
  (socrático), `linear-functions`, `scale`, `operation-concepts`.
- **Una pregunta por diapositiva, con vida real**: `lines`, `primes`, `time-units` y `time-convert` (con vida real), `shapes` (varias hojas, con menú y niveles; cada una con sus diapositivas y ejemplos), `time-compare` y `time-durations` (dos diapositivas y dos ejemplos cada una), y `moments` (tres diapositivas, una por parte del día, y seis momentos de la vida diaria). `date-format` no tiene vida real (`skipReal`); su diapositiva de los meses es una rejilla de doce casillas, como en `time-units`.
- **Menú de actividades**: las cuatro `order-*` (mediante `App.numberSort`, que
  delega en el motor) y `operation-concepts`.
- **Opciones, con recordatorio**: `parity` (diapositivas de los números, vida real, la regla otra vez, luego una pregunta cada vez).
- **Opciones, una pregunta cada vez tras las diapositivas**: `ordinals` (con el recordatorio y las escenas de la vida real; las flechas del edificio son un listener delegado en la página) y `roman-numerals` (una actividad con seis niveles y sin menú: los niveles se suceden, uno por ronda; socrática, con la descomposición del número en cada pregunta y su total en la explicación).
- **Galería** (`test: 'gallery'`): `los-numeros`, diez diapositivas y una práctica al final: los tipos de número, cada uno con su dibujo y sus ejemplos de la vida real; el botón «Empezar a practicar» de la última diapositiva abre los dos juegos de `tools/los-numeros/practice.js` (los nombres, al estilo de las Potencias, y los conjuntos, al estilo de la rejilla de Primos).
- **Opciones, una ronda mixta tras las diapositivas**: `trigonometry` (dos diapositivas, una con las escaleras y otra con las rampas; tres ejemplos de la vida real; siete tipos de pregunta en una ronda, mezclados).
- **Opciones, con menú de actividades**: `fractions-measures` (fracciones y decimales, cada una con sus diapositivas, ejemplos y niveles; el juego de la coma es una tercera entrada que abre sus propias pantallas con `open(ctx)`).
- **Enseñar → test, sin vida real**: `multiples`, `prime-composite`.
- **Enseñar con juegos → test, sin vida real**: `divisibility-test`. Las diapositivas explican, con el juego de cada regla (`gameHtml`, en su diapositiva). El test va después (`pairedTest`, socrático).

Reglas prácticas: quitar la vida real cuando ningún ejemplo real añade un caso
nuevo; si una actividad futura necesitara que la persona
compare u ordene todo a la vez, usar el modo `sheet`; hoy todas usan una
pregunta por diapositiva.

##### 2.2.4.2b Actividades fuera del flujo

La mayoría de las actividades de la familia A funcionan sobre `App.activityFlow`.
Dos páginas conservan pantallas propias, con sus módulos y sus textos:

| Actividad | Motor | Módulos propios de la página |
|---|---|---|
| Tablas (`math-tables`) | Pantallas propias (la tabla, su entrada, las cuatro formas de practicar), con los dibujos en `App.MathTablesVisuals`; su ronda es `App.playRound` (2.2.4.3) | `visuals.js` |
| Ejercicio de la coma (`fractions-decimal-point`) | El flujo solo para el inicio (`ownTest`); el ejercicio es `App.fractionsMeasuresComma`, y cada ronda se cierra con `ctx.closeRound` | `fractions-comma.js`, `fractions-intro.js` |

En el flujo están: `trigonometry`; `los-numeros` (modo galería: solo
diapositivas); las páginas de cálculo mental `mental-math-anchors`,
`mental-math-head`, `mental-math-subtract` y `mental-math-groups` (un menú de tres
pasos después del recordatorio; cada ronda terminada sube un nivel de su paso); las tres
páginas de `head-math`, sin diapositivas (`head-math-steps` abre un menú con el tamaño
del paso); y las páginas de fracciones
`fractions-parts` y `fractions-decimals`. Los hubs `fractions-measures` y
`mental-math` no tienen motor propio: solo listan sus actividades.

##### 2.2.4.3 Familia B: juego

Las actividades de esta familia dan una mecánica y una ronda, no primero una
explicación: `puzzle` (tocar una pieza y su sitio), `stories` (tocar los textos
en orden de tiempo), `odd-one-out` (tocar el intruso), `patterns` (completar una
serie), `riddles` (elegir la respuesta). El aprendizaje viene de la
retroalimentación tras cada intento, y un elemento fallado se repite en una
mini-ronda (`App.reinforce`).

`odd-one-out`, `patterns` y `riddles` son preguntas de opción: corren en
`App.activityFlow` (test `options`, socrático), sin diapositivas, y el refuerzo es
el del flujo.

`puzzle`, `stories`, `clock`, `quantities` (escribir números, colocar los puntos) y
`math-tables` (escribir el resultado) tienen una mecánica propia. Su ronda es la compartida,
`assets/js/engine/play-round.js`: `App.playRound.create({ toolId, levels?, items, show, reinforce? })`.

- **El módulo** tiene el progreso guardado, el nivel (uno más por cada ronda
  terminada, o el que la página nombra en `round.start({ id })` cuando lo elige la persona), la barra, las estrellas, «Siguiente», el refuerzo y la pantalla de
  logros que cierra la ronda.
- **La página** tiene `items(nivel)`, los elementos de una ronda, tantos como tenga el
  nivel; y `show(elemento, nivel)`, que pinta un elemento en limpio. Llama a `round.solved()`
  cuando el elemento está hecho y a `round.miss()` cuando debe volver en el refuerzo. `round.offerNext()` muestra
  «Siguiente» sin dar estrella, para una página que deja avanzar tras un fallo.
- **La barra** marca el elemento que está en pantalla sobre los de la ronda (o los del repaso), como en el flujo: el último la llena.
- **Respuesta**: acierto, una frase breve de ánimo; fallo, la pista y otro intento.
- **No permitido**: temporizadores, vidas, puntuación negativa, «fin del juego».

`scripts/browser/play-round-test.js` juega una ronda entera de cada página y falla si no
llega a la pantalla de logros, o si un elemento empieza con algo del anterior.

##### 2.2.4.4 Elegir el esqueleto y añadir una actividad

1. ¿La actividad enseña una regla antes de preguntar? Sí: familia A. No: familia B.
2. ¿Un ejemplo de vida real añade un caso? Sí: mantener `real`. No: `skipReal: true`.
3. ¿La persona debe ver la ronda entera a la vez? Solo entonces, el modo `sheet`; hoy ninguna actividad lo usa.
4. Crear los seis ficheros canónicos en `tools/<slug>/`, más `model.js` cuando la
   lógica es grande (2.2.2.1). Registrar la tarjeta en `index.html` y sus ficheros en `sw.js` (`FILES`), y subir
   `VERSION`.
5. Ejecutar `node scripts/checks/check.js`, `node scripts/checks/smoke-sw.js` y la prueba de
   interfaz, y subir `VERSION` en `sw.js` si cambió un fichero en caché.

Las familias y sus usuarios se anotan en la documentación en el momento de cada
cambio; compruébalos buscando `App.activityFlow.setup` y `App.reinforce` antes
de fiarte de una lista.

### 2.3 Ajustes

No hay página de ajustes. El tamaño del texto, el tema, el idioma y el borrado de datos están en el cajón del engranaje de
la cabecera, que es código compartido (§C.2).

## 3. Internacionalización

Está en [`i18n.md`](i18n.md): cómo se elige el idioma, qué archivos hay y cómo se añade otro.

## 4. PWA y service worker

El contrato (`FILES`, `VERSION` y la estrategia de red primero) está en [`CI-CD.md`](../../CI-CD.md). El `manifest.json` lleva un único icono SVG.

## 5. Verificación

```bash
node scripts/checks/check.js
```

`npm run test:activities` ejecuta también `scripts/browser/question-data-test.js`: cada página del test
estándar genera rondas de cada nivel, en los dos idiomas, y cada pregunta debe tener una sola respuesta
correcta, opciones sin repetir y un nombre en cada opción. Una opción solo necesita `aria` cuando su
`html` no se lee bien; sin él, su nombre es el texto que muestra.

Las pruebas que recorren actividades enteras esperan con `scripts/browser/page-clock.js`: adelanta el reloj
de la página, y sus temporizadores se ejecutan al momento y en orden, sin espera real. Una sola página por
contexto: el reloj es del contexto. `settle` espera además a la maquetación; `advance` solo ejecuta los
temporizadores.

No hace falta `npm install`. Para una pasada manual: abre
`index.html`, recorre varias actividades de cada bloque, en `es` y
en `en`, y revisa la tabla de progreso y el
borrado de datos del cajón del engranaje.

---

## 6. Despliegue

Está en [`CI-CD.md`](../../CI-CD.md): cómo se publica, las cabeceras y la caché.

## 7. Licencia

GNU AGPL v3.0. Ver [`LICENSE`](../../LICENSE).

<!-- suite:technical:begin -->
## C. Técnica común de la suite

Este bloque es el mismo en todas las apps y está bloqueado: se cambia en
`apptonomia/doc/templates/doc/es/tecnico.md` y se replica. Lo que una app hace de otra manera está en el resto
de este documento, con su motivo.

### C.1 La forma

- Cada app es un **sitio estático**: HTML, CSS y JavaScript sin frameworks y sin paso de build. La raíz del
  repositorio es lo que se publica.
- **Cada página es una dirección real.** Se navega con enlaces `<a>`. Las pantallas internas de una app de una
  sola página siguen el contrato de `apptonomia/doc/es/app-una-pagina.md`.
- `about/`, `legal/`, `celebration/` y `404.html` tienen la misma forma en todas. No hay página de ajustes: los
  ajustes y el borrado de datos están en el cajón del engranaje.
- El tipo de la app está en `shape`, dentro de `app.config.json`; `check-shape.js` comprueba lo que exige.

### C.2 El código compartido

- Un componente que usan dos apps se define **una vez** en `apptonomia/scripts/suite/` y se copia. La copia
  nunca se edita a mano: `scripts/checks/suite.lock.json` guarda su registro y el lint falla si cambia.
- Hay dos tipos de copia: el fichero entero y el bloque entre las marcas `suite:<nombre>:begin` y
  `suite:<nombre>:end`. Lo que queda fuera de las marcas es de la app.
- Los scripts son clásicos y cuelgan de `window.App`. El orden de carga es parte del contrato: primero el
  núcleo, luego los textos, luego los datos y al final la lógica.

### C.3 Datos en el dispositivo

- Solo `localStorage`, `sessionStorage` o IndexedDB. Sin servidor, sin cuentas y sin cookies.
- Todas las claves llevan el prefijo propio de la app. El borrado se limita a ese prefijo; nunca se usa
  `localStorage.clear()`, porque borraría datos de otras.
- Qué se guarda y qué no lo decide [`spec.md`](spec.md) §2.4.

### C.4 Qué no se hace

| No | Por qué |
|---|---|
| Dependencias de ejecución. `package.json` solo tiene herramientas de prueba | La app tiene que seguir funcionando sin mantenimiento |
| Recursos de otros dominios: CDN, letras, analítica o API | Privacidad y uso sin conexión |
| Módulos ES (`<script type="module">`) | La app se puede abrir desde `file://` |
| Fundir `about/` o `legal/` dentro de `index.html` | Se probó y se retiró: rompía la navegación |
| Textos de interfaz dentro del HTML o de la lógica | Van en `strings.<idioma>.js` |
| Repetir aquí `i18n.md` o `CI-CD.md` | Dos copias acaban diciendo cosas distintas |

### C.5 Navegadores

Las versiones actuales de Chrome, Edge, Firefox y **Safari, también en iPhone y iPad**. Una función que
Safari no tenga necesita una alternativa que haga lo mismo.

### C.6 Antes de dar un cambio por bueno

`npm run lint` mientras se edita y `npm run validate` antes de integrar. Después se abre en el navegador lo que
se ha tocado.
<!-- suite:technical:end -->
