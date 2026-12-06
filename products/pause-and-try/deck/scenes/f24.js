/* F24 · Q: Turing's fixed point (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F24 = {
    title: "Q: Turing's fixed point",
    defaults: { duration: 15.961, cues: {pause: 11.36} },
    svg: () => P.tag(10) + P.qcard('Show that Z unfolds itself.', `<g class="qx" id="ud">${term(485, 170, 'U := λzx. x(zzx)', { s: 26, a: 'middle' })}</g>` + `<g class="qx">${P.L(485, 215, 'Z := UU', 26, { a: 'middle' })}</g>` +
      `<g class="qx">${P.L(485, 290, 'ZM ↠β M(ZM)', 32, { a: 'middle' })}</g>` + `<g class="qx">${t(485, 335, 'for every term M; so ZM is a fixed point of M', { a: 'middle', s: 16, c: 'd' })}</g>`) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
      A.wires(tl, $('#ud'), 1.3);
    },
  };
})(window);
