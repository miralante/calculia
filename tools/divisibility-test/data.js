/* ============================================================
   Calculia — Divisibilidad — datos
   Two stages, one after the other: the explanation, then the test.
   Explanation: one slide per idea. The text is on the left (strings.<locale>.js,
   intro.<n>.title and intro.<n>.text). On the right, a frame the child looks at
   (app.js), when the slide has one. Frame kinds, all text and drawn dots, no pictures:
     balls   n balls put in groups of d, drawn: each full group is a box, and
             what is left over sits outside it.
     calc    the divisions of the `pairs` ([n, d]) as a calculator shows them:
             a whole number with no decimals is exact; decimals mean it is not.
     sum     the digits of n written with their sum, and the sum divided by 3.
   The slides of the rules have no frame: the rule is tested in the questions.
   Test: ten questions, the rules of `divisors` in turn (see app.js). The numbers
   of the questions have two digits, so the digits can be added for the rule of 3.
   There is no real-life stage.
   `divisors` are the numbers whose rule is taught and tested.
   ============================================================ */
var DATA = {
  divisors: [2, 3, 5, 10],

  intro: [
    { frame: { kind: 'balls', n: 12, d: 3 } },
    { frame: { kind: 'balls', n: 13, d: 3 } },
    { frame: { kind: 'calc', pairs: [[12, 3], [13, 3]] } },
    /* The rules 2, 3, 5 and 10: text only. Each one is tested in its questions. */
    {},
    {},
    {},
    {},
    { frame: { kind: 'sum', n: 14 } },
    { frame: { kind: 'balls', n: 13, d: 5 } }
  ]
};
