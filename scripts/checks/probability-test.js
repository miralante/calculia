'use strict';

/* Static test for tools/probability ("Probabilidad"). No browser: it reads the
   activity's own files and checks the wording and the wiring that the browser test
   (tests/probability.spec.js) would otherwise be the only guard for.
   Run with: npm run test:probability */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOL = path.join(ROOT, 'tools', 'probability');
const FILES = ['index.html', 'app.js', 'data.js', 'strings.es.js', 'strings.en.js', 'styles.css'];

function read(file) {
  return fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
}

/* The strings run in a sandbox with a stub of App.i18n, as the browser evaluates them. */
function loadStrings() {
  const bundles = { es: {}, en: {} };
  const sandbox = {
    App: {
      i18n: {
        register(dict, locale) {
          if (typeof locale === 'string') Object.assign(bundles[locale], dict);
        },
      },
    },
  };
  vm.createContext(sandbox);
  for (const file of ['strings.es.js', 'strings.en.js']) {
    vm.runInContext(read(path.join(TOOL, file)), sandbox, { filename: file });
  }
  return bundles;
}

const { es, en } = loadStrings();
const app = read(path.join(TOOL, 'app.js'));
const data = read(path.join(TOOL, 'data.js'));
const css = read(path.join(TOOL, 'styles.css'));
/* The test (its markCorrect, its feedback) is the shared judge of the options mode: the activity only passes its questions. */
const sharedTest = read(path.join(ROOT, 'assets', 'js', 'engine', 'activity-flow-judge.js'));
const landing = read(path.join(ROOT, 'index.html'));
const sw = read(path.join(ROOT, 'sw.js'));

const checks = [];
const check = (name, fn) => checks.push({ name, fn });

check('every file of the activity exists and is cached by the service worker', () => {
  for (const file of FILES) {
    assert.ok(fs.existsSync(path.join(TOOL, file)), `tools/probability/${file} exists`);
  }
  for (const file of FILES.filter(f => f !== 'index.html')) {
    assert.ok(sw.includes(`'./tools/probability/${file}'`), `sw.js caches ./tools/probability/${file}`);
  }
});

check('the landing card has no «Demo» badge', () => {
  const card = landing.match(/<a href="tools\/probability\/"[\s\S]*?<\/a>/);
  assert.ok(card, 'the landing has a card for tools/probability/');
  assert.doesNotMatch(card[0], /demo-badge/);
});

check('the real-life examples are a die, a coin and a prize wheel', () => {
  assert.match(data, /kind: 'dice'/);
  assert.match(data, /kind: 'coin'/);
  assert.match(data, /kind: 'spinner'/);
  const prizes = data.match(/prizes:\s*\[([^\]]*)\]/);
  assert.ok(prizes, 'the wheel has a prizes list');
  assert.equal(prizes[1].split(',').filter(s => s.trim()).length, 4, 'the wheel has four gifts');
});

check('the game draws balls only: no colour legend and no legend class', () => {
  assert.doesNotMatch(app, /pr-legend-list|prLegend|legendHtml/);
  assert.doesNotMatch(css, /\.pr-legend-list/);
});

check('a right pick gives no colour change: the others hide through markCorrect only', () => {
  assert.doesNotMatch(app, /is-ok/);
  assert.doesNotMatch(css, /\.pr-pick\.is-ok/);
  assert.match(sharedTest, /App\.feedback\.markCorrect\(/);
});

check('the feedback uses the suite helpers', () => {
  assert.match(sharedTest, /App\.feedback\.success\(/);
  assert.match(sharedTest, /App\.feedback\.encourage\(/);
});

check('the activity is the shared options test with ten questions, not a practice of its own', () => {
  assert.match(app, /test: 'options'/);
  assert.match(app, /ROUND = 10/);
  assert.doesNotMatch(app, /ownTest|pairedPractice|prPicker|Otra bolsa/);
});

check('the explanation of the right answer is one sentence with no simplification', () => {
  assert.equal(es.practice.rightSame, undefined, 'no rightSame key in es');
  assert.equal(en.practice.rightSame, undefined, 'no rightSame key in en');
  assert.doesNotMatch(app, /gcd\(/);
});

check('the hint never starts with «No» and never says «No» (product.md §4)', () => {
  for (const [locale, bundle] of [['es', es], ['en', en]]) {
    const hint = bundle.practice.hint;
    assert.ok(hint, `${locale} has a hint`);
    assert.doesNotMatch(hint, /\bNo\b/, `${locale} hint: ${hint}`);
  }
});

check('the right answers start with the count, not with «Sí» or «Yes»', () => {
  for (const [locale, bundle] of [['es', es], ['en', en]]) {
    const texts = [
      ['rightCount.one', bundle.practice.rightCount.one],
      ['rightCount.other', bundle.practice.rightCount.other],
      ['rightNone', bundle.practice.rightNone],
      ['rightAll', bundle.practice.rightAll],
    ];
    for (const [key, text] of texts) {
      assert.ok(text, `${locale} practice.${key} exists`);
      assert.doesNotMatch(text, /^(Sí|Yes)\b/, `${locale} ${key}: ${text}`);
    }
  }
});

check('the two locales have the same keys in concept, real, visual, prize and practice', () => {
  const groups = ['concept', 'real', 'visual', 'prize', 'practice'];
  for (const group of groups) {
    assert.deepEqual(Object.keys(es[group]).sort(), Object.keys(en[group]).sort(), `${group} keys`);
  }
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
