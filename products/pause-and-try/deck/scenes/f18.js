/* F18 · W: one F is enough (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F18 = {
    title: "W: one F is enough",
    defaults: { duration: 25.6, cues: { a: 4.64, b: 10.4, outer: 14.24, false: 16.8, t: 21.12 } },
    svg: () => (() => {
      const a1 = 'iszero zero  →β  zero F true  →β  (λx. x) true  →β';
      return P.tag(7) + P.strip('true := λxy. x    false := λxy. y    iszero := λz. z(λx. false) true') + P.kit(3) +
        box(80, 124, 160, 36, 'v', { fo: 0.14 }) + P.L(160, 148, 'F := λx. false', 17, { a: 'middle' }) + t(256, 147, 'ignores its input, returns false', { s: 13, c: 'v' }) +
        frag(1, t(40, 215, '(a)', { s: 16, c: 'd' }) + P.L(80, 215, a1, 20) + P.ans(80 + P.W(a1) + 14, 215, 'true', 20)) +
        frag(2, t(40, 285, '(b)', { s: 16, c: 'd' }) + P.L(80, 285, 'iszero n  →β  n F true', 20) + P.jt(600, 285, 'n applies F, n times, to true') +
          P.cont(180, 335) + P.L(216, 335, '(λx. F(F(…(F x)…))) true', 20)) +
        frag(3, P.cont(180, 385) + P.L(216, 385, 'F(F(…(F true)…))', 20, { hl: [[0, 1, 'a', 0.3]] }) + P.jt(600, 385, 'n ≥ 1, so there is an outermost F')) +
        frag(4, P.cont(180, 440) + P.ans(216, 440, 'false', 20) + P.jt(600, 440, 'F throws away whatever it is given')) +
        P.banner(5, 'One F is enough to turn anything into false.');
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
