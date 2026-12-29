'use strict';

/* Static test for tools/temperature ("Sube y baja"). No browser: it reads the
   activity's own files and the group card that lists it, and checks the wiring
   and the wording that the browser test (tests/temperature.spec.js) would otherwise
   be the only guard for.
   Run with: npm run test:temperature */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOL = path.join(ROOT, 'tools', 'temperature');
const GROUP = path.join(ROOT, 'tools', 'numbers-group');
const FILES = ['index.html', 'app.js', 'data.js', 'strings.es.js', 'strings.en.js', 'styles.css'];

function read(file) {
  return fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
}

/* A strings file runs in a sandbox with a stub of App.i18n.register, as the browser
   evaluates it, and the dictionary it registers is kept. */
function loadStrings(file) {
  let dict = null;
  const sandbox = {
    App: {
      i18n: {
        register(registered) { dict = registered; },
      },
    },
  };
  vm.createContext(sandbox);
  vm.runInContext(read(file), sandbox, { filename: path.basename(file) });
  assert.ok(dict, `${path.basename(file)} registers a dictionary`);
  return dict;
}

/* The dotted key paths of a dictionary, sorted: the parity of two locales. */
function keyPaths(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const full = prefix ? `${prefix}.${key}` : key;
    return value && typeof value === 'object' ? keyPaths(value, full) : [full];
  }).sort();
}

const es = loadStrings(path.join(TOOL, 'strings.es.js'));
const en = loadStrings(path.join(TOOL, 'strings.en.js'));
const html = read(path.join(TOOL, 'index.html'));
const groupData = read(path.join(GROUP, 'data.js'));
const sw = read(path.join(ROOT, 'sw.js'));

const checks = [];
const check = (name, fn) => checks.push({ name, fn });

check('every file of the activity exists and is cached by the service worker', () => {
  for (const file of FILES) {
    assert.ok(fs.existsSync(path.join(TOOL, file)), `tools/temperature/${file} exists`);
  }
  for (const file of FILES.filter(f => f !== 'index.html')) {
    assert.ok(sw.includes(`'./tools/temperature/${file}'`), `sw.js caches ./tools/temperature/${file}`);
  }
});

check('the card of the Números group has no «Demo» badge', () => {
  const card = groupData.split('\n').find(line => line.includes("slug: 'temperature'"));
  assert.ok(card, 'the group lists tools/temperature');
  assert.doesNotMatch(card, /demo:/, 'the card carries no demo flag');
});

check('the menu offers the two games: the elevator and the thermometer', () => {
  assert.match(html, /data-stage="elevator"/);
  assert.match(html, /data-stage="water"/);
});

check('the two locales have the same keys', () => {
  assert.deepEqual(keyPaths(en), keyPaths(es));
});

check('the elevator and the thermometer have a name and a detail in both locales', () => {
  for (const [locale, bundle] of [['es', es], ['en', en]]) {
    for (const game of ['elev', 'water']) {
      assert.ok(bundle[game].name, `${locale} ${game}.name`);
      assert.ok(bundle[game].detail, `${locale} ${game}.detail`);
    }
  }
});

check('the praise of a finished order is the shared one, not a copy of its own', () => {
  const app = read(path.join(TOOL, 'app.js'));
  assert.match(app, /App\.feedback\.success\(/);
  assert.match(app, /App\.activityCore\.celebrate\(/);   // the shared achievement screen, round counted
});

let failed = 0;
for (const { name, fn } of checks) {
  try {
    fn();
    console.log(`  ok  ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`  FAIL ${name}\n       ${error.message.split('\n')[0]}`);
  }
}
console.log(failed ? `\n${failed} of ${checks.length} checks failed` : `\nOK (${checks.length} checks)`);
process.exit(failed ? 1 : 0);
