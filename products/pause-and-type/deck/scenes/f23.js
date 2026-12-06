/* F23 · Q: Thinning, two cases (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F23 = {
    title: "Q: Thinning, two cases",
    defaults: { duration: 21.473, cues: { pause: 16.8 } },
    svg: () => G.SB.FRAMES[22].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
