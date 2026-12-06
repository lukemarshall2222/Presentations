/* F22 · Q: strong normalisation splits (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F22 = {
    title: "Q: strong normalisation splits",
    defaults: { duration: 13.322, cues: {pause: 8.76} },
    svg: () => P.tag(9) + P.qcard('Prove:', `<g class="qx">${t(485, 210, 'If MN is strongly normalising, then M and N are too.', { a: 'middle', s: 24, w: 700 })}</g>` +
      `<g class="qx">${t(485, 270, 'strongly normalising: no reduction path goes on forever', { a: 'middle', s: 16, c: 'd' })}</g>`, 260) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
