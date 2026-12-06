/* F04 · W: drop the parentheses (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F04 = {
    title: "W: drop the parentheses",
    defaults: { duration: 31.36, cues: { a: 1.68, b1: 13.36, b2: 18.88, t: 26.4 } },
    svg: () => (() => P.tag(1) + P.strip(`(a) ${P.P1A}    (b) ${P.P1B}`) + P.kit(0) +
      t(40, 170, '(a)', { s: 16, c: 'd' }) + P.L(80, 170, P.P1A, 22) +
      frag(1, arr(345, 163, 382, 163, 'd') + P.L(392, 170, 'λx. ((xz)y)(xx)', 22) + arr(600, 163, 637, 163, 'd') + P.ans(652, 170, 'λx. xzy(xx)', 22) +
        P.jt(80, 210, 'the outer pair goes  ·  (xz)y groups to the left on its own  ·  (xx) is an argument, so it keeps its pair')) +
      t(40, 280, '(b)', { s: 16, c: 'd' }) + P.L(80, 280, P.P1B, 22) +
      frag(2, P.cont(80, 335) + P.L(118, 335, '(λx. λy. λz. z(xyz))(λu. u)', 22) + P.jt(520, 335, '(xy)z needs no pair; z(xyz) keeps its pair')) +
      frag(3, P.cont(80, 395) + P.ans(118, 395, '(λxyz. z(xyz))(λu. u)', 22) + P.jt(520, 395, 'merge the λs; the pair around the λ-term stays')) +
      P.banner(4, 'A parenthesis can go only if the conventions would put it back.'))() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
