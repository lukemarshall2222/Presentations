/* F17 · Q: testing for zero (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F17 = {
    title: "Q: testing for zero",
    defaults: { duration: 13.087, cues: {pause: 8.4} },
    svg: () => P.tag(7) + P.qcard('Show that iszero tells zero apart from every other number.',
      `<g class="qx">${P.L(485, 165, 'true := λxy. x      false := λxy. y', 22, { a: 'middle' })}</g>` + `<g class="qx">${P.L(485, 210, 'iszero := λz. z(λx. false) true', 22, { a: 'middle' })}</g>` +
      P.qrow(285, '(a)', 'iszero zero ↠β true', 22, 200) +
      `<g class="qrow">${t(150, 335, '(b)', { s: 18, c: 'd' })}${P.L(200, 335, 'iszero n ↠β false', 22)}${t(200 + P.W('iszero n ↠β false', 22) + 14, 335, 'for every numeral n > 0 (n copies of f)', { s: 15, c: 'd' })}</g>`) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
