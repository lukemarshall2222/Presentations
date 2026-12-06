/* F19 · Q: loops with no answer (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F19 = {
    title: "Q: loops with no answer",
    defaults: { duration: 15.543, cues: {pause: 10.88} },
    svg: () => P.tag(8) + P.qcard('Two terms that loop.',
      `<g class="qx">${P.L(485, 165, 'Ω := (λx. xx)(λx. xx)', 24, { a: 'middle' })}</g>` + `<g class="qx">${P.L(485, 210, 'Δ := λx. xxx       ΔΔ', 24, { a: 'middle' })}</g>` +
      `<g id="snk">${snake(190, 185, { r: 26 })}</g><g id="bal">${balloon(790, 205, 0.9)}</g>` +
      `<g class="qx">${t(485, 280, 'given: neither reduces to a normal form', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g class="qx">${t(485, 330, 'prove: neither is even β-equal to a normal form', { a: 'middle', s: 19, w: 700 })}</g>`) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
      // the snake turns and the balloon swells while the two loopers are named; both still during the pause
      A.pop(tl, $('#snk'), at('Omega', 0, 1.6) - 0.1, { from: 0.3 });
      tl.to($('#snk'), { rotation: 360, svgOrigin: '190 185', duration: Math.max(1, gap.at - 2.2), ease: 'none' }, at('Omega', 0, 1.6) + 0.4);
      A.pop(tl, $('#bal'), at('delta-delta', 0, 2.4) - 0.1, { from: 0.3 });
      tl.to($('#bal'), { scale: 1.15, svgOrigin: '790 205', duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('delta-delta', 0, 2.4) + 0.4);
    },
  };
})(window);
