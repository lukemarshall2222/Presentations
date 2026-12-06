/* F20 · Q: inhabit it with what you're given (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F20 = {
    title: "Q: inhabit it with what you're given",
    defaults: { duration: 11.703, cues: { pause: 7.04 } },
    svg: () => G.SB.FRAMES[19].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
