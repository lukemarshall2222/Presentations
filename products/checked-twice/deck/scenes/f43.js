/* F43 · The type checker as a prover (S9.4)
   Six fixtures: each misuse types in as it is named and slams into its red compile error;
   then the rule-abiding twins compile; then the card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, rs, check, ecard, g } = D;
  const F = [['cx.s.lock(|a| cx.s.lock(|b| …))', 'E0499: borrowed twice'], ['let r = cx.s.lock(|v| v);', 'reference escapes its section'], ['cx.undeclared.lock(…)', 'no field `undeclared`'],
    ['role.recv() // state S0', 'no method `recv` on S0'], ['let a = role; let b = role;', 'use of moved value `role`'], ['#[derive(Plain)] struct P(u8, u32);', 'const assert: padding']];
  const XY = i => [40 + (i % 3) * 312, 64 + Math.floor(i / 3) * 132];
  G.SCENES.F43 = {
    title: 'The type checker as a prover',
    defaults: { duration: 31.44, cues: { twin: 20.24, card: 23.6 } },
    svg: () =>
      F.map(([c, e], i) => {
        const [x, y] = XY(i);
        return g(rs(x, y, [c], { s: 11.5, w: 296 }), { id: 'fx' + i }) +
          g(t(x + 4, y + 62, 'error: ' + e, { s: 12.5, m: 1, c: 'r', w: 700 }), { id: 'er' + i }) +
          g(check(x + 280, y + 100, 'g', 20), { id: 'ck' + i }) + g(t(x + 4, y + 100, 'rule-abiding twin compiles', { s: 12, c: 'g' }), { id: 'tw' + i });
      }).join('') +
      g(ecard(140, 350, 720, 'API misuse does not compile.', 'R', { s: 16 }), { id: 'card' }) +
      g(N.path('xtask/fixtures/api-misuse (21 crates) · xtask/tests/fixtures.rs', 140, 430), { id: 'cpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 31.44;

      // six empty fixture cards
      F.forEach((_, i) => A.fadeUp(tl, $('#fx' + i + ' .rsbg'), 0.15 + i * 0.12, { y: 10, d: 0.5 }));
      sfx('whoosh', 0.15, 0.25);
      // each misuse types in as it is named, then slams into its compile error
      const beats = [
        [at('enter', 2.5, 2.96), at('borrow', 4.5, 5.04)],
        [at('let', 6, 6.4), at('section', 7.8, 8.16) + 0.35],
        [at('reach', 8.8, 9.12), at('resource', 9.8, 10.08) + 0.35],
        [at('call', 10.8, 11.12), at('doesn\'t', 12.8, 13.08)],
        [at('use', 14, 14.24), at('twice', 15, 15.28)],
        [at('send', 16, 16.4), at('padding', 17.3, 17.6)],
      ];
      beats.forEach(([tc, te], i) => {
        A.typeRow(tl, $('#fx' + i + ' .rl'), tc, { d: 0.6, steps: 20 });
        sfx('type', tc, 0.2);
        tl.from($('#er' + i), { y: -24, scale: 1.25, opacity: 0, transformOrigin: '0% 50%', duration: 0.25, ease: 'power3.in' }, te);
        A.shake(tl, $('#fx' + i), te + 0.25, 4);
        sfx('blip', te + 0.2, 0.4);
      });
      // none of these compile
      const tNone = at('none', 18.3, 18.64);
      A.glow(tl, $$('[id^="er"]'), tNone, { from: 0.4, d: 0.25, repeat: 2 });
      A.pulse(tl, $$('[id^="er"]'), tNone + 0.9, cue.twin - tNone - 0.9, { to: 0.6 });

      // {twin}: each one's rule-abiding twin compiles
      F.forEach((_, i) => {
        const s = cue.twin + 0.1 + i * 0.28;
        A.fadeIn(tl, $('#tw' + i), s, 0.35);
        A.pop(tl, $('#ck' + i), s + 0.1, { d: 0.4 });
      });
      sfx('ding', cue.twin + 0.2, 0.35); sfx('ding', cue.twin + 1.6, 0.3);

      // {card}
      A.fadeUp(tl, $('#card'), cue.card, { y: 12 });
      sfx('flip', cue.card, 0.3);
      A.pop(tl, $('#card .bdg'), cue.card + 0.5, { d: 0.35 });
      A.fadeIn(tl, $('#cpath'), at('twenty-one', 24.5, 24.96), 0.5);
      A.glow(tl, $$('[id^="er"]'), at('rule-breaker', 26.5, 26.88), { from: 0.4, d: 0.25, repeat: 2 });
      A.glow(tl, $$('[id^="ck"]'), at('twin', 29.5, 30.08), { from: 0.3, d: 0.25, repeat: 2 });
      A.bob(tl, $('#card'), cue.card + 1.2, Math.min(4.2, 29.8 - cue.card - 1.2), 2);
    },
  };
})(window);
