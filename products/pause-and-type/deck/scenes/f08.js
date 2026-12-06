/* F08 · W: K, then S from the inside out (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F08 = {
    title: "W: K, then S from the inside out",
    defaults: { duration: 39.36, cues: { k: 1.04, s: 9.12, lines: 22.32, ans: 31.6, t: 33.68 } },
    svg: () => G.SB.FRAMES[7].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
    },
  };
})(window);
