/* F08 · W: substitutions (a) and (b) (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F08 = {
    title: "W: substitutions (a) and (b)",
    defaults: { duration: 22.64, cues: { ren: 6.48, res: 9.2, b: 16.72 } },
    svg: () => (() => {
      const A = P.S3[0], ix = [...A].lastIndexOf('x'), b1 = '((xyz)[x := y])[y := z]  ≡  (yyz)[y := z]  ≡';
      return P.tag(3) + P.strip(`(a) ${P.S3[0]}    (b) ${P.S3[1]}`) + P.kit(2) +
        t(40, 170, '(a)', { s: 16, c: 'd' }) + term(80, 170, A, { s: 22, spark: [ix] }) + t(475, 170, 'this free x would be captured by the outer λx', { s: 14, c: 'r' }) +
        frag(1, P.cont(80, 232) + term(118, 232, 'λv. (y(λy. vy))[y := λz. zx]', { s: 22 }) + P.jt(530, 232, 'rename the binder x to a fresh v first')) +
        frag(2, P.cont(80, 294) + P.ans(118, 294, 'λv. (λz. zx)(λy. vy)', 22) + P.jt(530, 294, 'only the free y is replaced; λy. vy is left alone')) +
        frag(3, t(40, 380, '(b)', { s: 16, c: 'd' }) + P.L(80, 380, b1, 22) + P.ans(80 + P.W(b1, 22) + 16, 380, 'zzz', 22) +
          P.jt(80, 418, 'every x becomes y, then every y becomes z'));
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
