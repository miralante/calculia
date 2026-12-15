/* ============================================================
   Calculia — Porcentajes y proporción
   Data and levels in data.js. Shared modules in assets/js/.
   Questions are generated on the fly based on the level type. The three-stage flow
   (assets/js/activity-flow.js) builds the explanation, the real-life examples, the menu and
   the test; the explanation texts are in each activity's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'percent';
  var $ = App.utils.$;

  /* ---- Nothing that can be worked out is stored ----
     The percentage, the discount, the doubled recipe and the real-world
     measurement are all computed here from the numbers in data.js, and the
     picture is built from the same ones. */
  function partOf(price, percent) { return (price * percent) / 100; }
  function howMany(budget, price) { return Math.floor(budget / price); }
  function leftOver(budget, price) { return budget - howMany(budget, price) * price; }
  /* The same job, shared between more people: the total work does not
     change, so the hours come out of it. */
  function hoursFor(job, people) { return (job.from * job.hours) / people; }

  /* ---- Data invariants, loud at start-up ---- */
  DATA.prices.forEach(function (p) {
    /* A discount with cents in it would be a different topic, and the
       coins could not be drawn one by one. */
    if (partOf(p.price, p.percent) % 1 !== 0) {
      throw new Error('percent: ' + p.percent + '% of ' + p.price + ' is not whole');
    }
  });
  Object.keys(DATA.percents).forEach(function (step) {
    DATA.percents[step].forEach(function (v) {
      if (v <= 0 || v >= 100) {
        throw new Error('percent: ' + v + '% cannot be read off a grid');
      }
      if (v % Number(step) !== 0) {
        throw new Error('percent: ' + v + ' does not fit steps of ' + step);
      }
    });
  });
  DATA.budgets.forEach(function (b) {
    /* Without something left over there is nothing to ask in 'what is
       left', and the point of the level disappears. */
    if (leftOver(b.budget, b.price) === 0) {
      throw new Error('percent: ' + b.id + ' leaves nothing over');
    }
    /* Fewer than two means there is no "keep taking the price off". */
    if (howMany(b.budget, b.price) < 2) {
      throw new Error('percent: ' + b.id + ' only buys one');
    }
  });
  DATA.jobs.forEach(function (j) {
    if (hoursFor(j, j.to) % 1 !== 0) {
      throw new Error('percent: ' + j.id + ' does not come out in whole hours');
    }
    /* Same number of people and the question answers itself. */
    if (j.to === j.from) {
      throw new Error('percent: ' + j.id + ' does not change the people');
    }
    if (hoursFor(j, j.to) < 1) {
      throw new Error('percent: ' + j.id + ' comes out under an hour');
    }
  });

  /* ---- Utilities ---- */

  /* The round takes elements from the pool without repeating: the
     activity passes a unique key per round (e.g. '<slug>:<level>:<slot>')
     and App.utils.drawRound refills the bag when it runs out. */

  /* Options from candidates, kept distinct and never negative. */
  function pickOptions(correct, candidates, suffix) {
    var seen = {};
    var list = [correct];
    seen[correct] = true;
    candidates.forEach(function (v) {
      if (v > 0 && !seen[v] && list.length < 3) { seen[v] = true; list.push(v); }
    });
    var extra = correct + 1;
    while (list.length < 3) {
      if (!seen[extra]) { seen[extra] = true; list.push(extra); }
      extra += 1;
    }
    return App.utils.shuffle(list).map(function (v) {
      return { html: v + (suffix || ''), aria: v + (suffix || ''), correct: v === correct };
    });
  }

  /* ---- The pictures ----
     A percentage is drawn on a hundred squares, because "per cent" means
     "out of a hundred": with the grid in front of you the answer is
     counted, not recalled. */
  function hundredGrid(filled) {
    var html = '<div class="hundred">';
    for (var i = 0; i < 100; i++) {
      html += '<span class="cell' + (i < filled ? ' is-filled' : '') + '"></span>';
    }
    return html + '</div>';
  }

  /* Coins, so a price and the part of it can both be counted. */
  function coins(total, part) {
    var html = '<div class="coin-row">';
    for (var i = 0; i < total; i++) {
      html += '<span class="act-coin' + (i < part ? ' is-part' : '') + '">€</span>';
    }
    return html + '</div>';
  }

  /* A recipe drawn as repeated servings: "for every 2, one". */
  function servings(recipe, times) {
    var html = '<div class="servings">';
    for (var s = 0; s < times; s++) {
      html += '<span class="serving">';
      for (var i = 0; i < recipe.a; i++) {
        html += '<span class="ing tone-1">' + recipe.pictoA + '</span>';
      }
      html += '<span class="ing-sep" aria-hidden="true">+</span>';
      for (var j = 0; j < recipe.b; j++) {
        html += '<span class="ing tone-2">' + recipe.pictoB + '</span>';
      }
      html += '</span>';
    }
    return html + '</div>';
  }

  /* What there is, and what one costs. The coins are NOT drawn already
     grouped: grouping them is the work. The price is shown as its own
     little pile, so "take the price off again" is something you can see
     yourself doing. */
  function budgetStage(b) {
    var html = '<div class="limit-stage">' + coins(b.budget, 0) +
      '<p class="price-tag"><span class="tag-picto" aria-hidden="true">' +
      b.picto + '</span>';
    for (var i = 0; i < b.price; i++) html += '<span class="act-coin is-price">€</span>';
    return html + '</p></div>';
  }

  /* The same job in rows: one row per person, one block per hour. The
     blocks are the work, and there are always the same number of them —
     which is why more rows means shorter rows. */
  function workRows(people, hoursEach, picto) {
    var html = '<div class="work-stage">';
    for (var p = 0; p < people; p++) {
      html += '<span class="work-row"><span class="worker" aria-hidden="true">🙂</span>';
      for (var h = 0; h < hoursEach; h++) {
        html += '<span class="hour-block" aria-hidden="true">' + picto + '</span>';
      }
      html += '</span>';
    }
    return html + '</div>';
  }

  /* A plan where every square is worth something real. */
  function plan(squares, unit) {
    var html = '<div class="plan"><div class="plan-row">';
    for (var i = 0; i < squares; i++) html += '<span class="plan-cell"></span>';
    return html + '</div><p class="plan-key">' +
      App.i18n.t('gen.scaleKey').replace(/\{unit\}/g, unit) + '</p></div>';
  }

  var GENERATORS = {

    /* How much of the hundred is coloured in. */
    readPercent: function (nv) {
      var value = App.utils.drawRound(nv.id, DATA.percents[nv.step]);
      return {
        prompt: App.i18n.t('gen.whatPercent'),
        visual: hundredGrid(value),
        visualAria: App.i18n.t('gen.gridAria').replace(/\{n\}/g, value),
        legend: App.i18n.t('gen.percentHint'),
        hint: App.i18n.t('gen.socraticReadPercent'),
        options: pickOptions(value, [value + nv.step, value - nv.step, 100 - value], '%')
      };
    },

    /* The other way round: which grid shows this percentage. */
    pickPercent: function (nv) {
      var value = App.utils.drawRound(nv.id, DATA.percents[nv.step]);
      var others = App.utils.shuffle(DATA.percents[nv.step].filter(function (v) {
        return v !== value;
      })).slice(0, 2);
      return {
        prompt: App.i18n.t('gen.whichGrid').replace(/\{n\}/g, value),
        legend: App.i18n.t('gen.percentHint'),
        hint: App.i18n.t('gen.socraticPickPercent'),
        options: App.utils.shuffle([value].concat(others).map(function (v) {
          return {
            html: hundredGrid(v),
            aria: App.i18n.t('gen.gridAria').replace(/\{n\}/g, v),
            correct: v === value
          };
        })),
        inline: true
      };
    },

    /* The percentage applied to money: how much it is, what is left after
       a discount, and what it comes to after a rise. */
    percentOf: function (nv) {
      var item = App.utils.drawRound(nv.id, DATA.prices);
      var part = partOf(item.price, item.percent);
      var answer = nv.dir === 'part' ? part
        : (nv.dir === 'less' ? item.price - part : item.price + part);
      var promptKey = nv.dir === 'part' ? 'gen.howMuchPart'
        : (nv.dir === 'less' ? 'gen.afterDiscount' : 'gen.afterRise');
      return {
        prompt: App.i18n.t(promptKey)
          .replace(/\{price\}/g, item.price).replace(/\{percent\}/g, item.percent),
        visual: coins(nv.dir === 'more' ? item.price + part : item.price, part),
        visualAria: App.i18n.t('gen.coinsAria')
          .replace(/\{total\}/g, item.price).replace(/\{part\}/g, part),
        legend: App.i18n.t('gen.moneyHint'),
        /* How much the percentage takes, and how much is left after it,
           are not the same question, so they do not get the same hint. */
        hint: App.i18n.t(nv.dir === 'part' ? 'gen.socraticMoneyPart'
          : (nv.dir === 'less' ? 'gen.socraticMoneyLess' : 'gen.socraticMoneyMore')),
        /* Answering with the part when the whole price was asked, or the
           other way round, is the real mistake here. */
        options: pickOptions(answer, [part, item.price, item.price - part, answer + 1],
          App.i18n.t('gen.euro'))
      };
    },

    /* For every so much, so much. Doubling the recipe doubles both. */
    ratio: function (nv) {
      var recipe = App.utils.drawRound(nv.id, DATA.recipes);
      var answer = recipe.b * nv.times;
      return {
        prompt: App.i18n.t('gen.ratioPrompt')
          .replace(/\{a\}/g, recipe.a).replace(/\{b\}/g, recipe.b)
          .replace(/\{first\}/g, App.i18n.t('ingredient.' + recipe.id + '.a'))
          .replace(/\{second\}/g, App.i18n.t('ingredient.' + recipe.id + '.b'))
          .replace(/\{many\}/g, recipe.a * nv.times),
        visual: servings(recipe, nv.times),
        visualAria: App.i18n.t('gen.servingsAria')
          .replace(/\{times\}/g, nv.times)
          .replace(/\{a\}/g, recipe.a).replace(/\{b\}/g, recipe.b),
        legend: App.i18n.t('gen.ratioHint'),
        hint: App.i18n.t('gen.socraticRatio'),
        /* Forgetting to grow the second thing too is the mistake. */
        options: pickOptions(answer, [recipe.b, answer + 1, answer - 1])
      };
    },

    /* Not every pair grows together: share the same job between more
       people and each one is at it for less time. */
    inverse: function (nv) {
      var job = App.utils.drawRound(nv.id, DATA.jobs);
      var answer = hoursFor(job, job.to);
      return {
        prompt: App.i18n.t('gen.inversePrompt')
          .replace(/\{from\}/g, job.from).replace(/\{hours\}/g, job.hours)
          .replace(/\{to\}/g, job.to)
          .replace(/\{job\}/g, App.i18n.t('job.' + job.id)),
        visual: workRows(job.from, job.hours, job.picto),
        visualAria: App.i18n.t('gen.workAria')
          .replace(/\{people\}/g, job.from).replace(/\{hours\}/g, job.hours),
        legend: App.i18n.t('gen.inverseHint').replace(/\{to\}/g, job.to),
        hint: App.i18n.t('gen.socraticInverse'),
        /* Answering with the same hours as before is the whole mistake
           this level exists for; the total work is the other one. */
        options: pickOptions(answer, [job.hours, job.from * job.hours, answer + 1])
      };
    },

    /* You have this much, one costs that much: how many fit inside. */
    howManyFit: function (nv) {
      var b = App.utils.drawRound(nv.id, DATA.budgets);
      var answer = howMany(b.budget, b.price);
      return {
        prompt: App.i18n.t('gen.howManyFit')
          .replace(/\{budget\}/g, b.budget).replace(/\{price\}/g, b.price)
          .replace(/\{thing\}/g, App.i18n.t('item.' + b.id)),
        visual: budgetStage(b),
        visualAria: App.i18n.t('gen.budgetAria')
          .replace(/\{budget\}/g, b.budget).replace(/\{price\}/g, b.price),
        legend: App.i18n.t('gen.fitHint'),
        hint: App.i18n.t('gen.socraticFit'),
        /* Counting the leftover as one more is the mistake here. */
        options: pickOptions(answer, [answer + 1, b.price, answer - 1])
      };
    },

    /* And what the limit leaves over, which is never enough for one more. */
    whatIsLeft: function (nv) {
      var b = App.utils.drawRound(nv.id, DATA.budgets);
      var answer = leftOver(b.budget, b.price);
      return {
        prompt: App.i18n.t('gen.whatIsLeft')
          .replace(/\{budget\}/g, b.budget).replace(/\{price\}/g, b.price)
          .replace(/\{thing\}/g, App.i18n.t('item.' + b.id)),
        visual: budgetStage(b),
        visualAria: App.i18n.t('gen.budgetAria')
          .replace(/\{budget\}/g, b.budget).replace(/\{price\}/g, b.price),
        legend: App.i18n.t('gen.leftHint'),
        hint: App.i18n.t('gen.socraticLeft'),
        /* Giving the number bought, or the price, instead of what is
           left is what actually happens. */
        options: pickOptions(answer, [howMany(b.budget, b.price), b.price, answer + 1],
          App.i18n.t('gen.euro'))
      };
    },

    /* On a plan, every square is worth something real. */
    scale: function (nv) {
      var s = App.utils.drawRound(nv.id, DATA.scales);
      var answer = s.unit * s.squares;
      return {
        prompt: App.i18n.t('gen.scalePrompt').replace(/\{n\}/g, s.squares),
        visual: plan(s.squares, s.unit),
        visualAria: App.i18n.t('gen.planAria')
          .replace(/\{n\}/g, s.squares).replace(/\{unit\}/g, s.unit),
        legend: App.i18n.t('gen.scaleHint'),
        hint: App.i18n.t('gen.socraticScale'),
        /* Adding the two numbers instead of multiplying is the mistake a
           plan actually produces. */
        options: pickOptions(answer, [s.squares + s.unit, answer + s.unit, answer - s.unit],
          App.i18n.t('gen.metre'))
      };
    }
  };


  /* ---- The three-stage flow, with the menu of the activities ----
     Each activity carries its own explanation and real-life examples (explain.<id>). */
  function copyOf(id) { return App.i18n.data('explain.' + id); }

  function activityDef(id) {
    var copy = copyOf(id);
    var act = DATA.activities[id];
    return {
      id: id,
      picto: act.picto,
      levels: act.levels,
      name: function () { return App.i18n.t('activity.' + id + '.name'); },
      detail: function () { return App.i18n.t('activity.' + id + '.detail'); },
      introHeading: function () { return copy.heading; },
      intro: copy.slides.map(function () { return {}; }),
      real: copy.real.items.map(function (item) { return { visual: { icon: item.icon } }; })
    };
  }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    reinforce: true,
    introHeading: function () { return ''; },
    intro: [],
    introCopy: function (i, src) {
      var c = copyOf(src.id).slides[i];
      return { title: c.title, text: c.text };
    },
    real: [],
    realTitle: function (i, src) { return copyOf(src.id).real.title; },
    realText: function (i, src) { return copyOf(src.id).real.items[i].text; },
    realVisualHtml: function (spec) {
      return '<span class="real-object" aria-hidden="true">' + spec.icon + '</span>';
    },
    activities: Object.keys(DATA.activities).map(activityDef),
    buildRound: function (def, level) {
      var round = [];
      for (var i = 0; i < DATA.perRound; i += 1) round.push(level);
      return round;
    },
    makeQuestion: function (level, index) {
      var question = GENERATORS[level.tipo](level, index);
      var correct = question.options.filter(function (o) { return o.correct; })[0];
      question.explanation = (correct.aria || App.utils.plainText(correct.html)) + '.';
      return question;
    }
  });
})();
