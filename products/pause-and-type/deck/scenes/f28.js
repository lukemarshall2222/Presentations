/* F28 · W: abstractions (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F28 = {
    title: "W: abstractions",
    defaults: { duration: 38.96, cues: { g: 3.52, rho: 10, ih: 15.88, chain: 24.16, curry: 27.52, t: 32.88 } },
    svg: () => G.SB.FRAMES[27].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
