/* F11 · Q: composition, logic, and a typed term (template Q) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F11 = {
    title: "Q: composition, logic, and a typed term",
    defaults: { duration: 22.596, cues: { pause: 17.84 } },
    svg: () => G.SB.FRAMES[10].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.question(tl, ctx);
    },
  };
})(window);
