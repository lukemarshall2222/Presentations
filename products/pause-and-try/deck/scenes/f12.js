/* F12 · Q: S and K (template Q) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, term, snake, balloon } = D;
  G.SCENES.F12 = {
    title: "Q: S and K",
    defaults: { duration: 16.196, cues: {pause: 11.64} },
    svg: () => P.tag(5) + P.qcard('Check what K and S do, then prove the other three facts.',
      `<g class="qx">${P.L(485, 150, 'K := λxy. x       S := λxyz. xz(yz)', 22, { a: 'middle' })}</g>` + `<g class="qx">${P.L(485, 186, 'I := λx. x       B := S(KS)K', 20, { a: 'middle' })}</g>` +
      P.qrow(240, '(a)', 'K P Q ↠β P     S P Q R ↠β P R (Q R)', 21) + P.qrow(282, '(b)', 'S K K ↠β I', 21) + P.qrow(324, '(c)', 'B U V W ↠β U(VW)', 21) + P.qrow(366, '(d)', 'S S S K K =β S K K K', 21)) + P.pause('Try it.'),
    build(tl, ctx) {
      const { $, at } = ctx;
      const gap = A.question(tl, ctx);
    },
  };
})(window);
