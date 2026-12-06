/* F09 · W: substitutions (c) and (d) (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F09 = {
    title: "W: substitutions (c) and (d)",
    defaults: { duration: 23.36, cues: { c2: 5.28, d: 8.72, d2: 13.52, t: 17.2 } },
    svg: () => (() => {
      const c1 = '(λx. xyz)[x := y]  ≡  λx. xyz', c2 = '(λx. xyz)[y := z]  ≡', D4 = P.S3[3], iy = [...D4].lastIndexOf('y'), d2 = 'λu. (uux)[x := yz]  ≡';
      return P.tag(3) + P.strip(`(c) ${P.S3[2]}    (d) ${P.S3[3]}`) + P.kit(2) +
        t(40, 165, '(c)', { s: 16, c: 'd' }) + term(80, 165, c1, { s: 22 }) + P.jt(80, 200, 'x is bound, not free: nothing changes') +
        frag(1, term(80, 255, c2, { s: 22 }) + P.ans(80 + P.W(c2, 22) + 16, 255, 'λx. xzz', 22) + P.jt(80, 290, 'the free y becomes z; x is not free in z, so no renaming')) +
        frag(2, t(40, 360, '(d)', { s: 16, c: 'd' }) + term(80, 360, D4, { s: 22, spark: [iy] }) + t(340, 360, 'the free y of yz would be captured by λy', { s: 14, c: 'r' })) +
        frag(3, P.cont(80, 425) + term(118, 425, d2, { s: 22 }) + P.ans(118 + P.W(d2, 22) + 16, 425, 'λu. uu(yz)', 22) + P.jt(640, 425, 'rename the binder to u first')) +
        P.banner(4, 'Substitute only free variables, and rename any λ that would capture one.');
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
