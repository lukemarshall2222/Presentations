/* F15 · W: (a), line by line (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F15 = {
    title: "W: (a), line by line",
    defaults: { duration: 19.12, cues: { uv: 2.4, app: 6.24, abs: 11.52 } },
    svg: () => G.SB.FRAMES[14].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
