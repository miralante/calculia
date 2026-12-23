/* Runs every test of the activities: npm run test:activities (CI runs it).
   It finds them by name, so a new one is never left out: scripts/checks/<name>-test.js (plain Node) and
   scripts/browser/<name>-test.js, -smoke.js and -check.js, except the ones CI runs on their own.
   One name or more runs only those: node scripts/browser/run-activity-tests.js header-test
   TEST_WORKERS sets how many run at the same time (2 by default). */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const OWN_STEP = ['picker-smoke.js', 'ui-smoke.js', 'progress-bars-test.js'];
const WORKERS = Number(process.env.TEST_WORKERS || 2);

function testsIn(folder, pattern) {
  return fs.readdirSync(path.join(ROOT, folder)).sort()
    .filter((name) => pattern.test(name) && !OWN_STEP.includes(name))
    .map((name) => folder + '/' + name);
}

function run(file) {
  return new Promise((resolve) => {
    const start = Date.now();
    const child = spawn(process.execPath, [path.join(ROOT, file)], { cwd: ROOT });
    let output = '';
    child.stdout.on('data', (data) => { output += data; });
    child.stderr.on('data', (data) => { output += data; });
    child.on('close', (code) => {
      console.log((code === 0 ? 'ok   ' : 'FAIL ') + file + ' (' + Math.round((Date.now() - start) / 1000) + ' s)');
      if (code !== 0) console.log(output.trim().replace(/^/gm, '     '));
      resolve(code === 0);
    });
  });
}

async function main() {
  const wanted = process.argv.slice(2);
  const queue = [...testsIn('scripts/checks', /-test\.js$/), ...testsIn('scripts/browser', /-(test|smoke|check)\.js$/)]
    .filter((file) => !wanted.length || wanted.includes(path.basename(file, '.js')));
  if (!queue.length) throw new Error('no test matches ' + wanted.join(', '));
  const total = queue.length;
  let passed = 0;
  await Promise.all(Array.from({ length: WORKERS }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) if (await run(file)) passed += 1;
  }));
  console.log('\n' + passed + ' of ' + total + ' passed');
  if (passed < total) process.exitCode = 1;
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
