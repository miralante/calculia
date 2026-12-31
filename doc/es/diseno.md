# Diseño — Calculia

> Cómo son las pantallas de Calculia y por qué. Los principios están en [`spec.md`](spec.md); para quién se diseña
> y las 13 reglas de interfaz, en [`accesibilidad.md`](accesibilidad.md); qué hace la app, en
> [`producto.md`](producto.md).
>
> 🌐 **Other language:** [English](../en/design.md)

<!-- suite:design:begin -->
## C. Diseño común de la suite

Este bloque es el mismo en todas las apps y está bloqueado: se cambia en
`apptonomia/doc/templates/doc/es/diseno.md` y se replica.

### C.1 Cada pantalla

1. **Una acción principal por pantalla.** Un solo botón destaca; los demás son secundarios.
2. **El botón dice lo que hace.** "Ver en la vida real", no "Siguiente". La pantalla a la que lleva cumple
   lo que promete.
3. **Las mismas piezas, en el mismo orden**: cabecera, instrucción, cuerpo, barra de botones y pie. Cada
   pieza tiene una sola definición compartida; ninguna app la vuelve a escribir.
4. **Todo el contenido cabe.** Nada se corta ni hay desplazamiento lateral a 320, 375, 768 y 1280 px.
5. **La explicación va antes que la práctica**, arriba en el móvil. Una pantalla explica o pide hacer algo, y
   se nota cuál de las dos es.
6. **Nada aparece ni desaparece por sorpresa.** Sin carruseles que avancen solos ni ventanas que
   interrumpan.

### C.2 Cabecera, título y tarjeta

- La cabecera y el pie son componentes compartidos. La cabecera es compacta para dejar el sitio a la
  actividad: marca, título, estrellas y engranaje.
- El idioma, los ajustes de lectura y el borrado de datos están en el cajón del engranaje.
- El título de una página es el nombre de su tarjeta en el menú, y su icono es el de esa tarjeta. La
  persona ve lo mismo antes y después de pulsar.
- "Menú" y "Salir" llevan siempre un nivel hacia arriba.

### C.3 Color, letra y tamaño

- **Nunca un color literal si hay una variable.** Es lo que hace que funcionen los tres temas: claro (por
  defecto), oscuro y alto contraste. Si el fondo cambia con el tema, el texto de encima también sale de una
  variable.
- Cada app tiene su **color de acento**, declarado en su `brand.css`. El aspecto común sale de las variables
  `--suite-*`.
- Dos letras, servidas desde la propia app: **Atkinson Hyperlegible** para leer y **Nunito** para títulos.
  No se añade una tercera.
- La persona puede cambiar el tamaño del texto. Ninguna pantalla se rompe con el tamaño mayor.

### C.4 Movimiento, sonido y respuesta

- Una animación cada vez, lenta (300 ms o más), sin destellos. Se apaga con `prefers-reduced-motion`.
- Acierto, pista y error se distinguen por forma, icono y texto, además del color.
- El ánimo usa un color cálido, nunca un rojo agresivo.
- La celebración aparece dentro de la página, no la tapa, no tiene reloj y ofrece seguir o salir.

### C.5 Cómo se comprueba

Una pantalla que no se ha abierto en el navegador no está comprobada. Los controles del código no ven un
botón invisible.

1. Abrir la pantalla y recorrerla en los tres temas y a 320, 375, 768 y 1280 px.
2. `npm run lint` y `npm run test:ui`.
3. Desde `apptonomia/`, `npm run test:contrast`.

El detalle de las piezas compartidas está en `apptonomia/doc/es/bloques-compartidos.md`; el orden de cada
tipo de página, en `apptonomia/doc/es/estructura-de-pagina.md`; la navegación, en
`apptonomia/doc/es/flujo-navegacion.md`.
<!-- suite:design:end -->

## 1. Para quién se diseña

La persona, sus cinco necesidades y cómo se la nombra están en [`accesibilidad.md`](accesibilidad.md) §1 y §7.
En Calculia se traducen así:

- **Ver qué se puede pulsar**: todo control es un `<button>` de 64×64 px o más, con texto y con fondo propio.
- **Saber dónde está**: en las pantallas en cadena, el botón nombra la acción siguiente ("Mueve el termómetro",
  no "Siguiente").
- **Entender sin que se lo expliquen**: contexto, referencia y práctica, en ese orden
  ([`producto.md`](producto.md) §3).

---

## 2. Los tres temas

El tema se elige con `data-theme` en `<html>`; el conmutador está en el ⚙️
de los ajustes. **Nunca escribas un color literal si ya existe un token**:
es lo que hace que los tres temas funcionen.

| Tema | `data-theme` | Fondo | Texto |
|---|---|---|---|
| Claro (por defecto) | *(sin atributo)* | `#FAF7F2` | `#1A1A2E` |
| Oscuro | `"dark"` | `#14161E` | `#F2F0EA` |
| Alto contraste | `"contrast"` | `#000000` | `#FFFFFF` |

`--color-on-accent` es el token que **se invierte** según el tema
(blanco en claro, oscuro en oscuro y contraste) porque los acentos se
aclaran. Un botón primario cuyo color no venga de `--mod-*` rompe eso.

---

## 3. Dónde vive el sistema de diseño

```
assets/css/tokens.css       ← la única fuente de color, tamaño y espaciado
assets/css/base.css         ← reset, tipografía, foco visible
assets/css/components.css   ← .btn, .card, .option-btn, .tool-header, utilidades
tools/<slug>/styles.css     ← SOLO lo que esa actividad añade
```

**Regla de reparto:** un componente que usan muchas actividades vive en
`components.css`, no en la hoja de la primera actividad que lo inventó.
Si dos actividades declaran las mismas reglas, se suben al compartido
( [`components.css`](../../assets/css/components.css) tiene el caso de
`.menu-grid` / `.btn-activity`: lo construyen 18 actividades con
`paintMenu()`, pero las reglas solo existían en las hojas de 6; las
mismas reglas, verbatim, están ahora en el compartido).

**El menú de actividades es un componente, y sus medidas son el estándar:**
`.menu-grid` y `.btn-activity` (compartidos) dibujan una columna de 720px —la
medida del texto—, con tarjetas de 180px de alto, pictograma de 56px, el
nombre en `--text-large` y el detalle en `--texto-base`. La rejilla va con
`auto-fit` y no con `auto-fill`: con `auto-fill` un menú de dos actividades
dejaba una tercera columna vacía. «Sube y baja» (`tools/temperature`) ya no
guarda una copia propia de estas reglas: usa las del compartido.

**Cada actividad de un menú explica lo suyo:** una subactividad tiene sus
propias diapositivas, sus propios ejemplos de la vida real y su propia prueba
—como *Doblar por la mitad* dentro de *Formas*—. Si comparte la explicación de
la actividad madre, parece la misma actividad. El motor lo resuelve con
`intro` y `real` por actividad, y con su propio encabezado (`introHeading`) y
sus textos (`assets/js/engine/activity-flow.js`); Operaciones y Formas lo hacen así.

**Una actividad puede ser solo la teoría o solo la prueba.** Una actividad del
menú puede no tener ronda (`noTest`): entonces se cierra sola, con su estrella
y la vuelta al menú. Y puede no tener diapositivas (`noIntro`): el menú entra
directo en sus preguntas. *Formas* está partida así: *Las formas* (la teoría:
los conceptos, la galería y los ejemplos de la vida real) y *Prueba de formas*
(las 46 preguntas, sin explicación delante). Es lo mismo que hace el modo
«gallery» del motor con las actividades que solo tienen diapositivas
(`tools/shapes/data.js`, `tools/shapes/model.js`).

**El botón de debajo de los ejemplos puede ser de la actividad.**
`realContinue(i, src)` devuelve su texto: la teoría no tiene ninguna prueba que
empezar, así que su botón dice lo que hace («Terminar →») en vez de «Empezar a
practicar →» (`assets/js/engine/activity-flow.js`).

**El test pregunta a la manera socrática, en toda la suite.** Al fallar, la
pista sale en el bloque de ayuda, las respuestas quedan ocultas mientras está
en pantalla y «Entendido» las devuelve para poder volver a intentarlo; al
volver a fallar sale otra vez la pista: la explicación llega solo con el
acierto (`socratic: true` en el `app.js` de la actividad y `explanation` en
cada pregunta). *Formas*, *Leer fechas*, *Rectas*, *¿Cuál dura más?* y
*¿Cuánto tarda?* lo hacen así (`assets/js/engine/activity-flow-judge.js`).

**La diapositiva no repite el título de la cabecera.** Sobre las diapositivas,
la línea que nombra la actividad (su icono y su nombre) se omite cuando esa
actividad es la propia herramienta: la cabecera ya enseña ese título y su
imagen, y repetirlos rompe la pantalla (`assets/js/engine/activity-flow-options.js`).

**Los textos de una subactividad se nombran por su prefijo.** La actividad
declara `texts` (`'fold'`, `'semejanza'`) y sus textos cuelgan de ese prefijo:
`texts.real.<id>` para los ejemplos de la vida real y `texts.<clave>` para sus
diapositivas. Cada diapositiva trae su propio `aria`, así que la app no
necesita saber qué actividad está pintando (`tools/shapes/app.js`). *Figuras
semejantes* —la tercera subactividad de *Formas*— entró sin tocar el motor.

**La figura de la pregunta es parte de la pregunta.** Una herramienta cuyo test
pregunta sobre una figura («¿qué forma es?», «¿cuántos vértices tiene?», «¿cuál
es la semejante?») tiene que declarar `testVisuals: true`: sin eso, el flujo
compartido no la dibuja y la pregunta queda sin figura, que es como si
preguntara por algo que no está en la pantalla
(`assets/js/engine/activity-flow-options.js`).

**Un ejemplo de semejanza es el mismo objeto dos veces.** Los ejemplos de *Figuras
semejantes* muestran el objeto grande y el pequeño juntos, porque dos figuras de
la misma forma a distinto tamaño es justo lo que la actividad explica
(`tools/shapes/styles.css`, `.real-object--pair`).

**Las etiquetas de un dibujo se dibujan para leerse donde se ven.** El mismo
dibujo aparece en dos tamaños —la tarjeta de la diapositiva y la pregunta del
test—, así que su letra tiene que leerse en el más pequeño de los dos. La
fórmula del área escribía «base» y «altura» a nueve píxeles en la tarjeta, y no
se veían: ahora esas etiquetas se dibujan más grandes y la figura de la
tarjeta ocupa más hueco (`tools/shapes/model.js`, `areaCalcSvg`; `tools/shapes/
styles.css`, `.shape-part-area-*`). Las medidas con número («base 5 cm») se
quedan con el tamaño pequeño, que es el que las cabe.

### 3.1 Los tokens que importan

| Token | Valor claro | Para qué |
|---|---|---|
| `--button-min` | `64px` | lado mínimo de cualquier control |
| `--espacio` | `16px` | separación mínima entre controles |
| `--espacio-grande` | `24px` | separación de bloques |
| `--radius` | `16px` | radio de esquinas |
| `--color-border` | `#D8D2C8` | borde de tarjeta y botón secundario |
| `--color-text-soft` | `#4A4A68` | texto secundario |
| `--color-success` | `#2E7D32` | acierto |
| `--color-animo` | `#C05621` | ánimos — **nunca un rojo agresivo** |
| `--color-on-accent` | `#FFFFFF` | texto encima de un acento sólido |

### 3.2 El acento de cada actividad: la tabla que hay que respetar

Cada actividad tiene **un** color de acento, tomado de la sección a la que
pertenece. La tabla se lee del catálogo, no del gusto:

| Sección | Acento | Actividades |
|---|---|---|
| **Matemáticas** (`#mod-mates`) | `--mod-razonamiento` (verde azulado) | numbers, roman-numerals, shapes, geometry, divisibility, operations, quantities, mental-math, percent, money, math-tables, measures, similar, fractions-measures, problems, temperature |
| **Razonamiento y lógica** (`#mod-logica`) | `--mod-memoria` (naranja) | riddles, patterns, wallet, algebra, charts, calendar, clock, stories, odd-one-out, puzzle |

⚠️ **`--mod-mates` no es un token.** Es el `id` de la `<section>` de
Matemáticas en el catálogo. Apuntar a él desde CSS no da error: da
*silencio*. Ver §6.

Para teñir el botón primario de una actividad, el patrón es exactamente
este (copiado de `roman-numerals` y `shapes`):

```css
.tool-header h1 { color: var(--mod-razonamiento); }
.btn:not(.btn-secondary):not(.btn-audio) { background: var(--mod-razonamiento); }
```

El `:not(...)` está para no repintar los botones que ya son secundarios o
de audio.

### 3.3 El carrusel de explicación: una sola definición

La tarjeta que explica una idea cada vez, con ← y → debajo, es la misma en
todas las actividades. Sus clases (`.carousel-card`, `.carousel-display`,
`.carousel-figure`, `.carousel-name`, `.carousel-caption`, `.gallery-note`,
`.carousel-controls`, `.intro-buttons`) viven en el bloque `carousel` de la plantilla de la suite,
`assets/css/suite-base.css`, y en ningún otro sitio; las flechas se centran ahí. El cableado (los botones ← y →, y
Enter o Espacio sobre la tarjeta) es `App.utils.bindCarousel`, y el índice que
da la vuelta es `App.utils.wrapIndex`. Los dos están en `assets/js/carousel.js`, copia
de `apptonomia/scripts/suite/carousel.js`, y los estilos son el bloque `carousel` de
`apptonomia/scripts/suite/carousel.css`, copiado en la plantilla y de ahí a
`assets/css/suite-base.css`. Ni la hoja ni el JS se copian a mano: los sincronizan
`apptonomia/scripts/suite/sync-suite-blocks.js` (CSS) y `sync-whole-files.js` (JS).

Lo que es propio de una tarjeta (una cuadrícula de meses, un símbolo, una fila
de bolas) lleva su propia clase en el `styles.css` de la actividad, como hace
`.symbol-display` en Números romanos. Copiar una regla compartida no está
permitido: la comprobación 18 de `scripts/checks/check.js` (`scripts/checks/design.js`)
falla si el `styles.css` de una actividad define alguna de esas clases, o si su
`app.js` define su propio `onCardKey`.

Por qué: mientras cada actividad tuvo su copia, las flechas de Unidades de
tiempo quedaban en el borde izquierdo y las demás centradas. Cada copia era CSS
válido, así que ninguna comprobación lo vio.

### 3.4 La hoja de prueba: una sola definición

La hoja de la prueba (una tarjeta por pregunta, todas a la vista, comprobadas a
la vez con «Comprobar») se comparte igual: `.test-sheet`, `.test-sheet-card`, su
enunciado, su dibujo y su retroalimentación, las opciones elegida, acertada y
fallada, `.sheet-actions` y la sacudida de una tarjeta fallada viven en
`components.css`. Las opciones de una pregunta que van en fila (`inline`) son
`.options.options-row`, en el mismo archivo.

Cada actividad añade solo lo que le es propio: un dibujo más pequeño
(`.test-sheet-card .visual` en las actividades de orden) o la tipografía de sus
respuestas (`.options.options-row .option-btn` en las actividades de tiempo). La
comprobación 18 rechaza una segunda copia de las clases de la hoja o de los
fotogramas de la sacudida en el `styles.css` de una actividad, y en
`activity-flow.css` o `number-sort.css`.

### 3.5 Diapositivas: estáticas y dinámicas

Toda diapositiva de Calculia es **estática** o **dinámica**. Una dinámica es
una **animación** o un **juego**. No hay pantalla partida: cada diapositiva
ocupa todo el ancho, y lo que la acompaña va debajo, no al lado.

| Tipo | Qué hace la persona | Qué lo sostiene |
|---|---|---|
| **Estática** | Lee y mira; avanza con ← → o con el botón siguiente. No hay nada que hacer. | La tarjeta del carrusel (§3.3) |
| **Dinámica · animación** | Mira un dibujo que se mueve al abrirse la diapositiva. No hay nada que hacer. | La tarjeta del carrusel con `kind: 'animated'` en los datos de la diapositiva. El dibujo entra con `slide-draw-in` (`components.css`) y no se mueve con reducción de movimiento |
| **Dinámica · juego** | Actúa sobre el contenido: arrastra, coloca, ordena, toca el dibujo o elige, y recibe ✓ o ✗ en cada intento. | La tarjeta del carrusel y, debajo y a todo el ancho, un frame interactivo (`gameHtml`, `.intro-game`) |

Reglas:

1. **Un ancho, una columna.** En cualquier tamaño de pantalla la explicación
   va arriba y el juego de la diapositiva debajo. Nunca hay dos columnas ni
   desplazamiento horizontal (contrato responsive de [`CLAUDE.md`](../../CLAUDE.md)).
2. **Un juego se muestra solo.** La práctica (`ownTest`) y la prueba
   (`pairedTest`) ocupan la pantalla: al empezar, la explicación sale de la
   vista. Dentro de una diapositiva, el juego va debajo de la tarjeta de su
   explicación y encima de los botones de la diapositiva («Empezar otra vez»,
   «Empezar a practicar»), así que los botones cierran la pantalla.
3. **El juego no empieza sin su explicación.** Va en la misma diapositiva,
   después de la explicación. Nunca aparece suelto antes de haberse explicado.
4. **La diapositiva no puntúa.** Ni la estática ni la dinámica suman estrellas
   ni marcan aciertos. Su botón nombra la acción siguiente (§4, punto 3).
5. **Cada intento del juego se comprueba en el propio juego.** Sigue las
   pautas del §4, puntos 6, 8 y 12: ✓ o ✗ con forma y texto, sin castigo, y
   una estrella y una explicación al cerrar la ronda.
6. **Las flechas son de la diapositiva; el juego tiene su propio botón.** ←
   → pertenecen al carrusel. El botón que empieza una práctica sigue siendo
   `btn` primario, como `realContinue` (ver §3.8, *Stage navigation
   outranks transition*).

El flujo lo marca `assets/js/engine/activity-flow.js`: escribe `data-slide-kind`
(`static`, `animated` o `game`) en la pantalla de explicación.

> **Estado:** implementada en las 17 actividades que usan el flujo de
> explicación y prueba pregunta a pregunta (`pairedTest: true` en su
> `app.js`). La prueba va sola: al empezar a practicar, la explicación sale de
> la vista y la prueba ocupa toda la pantalla. El contenedor `.flow-stack` vive
> en `components.css` y lo monta `activity-flow.js`. Tienen juego debajo de
> su explicación, en la diapositiva, *Operaciones* (`gameHtml`: repartir
> bolas numeradas entre amigos, y poner los nombres de las partes de una
> potencia o de un factorial en su sitio) y *Divisibilidad* (`gameHtml`).
> *Divisores*, *Múltiplos* y *Primo o compuesto* tienen su práctica en una
> pantalla propia, que sale después de la explicación. Ninguna diapositiva
> tiene todavía `kind: 'animated'`: el mecanismo está listo.

---

### 3.6 La plantilla de pantalla: cuatro componentes compartidos

Toda pantalla de una app de Miralante se compone de **cuatro componentes**, en
este orden de arriba abajo. Cada uno tiene **una sola definición** en
`assets/`, y las apps la usan; no se copia el marcado en cada actividad.
Los nombres de los componentes son identificadores de código, así que van en inglés.

| Componente | Qué es | Definición |
|---|---|---|
| `header` | Enlace de volver («← Menú» o «← Volver»), título de la herramienta, estrellas y engranaje de ajustes. Es fijo. | `assets/js/suite-chrome.js` y `assets/css/components.css` |
| `instruction` | Una línea `p.instruction` bajo `header`. Si la pantalla es de una subactividad, debajo va su nombre (`h2.activity-title`). | `assets/css/components.css` (`.instruction`, `.activity-title`) |
| `body` | El cuerpo de la pantalla: las tarjetas (menú, explicación, juego o pregunta), el bloque de ayuda, el bloque de respuesta y **los botones de acción**. Los botones de acción son propios de la actividad, así que viven dentro de `body`. | `assets/css/components.css` (`.screen-body`) |
| `footer` | Enlaces a «Sobre la app» y «Protección de datos». Es el mismo en todas las apps. | `assets/js/suite-chrome.js` (`data-suite-footer`) |

Reglas:

1. **Un componente, una definición.** Ninguna actividad escribe a mano `header`,
   `instruction`, `body` ni `footer`: los pide a `assets/`.
2. **`instruction` va siempre bajo `header`.** Ninguna tarjeta la separa
   de él; la tarjeta del menú de actividades no es un componente de la plantilla.
3. **Los botones de acción están dentro de `body`.** Son la última fila de
   `body`, después de las tarjetas y del bloque de respuesta, y nombran la acción
   siguiente (§4, pauta 3).
4. **`body` no es una tarjeta.** Agrupa las tarjetas de la pantalla; cada
   tarjeta sigue siendo la suya (`card ref-card`, `card act-card--task`, `card act-card--order`).
5. **El body contiene todo el contenido de la pantalla.** Nada de lo visible
   sale de él ni se corta (§4, pauta 15).

**Tipos de sección de una página de actividad.** Cada sección de una página de
actividad es una de tres: `screenGame` (la práctica propia de la actividad),
`screenTest` (la ronda de preguntas, con sus comprobaciones) y `screenLearn` (la
explicación). El tipo de cada sección es el de su body: `data-body="screenGame"` (la práctica o el juego), `data-body="screenTest"` (la ronda de preguntas) o `data-body="screenLearn"` (la explicación). El id de la sección es libre; una actividad con varias prácticas tiene varias secciones `screenGame`, cada una con su id. `scripts/checks/body-type.js` lo comprueba. La explicación tiene tres etapas dentro de su sección, cada una en
su bloque: `learnExplain`, los ejemplos de la vida real en `learnReal` y el
recordatorio en `learnReminder`. Solo se ve una etapa cada vez.

**Tipos de cuerpo: carrusel.** Las pantallas que enseñan una idea cada vez usan
el carrusel: la tarjeta de §3.3, con ← y → debajo y, si hace falta, un botón de
paso. Son de este tipo:

- **Explicación** (`screenLearn`, etapa `learnExplain`): las diapositivas de la
  actividad, con su botón de paso al final.
- **Vida real** (`screenLearn`, etapa `learnReal`): un ejemplo cada vez, con
  flechas.
- **Recordatorio** (`screenLearn`, etapa `learnReminder`): la regla una vez más.
  Es un carrusel de una sola diapositiva, con un botón.

El cuerpo es el mismo en las tres: solo cambia el contenido de cada diapositiva.
Usa la definición de §3.3 y no tiene una propia.

**Ancho de una actividad.** Una pantalla de actividad es una columna centrada de
760 px como máximo (cabecera, progreso, tarjeta y botones), con margen a los lados
en el ordenador. En el móvil usa todo el ancho. La tarjeta mide lo que mide su
contenido.

### 3.7 Botones y acciones: propuesta de gestión (en curso)

> **Estado: en curso.** El primer paso está hecho: el registro (`App.actions`) y «Empezar otra vez» viven en `assets/js/actions.js`. El resto de la propuesta, la barra de flujo y el punto único de clic, todavía no existe; su situación actual está al final de esta sección.

Hoy cada botón de flujo se define en un sitio, se muestra en otro y se conecta en un tercero. `assets/js/actions.js` y `assets/js/engine/activity-flow.js` construyen el marcado como cadenas de texto; cada página conecta el clic por id; y `assets/js/suite-chrome.js` mueve los botones marcados con `data-suite-flow-button` a la barra de flujo, llevando la cuenta de su origen (`_suiteOrigin`) con un observador. El icono de la flecha está repetido en varios sitios, y casi todas las páginas cargan `actions.js` aunque solo algunas construyan un botón.

La propuesta:

1. **Cada acción se define una vez.** Un registro `App.actions` guarda, por id, la clave de texto de su etiqueta, su icono, su variante (`primary` o `secondary`), si es de flujo o va dentro del cuerpo (`role: 'flow' | 'inline'`), si lleva a una subetapa (`kind: 'substage'`) y su manejador.
2. **La página declara qué acciones tiene cada pantalla, sin dibujarlas ni moverlas.** `App.flow.set(['restart'])` pide a `suite-chrome.js` que dibuje la barra. «Salir» va siempre como último botón, lo pone el chrome.
3. **Un solo punto de clic.** Un listener en el documento lee `data-action` y llama al manejador de la acción. Las páginas no conectan cada id a mano.
4. **La visibilidad se decide por estado.** `App.actions.show(id)` y `App.actions.hide(id)` sustituyen a quitar y poner la clase `hidden` en cada página.
5. **Las reglas viven en el registro.** La regla de §3.8 sobre el carrusel (si la pantalla tiene `.carousel-controls` y la acción lleva a una subetapa, se pinta como `secondary`) se aplica en un solo lugar, en vez de depender de que cada página la recuerde.

**Migración sin romper nada:**

- Mientras dure, se mantienen `data-suite-flow-button` y los ids; el registro los acepta tal cual.
- Se empieza por «Empezar otra vez» y «Salir», que son los casos más claros, y después se pasa página a página.
- Un check en `scripts/checks/` comprueba que cada `data-action` usado existe en el registro y que cada acción definida se usa al menos una vez.
- Los ids siguen siendo el contrato de los tests, así que no cambian.
- Cualquier cambio en `actions.js` o `suite-chrome.js` exige subir `VERSION` en `sw.js`.

**Situación actual.** «Empezar otra vez» está registrado en `assets/js/actions.js` y se pide con `App.actions.html('restart', id)`; lo usan `activity-flow.js`, `temperature` y `los-numeros`. «Salir» lo crea `suite-chrome.js` (`menuButton`) y lo añade al final de `[data-suite-flow-block]`, sobre el pie. El registro solo tiene esa acción: la barra de flujo gestionada por el chrome y `data-action` todavía no existen.

Esta propuesta no cambia el aspecto de los botones, que sigue en §3.1 y §3.2, ni el tamaño táctil de §4, pauta 4.

### 3.8 La navegación por etapas tiene prioridad sobre el paso a una subetapa

Cuando una pantalla tiene su propia navegación de galería (una fila `.carousel-controls` con flechas ← / →), cualquier botón primario de esa misma pantalla que lleve a una **subetapa** de la actividad (por ejemplo «Ver en la vida real», «Siguiente» hacia la siguiente diapositiva del carrusel, «Recuerda» hacia el panel de recordatorio) debe pintarse como `btn-secondary`, no como `btn`. Las flechas del carrusel son la interacción natural de la etapa actual. Un botón primario de «saltar a la subetapa» les quita protagonismo y corta la navegación por la galería, como se observó repetidamente en las pruebas con usuarios.

La regla, como decisión:

- **La pantalla tiene `.carousel-controls` y el botón primario es una transición a una subetapa**: se degrada ese botón a `btn-secondary`. Ejemplos: `introContinue` / `introNext` en `shapes`, `scale`, `ordinals`; `famousNextBtn` en `ordinals`, `mental-math`, `roman-numerals`; `btnRealExamples` en `trigonometry`; `introNext` en `mental-math`, `roman-numerals`.
- **La pantalla tiene `.carousel-controls` y el botón primario inicia el juego real** (por ejemplo `realContinue`, «Empezar a practicar →»): se mantiene `btn`. La persona ha terminado el carrusel y elige empezar la prueba, que es el momento adecuado para una acción primaria.
- **La pantalla no tiene `.carousel-controls`**: los botones primarios siguen siendo primarios. Ejemplos: `referenceNext` en `ordinals`, `mental-math`, `roman-numerals` (el panel de recordatorio antes del juego); la familia `btnStart` en `odd-one-out`, `patterns`, `stories`; `learnStart` en `clock`; los botones de práctica en `math-tables` (`#practiceModes`).

La comprobación es estructural, no basada en la etiqueta: se cuenta `.carousel-controls` en el mismo `<section>` que el botón primario. Si el recuento es al menos 1 y el botón es una transición a subetapa, se degrada. Las clases son `class="btn btn-secondary"` (la regla está en `assets/css/components.css`). Los botones a degradar no pueden compartir una clase propia, así que el `index.html` de cada actividad lista el botón afectado por su id.

### 3.9 Indicador de progreso

La barra de progreso de las actividades se diseña como una cápsula
horizontal compacta: el avance se muestra mediante el relleno de la
barra y el contador breve (`actual / total`) aparece centrado dentro de
ella, superpuesto al relleno. No se utiliza una frase separada del tipo
«X de Y», para reservar espacio visual a la actividad. El contador sigue
siendo dinámico y accesible para tecnologías de asistencia.

## 4. Las pautas de diseño, en lista

Estas son las que se comprueban. La fuente normativa es
[`accesibilidad.md`](accesibilidad.md) §3 y §4.

1. **Un acento por actividad**, el de su sección (§3.2).
2. **Todo control pulsable es un `<button type="button">`** con etiqueta
   de texto. Nada de `<div>` ni `<span>` con `cursor: pointer`.
3. **El botón dice lo que hace.** Cada botón de transición nombra la
   acción siguiente de forma concreta — "Ver en la vida real →", no
   "Siguiente" — y la pantalla a la que lleva cumple lo que promete. Las
   dos actividades de portada encadenan igual: teoría → **vida real** →
   práctica.
4. **≥ 64×64 px** de objetivo táctil y **≥ 16 px** de separación.
5. **Contraste AA mínimo (4.5:1), AAA cuando se pueda (7:1)** entre el
   texto y lo que tiene detrás — y si el botón tiene fondo transparente,
   el contraste se mide contra **lo que hay detrás**, no contra el papel.
6. **El color nunca es el único código.** Toda señal (acierto, cero,
   positivo/negativo) se refuerza con forma, icono o texto.
7. **Foco visible** en todo lo enfocable (`--color-focus`).
8. **El error no castiga** y **no hay presión temporal**.
9. **`prefers-reduced-motion`** respetado.
10. **Máximo 4–6 opciones** por pantalla.
11. **Nadie lee código**: el texto de la interfaz vive en
    `strings.<locale>.js`, nunca en el HTML ni en `app.js`.
12. **La persona actúa, no solo elige.** Una actividad con práctica pide
    una acción directa sobre el contenido (colocar, ordenar, mover o
    tocar en el dibujo), no solo marcar una opción de una lista fija.
    Referencias: *Cantidades · Puntos* (arrastrar los puntos a los
    huecos del número) y *Ordenar números* (ordenar tres o cuatro
    números que el sistema saca al azar). Los números cambian en cada
    ronda, cada intento se comprueba con ✓ o ✗ (forma y texto, no solo
    color), y la ronda acaba con una estrella y una explicación, nunca
    con una nota. Los ejemplos de vida real siguen a la explicación,
    para que la práctica tenga un uso cotidiano.
13. **Cada diapositiva es estática o dinámica, y se dice cuál.** Una dinámica
    es una animación (`kind: 'animated'`) o un juego (`gameHtml`). Todas
    ocupan todo el ancho y se apilan, nunca van en pantalla partida, según §3.5.
14. **Cada test tiene diez preguntas, de una batería o generadas.** El test de
    una actividad (su `perRound`) es siempre de 10 preguntas. Las preguntas salen
    de una **batería** (un conjunto fijo de tipos, del que cada ronda saca N sin
    repetir) o se **generan con un algoritmo** que elige los valores al azar en
    cada pregunta. En los dos casos el motor de test baraja el orden de las
    preguntas de la ronda y las opciones de cada pregunta (`tecnico.md` §2.2.1).
    Solo se deja el orden cuando el contenido lo exige, y se declara con
    `keepOrder`. Una respuesta escrita no tiene opciones que barajar. Las
    prácticas y los juegos no son tests y mantienen su propio tamaño.
15. **El body contiene todo el contenido de la pantalla.** Todo lo visible de
    la pantalla (la tarjeta, la recta o el dibujo, las cifras, los ejemplos y los
    botones) está dentro de su `.screen-body`: nada queda fuera de su caja, nada
    se corta en sus bordes y la página no tiene desplazamiento lateral. Lo que es
    más ancho que la pantalla se reduce o se muestra en una ventana que cabe en el
    body; nunca se deja salir. La referencia es la diapositiva *Naturales* de
    `tools/los-numeros`, que se ve entera. Se comprueba con `npm run test:body`
    (`scripts/browser/body-contains-check.js`): recorre los botones de cada
    pantalla y mide cada estado a 320, 375, 768 y 1280 px.

---

## 5. Cómo se comprueban (no leyendo el código)

**Un estilo que no se abre en el navegador no está comprobado.**
`node scripts/checks/check.js` valida sintaxis, estructura, paridad `es`/`en` y
catálogo — pero **no mira el aspecto**. Un botón puede pasar todas sus
comprobaciones y ser invisible.

Hay tres formas, de más rápida a más completa:

### 5.1 Mirar

Abrir `tools/<slug>/index.html` y recorrer las pantallas. Es el control
de oro: el fallo de §6 se ve en dos segundos.

### 5.2 Medir el estilo computado

```bash
node scripts/browser/probe-acento-actividad.js
```

Compara el `background` y el `color` **calculados** del botón principal de
cada actividad y devuelve el ratio de contraste. Es el que detecta un
acento que no se aplica.

### 5.3 Auditar toda la actividad

```bash
npm run test:ui -- /tools/numbers/
```

El recorrido comprueba la explicación, los ejemplos cotidianos, el
termómetro y el ascensor en español e inglés. También verifica que las
pantallas que se han añadido caben a 320, 375, 768 y 1280 píxeles.

**Mídelo a 375×667**, no en escritorio: en pantallas altas
`@media (min-height: 720px)` compacta `.btn` a 40 px a propósito
(`components.css`), y ese compacto **tapa** un `min-height`
hardcodeado que incumple.

[Guía CI/CD de Miralante](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

---

## 6. Caso anterior a la integración: el botón invisible de *Positivos y negativos*

Este apartado conserva el diagnóstico de la antigua herramienta
independiente. El contenido ahora forma parte de Números.

**El síntoma.** En la antigua `tools/posneg/` los botones no se veían. En lugar de un
botón aparecía **una mano**: el cursor `pointer` sobre un hueco. Nadie
diría "no hay botón" si no fuera porque el resto de la app sí los tiene
— `roman-numerals` y `shapes`, las dos de la portada, los muestran
bien.

**La causa.** La antigua hoja `tools/posneg/styles.css` teñía sus botones con
`var(--mod-mates)`, que **no existe**. `--mod-mates` es el `id` de una
`<section>` del catálogo, no un token; el nombre venía de Apptonomia,
de donde se copió la hoja.

Un `var()` que no resuelve **no da error**: el navegador marca la
declaración como inválida en tiempo de cómputo y la propaga a su valor
inicial. Para `background` eso es **transparente**. Pero `.btn` en
`components.css` pone su color de etiqueta en `--color-on-accent`
(blanco), que **sigue aplicando**. Resultado:

```
fondo:   transparent   ← el var() no existía
texto:   #FFFFFF       ← el token sí existía
detrás:  #FAF7F2       ← crema de la página
contraste: 1.07 : 1
```

Texto blanco sobre crema: **invisible**. Lo único que quedaba era el
`cursor: pointer` — la mano. Lo mismo pasaba en el `<h1>`, que se quedaba
navy en vez de teal, y en el título de la teoría, la línea de números y
los marcos punteados.

**Por qué nadie lo vio antes:**

- `check.js` pasó **todas** sus comprobaciones (variascientas; la cifra
  cambia con el catálogo). Valida sintaxis y estructura, no el aspecto.
- El HTML era correcto: eran `<button>` de verdad, con `type`, con
  etiqueta y con su manejador. El fallo estaba **solo** en una hoja de
  estilos.
- El smoke de UI tampoco lo cazaba: comprueba que el botón exista y sea
  clicable, y lo era — solo que no se veía.

**Cómo se detecta en 10 segundos:** abrir la página y mirar. Después,
`probe-acento-actividad.js` lo convierte en un número (`1.07`) que se
puede comparar entre actividades.

**La lección, en una frase:** *un token que no existe no rompe el build,
rompe la pantalla.* Y el patrón de fallo —**acento invisible, etiqueta
que sí se aplica**— solo puede existir si el color de la etiqueta y el
del fondo vienen de fuentes distintas, que es justo lo que hace
`.btn`. Si el fondo de un botón depende de un token que no has
verificado, mídelo.

### 6.1 El hermano del mismo error: un color fijo que ignora el tema

Arreglado el botón, la misma actividad escondía el error opuesto: las
tarjetas de **positivo** y **negativo** llevaban el fondo escrito a
mano (`#FFFBEB`, `#E3F2FD`). Un color escrito a mano **no cambia con el
tema**, así que al cambiar a oscuro o a alto contraste la tarjeta se
quedaba crema mientras el texto de dentro tomaba el color del tema.
Medido en la pantalla del termómetro:

| Tema | `.temp-goal` / `.temp-sign` | Contraste |
|---|---|---|
| Claro | sobre crema | 2.03 : 1 |
| Oscuro | `#B3B0C8` sobre crema | 2.03 : 1 |
| Alto contraste | `#FFFFFF` sobre crema | **1.04 : 1** |

O sea: el mismo texto invisible, en el mismo sitio, y en dos de los tres
temas. **Ocho fallos** de una tacada.

La arreglo con tokens propios de la actividad (`--pn-pos-*`,
`--pn-neg-*`) definidos **una vez por tema**. Lo importante no es el
nombre del token sino la regla: *si el fondo cambia con el tema, el texto
que va dentro tiene que ser un token también*. Al hacer el fondo
sensible al tema, las etiquetas pudieron volver a
`--color-text` / `--color-text-soft` y quedaron correctas en los tres
temas sin tocar nada más.

Comprobación:

```bash
node scripts/browser/probe-temas-contraste.js
```

Recorre las pantallas en los tres temas y lista cada texto por debajo
del mínimo de WCAG (4.5:1, o 3:1 si es texto grande). Es la forma de
cazar esta familia de fallos, porque en una actividad que **sí** usa
tokens el resultado sale limpio sin tocar nada.

---

## 7. De aquí en adelante

- Cualquier actividad nueva arranca de `components.css` y de las dos
  referencias de portada (`roman-numerals`, `shapes`), no de una hoja
  antigua de otro proyecto.
- Un `styles.css` de actividad que **varias** actividades necesitan es una
  señal de que el componente va a `components.css`.
- Si una regla depende de un token, que el token exista: una búsqueda de
  `--mod-` en `assets/css/tokens.css` lo confirma en un segundo.
- Un botón nuevo de flujo se define con `App.actions.define` en `assets/js/actions.js`
  (§3.7); su marcado no se escribe a mano.
- Cuando toques algo de la interfaz, la comprobación es
  `check.js` **más** una mirada a la pantalla. Las dos.

---

## Referencias

| Documento | Qué aporta |
|---|---|
| [`spec.md`](spec.md) | Principios generales de la suite |
| [`producto.md`](producto.md) | Qué es Calculia y cómo enseña |
| [`accesibilidad.md`](accesibilidad.md) | La persona usuaria, el nivel WCAG y las 13 reglas de interfaz |
| [`tecnico.md`](tecnico.md) | Arquitectura, core compartido y anatomía de una actividad |
| [`guia-crear-elementos.md`](guia-crear-elementos.md) | Receta para crear una actividad nueva |
| [`actividades.md`](actividades.md) | Catálogo de las 30 actividades |
| [`roles.md`](roles.md) | Quién decide qué |
| [`../../CLAUDE.md`](../../CLAUDE.md) | Normas de trabajo en el repositorio |
