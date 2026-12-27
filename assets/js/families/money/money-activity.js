/* ============================================================
   Calculia — the shared activity engine of this family.
   Used by the pages of the family. Each page names its activity and calls
   App.moneyActivity.start(id). The data is in money-data.js.

   The three-stage flow (assets/js/engine/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  /* ---- Utilidades ---- */

  var rint = App.utils.rint;


  /* The round takes elements from the pool without repeating: the
     activity passes a unique key per round (e.g. '<slug>:<level>:<slot>')
     and App.utils.drawRound refills the bag when it runs out. */

  /* Separador decimal (',' es / '.' en). No es solo estilo: intercambiar
     el separador entre idiomas es obligatorio (ver i18n.md §2). */
  function decimalSeparator() { return App.utils.decimalSeparator(); }

  var POS_CLASS = ['pv-digit--u', 'pv-digit--d', 'pv-digit--c'];

  /* Color-coded digits by place value, same convention as the euro/units
     legend below (blue units, green tens, purple hundreds). */
  function digits(n) {
    var s = String(n);
    var html = '';
    for (var j = 0; j < s.length; j++) {
      var pos = s.length - 1 - j;
      var clase = POS_CLASS[pos] || 'pv-digit--c';
      html += '<span class="' + clase + '">' + s[j] + '</span>';
    }
    return html;
  }

  function legendPrice() {
    return '<span class="pv-digit--u">' + App.i18n.t('leyendaEurosTxt') + '</span> · ' +
      '<span class="digit-comma">' + App.i18n.t('leyendaComaTxt') + '</span>';
  }

  function priceHTML(cent) {
    var e = Math.floor(cent / 100);
    var c = cent % 100;
    var cc = (c < 10 ? '0' : '') + c;
    return '<span class="pv-number">' + digits(e) +
      '<span class="digit-comma">' + decimalSeparator() + '</span><span class="digit-dec">' + cc + '</span> €</span>';
  }

  function wordsPrice(cent) {
    var e = Math.floor(cent / 100);
    var c = cent % 100;
    var pe = App.i18n.t('euroAmount', { count: e, e: e });
    return c === 0 ? pe : App.i18n.t('precioConCentimos', { euros: pe, c: c });
  }

  /* ============================================================
     Question generators (one per level type)
     Return: prompt, visual (html), legend,
     options[{html, correct, aria?}], hint?, enFila?, visualAria?
     ============================================================ */

  var GENERATORS = {

    precios: function () {
      var prod = App.utils.drawRound('prod', MONEY_DATA.productos);
      var productName = App.i18n.t('producto.' + prod.id);
      var e = rint(1, 9);
      var c = [5, 10, 25, 50, 75, 90][rint(0, 5)];
      var cent = e * 100 + c;
      var mal1 = App.i18n.t('precioConCentimos', {
        euros: App.i18n.t('euroAmount', { count: c === e ? e + 1 : c, e: c === e ? e + 1 : c }),
        c: c === e ? c : e
      });
      var mal2 = String(e) + (c < 10 ? '0' : '') + c + ' euros';
      return {
        prompt: App.i18n.t('gen.preciosEnunciado'),
        visual: '<div class="measure-picto" aria-hidden="true">' + prod.picto + '</div>' +
          '<div class="visual-number">' + priceHTML(cent) + '</div>',
        legend: legendPrice(),
        hint: function (chosen) { return App.i18n.t('gen.socraticPrice', { elegida: chosen }); },
        options: App.utils.shuffle([
          { html: wordsPrice(cent), correct: true },
          { html: mal1, correct: false },
          { html: mal2, correct: false }
        ])
      };
    },

    comparaPrecios: function () {
      var prods = App.utils.shuffle(MONEY_DATA.productos).slice(0, 2);
      var names = prods.map(function (p) { return App.i18n.t('producto.' + p.id); });
      var e = rint(1, 4);
      var evens = [
        [e * 100 + 5, e * 100 + 50],
        [e * 100 + 90, (e + 1) * 100 + 10],
        [e * 100, e * 100 + 50],
        [e * 100 + 25, e * 100 + 75]
      ];
      var par = App.utils.shuffle(evens[rint(0, evens.length - 1)]);
      var caro = Math.max(par[0], par[1]);
      return {
        prompt: App.i18n.t('gen.comparaPreciosEnunciado'),
        visual: '',
        legend: legendPrice(),
        hint: function (chosen) { return App.i18n.t('gen.socraticComparePrices', { elegida: chosen }); },
        options: prods.map(function (p, i) {
          return {
            html: '<span class="price-tag"><span class="option-picto">' + p.picto + '</span>' +
              '<span>' + names[i] + '</span>' + priceHTML(par[i]) + '</span>',
            aria: names[i] + ': ' + wordsPrice(par[i]),
            correct: par[i] === caro
          };
        }),
        inline: true
      };
    },

    llegaUno: function () {
      var caso = App.utils.drawRound('llegaUno', MONEY_DATA.llegaUno);
      var prod = App.utils.drawRound('prodLlegaUno', MONEY_DATA.productos);
      var productName = App.i18n.t('producto.' + prod.id);
      var llega = caso.precio <= caso.tiene;
      return {
        prompt: App.i18n.t('gen.llegaUnoEnunciado'),
        hint: function (chosen) { return App.i18n.t('gen.socraticOneEnough', { elegida: chosen }); },
        visual:
          '<div class="llega-caja"><p class="llega-etq">' + App.i18n.t('gen.etqTienes') + '</p>' + priceHTML(caso.tiene) + '</div>' +
          '<div class="llega-caja"><p class="llega-etq">' + prod.picto + ' ' + productName + ':</p>' +
          priceHTML(caso.precio) + '</div>',
        legend: legendPrice(),
        options: App.utils.shuffle([
          { html: App.i18n.t('gen.opcionSi'), correct: llega },
          { html: App.i18n.t('gen.opcionNo'), correct: !llega }
        ]),
        inline: true
      };
    },

    llegaDos: function () {
      var caso = App.utils.drawRound('llegaDos', MONEY_DATA.llegaDos);
      var prods = App.utils.shuffle(MONEY_DATA.productos).slice(0, 2);
      var names = prods.map(function (p) { return App.i18n.t('producto.' + p.id); });
      var total = caso.precios[0] + caso.precios[1];
      var llega = total <= caso.tiene;
      return {
        prompt: App.i18n.t('gen.llegaDosEnunciado'),
        hint: function (chosen) { return App.i18n.t('gen.socraticTwoEnough', { elegida: chosen }); },
        visual:
          '<div class="llega-caja"><p class="llega-etq">' + App.i18n.t('gen.etqTienes') + '</p>' + priceHTML(caso.tiene) + '</div>' +
          '<div class="llega-row">' +
          '<div class="llega-caja"><p class="llega-etq">' + prods[0].picto + ' ' + names[0] + ':</p>' +
          priceHTML(caso.precios[0]) + '</div>' +
          '<div class="llega-caja"><p class="llega-etq">' + prods[1].picto + ' ' + names[1] + ':</p>' +
          priceHTML(caso.precios[1]) + '</div>' +
          '</div>',
        legend: legendPrice(),
        options: App.utils.shuffle([
          { html: App.i18n.t('gen.opcionSi'), correct: llega },
          { html: App.i18n.t('gen.opcionNo'), correct: !llega }
        ]),
        inline: true
      };
    },

    cambio: function (levelArg) {
      var caso = App.utils.drawRound('cambio_' + levelArg.lista, MONEY_DATA.cambio[levelArg.lista]);
      var vuelta = caso.billete - caso.precio;
      return {
        prompt: App.i18n.t('gen.cambioEnunciado'),
        hint: function (chosen) { return App.i18n.t('gen.socraticChange', { elegida: chosen }); },
        visual:
          '<div class="llega-caja"><p class="llega-etq">' + App.i18n.t('gen.etqPagas') + '</p>' + priceHTML(caso.billete) + '</div>' +
          '<div class="llega-caja"><p class="llega-etq">' + App.i18n.t('gen.etqCuesta') + '</p>' + priceHTML(caso.precio) + '</div>',
        legend: legendPrice(),
        options: App.utils.shuffle([
          { html: priceHTML(vuelta), correct: true },
          { html: priceHTML(vuelta + 100), correct: false },
          { html: priceHTML(Math.max(0, vuelta - 100)), correct: false }
        ]),
        inline: true
      };
    }
  };

  /* ============================================================
     Screens and flow
     ============================================================ */

  App.moneyActivity = App.activityFamily.adapter({
    toolId: 'money',
    data: MONEY_DATA,
    generators: GENERATORS
  });
})();
