/* F04 · Q: can these be typed? (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F04 = {
    title: "Q: can these be typed?",
    defaults: { duration: 17.084, cues: { pause: 11.36 } },
    svg: () => G.SB.FRAMES[3].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
