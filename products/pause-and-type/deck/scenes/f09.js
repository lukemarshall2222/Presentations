/* F09 · Q: annotate it, or show you can't (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F09 = {
    title: "Q: annotate it, or show you can't",
    defaults: { duration: 17.398, cues: { pause: 12.72 } },
    svg: () => G.SB.FRAMES[8].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
