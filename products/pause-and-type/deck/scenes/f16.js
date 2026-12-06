/* F16 · W: (b), line by line (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F16 = {
    title: "W: (b), line by line",
    defaults: { duration: 19.52, cues: { x: 3.04, z: 8.72, abs: 10.88, t: 13.52 } },
    svg: () => G.SB.FRAMES[15].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
