/* F57 · When something goes wrong (S15.2)
   Twelve red trouble cards: ghost outlines for all twelve, then each row of three lights on its cue; each card's
   symptom arrives as it is named and its green fix fades in after it. The grid breathes at the end for a pause. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, g } = D;
  const C = [['[PR-xx] at a declaration line', 'read the rule in docs/profile.md'], ['requires priority = …', 'a required attribute is missing'], ['write `10.ms()`', 'add the unit'],
    ['generated files are stale', 'cargo xtask gen; commit gen/'], ['E0499 on a nested lock', 'read the value out first'], ['the lint rejects a static', 'declare state or a resource'],
    ['QEMU exits 2, no report', 'semihosting off: use cargo xtask qemu'], ['kind 2 at mmio::write', 'add the peripheral, or check the offset'], ['binds exactly one Application', 'one app-* feature per binary'],
    ['Creusot fails on + or /', 'saturating_add; divide by a contracted value'], ['Analyzer FAIL for a short Task', 'read the B term and its section'], ['board count < QEMU count', 'Budget overruns: compare with WCET']];
  const X = i => (i % 3) * 310, Y = i => Math.floor(i / 3) * 112;

  G.SCENES.F57 = {
    title: 'When something goes wrong',
    defaults: { duration: 52.16, cues: { gen: 12.8, run: 25.44, proof: 34.32 } },
    svg: () => C.map(([a, b], i) => g(
      g(box(40 + X(i), 60 + Y(i), 296, 98, 'r', { fo: 0.05 }), { cls: 'bx' }) +
      g(t(56 + X(i), 92 + Y(i), a, { s: 13.5, m: 1, c: 'r', w: 700 }), { cls: 'sy' }) +
      g(t(56 + X(i), 122 + Y(i), '→ ' + b, { s: b.length > 40 ? 12 : 13, c: 'g' }), { cls: 'fx' }), { cls: 'card' })).join(''),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 52.16;
      const bx = $$('.bx'), sy = $$('.sy'), fx = $$('.fx');

      // opening: twelve ghost outlines on "twelve"
      const tw = at('twelve', 0, 0.8);
      tl.fromTo(bx, { opacity: 0, scale: 0.9, transformOrigin: '50% 50%' }, { opacity: 0.22, scale: 1, duration: 0.4, ease: 'power2.out', stagger: 0.05 }, Math.max(0.1, tw - 0.3));
      sfx('whoosh', tw - 0.3, 0.25);

      // each row of three lights on its cue; each symptom lands as it is named; its fix fades in after it
      const rowAt = [at('each', 2, 3.44), cue.gen - 0.15, cue.run - 0.15, cue.proof - 0.15];
      rowAt.forEach((tt, r) => {
        tl.to(bx.slice(r * 3, r * 3 + 3), { opacity: 1, duration: 0.35, stagger: 0.08, ease: 'power1.out' }, tt);
        sfx('flip', tt, 0.3);
      });
      const T = [
        [at('rule', 6, 6.56), at('rationale', 7, 8.08)], [at('missing', 9, 9.44), at('attribute', 9.5, 9.68) + 0.35], [at('unit', 10, 10.48), at('edit', 11, 11.52)],
        [at('stale', 12, 12.8), at('regenerate', 14, 14.72)], [at('borrow', 15, 16.2), at('read', 18, 18.56)], [at('lint', 20, 20.96), at('declare', 22, 22.76)],
        [at('qemu', 25, 25.6), at('run', 27, 28)], [at('memory', 30, 30.72), at('peripheral', 31, 32.4)], [33.3, 33.75],
        [at('proof', 34, 34.52), at('saturating', 36, 37.2)], [at('analyzer', 38, 39.2), at('blocking', 41, 42.28)], [at('board', 43, 43.84), at('compare', 46, 46.8)]];
      T.forEach(([s, f], i) => {
        const st = Math.max(s - 0.15, rowAt[Math.floor(i / 3)] + 0.1);
        tl.from(sy[i], { opacity: 0, x: -10, duration: 0.35, ease: 'power2.out' }, st);
        tl.from(fx[i], { opacity: 0, x: -8, duration: 0.45, ease: 'power2.out' }, f - 0.1);
        if (i % 3 !== 1) sfx('tick', f - 0.1, 0.18);
        // the card in play breathes until the next symptom arrives
        const next = i < 11 ? Math.max(T[i + 1][0] - 0.15, rowAt[Math.floor((i + 1) / 3)] + 0.1) : at('pause', 49, 49.92);
        const len = next - f - 0.6;
        if (len >= 1.6) A.pulse(tl, bx[i].querySelector('rect'), f + 0.4, len, { to: 0.5 });
      });

      // the grid holds for a pause: every card breathes together
      const pz = at('pause', 49, 49.92);
      A.flash(tl, $$('.card'), pz - 0.1, 1.02);
      tl.to(bx.map(b => b.querySelector('rect')), { attr: { 'fill-opacity': 0.12 }, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, pz + 0.4);
      tl.to($$('.card'), { y: -1.5, duration: Math.min(0.8, (dur - pz - 0.5) / 2), yoyo: true, repeat: 1, ease: 'sine.inOut' }, pz + 0.3);
    },
  };
})(window);
