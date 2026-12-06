/* F07 · Q: four substitutions (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F07 = {
    title: "Q: four substitutions",
    defaults: { duration: 11.624, cues: {pause: 6.96} },
    svg: () => P.tag(3) + P.qcard('Work out these four substitutions.', P.S3.map((s, i) => P.qrow(165 + i * 55, `(${'abcd'[i]})`, s, 24)).join('') +
      `<g class="qx">${t(485, 385, 'watch for variables that could get captured', { a: 'middle', s: 16, c: 'a' })}</g>`) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
