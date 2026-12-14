/* ============================================================
   Calculia — the exposition and real-life screens around a sub-activity's test.
   Shared by every activity that sets hasExpoReal: the exposition (its slides) and the real-life screen, both painted from strings keyed by the activity id (expo.<id>, real.<id>).
   This file owns them and their buttons. The page gives it what it needs in the host object: the
   screens, show(), showStage(stage) ('explain' or 'real', the stages of screenLearn),
   the current activity, and the start of the round of this activity.
   A slide may also carry a drawing and a game (see the optional slideExtra of the host):
   the drawing goes inside the card and the game below it.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  /* host: { show(screen), showStage(stage), current(), startCurrentRound(), screens: { menu, expo, real },
             slideExtra(id, block) }
     expo and real are the stage blocks (learnExplain, learnReal), used for their labels.
     slideExtra is optional: a page whose slides carry a drawing or a game returns
     { visual, game } with the html of each; the rest return nothing. */
  App.expoScreens = function (host) {
    var show = host.show;
    var showStage = host.showStage;
    var screenMenu = host.screens.menu;
    var screenExpo = host.screens.expo;
    var screenReal = host.screens.real;
    /* Where the extra content of a slide goes: the drawing inside the card and
       the game below it. A page that has no extra content simply does not have
       these containers. */
    var visualEl = $('#expoVisualEl');
    var gameEl = $('#expoGameEl');

    /* Slide the exposition is on. A block is one slide, or has a `slides`
       array of blocks with the same shape (one idea per slide). */
    var expoIndex = 0;

    /* The exposition and the real-life blocks are trees (title, intro,
       bullets, note), not plain strings. App.i18n.t() flattens a tree to
       "[object Object]", so the block comes out empty; they are read with
       App.i18n.data(), which returns the tree as it is. */
    function blockOf(prefix, id) {
      var block = App.i18n.data(prefix + '.' + id);
      return block && typeof block === 'object' ? block : null;
    }

    function expoSlidesOf(id) {
      var block = blockOf('expo', id);
      if (!block) return null;
      return block.slides || [block];
    }

    /* The extra content of a slide: a drawing inside the card and a game
       below it. Both are optional, and a slide that has neither leaves the
       containers empty. */
    function paintExtra(id, block) {
      var extra = host.slideExtra ? host.slideExtra(id, block, expoIndex) : null;
      var visual = extra && extra.visual ? extra.visual : '';
      var game = extra && extra.game ? extra.game : '';
      if (visualEl) {
        visualEl.innerHTML = visual;
        visualEl.classList.toggle('hidden', !visual);
      }
      if (gameEl) {
        gameEl.innerHTML = game;
        gameEl.classList.toggle('hidden', !game);
      }
    }

    function paintExpo(id, index) {
      var slides = expoSlidesOf(id);
      if (!slides) { show(screenMenu); return; }
      expoIndex = Math.max(0, Math.min(index || 0, slides.length - 1));
      var block = slides[expoIndex];
      var lastSlide = expoIndex === slides.length - 1;
      /* The arrows move through the slides, like the carousels of the other
         activities: both stay on screen, the one that cannot move is disabled.
         On the last slide the way forward is the button below the card. */
      var backBtn = $('#expoBack');
      var nextBtn = $('#expoNext');
      backBtn.setAttribute('aria-label', App.i18n.t('expoBack'));
      backBtn.disabled = expoIndex === 0;
      nextBtn.setAttribute('aria-label', App.i18n.t('expoSlideNext'));
      nextBtn.disabled = lastSlide;
      var realBtn = $('#expoReal');
      realBtn.textContent = App.i18n.t('expoNext');
      realBtn.classList.toggle('hidden', !lastSlide);
      var progressEl = $('#expoProgressEl');
      progressEl.textContent = App.i18n.t('expoProgress')
        .replace('{n}', expoIndex + 1)
        .replace('{total}', slides.length);
      progressEl.classList.toggle('hidden', slides.length < 2);
      $('#expoTitleEl').textContent = block.title || '';
      $('#expoIntroEl').textContent = block.intro || '';
      var bulletsEl = $('#expoBulletsEl');
      bulletsEl.innerHTML = '';
      (block.bullets || []).forEach(function (b) {
        var li = document.createElement('li');
        li.textContent = b;
        bulletsEl.appendChild(li);
      });
      var noteEl = $('#expoNoteEl');
      if (block.note) {
        noteEl.textContent = '💡 ' + block.note;
        noteEl.classList.remove('hidden');
      } else {
        noteEl.textContent = '';
        noteEl.classList.add('hidden');
      }
      screenExpo.setAttribute('aria-label',
        (block.title || '') + ' — ' + (App.i18n.t('activity.' + id + '.name') || ''));
      paintExtra(id, block);
    }

    function paintReal(id) {
      var block = blockOf('real', id);
      if (!block) { show(screenMenu); return; }
      $('#realTitleEl').textContent = block.title || '';
      var listEl = $('#realListEl');
      listEl.innerHTML = '';
      (block.items || []).forEach(function (item) {
        var row = document.createElement('div');
        row.className = 'real-list-item';
        var icon = document.createElement('span');
        icon.className = 'real-list-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = item.icon || '';
        var para = document.createElement('p');
        para.textContent = item.text || '';
        row.appendChild(icon);
        row.appendChild(para);
        listEl.appendChild(row);
      });
      screenReal.setAttribute('aria-label',
        (block.title || '') + ' — ' + (App.i18n.t('activity.' + id + '.name') || ''));
    }

    /* index: the slide to open on (default the first; Infinity = the last). */
    function startExpoScreen(id, index) {
      paintExpo(id, index);
      showStage('explain');
    }

    function startRealScreen(id) {
      paintReal(id);
      showStage('real');
    }

    /* ---- Exposition + real-life buttons (hasExpoReal activities) ---- */
    /* The explanation carousel: ← and → move through the slides of the current activity. */
    App.utils.bindCarousel({ prev: $('#expoBack'), next: $('#expoNext'), card: document.querySelector('.expo-lesson') }, function (delta) {
      if (!host.current()) return;
      var id = host.current().id;
      var slides = expoSlidesOf(id) || [];
      var target = expoIndex + delta;
      if (target >= 0 && target <= slides.length - 1) paintExpo(id, target);
    });
    $('#expoReal').addEventListener('click', function () {
      if (!host.current()) return;
      startRealScreen(host.current().id);
    });
    $('#realBack').addEventListener('click', function () {
      if (!host.current()) return;
      startExpoScreen(host.current().id, Infinity);
    });
    $('#realNext').addEventListener('click', function () {
      if (!host.current()) return;
      host.startCurrentRound();
    });

    return { startExpoScreen: startExpoScreen, startRealScreen: startRealScreen };
  };
})();
