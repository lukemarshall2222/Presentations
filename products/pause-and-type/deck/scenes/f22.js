/* F22 · W: (c), build the function x needs (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F22 = {
    title: "W: (c), build the function x needs",
    defaults: { duration: 36.24, cues: { flags: 1.36, y: 5.52, x: 13.44, xl: 25.2, ans: 28.24, t: 31.04 } },
    svg: () => G.SB.FRAMES[21].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
