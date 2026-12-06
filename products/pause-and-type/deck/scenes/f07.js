/* F07 · Q: types for K and S (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F07 = {
    title: "Q: types for K and S",
    defaults: { duration: 17.084, cues: { pause: 12.32 } },
    svg: () => G.SB.FRAMES[6].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
