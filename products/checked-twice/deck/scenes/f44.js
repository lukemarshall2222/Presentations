/* F44 · The Generator's arithmetic (S10.1)
   One declaration types in; on {out} it is fed to the Generator and the six numeric products fan out
   as pills, each on its spoken word; then the card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, pill, arr, rs, ecard, g } = D;
  const OUT = ['priority bytes', 'Ceilings', 'region sizes', 'time scaling', 'timer-slot plan', 'lock-stack capacity'];
  G.SCENES.F44 = {
    title: 'The Generator\'s arithmetic',
    defaults: { duration: 24.08, cues: { out: 2.64, card: 14.08 } },
    svg: () =>
      g(rs(40, 80, ['rsk::app! {', '    task control (periodic, period = 10.ms(),', '        deadline = 10.ms(), budget = 750.us(),', '        priority = 7, resources = [state]);', '    …', '}'], { s: 13, bc: 'l' }), { id: 'decl' }) +
      g(arr(420, 150, 470, 150, 'l'), { id: 'feed' }) +
      g(box(474, 118, 140, 64, 'l', { l: 'Generator', ls: 16 }), { id: 'gen' }) +
      OUT.map((s, i) => g(arr(616, 150, 680, 72 + i * 32, 'l', { sw: 1.5, h: 6 }), { id: 'oa' + i }) +
        g(pill(684, 60 + i * 32, s, 'l', { s: 12.5, h: 24, w: 170 }), { id: 'op' + i })).join('') +
      g(ecard(100, 300, 800, 'Priority bytes, Ceilings, region sizes, time scaling (rounded in the safe direction), the timer-slot plan\nand the lock-stack capacity are computed as stated, with no truncation.', 'VL', { s: 14 }), { id: 'card' }) +
      g(N.path('rsk-gen · 327 verified · Tools/Gen*.lean', 100, 396), { id: 'cpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 24.08;

      // one declaration types in
      A.fadeIn(tl, $('#decl .rsbg'), 0.05, 0.4);
      A.lines(tl, $$('#decl .rl'), 0.25, { per: 0.32 });
      sfx('type', 0.25, 0.3);
      A.glow(tl, $('#decl .rsbg'), at('declaration', 1.2, 1.52) + 0.5, { from: 0.5, d: 0.2, repeat: 2 });

      // {out}: the declaration is fed to the Generator …
      A.arrow(tl, $('#feed g'), cue.out, 0.35);
      A.pop(tl, $('#gen'), at('generator', 2.7, 2.88), { from: 0.5, d: 0.5 });
      sfx('whoosh', cue.out, 0.3);
      tl.to($$('#decl .rl'), { opacity: 0.55, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.06 }, cue.out + 0.1);
      A.glow(tl, $('#gen'), at('turns', 3.3, 3.52), { from: 0.5, d: 0.25, repeat: 2 });
      // … and the numbers fan out, each on its word
      const words = [['priority', 5, 5.12], ['ceilings', 6, 6.32], ['region', 7, 7.24], ['conversion', 8.3, 8.48], ['timer-slot', 10.5, 10.8], ['lock', 12, 12.24]];
      words.forEach(([w, a, fb], i) => {
        const s = at(w, a, fb), y = 72 + i * 32;
        A.flash(tl, $('#gen'), s - 0.15, 1.05);
        A.arrow(tl, $('#oa' + i + ' g'), s - 0.1, 0.25);
        tl.from($('#op' + i), { x: -60, y: 150 - y, scale: 0.3, opacity: 0, transformOrigin: '0% 50%', duration: 0.45, ease: 'back.out(1.6)' }, s);
        sfx('pop', s + 0.1, 0.25);
      });

      // {card}: proved; rounded in the safe direction, no truncation
      A.fadeUp(tl, $('#card'), cue.card, { y: 12 });
      sfx('flip', cue.card, 0.3);
      A.flash(tl, $('#op3'), at('rounded', 15.8, 16.16), 1.1);
      A.glow(tl, $('#card .ec > text'), at('truncation', 17.8, 18.16), { from: 0.5, d: 0.25, repeat: 2 });
      A.fadeIn(tl, $('#cpath'), at('three', 19.5, 20), 0.5);
      const b = $$('#card .bdg');
      A.pop(tl, b[0], at('verus', 21.5, 21.84), { d: 0.35 });
      A.pop(tl, b[1], at('lean', 23, 23.36), { d: 0.35 });
      sfx('ding', at('verus', 21.5, 21.84), 0.3);
      // idle: the Generator breathes, the pills settle
      A.pulse(tl, $('#gen'), 13.0, dur - 13.2, { to: 0.7 });
    },
  };
})(window);
