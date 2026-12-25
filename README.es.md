# <img src="assets/img/logo.svg" alt="" height="40"> Calculia

> 🌐 **Otros idiomas:** [English](README.md)
>
> 🚀 **Pruébalo en vivo:** [calculia.apptonomia.uk](https://calculia.apptonomia.uk/)

[![Licencia GNU AGPL v3.0](https://img.shields.io/badge/licencia-AGPL--3.0-blue.svg)](LICENSE)
[![Sin dependencias](https://img.shields.io/badge/dependencias-ninguna-success.svg)](#-caracter%C3%ADsticas)
[![Sitio estático](https://img.shields.io/badge/build-ninguno-informational.svg)](#-caracter%C3%ADsticas)
[![PWA](https://img.shields.io/badge/PWA-instalable-5A0FC8.svg)](manifest.json)
[![i18n](https://img.shields.io/badge/i18n-es%20%7C%20en-yellow.svg)](#-documentaci%C3%B3n-del-proyecto-biling%C3%BCe)
[![CI](https://img.shields.io/badge/CI-node%20scripts%2Fcheck.js-blue.svg)](.github/workflows/validate.yml)
[![Pacto del colaborador](https://img.shields.io/badge/Pacto%20del%20colaborador-2.1-4baaaa.svg)](CODE_OF_CONDUCT.es.md)

Calculia es una aplicación web gratuita, estática y sin dependencias, con actividades
cortas y visuales para practicar **cálculo y razonamiento lógico**. Sin cuentas, sin
cookies y sin analítica: todo se ejecuta en el navegador y el progreso solo se guarda en
`localStorage`, en tu propio dispositivo.

- 🌐 **Aplicación**: [calculia.apptonomia.uk](https://calculia.apptonomia.uk/)
- 📦 **Repositorio**: [github.com/miralante/calculia](https://github.com/miralante/calculia)
- 💻 **Ejecutar en local**: abre `index.html` en un navegador, o sirve la carpeta con
  cualquier servidor estático (`npx serve .` / `python -m http.server 8080`) para la
  experiencia PWA completa, con soporte sin conexión.

---

## 📖 Acerca de

Calculia es un **catálogo de actividades cortas de cálculo y razonamiento**: números,
cantidades, dinero, tiempo, formas, fracciones, patrones, adivinanzas y más. Cada
actividad es autónoma, cabe en una pantalla y no tiene un orden obligatorio. La
definición del producto está en [`doc/es/producto.md`](doc/es/producto.md) §1; la lista de
actividades está en [`doc/es/actividades.md`](doc/es/actividades.md).

Calculia es una de las siete apps de la suite **Miralante**; ver
[🌐 La suite Miralante](#-la-suite-miralante--proyectos-del-grupo) más abajo.

---

## 🎯 Objetivos

- 🧮 **Actividades cortas** que se terminan en pocos minutos, sin instrucción previa.
- ⭐ **Progreso que solo sube**: las estrellas nunca se quitan.
- 🌐 **Mantenerse bilingüe**: el español es la fuente de verdad y el inglés mantiene paridad.
- 🔒 **Guardar el progreso en el dispositivo**: cada estrella vive en `localStorage`.
- 📦 **Funcionar sin conexión** como PWA.
- ♿ **Cumplir la base de accesibilidad de la suite**: lectura fácil, WCAG AA como mínimo y AAA cuando sea posible.

Cada objetivo está respaldado por una sección de [`doc/es/spec.md`](doc/es/spec.md).

---

## 👥 Audiencia y roles

Calculia está pensada para el usuario/persona tipo: quien quiera practicar en su propio dispositivo, sin cuenta ni presión. Los tres roles están definidos una sola vez, en [`doc/es/roles.md`](doc/es/roles.md). Para este repositorio:

| Rol | Qué hace aquí |
|---|---|
| 👤 **Persona usuaria** | Abre la app y elige una actividad. No hace falta leer nada más. |
| ❤️ **Apoyo** | Ayuda a elegir actividades, o usa Calculia con un grupo. Ver [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md). |
| 💻 **Construcción** | Mantiene las actividades, el núcleo compartido y el CI. Empieza por [`CLAUDE.md`](CLAUDE.md). |

---

## ✨ Características

- 🧮 **Actividades cortas** de cálculo y razonamiento, cada una en su carpeta bajo `tools/`.
- 🪶 **Sin dependencias en tiempo de ejecución**: HTML, CSS y JavaScript puros, sin paso de build.
- 🌍 **Español e inglés**, con navegación por teclado y compatibilidad con lectores de pantalla.
- 🔒 **Privacidad por defecto**: sin cuentas, cookies ni analítica.

Cómo está construida la app: [`doc/es/tecnico.md`](doc/es/tecnico.md).

---

## 📚 Documentación del proyecto (bilingüe)

Empieza por este índice y abre el documento que responde a tu pregunta.

| Quiero… | Leer |
|---|---|
| Conocer los principios generales de la suite | [`doc/es/spec.md`](doc/es/spec.md) |
| Entender qué es Calculia y para quién es | [`doc/es/producto.md`](doc/es/producto.md) |
| Ver el diseño y la interfaz | [`doc/es/diseno.md`](doc/es/diseno.md) |
| Conocer las reglas de accesibilidad y a la persona usuaria | [`doc/es/accesibilidad.md`](doc/es/accesibilidad.md) |
| Saber quién hace qué | [`doc/es/roles.md`](doc/es/roles.md) |
| Ver cómo está construida la app | [`doc/es/tecnico.md`](doc/es/tecnico.md) |
| Ver todas las actividades | [`doc/es/actividades.md`](doc/es/actividades.md) |
| Añadir o cambiar un idioma | [`doc/es/i18n.md`](doc/es/i18n.md) |
| Crear una actividad nueva | [`doc/es/guia-crear-elementos.md`](doc/es/guia-crear-elementos.md) |
| Saber cómo se despliega | [`CI-CD.md`](CI-CD.md) |
| Ver todos los documentos | [`doc/es/indice.md`](doc/es/indice.md) |

La versión en inglés de cada documento está en `doc/en/` (índice: [`doc/en/index.md`](doc/en/index.md)).

### 📄 Otros documentos del repo

| Documento | Para quién |
|---|---|
| [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) | Cualquiera que quiera contribuir |
| [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md) | Pacto del colaborador (Contributor Covenant 2.1) |
| [`SECURITY.es.md`](SECURITY.es.md) | Cómo reportar un problema de seguridad de forma privada |
| [`CLAUDE.md`](CLAUDE.md) | Agentes de IA: reglas operativas |

---

## 🛠️ Añadir o ampliar contenido

Cada actividad vive en `tools/<slug>/` y aparece en la portada y en la lista de archivos
del service worker. Para añadir una, sigue [`doc/es/guia-crear-elementos.md`](doc/es/guia-crear-elementos.md)
y [`doc/es/tecnico.md`](doc/es/tecnico.md). Sube `VERSION` en `sw.js` cada vez que cambie un archivo cacheado.

---

## ✅ Validar cambios

```bash
node scripts/checks/check.js
```

No hace falta `npm install`: el script solo usa la biblioteca estándar de Node. Qué
comprueba, y los controles que hay que pasar antes de subir cambios, está en
[`CLAUDE.md`](CLAUDE.md) y [`doc/es/tecnico.md`](doc/es/tecnico.md).

---

## ☁️ Despliegue

Este proyecto es un sitio totalmente estático (HTML/CSS/JS, sin necesidad de paso de build para ejecutarlo), por lo que se publica directamente en **[Cloudflare Workers (static assets)](https://developers.cloudflare.com/workers/static-assets/)** mediante su integración nativa con GitHub. Las cabeceras de seguridad HTTP están en [`_headers`](_headers) y los metadatos del proyecto en [`wrangler.toml`](wrangler.toml). Consulta [`CI-CD.md`](CI-CD.md) para el runbook completo (rebuild, rollback, dominio propio, rotación de credenciales).

---

## 🛡️ Seguridad

Este proyecto es un sitio estático puramente del lado del cliente: sin backend, sin base de datos, sin telemetría y sin runtime de terceros. El modelo de amenaza es, esencialmente, «lo que una página maliciosa sin conexión podría hacer sobre el mismo origen», algo que el navegador ya aísla. Consulta [`SECURITY.es.md`](SECURITY.es.md) (o [`SECURITY.md`](SECURITY.md)) para saber cómo reportar de forma privada un posible problema.

El canal preferido para reportar es [`hello@apptonomia.uk`](mailto:hello@apptonomia.uk).

---

## 📄 Licencia

GNU AGPL v3.0 — ver [`LICENSE`](LICENSE).

---

## 🤝 Contribuir

Las issues y las pull requests son bienvenidas. Consulta [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) para el flujo de trabajo (y [`CONTRIBUTING.md`](CONTRIBUTING.md) para la versión en inglés). Se espera que todas las personas participantes sigan [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md).

---

## 🧹 Mantenimiento

`node_modules` y los artefactos de compilación están ignorados por git y nunca se suben al repositorio. Para limpiar la caché PWA local durante el desarrollo, desregistra el service worker desde DevTools (`Application → Service workers → Unregister`) y borra los datos del sitio.

---

## 🌐 La suite Miralante — proyectos del grupo

Calculia es una de las **siete apps** de la suite **Miralante**. Apptonomia es el portal
que presenta la suite; las apps son iguales, cada una con su propio repositorio.

| Proyecto | Qué es | Repositorio |
|---|---|---|
| **Apptonomia** *(portal — landing, no es app)* | Landing que presenta la suite Miralante | [github.com/miralante/apptonomia](https://github.com/miralante/apptonomia) |
| **Calculia** *(este repo)* | Cálculo y razonamiento lógico | [github.com/miralante/calculia](https://github.com/miralante/calculia) |
| [Ludia](https://ludia.apptonomia.uk/) | Juegos adaptados con reglas, ejercicios y partidas | [github.com/miralante/ludia](https://github.com/miralante/ludia) |
| [Memofun](https://memofun.apptonomia.uk/) | Tarjetas de memoria con aprendizaje significativo | [github.com/miralante/memofun](https://github.com/miralante/memofun) |
| [Okeymoney](https://okeymoney.apptonomia.uk/) | Finanzas personales y autonomía cotidiana | [github.com/miralante/okeymoney](https://github.com/miralante/okeymoney) |
| [Routime](https://routime.apptonomia.uk/) | Actividades para rutinas y vida cotidiana | [github.com/miralante/routime](https://github.com/miralante/routime) |
| [Sinonimia](https://sinonimia.apptonomia.uk/) | Diccionario en lectura fácil | [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia) |
| [Teclatlon](https://teclatlon.apptonomia.uk/) | Mecanografía con el teclado físico | [github.com/miralante/teclatlon](https://github.com/miralante/teclatlon) |
