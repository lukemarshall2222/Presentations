/* F12 · W: maths and logic (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F12 = {
    title: "W: maths and logic",
    defaults: { duration: 26.32, cues: { m: 1.6, m2: 7.84, l: 13.2, l2: 22.4 } },
    svg: () => G.SB.FRAMES[11].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
