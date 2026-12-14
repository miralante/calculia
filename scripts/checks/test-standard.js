'use strict';
/* Checks: the test of every activity page is built on the standard test (CLAUDE.md, "One
   question per slide"): the engine's options mode, assets/js/activity-flow-options.js. A page
   has a test when it loads that engine, a test of its own (classic-quiz.js, a family module
   such as algebra-activity.js or word-problems.js), or writes a #screenTest section by hand.
   A page is on the standard when it loads the engine and nothing of its own.

   PENDING lists the pages that still use their own test code. The check fails when:
     - a page with its own test is missing from PENDING (a new page must use the standard), and
     - a page in PENDING is already on the standard or has no test (remove it from the list).
   Migrating a page means moving it to the engine and deleting its line here; the list only shrinks.
   Pages that load activity-flow-sheet.js or sheet-test.js without using them are not counted. */

var PENDING = [
  'algebra-balance', 'algebra-graphs', 'algebra-growth', 'algebra-letters', 'algebra-square',
  'algebra-tiles', 'algebra-two-scales', 'calendar-months', 'calendar-seasons', 'calendar-units',
  'calendar-week', 'charts-after-draw', 'charts-bars', 'charts-chance', 'charts-outfits',
  'charts-pictogram', 'charts-scatter', 'charts-share', 'charts-spread', 'charts-tables', 'clock',
  'count-numbers', 'factorization', 'fractions-decimal-point', 'fractions-decimals', 'fractions-parts',
  'geometry-angles', 'geometry-sides', 'head-math-decompose', 'head-math-divide', 'head-math-steps',
  'math-tables', 'measures-basics', 'measures-ladder', 'mental-math-anchors', 'mental-math-groups',
  'mental-math-head', 'mental-math-subtract', 'money-change', 'money-enough', 'money-prices',
  'numbers-compare', 'numbers-units', 'odd-one-out', 'operations', 'patterns', 'percent', 'problems',
  'puzzle', 'quantities', 'roman-numerals', 'stories', 'trigonometry', 'word-add', 'word-divide',
  'word-multiply', 'word-subtract'
];

var ENGINE = /activity-flow-options\.js/;
var OWN_TEST = /classic-quiz\.js|algebra-activity\.js|calendar-activity\.js|charts-activity\.js|fractions-activity\.js|geometry-activity\.js|head-math-activity\.js|measures-activity\.js|mental-math-activity\.js|money-activity\.js|numbers-activity\.js|word-problems\.js/;

module.exports = function (ctx) {
  var fs = ctx.fs, path = ctx.path, ROOT = ctx.ROOT;
  var failures = ctx.failures;
  var toolsDir = path.join(ROOT, 'tools');

  var pending = {};
  PENDING.forEach(function (slug) { pending[slug] = true; });
  var seen = {};

  fs.readdirSync(toolsDir).sort().forEach(function (slug) {
    var file = path.join(toolsDir, slug, 'index.html');
    if (!fs.existsSync(file)) return;
    var src = fs.readFileSync(file, 'utf8');
    var engine = ENGINE.test(src);
    var own = OWN_TEST.test(src) || /id="screenTest"/.test(src);
    if (!engine && !own) {
      // No test: a hub, a timer, a tool without questions. A page listed as pending must have one.
      if (pending[slug]) failures.push('tools/' + slug + ': ya no tiene test; quítala de PENDING en scripts/checks/test-standard.js');
      return;
    }
    ctx.checks += 1;
    var onStandard = engine && !own;
    if (pending[slug]) {
      seen[slug] = true;
      if (onStandard) {
        failures.push('tools/' + slug + ': ya usa el test estándar; quítala de PENDING en scripts/checks/test-standard.js');
      }
    } else if (!onStandard) {
      failures.push('tools/' + slug + ': su test no es el estándar (activity-flow-options.js) y no está en PENDING en scripts/checks/test-standard.js');
    }
  });

  /* The standard's randomness is the engine's: it shuffles the questions of the round and the
     options of each question (tecnico.md §2.2.1). A page on the standard may not turn it off. */
  var engineSrc = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'activity-flow-options.js'), 'utf8');
  ctx.checks += 1;
  if (!/App\.shuffle\.round\(/.test(engineSrc)) {
    failures.push('assets/js/activity-flow-options.js: el test ya no baraja la ronda (App.shuffle.round)');
  }
  ctx.checks += 1;
  if (!/App\.shuffle\.options\(/.test(engineSrc)) {
    failures.push('assets/js/activity-flow-options.js: el test ya no baraja las opciones (App.shuffle.options)');
  }
  /* The numbers of a test come out at random (diseno.md §14): a page on the standard must draw
     its questions with a random source. The scripts of the page: its own and the shared ones it loads. */
  var RANDOM = /\brint\(|\bpick\(|Math\.random|App\.shuffle\.draw\(/;
  var SCRIPT = /<script[^>]+src="([^"]+\.js)"/g;
  fs.readdirSync(toolsDir).sort().forEach(function (slug) {
    var file = path.join(toolsDir, slug, 'index.html');
    if (!fs.existsSync(file) || pending[slug]) return;
    var html = fs.readFileSync(file, 'utf8');
    if (!ENGINE.test(html)) return;
    var sources = [];
    var m;
    while ((m = SCRIPT.exec(html)) !== null) {
      var src = path.normalize(path.join(path.dirname(file), m[1]));
      if (fs.existsSync(src)) sources.push(fs.readFileSync(src, 'utf8'));
    }
    ctx.checks += 1;
    if (!sources.some(function (s) { return RANDOM.test(s); })) {
      failures.push('tools/' + slug + ': ningún script de la página saca datos al azar (rint, pick, Math.random o App.shuffle.draw); el estándar exige datos aleatorios en las preguntas');
    }
  });

  fs.readdirSync(toolsDir).sort().forEach(function (slug) {
    var file = path.join(toolsDir, slug, 'index.html');
    if (!fs.existsSync(file)) return;
    var js = fs.readdirSync(path.join(toolsDir, slug)).filter(function (f) { return /\.js$/.test(f); });
    var keeps = js.some(function (f) {
      return /keepOrder/.test(fs.readFileSync(path.join(toolsDir, slug, f), 'utf8'));
    });
    if (keeps && !pending[slug]) {
      ctx.checks += 1;
      failures.push('tools/' + slug + ': usa keepOrder, y en el estándar el orden se baraja (solo excepciones documentadas en tecnico.md §2.2.1)');
    }
  });

  PENDING.forEach(function (slug) {
    if (!seen[slug] && !fs.existsSync(path.join(toolsDir, slug, 'index.html'))) {
      failures.push('scripts/checks/test-standard.js: PENDING cita tools/' + slug + ', que no existe');
    }
  });
};
