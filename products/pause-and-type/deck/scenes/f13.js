/* F13 · W: the typed term, and what the three share (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F13 = {
    title: "W: the typed term, and what the three share",
    defaults: { duration: 44.4, cues: { c: 4.96, d: 16, d2: 29.92, t: 35.44 } },
    svg: () => G.SB.FRAMES[12].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
