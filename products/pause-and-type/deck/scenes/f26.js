/* F26 · Q: Uniqueness of Types (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F26 = {
    title: "Q: Uniqueness of Types",
    defaults: { duration: 19.487, cues: { pause: 14.88 } },
    svg: () => G.SB.FRAMES[25].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
