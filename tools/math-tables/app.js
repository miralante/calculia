/* ============================================================
   Calculia — Math Tables
   The four arithmetic tables practiced with colored dots:
     - addition  (a + b): operands in two colors.
     - multiply  (a × b): b groups of a dots, one color per group.
     - subtract  (a - b): minuend in one color, subtrahend crossed
                       out in another — the remaining dots are the
                       answer.
     - divide    (a ÷ b): exact division only: a/b full groups of b dots,
                       one color per group, so the answer is the number
                       of groups.
   Every operation is answered by typing the result in the number
   input: the child builds the answer instead of picking one of
   three. For division the leftover is shown only as feedback. A
   "Learn" screen for every table shows every row with its dots,
   then the quiz round tests the chosen table.
   ============================================================ */
(function () {
  'use strict';

  var V = App.MathTablesVisuals;
  var renderAddVisual = V.renderAddVisual, renderMultiplyVisual = V.renderMultiplyVisual,
      renderSubtractVisual = V.renderSubtractVisual, renderDivideVisual = V.renderDivideVisual;


  var TOOL_ID = 'math-tables';
  var $ = App.utils.$;
  var progress = App.storage.get(TOOL_ID);
  var mode = null;    // 'add' | 'multiply' | 'subtract' | 'divide'
  var table = null;   // chosen table number
  var round = [];     // items: { a, b, sym } with sym '+' or '×' or '−' or '÷'
  var index = 0;
  var attempts = 0;
  var channel = 'written';   // 'written' | 'audio': how the question reaches the user
  var order = 'random';      // 'sequential' | 'random': the order of the facts in a round

  if (typeof progress.stars !== 'number') progress.stars = 0;

  function saveProgress() { App.storage.set(TOOL_ID, progress); }
  function show(element) { element.classList.remove('hidden'); }
  function hide(element) { element.classList.add('hidden'); }

  function fillKey(key, values) {
    var text = App.i18n.t(key);
    Object.keys(values).forEach(function (name) {
      text = text.split('{' + name + '}').join(values[name]);
    });
    return text;
  }

  function itemResult(item) {
    if (mode === 'add') return item.a + item.b;
    if (mode === 'multiply') return item.a * item.b;
    if (mode === 'subtract') return item.a - item.b;
    if (mode === 'divide') return Math.floor(item.a / item.b);
    return 0;
  }

  function itemRemainder(item) {
    if (mode === 'divide') return item.a % item.b;
    return 0;
  }

  /* i18n key suffix for the hint/explanation/visual of the current
     question. PascalCased so it slots into 'Add' / 'Multiply' /
     'Subtract' / 'Divide' cleanly. */
  function keySuffix() {
    if (mode === 'add') return 'Add';
    if (mode === 'multiply') return 'Multiply';
    if (mode === 'subtract') return 'Subtract';
    if (mode === 'divide') return 'Divide';
    return '';
  }

  /* The key of the explanation of a try. The table of zero has its own:
     its rule is about the group with no points, not about counting them. */
  function explainKey(item) {
    if (item.a === 0 || item.b === 0) return 'explain' + keySuffix() + 'Zero';
    return 'explain' + keySuffix();
  }

  function itemValues(item) {
    return {
      a: item.a,
      b: item.b,
      result: itemResult(item),
      rest: itemRemainder(item)
    };
  }

  /* ---- Audio module ----
     The written module shows the equation and the dots. The audio module
     shows neither: the question is only spoken, as in escribir números.
     The equation is written again once the answer is right. */
  function isAudio() { return channel === 'audio'; }

  /* The operation word that is read aloud between the two numbers. */
  function spokenOperation() {
    if (mode === 'add') return App.i18n.t('spokenAdd');
    if (mode === 'multiply') return App.i18n.t('spokenMultiply');
    if (mode === 'subtract') return App.i18n.t('spokenSubtract');
    return App.i18n.t('spokenDivide');
  }

  /* Reads the question aloud, e.g. "3 por 4". */
  function speakItem(item) {
    if (!App.tts) return;
    App.tts.speak(item.a + ' ' + spokenOperation() + ' ' + item.b);
  }

  /* ---- Dots visuals ---- */

  /* The key of the aria-label of a picture. The table of zero has its own
     label: its picture is about a group with no points, and the usual
     ones do not describe it. */
  function visualKey(item) {
    if (item.a === 0 || item.b === 0) return 'visual' + keySuffix() + 'Zero';
    return 'visual' + keySuffix();
  }

  /* One dot. `removed` crosses it out (it is not counted any more). When
     `label` is given the dot carries that number: inside the dot, or under
     it when `below` is set (subtraction). The quiz never passes a label. */
  function renderVisual(container, item, showTotal, numbered) {
    container.innerHTML = '';
    container.setAttribute('aria-label', fillKey(visualKey(item), itemValues(item)));
    if (mode === 'multiply') renderMultiplyVisual(container, item, numbered);
    else if (mode === 'subtract') renderSubtractVisual(container, item, numbered);
    else if (mode === 'divide') renderDivideVisual(container, item, numbered);
    else renderAddVisual(container, item, showTotal, numbered);
  }

  /* The help block of a try, as in the test of pares e impares: the text on the
     left (the hint of a wrong try, the explanation of a right one) and the balls
     of the answer, with their total, on the right. Shown after every try, in both
     channels. The question's own picture stays as it was. */
  function showHelp(text, item) {
    $('#explanationText').textContent = text;
    renderVisual($('#explanationVisual'), item, true);
    show($('#explanation'));
  }

  function clearHelp() {
    $('#explanationText').textContent = '';
    $('#explanationVisual').innerHTML = '';
    hide($('#explanation'));
  }

  function equationText(item, withResult) {
    return item.a + ' ' + item.sym + ' ' + item.b + (withResult ? ' = ' + itemResult(item) : '');
  }

  /* ---- Round generation ---- */

  /* Per-mode row construction:
       add        : table + 1, table + 2, …, table + factsPerTable
       multiply   : table × 1, table × 2, …, table × factsPerTable
       subtract   : (table+1) − table, (table+2) − table, …, (table+factsPerTable) − table
                    → results 1..factsPerTable, no negatives. With the table
                    of zero this is the row 1 − 0, 2 − 0, … 10 − 0: taking
                    zero away leaves the number as it was.
       divide     : table × 1 ÷ table, table × 2 ÷ table, …, table × factsPerTable ÷ table
                    → exact divisions only, with results 1..factsPerTable and no
                      remainder, like subtraction (no negatives, no leftovers). */
  /* The n-th operation of the current table (n from 1 to factsPerTable). */
  function factAt(n) {
    if (mode === 'add') return { a: table, b: n, sym: '+' };
    if (mode === 'multiply') return { a: table, b: n, sym: '×' };
    if (mode === 'subtract') return { a: table + n, b: table, sym: '−' };
    /* Exact divisions only, like subtraction: the dividend is table × n, so the
       answer is always the whole number n and nothing is left over. */
    return { a: table * n, b: table, sym: '÷' };
  }

  /* Sequential keeps the table in order (1, 2, … 10). Random shuffles it. */
  function tablesRound() {
    var facts = [];
    for (var n = 1; n <= DATA.factsPerTable; n += 1) facts.push(factAt(n));
    return order === 'sequential' ? facts : App.utils.shuffle(facts);
  }

  /* ---- Learn screen (all four operations) ----
     Two states. The list shows every operation of the table WITHOUT its
     answer. Tapping one opens its demonstration: the dots are counted out
     with a number on each, the answer is written under the equation, and
     «← Volver a la lista» goes back to the list. */

  var demoIndex = 0;

  function renderLearn() {
    var list = $('#factList');
    list.innerHTML = '';
    for (var n = 1; n <= DATA.factsPerTable; n += 1) {
      (function (index) {
        var item = factAt(index + 1);
        var row = document.createElement('div');
        row.className = 'fact-row';
        var text = document.createElement('span');
        text.className = 'fact-text';
        /* The equation stops at the equals sign: the question mark after it is
           the button itself, so it is not written twice. */
        text.textContent = equationText(item, false) + ' =';
        var ask = document.createElement('button');
        ask.type = 'button';
        ask.className = 'btn btn-secondary fact-ask';
        ask.textContent = '?';
        ask.setAttribute('aria-label', fillKey('factAsk', { eq: equationText(item, false) }));
        ask.addEventListener('click', function () { showDemo(index); });
        row.appendChild(text);
        row.appendChild(ask);
        list.appendChild(row);
      })(n - 1);
    }
    showLearnList();
  }

  function showLearnList() {
    show($('#factList'));
    hide($('#learnDemo'));
    show($('#learnBack'));
    /* The instruction of the list ("tap the ?") belongs to the list, not to the demo. */
    show($('#learnInstruction'));
    hide($('#demoInstruction'));
  }

  function showDemo(index) {
    demoIndex = index;
    var item = factAt(index + 1);
    $('#demoEquation').textContent = equationText(item, true);
    renderVisual($('#learnVisual'), item, true, true);
    var demoBar = $('#demoProgress');
    demoBar.setAttribute('aria-label', fillKey('demoCounter', { i: index + 1, n: DATA.factsPerTable }));
    demoBar.setAttribute('aria-valuemax', String(DATA.factsPerTable));
    demoBar.setAttribute('aria-valuenow', String(index + 1));
    $('#demoProgressFill').style.width = ((index + 1) / DATA.factsPerTable * 100) + '%';
    hide($('#factList'));
    show($('#learnDemo'));
    hide($('#learnBack'));
    /* In the demo the instruction of the list is replaced by one of its own. */
    hide($('#learnInstruction'));
    show($('#demoInstruction'));
  }

  /* ---- Quiz screen ---- */

  function renderQuiz() {
    var item = round[index];
    attempts = 0;
    $('#progressFill').style.width = ((index / round.length) * 100) + '%';
    $('#progressText').textContent = '';
    /* The question has no balls: they come in the help block, after a try (right or wrong). */
    $('#quizVisual').classList.add('hidden');
    $('#quizVisual').innerHTML = '';
    /* Equation prompt: always "a sym b = ?" so the same layout serves
       every operation regardless of which input the user uses. */
    if (isAudio()) {
      $('#quizPrompt').textContent = App.i18n.t('audioPrompt');
      $('#quizReplay').classList.remove('hidden');
      speakItem(item);
    } else {
      $('#quizPrompt').textContent = equationText(item, false) + ' = ?';
      $('#quizReplay').classList.add('hidden');
    }
    $('#feedback').textContent = '';
    clearHelp();
    hide($('#nextFact'));
    $('#restLine').classList.add('hidden');

    renderInputAnswer(item);
  }

  /* Free-text input for every operation. The input clears and
     re-focuses on every new question, because most users will leave
     the previous answer in place if we don't reset it. Enter in the
     input clicks "check" for keyboard-only users. */
  function renderInputAnswer(item) {
    var options = $('#options');
    options.innerHTML = '';
    options.classList.add('hidden');
    var inputOpt = $('#inputOption');
    show(inputOpt);
    /* A correct answer disables the input (checkAnswer) and a wrong one
       locks it until «Entendido». Each new question starts unlocked: release
       any pause still waiting, then enable the input and its check button. */
    /* The lock of a wrong try sits in the help block (#explanation), not in #feedback. */
    [$('#feedback'), $('#explanation')].forEach(function (zone) {
      if (typeof zone.__suiteRelease === 'function') zone.__suiteRelease();
    });
    var input = $('#divideInput');
    input.value = '';
    input.disabled = false;
    var check = $('#checkDivide');
    if (check) check.disabled = false;
    inputOpt.classList.remove('hidden');
    input.focus();
  }

  /* Used by both paths (button options and the input's "check" button).
     The "button" argument is optional — for the button path it is the
     button the user clicked; for the input path we don't have a button
     (the check is what we are about to do), but we still want to
     disable the input afterwards. */
  function checkAnswer(item, value, button) {
    var feedback = $('#feedback');
    var correct = itemResult(item);
    if (value !== correct) {
      attempts += 1;
      if (button) button.disabled = true;
      App.feedback.encourage(feedback);
      showHelp(App.feedback.hintText(
        fillKey(isAudio() ? 'hintAudio' : ('hint' + keySuffix()), itemValues(item)),
        button ? button.textContent : String(value)), item);
      App.feedback.lockUntilAck([$('#divideInput'), $('#checkDivide')], $('#explanation'), null, feedback);
      /* The answer box is locked until «Entendido», but the person can always
         move on: «Siguiente» is offered after a wrong try too, so an answer
         they do not know never blocks the round. */
      show($('#nextFact'));
      return;
    }
    progress.stars += 1;
    saveProgress();
    $('#stars').textContent = '';
    App.feedback.success(feedback);
    if (isAudio()) $('#quizPrompt').textContent = equationText(item, true);
    /* For division, the explanation text reflects the remainder; for
       the other three the explain* key alone covers it. The audio module
       has no dots to point at, so it explains with the equation itself. */
    var explanation = isAudio()
      ? fillKey(itemRemainder(item) > 0 ? 'explainSpokenRest' : 'explainSpoken',
          Object.assign({ op: spokenOperation() }, itemValues(item)))
      : fillKey(explainKey(item), itemValues(item));
    showHelp(explanation, item);
    $('#divideInput').disabled = true;
    $('#checkDivide').disabled = true;
    /* Show the remainder on its own line so the user sees both the
       success feedback and the spare dot visually explained. */
    var rest = itemRemainder(item);
    if (rest > 0) {
      $('#restLine').textContent = '';
      var restEl = $('#restLine');
      restEl.appendChild(document.createTextNode(App.i18n.t('restLine') + ' '));
      var num = document.createElement('strong');
      num.textContent = String(rest);
      restEl.appendChild(num);
      restEl.classList.remove('hidden');
    }
    show($('#nextFact'));
    $('#nextFact').focus();
  }

  function checkDivideAnswer() {
    var item = round[index];
    var raw = $('#divideInput').value;
    var value = parseInt(raw, 10);
    if (isNaN(value) || value < 0) {
      var feedback = $('#feedback');
      App.feedback.encourage(feedback);
      feedback.textContent = App.i18n.t('checkFirst');
      App.feedback.lockUntilAck([$('#divideInput'), $('#checkDivide')], feedback, null, feedback);
      return;
    }
    checkAnswer(item, value, null);
  }

  function nextFact() {
    index += 1;
    if (index < round.length) {
      renderQuiz();
      return;
    }
    hide($('#testQuiz'));
    hide($('#screenTest'));
    App.feedback.celebrate(App.i18n.t('core.roundComplete'), null, App.feedback.starsGoal(progress.stars));
  }

  /* ---- Navigation ---- */

  /* The test section holds the table picker, the entry, the practice modes and
     the quiz (testTables, testEntry, testModes, testQuiz); one of them shows at a
     time. The explanation of the table (screenLearn) is a section of its own. */
  var TEST_STAGES = ["#testTables", "#testEntry", "#testModes", "#testQuiz"];
  function showOnly(id) {
    if (App.tts) App.tts.stop();
    if (TEST_STAGES.indexOf(id) !== -1) {
      show($("#screenTest"));
      hide($("#screenLearn"));
    } else {
      show($("#screenLearn"));
      hide($("#screenTest"));
    }
    TEST_STAGES.forEach(function (stage) {
      if (stage === id) show($(stage));
      else hide($(stage));
    });
  }

  /* The header's «← Volver» goes back to the practice list of this table (testTables) from the
     explanation or the test; from the list itself it returns false and the link goes to the hub. */
  /* Each screen goes back one step in the path: the quiz to the modes, the modes
     and the list to the table's entry, the demo to the list, the entry to the tables. */
  App.backStep = function () {
    if (!$('#testTables').classList.contains('hidden')) return false;
    if (!$('#testEntry').classList.contains('hidden')) showOnly('#testTables');
    else if (!$('#testModes').classList.contains('hidden')) openEntry();
    else if (!$('#testQuiz').classList.contains('hidden')) showOnly('#testModes');
    else if (!$('#learnDemo').classList.contains('hidden')) showLearnList();
    else openEntry();
    return true;
  };

  /* Between rounds the input becomes disabled (see checkAnswer). Reset
     it back to enabled for the next round so it accepts input again. */
  function resetInputControls() {
    var input = $('#divideInput');
    if (input) input.disabled = false;
    var btn = $('#checkDivide');
    if (btn) btn.disabled = false;
  }

  /* The four practice modules of the learn screen (written or audio, in
     order or random). The button carries both choices in data attributes. */
  var lastPractice = null;
  function startPractice(button) {
    lastPractice = button;
    channel = button.getAttribute('data-channel');
    order = button.getAttribute('data-order');
    round = tablesRound();
    index = 0;
    resetInputControls();
    showOnly('#testQuiz');
    renderQuiz();
  }

  /* The entry of a table: two choices, see the table or practise it. */
  function openEntry() {
    $('#entryTitle').textContent = fillKey('tableButton', { n: table });
    showOnly('#testEntry');
  }

  /* The tables an operation can be practised with: the ten usual ones, plus
     the table of zero where it makes sense (addition, multiplication and
     subtraction). */
  function tablesFor(operation) {
    if (DATA.zeroTableModes.indexOf(operation) === -1) return DATA.tables;
    return [0].concat(DATA.tables);
  }

  /* The picker screen holds the table buttons for the chosen mode.
     All four modes share the same shape: pick a table number, then
     see it in the learn screen before the quiz. */
  function openPicker() {
    var grid = $('#tableGrid');
    grid.innerHTML = '';
    $('#tablesTitle').textContent = '';
    tablesFor(mode).forEach(function (value) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-activity table-card';
      /* The card says «Tabla del» and the round badge holds the number, so the
         number is not written twice. The badge is decorative: the button's
         aria-label says the whole thing. */
      var badge = document.createElement('span');
      badge.className = 'picto table-number';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = String(value);
      var label = document.createElement('span');
      label.className = 'table-label';
      label.textContent = App.i18n.t('tableLabel');
      button.appendChild(label);
      button.appendChild(badge);
      button.setAttribute('aria-label', fillKey('tableButton', { n: value }));
      button.addEventListener('click', function () {
        table = value;
        openEntry();
      });
      grid.appendChild(button);
    });
    showOnly('#testTables');
  }

  /* Each operation has its own card on the landing page: ?op=add, multiply,
     subtract or divide. Without a valid one there is nothing to practise,
     so the page goes back to the landing. */
  function operationFromUrl() {
    var op = new URLSearchParams(window.location.search).get('op');
    for (var i = 0; i < DATA.modes.length; i += 1) {
      if (DATA.modes[i].id === op) return op;
    }
    return null;
  }

  /* The page comes from ?op=add, multiply, subtract or divide, so it says which
     operation it is about: the title of the page and the line above the tables
     change with it. The keys are per mode (titleAdd, instructionMultiply, …),
     so switching the language keeps saying the right operation. */
  function modeKey(prefix) {
    return prefix + mode.charAt(0).toUpperCase() + mode.slice(1);
  }

  function applyModeCopy() {
    var heading = document.querySelector('.suite-chrome-activity h1');
    if (heading) heading.setAttribute('data-i18n', modeKey('title'));
    document.documentElement.setAttribute('data-i18n-title', modeKey('title'));
    $('#instruction').setAttribute('data-i18n', modeKey('instruction'));
    App.i18n.apply();
  }

  function init() {
    App.i18n.apply();
    $('#stars').textContent = '';
    mode = operationFromUrl();
    if (!mode) {
      window.location.replace('../../');
      return;
    }
    applyModeCopy();
    /* The entry screen: «Ver la tabla» shows the list of operations, «Practicar» the modes. */
    $('#entryView').addEventListener('click', function () {
      showOnly('#screenLearn');
      renderLearn();
    });
    $('#entryPractice').addEventListener('click', function () {
      $('#modesTitle').textContent = fillKey('tableButton', { n: table });
      showOnly('#testModes');
    });
    $('#entryBack').addEventListener('click', function () { showOnly('#testTables'); });
    $('#learnBack').addEventListener('click', openEntry);
    $('#modesBack').addEventListener('click', openEntry);
    $('#quizBack').addEventListener('click', function () { showOnly('#testModes'); });
    App.utils.$$('#practiceModes [data-channel]').forEach(function (button) {
      button.addEventListener('click', function () { startPractice(button); });
    });
    $('#quizReplay').addEventListener('click', function () { speakItem(round[index]); });
    /* «← Volver a las tablas» leaves the demo and goes back to the table picker,
       the same place as «← Elegir otra tabla» below the list of operations. */
    $('#demoBack').addEventListener('click', showLearnList);
    $('#nextFact').addEventListener('click', nextFact);

    /* Division input-row wiring. The input's "Enter" key counts as a
       click on the check button so keyboard-only users are not stuck
       reaching for the mouse. */
    var checkDivideBtn = $('#checkDivide');
    if (checkDivideBtn) checkDivideBtn.addEventListener('click', checkDivideAnswer);
    var divideInput = $('#divideInput');
    if (divideInput) {
      divideInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkDivideAnswer();
        }
      });
    }
    openPicker();
  }

  document.addEventListener('DOMContentLoaded', init);
  /* End screen: the only button is "Volver al inicio", which goes back
     to the Calculia landing. The end screen is a closing card, not a
     second menu: picking another activity is a tap away on the home
     page, so it does not need its own button here. */

})();
