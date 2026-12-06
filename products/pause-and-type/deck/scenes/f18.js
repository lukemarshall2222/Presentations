/* F18 · W: (a), searching for γ (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F18 = {
    title: "W: (a), searching for γ",
    defaults: { duration: 31.44, cues: { flags: 1.76, search: 8.88, lines: 16.08, close: 20.88, ans: 25.92 } },
    svg: () => G.SB.FRAMES[17].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
