/* ============================================================
   Calculia — Three-stage activity flow: how the 'options' test judges one try.

   One path for every activity, for a choice and for a typed number alike. A right answer
   is praised and opens the next question. A wrong one puts nothing at risk: the option goes
   off, the question is noted for the reinforcement and there is another try.
   What changes is the policy of the activity (config.socratic):

                     socratic: true                         without it
     star            every right answer                     only at the first try
     explanation     in the help block                      after the praise, in the same line
     wrong answer    the hint first, the explanation from   the hint, at every try
                     the second try; the controls stay
                     locked until «Entendido»

   A socratic question without an explanation of its own repeats the hint on the second try, and
   its help block stays closed on a right answer: an empty block reads as a mistake.

   judge(ctx, attempt), with attempt = {
     correct   whether the try is right
     chosen    the answer in words, for the hints that name it
     button    the option picked, or null when the answer was typed
     controls  what stays off once the question is answered, and until «Entendido»
     onAck     what runs after «Entendido» (optional)
   }
   clearHelp() empties the message and the help block for the next question.

   Exposes window.App.activityFlow.judge and window.App.activityFlow.clearHelp.
   Loaded after activity-flow.js; needs feedback.js.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  function t(key) { return App.i18n.t(key); }

  /* The explanation is text. A question may bring its own markup (explanationHtml), which is then
     shown as HTML so the activity can mark words inside it. */
  function setExplanation(prefix, question) {
    if (question.explanationHtml) $('#explanation').innerHTML = prefix + question.explanationHtml;
    else $('#explanation').textContent = prefix + question.explanation;
  }

  function hasExplanation(question) { return !!(question.explanation || question.explanationHtml); }

  function clearHelp() {
    $('#feedback').textContent = '';
    $('#feedback').className = 'feedback';
    /* The help block exists only in a socratic test. */
    if (!$('#explanationWrap')) return;
    $('#explanation').textContent = '';
    $('#explanationVisual').innerHTML = '';
    $('#explanationWrap').classList.add('hidden');
  }

  function openHelp(question) {
    $('#explanationVisual').innerHTML = question.explanationVisual || '';
    $('#explanationWrap').classList.remove('hidden');
  }

  function right(ctx, attempt) {
    var s = ctx.mode_state;
    var socratic = ctx.config.socratic === true;
    s.answered = true;
    if (attempt.button) {
      attempt.button.classList.add('correct');
      App.feedback.markCorrect(attempt.button, attempt.controls);
    } else {
      attempt.controls.forEach(function (el) { el.disabled = true; });
    }
    App.feedback.success($('#feedback'), socratic ? undefined : s.question.explanation);
    if (socratic || s.attempts === 0) {
      ctx.progress.stars += 1;
      ctx.save();
      ctx.paintStars();
    }
    if (s.question.solvedVisual) {
      $('#testVisual').innerHTML = s.question.solvedVisual;
      $('#testVisual').classList.remove('hidden');
    }
    if (socratic) {
      if (hasExplanation(s.question)) {
        setExplanation(t('ui.rightPrefix'), s.question);
        openHelp(s.question);
      } else {
        $('#explanation').textContent = '';
        $('#explanationVisual').innerHTML = '';
        $('#explanationWrap').classList.add('hidden');
      }
    }
    $('#btnNext').classList.remove('hidden');
    if (socratic) $('#btnNext').focus();
  }

  function wrong(ctx, attempt) {
    var s = ctx.mode_state;
    var socratic = ctx.config.socratic === true;
    s.attempts += 1;
    App.activityFlow.round.miss(ctx);
    if (attempt.button) {
      attempt.button.classList.add(socratic ? 'encourage' : 'incorrect');
      attempt.button.disabled = true;
    }
    if (!socratic) {
      App.feedback.encourage($('#feedback'), App.feedback.hintText(s.question.hint, attempt.chosen));
      return;
    }
    App.feedback.encourage($('#feedback'));
    if (s.attempts === 1 || !hasExplanation(s.question)) {
      $('#explanation').textContent = t('ui.hintPrefix') + App.feedback.hintText(s.question.hint, attempt.chosen);
    } else {
      setExplanation(t('ui.wrongPrefix'), s.question);
    }
    openHelp(s.question);
    /* The hint is read before the next try. */
    App.feedback.lockUntilAck(attempt.controls, $('#explanationWrap'), function () {
      if (attempt.onAck) attempt.onAck();
    }, $('#feedback'));
  }

  App.activityFlow.judge = function (ctx, attempt) {
    if (ctx.mode_state.answered) return;
    if (attempt.correct) right(ctx, attempt); else wrong(ctx, attempt);
  };
  App.activityFlow.clearHelp = clearHelp;
})();
