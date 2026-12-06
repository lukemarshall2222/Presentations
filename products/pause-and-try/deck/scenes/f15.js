/* F15 · Q: the successor (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F15 = {
    title: "Q: the successor",
    defaults: { duration: 18.364, cues: {pause: 13.76} },
    svg: () => P.tag(6) + P.qcard('Numbers as functions: n means "apply f to x, n times".',
      `<g class="qx">${P.L(485, 170, 'suc := λmfx. f(mfx)', 24, { a: 'middle' })}</g>` + `<g class="qx">${P.L(485, 220, 'zero := λfx. x    one := λfx. fx    two := λfx. f(fx)', 21, { a: 'middle' })}</g>` +
      P.qrow(300, '(a)', 'suc zero =β one', 22, 220) + P.qrow(350, '(b)', 'suc one =β two', 22, 220)) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
