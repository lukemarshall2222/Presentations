/* F14 · Q: check two judgements (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F14 = {
    title: "Q: check two judgements",
    defaults: { duration: 13.087, cues: { pause: 8.4 } },
    svg: () => G.SB.FRAMES[13].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
