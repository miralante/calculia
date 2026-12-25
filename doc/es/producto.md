# Producto — Calculia

> Qué es Calculia, qué ofrece y qué no hace. Los principios de la suite están en [`spec.md`](spec.md), y para
> quién es, en [`accesibilidad.md`](accesibilidad.md): aquí solo está lo propio de Calculia.
>
> 🌐 **Other language:** [English](../en/product.md)

## 1. Qué es Calculia

Una aplicación web gratuita y estática con 30 actividades para practicar
cálculo y razonamiento lógico:

- **Matemáticas**: Los Números, Formas, Geometría, Fracciones, Medidas, Escala, Restar y
  Cálculo Mental, Dinero, Porcentajes, Las Tablas, Grupos exactos, Cuentas rápidas,
  Cantidades, Números Romanos,
  Problemas, Sube y baja.
- **Razonamiento y lógica**: Adivinanzas, Patrones, El Monedero, La balanza, Datos
  y gráficos, El Calendario, El Reloj, Historias, ¿Qué no encaja?, Puzzle.

Su alcance es el cálculo y el razonamiento. Los juegos de mesa (ajedrez, damas, dominó, tres en raya, sudoku,
conecta 4) forman parte de Ludia, y las habilidades de la vida diaria, de Routime.

## 2. Cómo se usa

La persona practica sola, sin nadie al lado. Funciona igual en ordenador, tableta y móvil, a diferencia de
Teclatlon, que necesita un teclado físico.

## 3. Aprendizaje significativo

Calculia no simula escenas de la vida diaria como Routime — aquí el
objetivo es cálculo y razonamiento, no habilidades de vida diaria — pero
comparte el mismo principio pedagógico de fondo: **aprendizaje
significativo** (en el sentido de Ausubel y Novak). La práctica se
ancla en algo real que quien aprende ya puede reconocer, y se cierra,
cuando aporte, con una frase de **transferencia** que conecta lo
practicado con la vida fuera de la app. En concreto:

- Los ejemplos usan datos reales cuando existen (siglos históricos,
  reyes y reinas reales, relojes) en vez de números abstractos sin
  contexto — ver el panel "número romano famoso" en Números Romanos.
- Cada nivel completado puede cerrar con una frase de `transferencia`
  que dice dónde se usará lo aprendido fuera de la app.
- Un ejemplo "significativo" se queda dentro de lo que la propia
  actividad ya ha enseñado: un símbolo o una regla que la actividad
  todavía no ha explicado (p. ej. mostrar "MCMLXXXIX" antes de que se
  haya enseñado la tabla I/V/X) deja de ser significativo y pasa a ser
  confuso — rompe la progresión gradual (regla 13 de [`accesibilidad.md`](accesibilidad.md) §4).

### Enseñar antes de preguntar

Una actividad que solo pregunta **evalúa, no enseña**. Quien ya sabe la
respuesta acierta; quien no la sabe falla y sigue sin saberla. Por eso
una actividad debería ofrecer, antes de la primera pregunta:

1. **Para qué sirve** esto fuera de la app (una frase, clave
   `contexto`).
2. **La regla o la referencia**, en una pantalla propia: la tabla, el
   esquema o el ejemplo resuelto del que sale la respuesta.
3. **La práctica**, solo después.

La pantalla de referencia **no desaparece al empezar**: se puede volver
a abrir durante la ronda, y volver de ella no reinicia la partida.
Sostener la regla a la vista no es hacer trampa — memorizarla no es el
objetivo, usarla sí.

Referencias en el código: Números Romanos (las etapas del flujo: las
diapositivas de símbolos, los números famosos, el recordatorio con la tabla
I/V/X y luego el test; las diapositivas están en `stages.js`), El Reloj (`screenLearn`, con cada aguja de un color y su
etiqueta) y Las Tablas (`screenLearn`, la tabla con puntos antes de
practicarla).

Cuando el color codifique la referencia (una aguja, una letra, una
cifra), nunca puede ser la única pista: la forma, la longitud o el texto
deben decir lo mismo (regla 1.4.1, ver [`accesibilidad.md`](accesibilidad.md) §3).

## 4. Anatomía socrática: pregunta, pista, explicación y transferencia

Cada actividad de Calculia cierra su ciclo de aprendizaje con la
misma secuencia de cuatro elementos. Es el contrato de "anatomía
socrática completa" que toda actividad debe respetar; cualquier
nueva actividad o actividad modificada debe mantener los cuatro
pasos, en este orden, y con la misma función pedagógica.

1. **Pregunta** — la actividad formula la pregunta o el reto
   concreto de la pantalla. Es el primer elemento visible durante
   la ronda.
2. **Pista** — cuando se falla la primera vez, la actividad muestra
   una pista que **no revela la respuesta**. Esta pista es la voz
   socrática: guía una idea, una pauta o un paso que la persona
   puede probar antes de volver a intentarlo. La pista se publica
   en el lugar de la explicación (sustituyéndola) y se desbloquea
   la explicación completa solo a partir del segundo fallo
   (regla 12 de [`accesibilidad.md`](accesibilidad.md) §4). La pista nunca se construye como respuesta
   escondida: no dice "es 7", dice "cuenta otra vez despacio".
   **Excepción: números escritos a mano** (Números: «leer y
   escribir» y «escribir números»). Una pista no ayuda a escribir
   una cifra: al fallar, la actividad muestra la solución (la cifra
   y cómo se lee) en lugar de una pista, y bloquea la casilla y los
   botones de respuesta hasta que se pulsa «Entendido». Al pulsarlo,
   la solución desaparece y la casilla vuelve a abrirse para que la
   persona escriba el número de nuevo.
3. **Explicación** — cuando se acierta, o cuando se falla la
   segunda vez, la actividad publica la explicación de por qué la
   respuesta correcta es esa: la regla, la operación, la analogía
   o el detalle que permite entenderla. La explicación se publica
   en el lugar de la pista tras acierto o segundo fallo, y se
   mantiene visible hasta la siguiente pregunta.
4. **Transferencia** — al cerrar la ronda (la pantalla de logros), la actividad incluye una frase de
   **transferencia** que conecta lo practicado con la vida real:
   dónde se usará lo aprendido más allá de la app ("esto te
   servirá para…"). La transferencia no es opcional: si aporta
   valor, debe estar; si la actividad no encuentra un caso real,
   se documenta en `doc/en/technical.md` por qué esa actividad
   concreta prescinde de ella.

### Contenido del cierre

El cierre de cada actividad muestra, en este orden, el resumen de la ronda,
la explicación de lo practicado y una frase de transferencia que conecta el
aprendizaje con una situación real. La transferencia puede no aplicarse solo
cuando no aporta valor; la razón debe quedar documentada.

La forma técnica de implementar esta anatomía, sus claves de contenido y su
cobertura por actividad están en [`tecnico.md`](tecnico.md).

### Cobertura por actividad (estado actual)

Esta tabla la mantiene el agente cuando aplica la anatomía. La
columna "Cierre" indica si la pantalla final pinta los cuatro
bloques en el orden correcto:

| Actividad | contexto | pista | explicacion | transferencia | Cierre |
|---|---|---|---|---|---|
| clock            | ✅ | ✅ | ✅ | ✅ | ✅ |
| fractions-measures | ✅ | ✅ | ✅ | ✅ | ✅ |
| math-tables      | ✅ | ✅ | ✅ | ✅ | ✅ |
| mental-math      | ✅ | ✅ | ✅ | ✅ | ✅ |
| money            | ✅ | ✅ | ✅ | ✅ | ✅ |
| numbers          | ✅ | ✅ | ✅ | ✅ | ✅ |
| odd-one-out      | ✅ | ✅ | ✅ | ✅ | ✅ |
| patterns         | ✅ | ✅ | ✅ | ✅ | ✅ |
| riddles          | ✅ | ✅ | ✅ | ✅ | ✅ |
| roman-numerals   | ✅ | ✅ | ✅ | ✅ | ✅ |
| stories          | ✅ | ✅ | ✅ | ✅ | ✅ |
| temperature      | ✅ | ✅ | ✅ | ✅ | ✅ |
| wallet           | ✅ | ✅ | ✅ | ✅ | ✅ |
| puzzle           | — | — | ✅ | ✅ | ✅ |
| quantities       | ✅ | ✅ | ✅ | ✅ | ✅ |
| order-positives    | ✅ | ✅ | ✅ | ✅ | ✅ |
| order-negatives    | ✅ | ✅ | ✅ | ✅ | ✅ |
| order-decimals   | ✅ | ✅ | ✅ | ✅ | ✅ |

> El guion largo `—` en Puzzle significa "no aplicable": la
> actividad es espacial y no tiene pregunta con respuesta correcta
> / incorrecta, por lo que no hay pista socrática en el sentido de
> §4. En su lugar, `contexto` + `explicacion` cubren la
> transferencia sin la pista.

Esta tabla es la fuente de verdad para "anatomía socrática
completa". Si una actividad deja de cumplirla, esta tabla se
actualiza en el mismo PR que introduce o corrige la regresión.

## 5. Recompensas

Calculia aplica la política común de recompensas de la suite
([`spec.md`](spec.md) §2.6) con estas particularidades:

- **Estrellas**: una por ronda terminada. El texto de progreso lo calcula
  el motor común de estrellas.
- **Logros** (hitos del progreso guardado, sin rachas ni tiempo):
  *Primera estrella* (1 estrella), *Diez estrellas* (10), *Diez rondas*
  (10 rondas terminadas), *Todos los niveles* (todos los niveles de
  Números Romanos) y *Ronda perfecta* (una ronda terminada sin ningún
  fallo; solo cuenta desde que se registra la ronda, porque no se puede
  reconstruir después).
- **Cuándo se anuncian**: al terminar una ronda, en un aviso neutro
  (`#achievement-notice`). Los logros que ya estaban en el progreso
  guardado se registran en silencio al abrir cualquier página.
- **Retirado**: el logro de racha de días (*Racha de 3 días*). Una racha
  crea presión por el día, y la suite no la usa. Los datos antiguos de
  racha (`calculia:streak`) se borran
  con el borrado completo desde el cajón de ajustes de la cabecera.
- **Guardado**: `calculia:achievements`, solo con la fecha de la primera
  vez. No aparecen en "Sobre la app".

## 6. Alcance curricular: el currículo completo, con distinta ambición

**El punto de partida es un derecho, no una concesión.** Lo que busca
Calculia es la **igualdad de oportunidades y el mismo derecho a adquirir
conocimiento** que tiene cualquier persona sin dificultades de
aprendizaje. Que la usuaria o el usuario/persona tipo tenga discapacidad
intelectual no es motivo para ofrecerle un currículo recortado: es
motivo para diseñar con más cuidado cómo se le presenta ese currículo
completo. El repositorio guarda el temario de referencia de Matemáticas
de 1º de Primaria a 4º de ESO en [`curriculum/`](../../curriculum/);
Calculia se compromete a cubrirlo entero, tarde o temprano. El listado
concreto de qué está hecho y qué falta vive en [`TODO.md`](../../TODO.md)
(raíz del repositorio) y se mantiene al día conforme se implementan
actividades.

**Pero cubrir el currículo no significa exigir pericia en todo él.**
Para esta audiencia, no tiene sentido pretender que alguien domine
ecuaciones de segundo grado o funciones logarítmicas del mismo modo que
domina sumar. Lo que Calculia promete varía según el contenido, en dos
niveles de ambición:

1. **Cimientos** — aritmética básica: contar, sumar y restar, valor
   posicional, los números ancla (1, 5, 10), resolución de problemas
   sencillos con apoyo visual. Aquí el objetivo **sí es el dominio**:
   práctica progresiva, paciente, hasta que la persona lo hace con
   soltura. Es la base sin la cual nada más tiene sentido.
2. **Conceptos** — todo lo demás: geometría, fracciones y decimales más
   allá de lo básico, estadística, probabilidad, proporcionalidad, y
   los contenidos abstractos de la ESO (álgebra, trigonometría,
   funciones, geometría analítica, combinatoria...). Aquí el objetivo
   **no es el dominio, es la exposición accesible**: presentar qué es
   la idea y, siempre que sea posible, para qué sirve, en lectura
   fácil, sin exigir manejo simbólico ni procedimientos de cálculo.
   Trigonometría se presenta como "¿qué rampa está más inclinada?" con
   una comparación visual, nunca como calcular un seno o un coseno;
   álgebra se presenta como una balanza que hay que mantener
   equilibrada, nunca como manipular símbolos.

**"Cimientos primero" describe el orden de trabajo, no el alcance.** No
tiene sentido avanzar en el temario mientras el cálculo básico no esté
asentado — por eso las actividades de cimientos se implementan primero
— pero eso ya no significa que el resto quede fuera del compromiso:
significa que le llega después, y con la ambición de "concepto" en vez
de "dominio".

**Cada paso con apoyo visual.** La cantidad se dibuja, no solo se
escribe: una barra de diez puntos es una decena, un punto suelto es una
unidad, y lo que se quita lleva una cruz. Ver la cantidad es parte de la
explicación, no un adorno. Referencia en el código: `tools/mental-math/`
(actividad `anchors`).

**Cada actividad tiene un trabajo, y solo uno.** La escalera aritmética
de cimientos pertenece a las **actividades de aritmética**
(`tools/mental-math/`, `tools/math-tables/`); no se reparte por el resto
del catálogo. Meter cuentas en una actividad que no va de cuentas le
quita sitio a lo que sí enseña y añade una dificultad que no venía al
caso.

**Nunca una llevada antes de tiempo.** En los niveles de ancla, los
números se eligen para que la operación no cruce la decena: al sumar,
las unidades tienen sitio; al restar, hay bastante que quitar. Así el
único cambio entre un nivel y el siguiente es el ancla (regla 13).

Un contenido en nivel "concepto" sigue estando sujeto a todas las
demás reglas de este documento — lectura fácil ([`accesibilidad.md`](accesibilidad.md) §2), progresión
gradual ([`accesibilidad.md`](accesibilidad.md) §4, regla 13), método socrático (§4) — solo cambia lo que
se espera que la persona sea capaz de hacer al final: reconocer y
relacionar la idea, no ejecutar el procedimiento formal.

**Nada de esto se le nombra a quien usa la app.** El currículo decide en
qué orden se construyen y se muestran las actividades, pero la persona no
debe encontrárselo nunca: decirle que una pantalla es "2º de Primaria" le
está diciendo que hace un ejercicio de niño, y eso sobra. En lo que se
sirve al navegador no aparecen etapas, cursos ni nombres de tema —
tampoco en los comentarios del código, que se leen con "ver código
fuente". La trazabilidad vive en [`TODO.md`](../../TODO.md) y en este
documento, que no se sirven. `scripts/checks/check.js` (punto 6.1) lo comprueba
en cada cambio.

Los niveles se nombran por lo que se hace en ellos ("Hasta 10", "Sumar
5", "Con menos marcas"), nunca por el curso al que pertenecen.

Cuando una actividad cubra un contenido curricular, conviene que su
documentación lo diga, para que el hueco de cobertura sea visible sin
tener que leer el código.

## 7. Reglas propias

- **Texto por pantalla.** Una diapositiva de explicación tiene 3 frases como máximo, de hasta 12 palabras. Un
  mensaje de respuesta ("Sí. …", "No. …") tiene 2 frases como máximo.
- **Audio.** Solo en las actividades que lo necesitan. Las que consisten en leer símbolos, como Números
  Romanos, no llevan botón de audio: el color y la forma ya hacen ese trabajo.
- **Respuestas numéricas.** Excepción a la regla 11 de [`accesibilidad.md`](accesibilidad.md) §4: cuando la
  respuesta es un número, la persona la escribe con un teclado en vez de elegirla entre tres. La respuesta se
  construye, no se reconoce.
- **Pista y respuestas.** Mientras se ve la pista, las respuestas se ocultan; "Entendido" las devuelve. Los
  números escritos a mano siguen la excepción de §4.

## 8. Lo que Calculia no hace

Además de los límites comunes ([`spec.md`](spec.md) §2):

| No | Por qué |
|---|---|
| Ejemplos con símbolos o reglas que la actividad aún no ha enseñado | Rompen la progresión gradual y la lectura fácil |
| Exigir destreza simbólica en los contenidos avanzados de la ESO | Se presentan como concepto aplicado (§6) |
| Juegos de mesa | Están en Ludia |
| Nombrar cursos, etapas o temas en lo que se sirve al navegador | La persona no hace "un ejercicio de niño" (§6) |

## 9. Cuándo un cambio está bien

Además de [`spec.md`](spec.md) §4: el contenido nuevo se ancla en algo real cuando es posible (§3), cierra el
ciclo de §4 y actualiza su tabla de cobertura.
