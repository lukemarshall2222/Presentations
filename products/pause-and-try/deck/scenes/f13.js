/* F13 · W: what K and S do (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F13 = {
    title: "W: what K and S do",
    defaults: { duration: 20.24, cues: { s: 3.36, chips: 7.36, b: 10.64, b2: 15.44 } },
    svg: () => (() => P.tag(5) + P.strip('K := λxy. x    S := λxyz. xz(yz)    I := λx. x') + P.kit(3) +
      t(40, 160, '(a)', { s: 16, c: 'd' }) + P.L(80, 160, 'K P Q  ≡  (λxy. x) P Q  →β  (λy. P) Q  →β  P', 20) +
      frag(1, P.L(80, 205, 'S P Q R  →β  (λyz. Pz(yz)) Q R  →β  (λz. Pz(Qz)) R  →β  P R (Q R)', 20)) +
      frag(2, box(80, 236, 170, 36, 'v', { fo: 0.14 }) + P.L(165, 260, 'K P Q ↠ P', 17, { a: 'middle' }) + box(266, 236, 250, 36, 'v', { fo: 0.14 }) + P.L(391, 260, 'S P Q R ↠ P R (Q R)', 17, { a: 'middle' }) +
        t(534, 259, 'shortcuts from here on', { s: 13, c: 'v' })) +
      frag(3, t(40, 335, '(b)', { s: 16, c: 'd' }) + P.L(80, 335, 'S K K  →β  (λyz. Kz(yz)) K  →β  λz. Kz(Kz)', 20)) +
      frag(4, P.L(80, 392, '↠β', 20) + P.ans(125, 392, 'λz. z ≡ I', 20) + P.jt(290, 392, 'inside: K z (Kz) ↠ z, by the K shortcut')))() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
