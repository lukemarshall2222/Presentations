/* F36 · Read the summary, run it, and pause and try (S10.6, S10.7)
   summary.txt types in row by row; the hand check builds term by term; the Terminal prints ten T's one by one;
   the 4 s pause; the reveal 0, 7, 14, …, 98 → fifteen; then the follow-ups and the PR-27 error card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, panel, tty, g } = D;

  // reveal a <text> left to right in stages: pts = [[chars shown, time, dur?], …]
  function reveal(tl, el, pts) {
    const n = el.textContent.length;
    let W = 0;
    try { W = el.getComputedTextLength(); } catch (e) { W = 0; }
    const frac = k => (k >= n ? 1 : W > 0 ? el.getSubStringLength(0, k) / W : k / n);
    const ins = k => `inset(-30% ${(100 - frac(k) * 100 - (k >= n ? 3 : 0)).toFixed(2)}% -30% -3%)`;
    pts.forEach(([k, at, d], i) => i
      ? tl.to(el, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at)
      : tl.fromTo(el, { clipPath: ins(0) }, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at));
  }

  G.SCENES.F36 = {
    title: 'Read the summary, run it, and pause and try',
    defaults: { duration: 42.844, cues: { run: 12.4, pause: 17.408, rev: 26.044, more: 32.444 } },
    svg: () =>
      g(`<rect x="46" y="173.5" width="428" height="19" rx="3" fill="#ffbf5e" fill-opacity=".16"/>`, { id: 'rowhl' }) +
      g(panel(40, 70, 440, ['Partition main (crate tutorial_part, level C)', '  code 32768 bytes at 0x00030000', '  ram  32768 bytes at 0x20008000; stack 4096', 'Task main.tick, Priority 1, vector 36', '  period 250000 ticks · Budget 25000 cycles'], { title: 'gen/summary.txt', s: 12.5 }), { id: 'sum' }) +
      g(t(40, 250, '10 ms × 25 MHz = 250,000 ✓', { s: 15, c: 'a', m: 1 }), { id: 'eq' }) +
      g(tty(500, 100, 400, 130, [[['TTTTTTTTTT', 'pa']], 'RSK-SAFE-STATE', [['exit 0', 'g']]], { title: 'cargo xtask qemu --bin tutorial' }) +
        `<rect id="cursor" x="514" y="193" width="8" height="14" fill="#8a93a6"/>`, { id: 'term' }) +
      N.pause(2, 'Period 7 ms instead of 10. How many T\'s now?') +
      g(t(520, 260, '0, 7, 14, … , 98', { s: 18, m: 1 }), { id: 'seq' }) +
      g(t(520, 300, 'fifteen', { s: 30, c: 'g', w: 800 }), { id: 'fifteen' }) +
      g(t(40, 340, 'duration 95 ms, period 10 ms → ten again', { s: 14, c: 'p' }), { id: 'dur' }) +
      g(box(40, 370, 920, 44, 'r', { fo: 0.1 }) +
        t(56, 398, 'task tick requires `budget = ...` (PR-27: the required attributes are declared up front)', { s: 13, m: 1, c: 'r' }), { id: 'err' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 42.844;

      // summary.txt: the panel opens, its rows type in one after another
      const sum = $('#sum');
      tl.from(sum.querySelector('rect'), { opacity: 0, scaleY: 0.2, svgOrigin: '260 70', duration: 0.5, ease: 'power2.out' }, 0.1);
      A.fadeIn(tl, sum.querySelector(':scope > text'), 0.3, 0.3);
      const rows = $$('#sum .pr');
      rows.forEach((r, k) => A.typeRow(tl, r, 0.6 + k * 0.45, { d: 0.4, steps: 16 }));
      sfx('type', 0.6, 0.3);
      sfx('type', 1.5, 0.25);
      // "everything you wrote in milliseconds has become an integer": the period row lights
      const tTen = at('ten', 6, 6.32);
      A.fadeIn(tl, $('#rowhl'), at('integer', 4, 5.28), 0.4);
      A.flash(tl, rows[4], at('two', 7, 7.6), 1.04);

      // the hand check, term by term: 10 ms · × 25 MHz · = 250,000 · ✓
      const eq = $('#eq text');
      reveal(tl, eq, [[5, tTen, 0.35], [14, at('two', tTen, 7.6), 0.4], [24, at('thousand', tTen, 8.72), 0.4], [26, at('megahertz', tTen, 10.56), 0.25]]);
      sfx('ding', at('megahertz', tTen, 10.56) + 0.1, 0.35);
      tl.to('#rowhl rect', { opacity: 0.35, duration: 0.5 }, cue.run - 0.3);

      // run it: the Terminal opens, ten T's print one by one, the safe-state marker, exit 0
      const term = $('#term');
      A.fadeUp(tl, term, cue.run, { y: 12, d: 0.45 });
      const tr = $$('#term .tr');
      const tT = at('ten', cue.run, 13.6) - 0.5;
      tl.from(tr[0].querySelector('text'), { clipPath: 'inset(-30% 100% -30% 0)', duration: 1.3, ease: 'steps(10)' }, tT);
      [0, 0.45, 0.9].forEach(d => sfx('type', tT + d, 0.3));
      A.typeRow(tl, tr[1], at('safe-state', cue.run, 14.64) - 0.1, { d: 0.5, steps: 14 });
      sfx('type', at('safe-state', cue.run, 14.64), 0.25);
      A.pop(tl, tr[2], at('clean', cue.run, 16.08), { from: 0.6, d: 0.35 });
      sfx('ding', at('clean', cue.run, 16.08) + 0.05, 0.3);
      const cur = $('#cursor');
      tl.from(cur, { opacity: 0, duration: 0.1 }, at('exit', cue.run, 16.4) + 0.2);
      tl.to(cur, { opacity: 0, duration: 0.45, ease: 'steps(1)', yoyo: true, repeat: 23 }, at('exit', cue.run, 16.4) + 0.5);

      // pause and try: the ring and the spoken cue; only the cursor blinks through the gap
      A.pauseBeat(tl, ctx, cue.pause);

      // the reveal: releases at 0, 7, 14, …, 98 term by term; then fifteen
      const seq = $('#seq text');
      reveal(tl, seq, [[2, at('zero', cue.rev, 26.92), 0.25], [5, at('seven', cue.rev, 27.64), 0.25], [9, at('fourteen', cue.rev, 28.32), 0.25],
        [13, at('all', cue.rev, 29.16), 0.5], [16, at('ninety-eight', cue.rev, 29.8), 0.3]]);
      sfx('tick', at('zero', cue.rev, 26.92), 0.25);
      sfx('tick', at('ninety-eight', cue.rev, 29.8), 0.25);
      A.flash(tl, rows[4], cue.rev, 1.04);
      const tF = at('fifteen', cue.rev, 31.2);
      A.pop(tl, $('#fifteen'), tF - 0.05, { from: 0.4, d: 0.5 });
      sfx('ding', tF, 0.45);

      // follow-ups: a shorter run is ten again; delete the budget and the error card slides up
      A.fadeUp(tl, $('#dur'), cue.more + 0.1, { y: 8, d: 0.5 });
      const tErr = at('error', cue.more, 39.08) - 0.2;
      tl.from('#err', { y: 40, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, tErr);
      sfx('blip', tErr + 0.1, 0.45);
      A.shake(tl, $('#err'), tErr + 0.5, 3);

      // idle
      A.pulse(tl, $('#fifteen'), tF + 0.8, Math.min(6.5, dur - tF - 1.2), { to: 0.7 });
      A.pulse(tl, $('#err rect'), tErr + 1.0, dur - tErr - 1.3, { to: 0.5 });
    },
  };
})(window);
