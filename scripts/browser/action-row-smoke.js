'use strict';

/* Smoke for the action row of the tests (App.activityFlow.actionRowHtml, in
   assets/js/engine/activity-flow.js). Every activity page with a test that has actions (the options
   test, or the ordering game) puts each action inside its .round-actions row, and the row
   comes after the question card of its screen: nothing sits above the card.
   Run with: npm run test:action-row
   Like parity-ui-test.js, it serves the static files itself, with no preview server. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
/* Every button the tests place in their action row. */
const ACTION_IDS = ['newRound', 'testBack', 'reviewRule', 'orderNext', 'orderReview'];
/* The screens that hold a test: the options test (screenTest) and the activity's own game (screenGame). */
const TEST_SCREENS = ['#screenTest', '#screenGame'];
/* The suite has at least this many activities with an action row; a smaller count means the
   scan missed pages, not that the suite lost them. It was 20 until six practice-only pages
   (divisibility-test, divisors, multiples, prime-composite, probability, venn) dropped their
   test screen (an activity with its own practice, ownTest, builds no test screen). */
const MIN_PAGES_WITH_ACTIONS = 16;
const WIDTHS = [320, 375, 768, 1280];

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

/* The routes of the activity pages whose test uses the action row: the options test
   (activity-flow-options.js) or the ordering game (number-sort-game.js). */
function testRoutes() {
  const toolsDir = path.join(ROOT, 'tools');
  return fs.readdirSync(toolsDir).sort()
    .map(slug => path.join(toolsDir, slug, 'index.html'))
    .filter(file => fs.existsSync(file))
    .filter(file => /activity-flow-options\.js|number-sort-game\.js/.test(fs.readFileSync(file, 'utf8')))
    .map(file => '/tools/' + path.basename(path.dirname(file)) + '/index.html');
}

/* A fresh browser context in Spanish, stored the way the suite stores the locale. */
async function newPage(browser) {
  const context = await browser.newContext({ locale: 'es-ES' });
  await context.addInitScript(() => {
    try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  return { context, page, errors };
}

/* Runs in the page. Returns how many actions the page has and what is wrong with them. */
function actionRowReport(ids) {
  const problems = [];
  const actions = ids.map(id => document.getElementById(id)).filter(Boolean);
  for (const el of actions) {
    const row = el.closest('.round-actions');
    if (!row) {
      problems.push(el.id + ' is outside its .round-actions row');
      continue;
    }
    const screen = row.closest('section');
    const card = screen && screen.querySelector('article.card');
    if (!card) problems.push(el.id + ' has no question card in its screen');
    else if (!(card.compareDocumentPosition(row) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      problems.push(el.id + ' sits above the question card');
    }
  }
  return { count: actions.length, problems };
}

/* Check 1: every test page, not walked: the test screens are built at boot (hidden), so their
   markup is in the page as soon as it loads. */
async function testEveryTestScreen(browser, base) {
  const routes = testRoutes();
  let withActions = 0;
  const failures = [];
  for (const route of routes) {
    const { context, page, errors } = await newPage(browser);
    try {
      await page.goto(base + route);
      await page.waitForSelector(TEST_SCREENS.join(','), { state: 'attached', timeout: 5000 }).catch(() => null);
      const report = await page.evaluate(actionRowReport, ACTION_IDS);
      if (report.count > 0) withActions += 1;
      if (report.problems.length) failures.push(route + ': ' + report.problems.join('; '));
      if (errors.length) failures.push(route + ': page errors: ' + errors.join(' | '));
    } finally {
      await context.close();
    }
  }
  console.log(`     (${routes.length} test pages scanned, ${withActions} with actions)`);
  assert.ok(withActions >= MIN_PAGES_WITH_ACTIONS,
    `only ${withActions} pages have an action row, expected at least ${MIN_PAGES_WITH_ACTIONS}`);
  assert.deepEqual(failures, [], 'every test screen has its actions below the question card');
}

const TESTS = [
  ['every test screen puts its actions below the question card', testEveryTestScreen],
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
