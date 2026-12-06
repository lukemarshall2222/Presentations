/* F25 · W: the (appl) case (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F25 = {
    title: "W: the (appl) case",
    defaults: { duration: 28.8, cues: { ih: 5.52, appl: 10.08, abst: 14.16, t: 21.92 } },
    svg: () => G.SB.FRAMES[24].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
