'use strict';

/* Browser test for tools/ordinals ("Números ordinales"). Drives the real page
   with Chromium through Playwright: walks the explanation carousel (the race and
   the ordinal cards) in Spanish and in English, checks the four real-life
   examples and the reminder, answers a full test round, and checks the layout at
   phone and desktop widths.
   Run with: npm run test:ordinals-ui
   This is the only browser check of the activity: it runs against the same
   static files the page serves, with no preview server. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const PAGE = '/tools/ordinals/index.html';
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
const WIDTHS = [320, 375, 768, 1280];
const QUESTIONS = 10; /* DATA.perRound in tools/ordinals/data.js */
/* The question that asks for a place: how the prompt names it in each
   language, and how many rounds the test plays before giving up on meeting
   one (the round is random and only one of its five modes is that one). */
const ARROW_WORD = { es: 'flecha', en: 'arrow' };
const ROUNDS_TO_FIND_POSITION = 8;

/* The words each explanation card shows, in the order of the carousel
   (DATA.carousel) after the race. Spanish first, English second. */
const CAROUSEL = [
  [4, 'cuarto', 'fourth'], [5, 'quinto', 'fifth'], [6, 'sexto', 'sixth'],
  [7, 'séptimo', 'seventh'], [8, 'octavo', 'eighth'], [9, 'noveno', 'ninth'],
  [10, 'décimo', 'tenth'], [11, 'undécimo', 'eleventh'], [12, 'duodécimo', 'twelfth'],
  [20, 'vigésimo', 'twentieth'], [30, 'trigésimo', 'thirtieth'], [40, 'cuadragésimo', 'fortieth'],
];
const RACE = { es: ['primero', 'segundo', 'tercero'], en: ['first', 'second', 'third'] };
const REAL_TITLES = { es: 4, en: 4 }; /* DATA.real has four examples in both languages */
const LOCALE_CLOCK = { es: 'es-ES', en: 'en-US' };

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

/* A fresh browser context in one language, stored the way the suite stores it. */
async function openActivity(browser, base, locale) {
  const context = await browser.newContext({ locale: LOCALE_CLOCK[locale] });
  await context.addInitScript(lang => {
    try { localStorage.setItem('calculia:locale', lang); } catch (e) { /* private window */ }
  }, locale);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + PAGE);
  await page.waitForSelector('#introNext', { state: 'visible' });
  return { context, page, errors };
}

async function visibleText(page, selector) {
  return page.locator(selector).isVisible().then(v => (v ? page.textContent(selector) : ''));
}

/* Explanation: the race, then each ordinal card. */
async function testExplanationCarouselInSpanish(browser, base) {
  await checkCarousel(browser, base, 'es');
}

async function testExplanationCarouselInEnglish(browser, base) {
  await checkCarousel(browser, base, 'en');
}

async function checkCarousel(browser, base, locale) {
  const idx = locale === 'es' ? 0 : 1;
  const { context, page, errors } = await openActivity(browser, base, locale);
  try {
    const race = await page.textContent('#introVisual');
    for (const word of RACE[locale]) {
      assert.ok(race.includes(word), `${locale}: the race card names "${word}", got "${race}"`);
    }
    for (const card of CAROUSEL) {
      await page.locator('#introNext').click();
      const text = await page.textContent('#introVisual');
      assert.ok(text.includes(card[idx + 1]), `${locale}: card ${card[0]} shows "${card[idx + 1]}", got "${text}"`);
    }
    assert.deepEqual(errors, [], `${locale}: no page errors walking the explanation`);
  } finally {
    await context.close();
  }
}

/* Real-life examples: four cards, each with its title and a drawing. */
async function testRealLifeExamples(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    await page.locator('#introContinue').click();
    await page.waitForSelector('#realVisual', { state: 'visible' });
    for (let i = 0; i < REAL_TITLES.es; i++) {
      const title = await page.textContent('#realTitle');
      assert.ok(title && title.trim().length > 0, `real-life card ${i + 1} has a title`);
      const drawn = await page.locator('#realVisual').evaluate(el => el.children.length);
      assert.ok(drawn > 0, `real-life card ${i + 1} has a drawing`);
      if (i < REAL_TITLES.es - 1) await page.locator('#realNext').click();
    }
    assert.deepEqual(errors, [], 'no page errors on the real-life examples');
  } finally {
    await context.close();
  }
}

/* The reminder lists the series and then starts the test. */
async function testReminderThenTest(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    await page.locator('#introContinue').click();
    await page.waitForSelector('#realContinue', { state: 'visible' });
    await page.locator('#realContinue').click();
    await page.waitForSelector('#reminderNext', { state: 'visible' });
    assert.equal(await page.textContent('#reminderTitle'), 'Recuerda', 'the reminder is titled "Recuerda"');
    const body = await page.textContent('#reminderBody');
    for (const word of ['primero', 'undécimo', 'cuadragésimo']) {
      assert.ok(body.includes(word), `the reminder lists "${word}"`);
    }
    await page.locator('#reminderNext').click();
    await page.waitForSelector('#testOptions button', { state: 'visible' });
    assert.deepEqual(errors, [], 'no page errors on the reminder and the test start');
  } finally {
    await context.close();
  }
}

/* Answers one question: clicks options until the right one; an Entendido after
   each wrong one brings them back. Returns the number of wrong tries. */
async function solveQuestion(page) {
  let wrong = 0;
  for (let attempt = 0; attempt < 4; attempt++) {
    await page.locator('#testOptions button:not([disabled])').first().click();
    if (await page.locator('#testOptions button.correct').count()) return wrong;
    wrong += 1;
    await page.locator('#explanationWrap button').first().click();
  }
  throw new Error('the question was not solved in four tries');
}

/* After the round, the questions with a wrong try come back once (App.reinforce). Answers them
   until the celebration shows. */
async function finishReplay(page) {
  for (let i = 0; i <= QUESTIONS; i++) {
    await page.locator('#app-celebration:visible, #testOptions button:visible').first().waitFor();
    if (await page.locator('#app-celebration:visible').count()) return;
    await solveQuestion(page);
    await page.locator('#btnNext').click();
  }
  throw new Error('the replay of the missed questions does not end');
}

/* A full round: every question is answered, one star per right answer, and the
   round ends with the celebration. */
async function testFullRoundGivesAStarPerAnswer(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    await page.locator('#introContinue').click();
    await page.waitForSelector('#realContinue', { state: 'visible' });
    await page.locator('#realContinue').click();
    await page.waitForSelector('#reminderNext', { state: 'visible' });
    await page.locator('#reminderNext').click();
    for (let q = 0; q < QUESTIONS; q++) {
      await page.waitForSelector('#testOptions button', { state: 'visible' });
      await solveQuestion(page);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.textContent('#stars'), `${QUESTIONS} ⭐`, 'one star per right answer');
    await finishReplay(page);
    const stars = await page.textContent('#stars');
    /* The star count is kept after a reload. */
    await page.reload();
    await page.waitForSelector('#introNext', { state: 'visible' });
    assert.equal(await page.textContent('#stars'), stars, 'the stars are still there after a reload');
    assert.deepEqual(errors, [], 'no page errors during a full round');
  } finally {
    await context.close();
  }
}

/* A wrong answer is not punished: it gives no star and shows the hint. */
async function testWrongAnswerIsNotPunished(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'en');
  try {
    await page.locator('#introContinue').click();
    await page.waitForSelector('#realContinue', { state: 'visible' });
    await page.locator('#realContinue').click();
    await page.waitForSelector('#reminderNext', { state: 'visible' });
    await page.locator('#reminderNext').click();
    await page.waitForSelector('#testOptions button', { state: 'visible' });
    await page.locator('#testOptions button:not([disabled])').first().click();
    const right = await page.locator('#testOptions button.correct').count();
    const stars = await page.textContent('#stars');
    if (right) {
      assert.equal(stars, '1 ⭐', 'a right first answer gives one star');
    } else {
      assert.equal(stars, '0 ⭐', 'a wrong answer gives no star');
      assert.equal(await page.locator('#explanationWrap').isVisible(), true, 'the hint is shown');
    }
    assert.deepEqual(errors, [], 'no page errors on a first answer');
  } finally {
    await context.close();
  }
}

async function testNoHorizontalScrollOnAnyWidth(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(overflow <= 0, `at ${width}px the page scrolls sideways by ${overflow}px`);
    }
    assert.deepEqual(errors, [], 'no page errors while resizing');
  } finally {
    await context.close();
  }
}

/* The question that asks for a place shows the ordinal in its two forms: the
   figure and the word. The round is random, so the test keeps playing rounds
   until a question of that kind comes up (one of the five modes). */
async function testPositionOptionsShowFigureAndWord(browser, base) {
  for (const locale of ['es', 'en']) {
    const { context, page, errors } = await openActivity(browser, base, locale);
    try {
      let found = false;
      for (let round = 0; round < ROUNDS_TO_FIND_POSITION && !found; round++) {
        if (round > 0) {
          await page.reload();
          await page.waitForSelector('#introNext', { state: 'visible' });
        }
        await page.locator('#introContinue').click();
        await page.waitForSelector('#realContinue', { state: 'visible' });
        await page.locator('#realContinue').click();
        await page.waitForSelector('#reminderNext', { state: 'visible' });
        await page.locator('#reminderNext').click();
        for (let q = 0; q < QUESTIONS; q++) {
          await page.waitForSelector('#testOptions button', { state: 'visible' });
          const prompt = await page.textContent('#testPrompt');
          if (prompt.includes(ARROW_WORD[locale])) {
            found = true;
            await assertPositionOptions(page, locale);
            break;
          }
          await solveQuestion(page);
          await page.locator('#btnNext').click();
        }
      }
      assert.ok(found, `${locale}: a question about the arrow came up in ${ROUNDS_TO_FIND_POSITION} rounds`);
      assert.deepEqual(errors, [], `${locale}: no page errors playing for a question about the arrow`);
    } finally {
      await context.close();
    }
  }
}

/* Each option of that question shows the figure and the word, and its
   accessible name says the same two things (WCAG 2.5.3). */
async function assertPositionOptions(page, locale) {
  const options = await page.locator('#testOptions button').evaluateAll(buttons => buttons.map(button => ({
    text: button.innerText.replace(/\s+/g, ' ').trim(),
    aria: button.getAttribute('aria-label'),
  })));
  assert.equal(options.length, 3, `${locale}: the question of the place has three options`);
  for (const option of options) {
    assert.match(option.text, /^\d+\S*\s+\S+$/, `${locale}: the option shows the figure and the word: "${option.text}"`);
    assert.equal(option.aria, option.text, `${locale}: the accessible name says the figure and the word`);
  }
}

const TESTS = [
  ['explanation shows the race and the ordinal cards in Spanish', testExplanationCarouselInSpanish],
  ['explanation shows the race and the ordinal cards in English', testExplanationCarouselInEnglish],
  ['real-life examples: four cards, each titled and drawn', testRealLifeExamples],
  ['the reminder lists the series, then the test starts', testReminderThenTest],
  ['a full round gives one star per right answer, kept after a reload', testFullRoundGivesAStarPerAnswer],
  ['a wrong answer gives no star and shows the hint', testWrongAnswerIsNotPunished],
  ['no sideways scroll at 320, 375, 768 or 1280 px', testNoHorizontalScrollOnAnyWidth],
  ['the options of the place show the figure and the word, in Spanish and English', testPositionOptionsShowFigureAndWord],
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
