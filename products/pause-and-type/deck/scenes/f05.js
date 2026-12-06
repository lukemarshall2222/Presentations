/* F05 · W: (a), (b), (c) (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F05 = {
    title: "W: (a), (b), (c)",
    defaults: { duration: 36.32, cues: { a: 8.48, b: 12.8, c: 23.96, c2: 28.28 } },
    svg: () => G.SB.FRAMES[4].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
      ctx.$$('.sf[data-f="1"] rect').forEach((r, i) => tl.fromTo(r, { scale: 1.08 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out', immediateRender: false }, ctx.cue.a + 0.5 + i * 0.12));
    },
  };
})(window);
