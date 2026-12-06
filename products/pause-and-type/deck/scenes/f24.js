/* F24 · W: the (var) case (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F24 = {
    title: "W: the (var) case",
    defaults: { duration: 18.96, cues: { small: 3.28, big: 7.2, var: 10.56 } },
    svg: () => G.SB.FRAMES[23].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
