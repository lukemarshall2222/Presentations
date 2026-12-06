/* F19 · W: (b), a chain of two (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F19 = {
    title: "W: (b), a chain of two",
    defaults: { duration: 28.48, cues: { flags: 1.44, search: 4.48, lines: 12.6, close: 17.04, ans: 18.32, t: 22.88 } },
    svg: () => G.SB.FRAMES[18].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
