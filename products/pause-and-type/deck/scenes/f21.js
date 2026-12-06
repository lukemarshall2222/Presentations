/* F21 · W: (a) and (b) (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F21 = {
    title: "W: (a) and (b)",
    defaults: { duration: 28.56, cues: { a: 1.68, aa: 11.92, b: 18.72, bb: 25.36 } },
    svg: () => G.SB.FRAMES[20].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
