/* F06 · W: go around the clash (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F06 = {
    title: "W: go around the clash",
    defaults: { duration: 32.48, cues: { s1: 8.32, s2: 14.4, s3: 17.36, s4: 21.44, s5: 24.08, t: 26.8 } },
    svg: () => (() => {
      const rows = [['λz. y  =α  λu. y', 'rename the inner binder (it binds nothing)'], ['λx. x(λz. y)  =α  λx. x(λu. y)', 'renaming inside a subterm'],
        ['λx. x(λu. y)  =α  λz. z(λu. y)', 'now x → z is allowed'], ['λz. z(λu. y)  =α  λz. z(λz. y)', 'rename u back to z, inside']];
      return P.tag(2) + P.strip('show  λx. x(λz. y) =α λz. z(λz. y)') + P.kit(1) +
        term(80, 160, 'λx. x(λz. y)', { s: 20 }) + arr(240, 154, 280, 154, 'r') + term(292, 160, 'λz. z(λz. y)', { s: 20 }) + P.no(456, 162) +
        t(486, 160, 'renaming x → z directly is not allowed: z is already a binder inside', { s: 14, c: 'r' }) +
        rows.map(([src, why], i) => { const y = 225 + i * 55; return frag(i + 1, t(48, y, String(i + 1), { s: 14, c: 'd', w: 700 }) + term(70, y, src, { s: 20 }) + P.jt(560, y, why)); }).join('') +
        frag(5, P.ans(70, 450, P.P2, 20) + P.jt(560, 450, 'chain 2, 3 and 4 (transitivity)', 'g')) +
        P.banner(6, 'When a name is in the way, move it, do the rename, and move it back.');
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
      // the direct attempt: the ✗ pops with a blip and the attempt shakes; it dims while the detour builds
      const x = $$('text').find(e => e.textContent === '✗');
      const bad = at('not', 0, 1.6);
      A.pop(tl, x, bad, { d: 0.35 }); sfx('blip', bad, 0.4);
      A.shake(tl, $('.base'), bad + 0.1, 4);
      tl.to($('.base'), { opacity: 0.4, duration: 0.5 }, cue.s1 - 0.2);
    },
  };
})(window);
