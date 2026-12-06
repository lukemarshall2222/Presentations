/* F06 · W: (d), (e) (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F06 = {
    title: "W: (d), (e)",
    defaults: { duration: 31.6, cues: { d: 6, e: 12.64, e2: 17.36, t: 24.56 } },
    svg: () => G.SB.FRAMES[5].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
