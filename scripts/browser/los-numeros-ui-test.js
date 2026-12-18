'use strict';

/* Browser test for tools/los-numeros ("Tipos de Números"), the gallery of ten
   slides and the practice of two games that opens at the end of it.
   Drives the real page with Chromium through Playwright: walks every
   slide with the arrows, checks what each card shows in Spanish and in English,
   plays the two games of the practice (the names and the sets), finishes the
   activity once, and checks the layout at phone and desktop widths.
   Run with: npm run test:los-numeros-ui
   The content and wiring are checked without a browser by los-numeros-test.js. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const PAGE = '/tools/los-numeros/index.html';
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
const WIDTHS = [320, 375, 768, 1280];

/* The lesson as a person reads it. Real-life cards list their examples;
   type cards list their traits and a drawing; comparisons have a drawing only. */
const LESSON = [
  { kind: 'expo', title: ['Naturales', 'Natural'],
    traits: [['Nunca son negativos', 'No tienen decimales'], ['Never negative', 'No decimals']] },
  { kind: 'real', title: ['Naturales', 'Natural'],
    examples: [['3 manzanas', '5 dedos', '10 años'], ['3 apples', '5 fingers', '10 years']] },
  { kind: 'expo', title: ['Enteros', 'Integers'],
    traits: [['Pueden ser negativos. El 0 separa los negativos de los positivos. No tienen decimales.'],
      ['They can be negative. Zero separates negatives from positives. They have no decimals.']] },
  { kind: 'real', title: ['Enteros', 'Integers'],
    examples: [['−5 °C', 'sótano −1', '3 plantas'], ['−5 °C', 'basement −1', '3 floors']] },
  { kind: 'expo', title: ['Fracciones', 'Fractions'],
    traits: [['Las partes que tienes sobre cuántas partes iguales se divide'],
      ['The parts you have over how many equal parts it is divided into']] },
  { kind: 'real', title: ['Fracciones', 'Fractions'],
    examples: [['1/4 pizza', '1/2 de hora'], ['1/4 pizza', '1/2 hour']] },
  { kind: 'expo', title: ['Decimales', 'Decimals'],
    traits: [['Tienen una coma. Lo que va después de la coma vale menos de 1.'],
      ['They have a point. What comes after the point is less than 1.']] },
  { kind: 'real', title: ['Decimales', 'Decimals'],
    examples: [['1,99 €', '1,5 m', '0,5 kg'], ['$1.99', '1.5 m', '0.5 kg']] },
  { kind: 'compare', title: ['Naturales y Enteros', 'Natural and Integers'] },
  { kind: 'compare', title: ['Naturales y Decimales', 'Natural and Decimals'] },
];
const TOTAL = LESSON.length;
/* Numbers on the drawings follow the language: a comma in Spanish, a point in English. */
const DRAWN_NUMBERS = {
  es: { integers: '−3', decimals: '0,5' },
  en: { integers: '−3', decimals: '0.5' },
};
const INTEGERS_DRAWING = 2;
const DECIMALS_DRAWING = 6;
const LOCALE_INDEX = { es: 0, en: 1 };
const CLOCK_LOCALE = { es: 'es-ES', en: 'en-US' };

/* The four types of the practice, and what the page says of each one
   (the line of the right answer and of the hint of a mistake). */
const TYPES = ['Naturales', 'Enteros', 'Decimales', 'Fracciones'];
const IS = {
  es: {
    Naturales: 'es natural', Enteros: 'es un entero',
    Decimales: 'es un decimal', Fracciones: 'es una fracción'
  },
  en: {
    Naturales: 'is a natural number', Enteros: 'is an integer',
    Decimales: 'is a decimal', Fracciones: 'is a fraction'
  }
};

function startServer() {
  const server = http.createServer((request, response) => {
    const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = path.join(ROOT, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

/* A fresh browser context in one language. The language is stored the way the
   suite stores it, so the page starts in it. */
async function openGallery(browser, base, locale) {
  const context = await browser.newContext({ locale: CLOCK_LOCALE[locale] });
  await context.addInitScript(lang => {
    try { localStorage.setItem('calculia:locale', lang); } catch (e) { /* private window */ }
  }, locale);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + PAGE);
  await page.waitForSelector('#introVisual .slide-title');
  return { context, page, errors };
}

/* What the card shows right now: texts, pictures and which parts are visible. */
async function readCard(page) {
  /* The card is painted by the flow (activity-flow.js, the gallery) into #introVisual. */
  const card = '#introVisual';
  return {
    title: await page.textContent(`${card} .slide-title`),
    progress: await page.getAttribute('#progressBar', 'aria-label'),
    eyebrow: await page.locator(`${card} .slide-eyebrow`).count() > 0,
    visual: await page.locator(`${card} .slide-visual`).count() > 0,
    visualHasDrawing: await page.locator(`${card} .slide-visual svg`).count() > 0,
    traits: await page.$$eval(`${card} .slide-traits li`, els => els.map(e => e.textContent)),
    examples: await page.$$eval(`${card} .slide-examples .ex-text`, els => els.map(e => e.textContent)),
    examplePictures: await page.$$eval(`${card} .slide-examples .ex-pic svg`, els => els.length),
    arrows: await page.locator('#introNext').isVisible(),
    restart: await page.locator('#introRestart').isVisible(),
  };
}

/* Checks one card against the lesson. `index` is the 0-based slide. */
async function checkCard(page, index, locale) {
  const want = LESSON[index];
  const got = await readCard(page);
  const at = `slide ${index + 1} (${locale})`;
  assert.equal(got.title, want.title[LOCALE_INDEX[locale]], `${at}: title`);
  assert.equal(got.progress, `${index + 1} ${locale === 'es' ? 'de' : 'of'} ${TOTAL}`, `${at}: progress label`);

  if (want.kind === 'real') {
    assert.equal(got.eyebrow, true, `${at}: the "in real life" line is shown`);
    assert.equal(got.visual, false, `${at}: no drawing on a real-life card`);
    assert.deepEqual(got.examples, want.examples[LOCALE_INDEX[locale]], `${at}: examples`);
    assert.equal(got.examplePictures, want.examples[0].length, `${at}: one picture per example`);
    assert.equal(got.traits.length, 0, `${at}: no traits on a real-life card`);
  } else {
    assert.equal(got.eyebrow, false, `${at}: no "in real life" line`);
    assert.equal(got.visual, true, `${at}: drawing is shown`);
    assert.equal(got.visualHasDrawing, true, `${at}: the drawing is an SVG`);
    assert.equal(got.examples.length, 0, `${at}: no real-life examples`);
    if (want.kind === 'expo') {
      assert.deepEqual(got.traits, want.traits[LOCALE_INDEX[locale]], `${at}: traits`);
    } else {
      assert.equal(got.traits.length, 0, `${at}: comparisons have no traits`);
    }
  }

  const isLast = index === TOTAL - 1;
  assert.equal(got.arrows, !isLast, `${at}: arrows are shown except on the last slide`);
  assert.equal(got.restart, isLast, `${at}: "Empezar otra vez" only on the last slide`);
  return got;
}

async function walk(page, locale, onSlide) {
  for (let i = 0; i < TOTAL; i++) {
    if (onSlide) await onSlide(i);
    await checkCard(page, i, locale);
    if (i < TOTAL - 1) await page.locator('#introNext').click();
  }
}

/* ---------- La práctica (los dos juegos) ---------- */

/* The button of the last slide opens the practice: the gallery leaves and the
   screen of the games comes on. */
async function openPractice(page, locale = 'es') {
  for (let i = 0; i < TOTAL - 1; i++) await page.locator('#introNext').click();
  const label = (await page.textContent('#introContinue')).trim();
  const wanted = locale === 'es' ? 'Empezar a practicar' : 'Start practising';
  assert.ok(label.includes(wanted), `the last slide offers the practice, got "${label}"`);
  await page.locator('#introContinue').click();
  await page.waitForSelector('#screenGame .tipo-card');
}

/* Game 1: a chip (the name of a type) and then the slot of the number of that
   type. The row is painted again after every right answer, so each slot is
   looked up again by its type. */
async function playNamesRound(page) {
  const types = await page.$$eval('#tipoGame .tipo-slot', els => els.map(e => e.getAttribute('data-type')));
  assert.equal(types.length, TYPES.length, 'the round has one number of each type');
  for (const type of types) {
    await page.locator(`#tipoGame .tipo-chip[data-name="${type}"]`).click();
    await page.locator(`#tipoGame .tipo-slot[data-type="${type}"]`).click();
  }
}

/* Game 2: the numbers of the type the round asks for. A number of another type
   is tapped first: the page says what that number is. */
async function playSetsRound(page, locale = 'es') {
  const roundType = await page.getAttribute('#tipoGame .tipo-grid', 'data-round-type');
  const cells = await page.$$eval('#tipoGame .tipo-cell', els => els.map(e => e.getAttribute('data-type')));
  const wrong = cells.findIndex(type => type !== roundType);
  assert.notEqual(wrong, -1, 'the round has numbers of other types');
  await page.locator(`#tipoGame .tipo-cell[data-cell="${wrong}"]`).click();
  const feedback = await page.textContent('#tipoFeedback');
  assert.ok(feedback.includes(IS[locale][cells[wrong]]),
    `the mistake explains the number, got "${feedback}"`);
  assert.equal(await page.locator('#tipoGame .tipo-cell.is-no').count(), 1, 'the wrong cell is marked');
  for (let i = 0; i < cells.length; i++) {
    if (cells[i] !== roundType) continue;
    await page.locator(`#tipoGame .tipo-cell[data-cell="${i}"]`).click();
  }
  return roundType;
}

/* The rounds of the names, until the grid of the sets comes on. */
async function playNamesGame(page) {
  while (await page.locator('#tipoGame .tipo-slot').count() > 0) {
    await playNamesRound(page);
    await page.locator('#tipoNext').click();
  }
}

/* The whole practice: every round of the names and every round of the sets.
   The last button closes it with the achievement screen. */
async function playPractice(page, locale = 'es') {
  const total = Number(await page.getAttribute('#tipoProgressBar', 'aria-valuemax'));
  for (let round = 1; round <= total; round++) {
    if (await page.locator('#tipoGame .tipo-slot').count() > 0) await playNamesRound(page);
    else await playSetsRound(page, locale);
    assert.equal(await page.locator('#tipoDone').isVisible(), true, 'the round says it is done');
    if (round < total) await page.locator('#tipoNext').click();
  }
  await page.locator('#tipoNext').click();
}

/* ---------- Tests ---------- */

async function testWalksAllSlidesInSpanish(browser, base) {
  const { context, page, errors } = await openGallery(browser, base, 'es');
  try {
    assert.equal(await page.textContent('#stars'), '0 ⭐', 'the star count starts at 0');
    await walk(page, 'es');
    assert.deepEqual(errors, [], 'no page errors while walking the gallery');
  } finally {
    await context.close();
  }
}

async function testDrawingsFollowTheLanguage(browser, base) {
  for (const locale of ['es', 'en']) {
    const { context, page } = await openGallery(browser, base, locale);
    try {
      for (let i = 0; i < DECIMALS_DRAWING; i++) await page.locator('#introNext').click();
      const decimals = await page.textContent('#introVisual');
      assert.ok(decimals.includes(DRAWN_NUMBERS[locale].decimals),
        `${locale}: decimals drawing should read ${DRAWN_NUMBERS[locale].decimals}, got "${decimals}"`);
      for (let i = DECIMALS_DRAWING; i > INTEGERS_DRAWING; i--) await page.locator('#introPrev').click();
      const integers = await page.textContent('#introVisual');
      assert.ok(integers.includes(DRAWN_NUMBERS[locale].integers),
        `${locale}: integers drawing should read ${DRAWN_NUMBERS[locale].integers}, got "${integers}"`);
    } finally {
      await context.close();
    }
  }
}

async function testEnglishCards(browser, base) {
  const { context, page, errors } = await openGallery(browser, base, 'en');
  try {
    await walk(page, 'en');
    assert.deepEqual(errors, [], 'no page errors in English');
  } finally {
    await context.close();
  }
}

async function testTheLastSlideOpensThePractice(browser, base) {
  const { context, page, errors } = await openGallery(browser, base, 'es');
  try {
    await openPractice(page);
    assert.equal(await page.locator('#screenGame').isVisible(), true, 'the practice is on screen');
    assert.equal(await page.locator('#screenLearn').isVisible(), false, 'the gallery is not on screen');
    /* The star comes at the end of the practice, not at the end of the gallery. */
    assert.equal(await page.textContent('#stars'), '0 ⭐', 'the practice has not given the star yet');
    assert.deepEqual(errors, [], 'no page errors opening the practice');
  } finally {
    await context.close();
  }
}

async function testTheNamesGame(browser, base) {
  for (const locale of ['es', 'en']) {
    const { context, page, errors } = await openGallery(browser, base, locale);
    try {
      await openPractice(page, locale);
      /* A name in the wrong place: the slot stays empty and the page says what the number is. */
      const type = await page.getAttribute('#tipoGame .tipo-slot', 'data-type');
      const other = TYPES.find(name => name !== type);
      await page.locator(`#tipoGame .tipo-chip[data-name="${other}"]`).click();
      await page.locator(`#tipoGame .tipo-slot[data-type="${type}"]`).click();
      const feedback = await page.textContent('#tipoFeedback');
      assert.ok(feedback.includes(IS[locale][type]), `the mistake explains the number, got "${feedback}"`);
      assert.equal(await page.locator('#tipoGame .tipo-slot.is-ok').count(), 0, 'the slot is still empty');
      /* The right names: the four slots are filled and the round says it is done. */
      await playNamesRound(page);
      assert.equal(await page.locator('#tipoGame .tipo-slot.is-ok').count(), TYPES.length, 'the four slots are filled');
      assert.equal(await page.locator('#tipoDone').isVisible(), true, 'the round says it is done');
      assert.equal(await page.locator('#tipoNext').isVisible(), true, 'the next round is offered');
      assert.deepEqual(errors, [], `no page errors in the names game (${locale})`);
    } finally {
      await context.close();
    }
  }
}

async function testTheSetsGame(browser, base) {
  const { context, page, errors } = await openGallery(browser, base, 'es');
  try {
    await openPractice(page);
    await playNamesGame(page);
    assert.equal(await page.locator('#tipoGame .tipo-grid').count(), 1, 'the grid of the sets is on screen');
    const roundType = await playSetsRound(page);
    assert.equal(await page.locator('#tipoGame .tipo-cell.is-ok').count(), 4,
      'the four numbers of the type asked for are marked');
    const count = await page.textContent('#tipoGame .tipo-count');
    assert.ok(count.includes('4'), `the count says the four found, got "${count}"`);
    assert.equal(await page.locator('#tipoDone').isVisible(), true, 'the round says it is done');
    assert.equal(await page.locator('#tipoNext').isVisible(), true, 'the next round is offered');
    assert.ok(roundType, 'the round asks for a type');
    assert.deepEqual(errors, [], 'no page errors in the sets game');
  } finally {
    await context.close();
  }
}

async function testPracticeGivesOneStarAndKeepsIt(browser, base) {
  const { context, page, errors } = await openGallery(browser, base, 'es');
  try {
    await openPractice(page);
    /* Reaching the last card gives no star: the practice does. */
    assert.equal(await page.textContent('#stars'), '0 ⭐', 'the gallery alone gives no star');
    await playPractice(page);
    assert.equal(await page.textContent('#stars'), '1 ⭐', 'finishing the practice gives one star');
    /* The star is kept after a reload. */
    await page.reload();
    await page.waitForSelector('#introVisual .slide-title');
    assert.equal(await page.textContent('#stars'), '1 ⭐', 'the star is still there after a reload');
    assert.deepEqual(errors, [], 'no page errors while finishing the practice');
  } finally {
    await context.close();
  }
}

async function testStartOverFromTheLastSlide(browser, base) {
  const { context, page } = await openGallery(browser, base, 'es');
  try {
    for (let i = 0; i < TOTAL - 1; i++) await page.locator('#introNext').click();
    await page.locator('#introRestart').click();
    await checkCard(page, 0, 'es');
  } finally {
    await context.close();
  }
}

async function testBackFromTheFirstSlideStays(browser, base) {
  /* No loop, as app.js documents (goSlide clamps the index): ← on the first slide stays on it.
     The way round is «→», and on the last slide the way forward is «Empezar otra vez» (in the flow block). */
  const { context, page } = await openGallery(browser, base, 'es');
  try {
    await page.locator('#introPrev').click();
    await checkCard(page, 0, 'es');
  } finally {
    await context.close();
  }
}

async function testNoHorizontalScrollOnAnyWidth(browser, base) {
  const { context, page, errors } = await openGallery(browser, base, 'es');
  const overflow = () => page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth - doc.clientWidth;
  });
  try {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      for (let i = 0; i < TOTAL; i++) {
        const over = await overflow();
        assert.ok(over <= 0, `${width}px, slide ${i + 1}: the page scrolls sideways by ${over}px`);
        if (i < TOTAL - 1) await page.locator('#introNext').click();
      }
      /* The practice too: the names and the grid. */
      await page.locator('#introContinue').click();
      await page.waitForSelector('#screenGame .tipo-card');
      const overNames = await overflow();
      assert.ok(overNames <= 0, `${width}px, the names game scrolls sideways by ${overNames}px`);
      await playNamesGame(page);
      const overSets = await overflow();
      assert.ok(overSets <= 0, `${width}px, the sets game scrolls sideways by ${overSets}px`);
      /* Back to the first slide for the next width (the review button of the
         practice opens the explanation again, at its first slide). */
      await page.locator('#tipoReview').click();
      await page.waitForSelector('#introVisual .slide-title');
    }
    assert.deepEqual(errors, [], 'no page errors while resizing');
  } finally {
    await context.close();
  }
}

const TESTS = [
  ['walks the ten slides in Spanish, with the right parts on each card', testWalksAllSlidesInSpanish],
  ['drawings show the decimal comma in Spanish and the point in English', testDrawingsFollowTheLanguage],
  ['walks the ten slides in English', testEnglishCards],
  ['the last slide opens the practice', testTheLastSlideOpensThePractice],
  ['the names game: a name in its place, and the mistake explained', testTheNamesGame],
  ['the sets game: the numbers of the type asked for, marked', testTheSetsGame],
  ['finishing the practice gives one star, kept after a reload', testPracticeGivesOneStarAndKeepsIt],
  ['"Empezar otra vez" goes back to the first slide', testStartOverFromTheLastSlide],
  ['← on the first slide stays on the first one', testBackFromTheFirstSlideStays],
  ['no sideways scroll at 320, 375, 768 or 1280 px', testNoHorizontalScrollOnAnyWidth],
];

async function main() {
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  let failed = 0;
  try {
    for (const [name, run] of TESTS) {
      try {
        await run(browser, base);
        console.log(`ok   ${name}`);
      } catch (error) {
        failed += 1;
        console.log(`FAIL ${name}\n     ${error.message.split('\n').join('\n     ')}`);
      }
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
  console.log(`\n${TESTS.length - failed} of ${TESTS.length} passed`);
  if (failed > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
