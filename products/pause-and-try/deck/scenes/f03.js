/* F03 · Q: drop the parentheses (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F03 = {
    title: "Q: drop the parentheses",
    defaults: { duration: 15.464, cues: {pause: 9.68} },
    svg: () => P.tag(1) + P.qcard('Remove every parenthesis you can, and merge the λs.', P.qrow(210, '(a)', P.P1A, 26) + P.qrow(290, '(b)', P.P1B, 26)) + P.pause('Pause the video and try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
