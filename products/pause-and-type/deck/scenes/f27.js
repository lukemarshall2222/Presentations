/* F27 · W: variables and applications (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F27 = {
    title: "W: variables and applications",
    defaults: { duration: 24.64, cues: { v: 2, v2: 7.2, a: 12.2, ih: 16.88, a2: 20.64 } },
    svg: () => G.SB.FRAMES[26].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
