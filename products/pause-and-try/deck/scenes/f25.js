/* F25 · W: Z makes a copy of itself (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F25 = {
    title: "W: Z makes a copy of itself",
    defaults: { duration: 26.72, cues: { z: 2.08, x: 7.2, zm: 9.44, curry: 15.6, t: 22.32 } },
    svg: () => (() => P.tag(10) + P.strip('U := λzx. x(zzx)    Z := UU    show  ZM ↠β M(ZM)') + P.kit(3) +
      term(80, 170, 'ZM  ≡  UUM  ≡  (λzx. x(zzx)) U M', { s: 22 }) +
      frag(1, P.cont(80, 230) + P.L(118, 230, '(λx. x(UUx)) M', 22) + P.jt(560, 230, 'z := U   (U has no free variables: no renaming)')) +
      frag(2, P.cont(80, 290) + P.L(118, 290, 'M(UUM)', 22, { hl: [[2, 4, 'a', 0.25]] }) + P.jt(560, 290, 'x := M')) +
      frag(3, P.L(80, 350, '≡', 22) + P.ans(118, 350, 'M(ZM)', 22) + P.jt(560, 350, 'UU is Z', 'g')) +
      frag(4, t(80, 410, "Turing's Z reduces straight to M(ZM).", { s: 14, c: 'd' }) +
        t(80, 434, "Curry's Y := λf. (λx. f(xx))(λx. f(xx)) only meets M(YM) at a common reduct.", { s: 14, c: 'd' })) +
      P.banner(5, 'Self-application lets a term make a copy of itself.'))() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
