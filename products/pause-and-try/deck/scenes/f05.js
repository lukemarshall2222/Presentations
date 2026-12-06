/* F05 · Q: a renaming with a clash (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F05 = {
    title: "Q: a renaming with a clash",
    defaults: { duration: 15.073, cues: {pause: 10.32} },
    svg: () => P.tag(2) + P.qcard('Using the renaming rule, show that', `<g class="qx" id="t2">${term(485, 225, P.P2, { s: 30, a: 'middle' })}</g>` +
      `<g class="qx">${t(485, 300, 'even though z is already used as a binder inside the first term', { a: 'middle', s: 16, c: 'd' })}</g>`) + P.pause('Your turn.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
      // the binding wires draw once the term is in, and the inner λz's arc pulses: it is already a binder
      A.wires(tl, $('#t2'), 1.4);
      const zi = [...P.P2].indexOf('z'), inner = $(`#t2 .gl[data-i="${zi}"]`);
      tl.to(inner, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('binder', 3, 6.5));
    },
  };
})(window);
