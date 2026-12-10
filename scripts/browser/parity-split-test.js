'use strict';

/* Browser test for the Pares e impares split (portada → hub → actividad):
   - tools/parity is the hub: its three cards sit in #screenMenu (the only page type with
     that section) and link to parity-learn, parity-group-basic and parity-group-big.
   - tools/parity-group-basic and tools/parity-group-big load with no page error and start
     the sets game at once: eight number tiles in #screenAgrupa.
   Their header (title, logo, subtitle) is checked by scripts/browser/hub-header-test.js.
   Run with: npm run test:parity-split
   Like parity-ui-test.js, it serves the static files itself, with no preview server. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const HUB = '/tools/parity/';
const HUB_LINKS = ['../parity-learn/', '../parity-group-basic/', '../parity-group-big/'];
/* The two sets games. */
const GROUP_PAGES = ['/tools/parity-group-basic/index.html', '/tools/parity-group-big/index.html'];
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
/* The sets game shows the eight numbers of its round as tiles. */
const TILES = 8;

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

async function openPage(browser, base, route) {
  const context = await browser.newContext({ locale: 'es-ES' });
  await context.addInitScript(() => {
    try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + route);
  return { context, page, errors };
}

/* The hub: three cards in #screenMenu, each linking to one of the activity pages. */
async function checkHub(browser, base) {
  const { context, page, errors } = await openPage(browser, base, HUB);
  try {
    await page.waitForSelector('#screenMenu .btn-activity', { state: 'visible' });
    const hrefs = await page.$$eval('#screenMenu .btn-activity', links => links.map(a => a.getAttribute('href')));
    assert.equal(hrefs.length, HUB_LINKS.length, 'hub: three activity cards');
    HUB_LINKS.forEach(link => assert.ok(hrefs.includes(link), `hub: card links to ${link}`));
    assert.deepEqual(errors, [], 'hub: no page errors');
    return 'hub: 3 cards in #screenMenu, linking to the three activity pages';
  } finally {
    await context.close();
  }
}

/* A group page: the game starts at once, with its eight number tiles, and no page error. */
async function checkGroupPage(browser, base, route) {
  const { context, page, errors } = await openPage(browser, base, route);
  try {
    await page.waitForSelector('#screenAgrupa .order-tile', { state: 'attached', timeout: 10000 });
    const tiles = await page.locator('#screenAgrupa .order-tile').count();
    assert.equal(tiles, TILES, `${route}: ${TILES} number tiles in the round`);
    assert.deepEqual(errors, [], `${route}: no page errors on load`);
    return `${route}: ${tiles} tiles, no page errors`;
  } finally {
    await context.close();
  }
}

(async () => {
  const server = await startServer();
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  let failed = false;
  try {
    const results = [await checkHub(browser, base)];
    for (const route of GROUP_PAGES) results.push(await checkGroupPage(browser, base, route));
    results.forEach(line => console.log('ok   ' + line));
    console.log('\n' + results.length + ' of ' + results.length + ' passed');
  } catch (error) {
    failed = true;
    console.error('FAIL ' + error.message);
  } finally {
    await browser.close();
    server.close();
  }
  process.exitCode = failed ? 1 : 0;
})();
