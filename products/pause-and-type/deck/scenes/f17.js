/* F17 · Q: build an inhabitant (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F17 = {
    title: "Q: build an inhabitant",
    defaults: { duration: 11.807, cues: { pause: 7.04 } },
    svg: () => G.SB.FRAMES[16].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
