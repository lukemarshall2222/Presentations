/* F10 · Q: every path from U (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F10 = {
    title: "Q: every path from U",
    defaults: { duration: 12.983, cues: {pause: 8.4} },
    svg: () => P.tag(4) + P.qcard('Find every redex in U, every way to reduce it, and its normal form.', `<g class="qx">${P.L(485, 230, 'U := ' + P.U, 32, { a: 'middle' })}</g>`, 300) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
