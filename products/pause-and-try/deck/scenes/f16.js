/* F16 · W: one more f (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F16 = {
    title: "W: one more f",
    defaults: { duration: 22.08, cues: { a: 6.56, b: 11.76, t: 17.36 } },
    svg: () => (() => P.tag(6) + P.strip('suc := λmfx. f(mfx)    zero := λfx. x    one := λfx. fx    two := λfx. f(fx)') + P.kit(3) +
      t(40, 160, '(a)', { s: 16, c: 'd' }) + P.L(80, 160, 'suc zero  →β  λfx. f(zero f x)', 20, { mark: { ['suc zero  →β  λfx. f(zero f x)'.indexOf('f(')]: 'a' } }) + P.jt(600, 160, 'suc hands f and x to zero, and adds an f outside') +
      frag(1, P.cont(200, 210) + P.L(236, 210, 'λfx. f((λx. x)x)', 20) + P.jt(600, 210, 'zero f →β λx. x') +
        P.cont(200, 260) + P.ans(236, 260, 'λfx. fx', 20) + t(350, 260, '≡ one', { s: 18, c: 'g', w: 700 }) + P.jt(600, 260, '(λx. x)x →β x')) +
      frag(2, t(40, 330, '(b)', { s: 16, c: 'd' }) + P.L(80, 330, 'suc one  →β  λfx. f(one f x)', 20, { mark: { ['suc one  →β  λfx. f(one f x)'.indexOf('f(')]: 'a' } }) +
        P.cont(200, 380) + P.L(236, 380, 'λfx. f((λx. fx)x)', 20) + P.jt(600, 380, 'one f →β λx. fx') +
        P.cont(200, 430) + P.ans(236, 430, 'λfx. f(fx)', 20) + t(386, 430, '≡ two', { s: 18, c: 'g', w: 700 }) + P.jt(600, 430, '(λx. fx)x →β fx')) +
      P.banner(3, 'suc runs the number, then adds one more f.'))() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
