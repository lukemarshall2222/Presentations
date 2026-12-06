/* F58 · On the rig: a heart simulator (S12.3)
   The Target and a heart-simulator board, the logic analyzer between: the pace and sense lines draw and
   pulses travel along them. The record binders fill one by one as they are named, each stamped PASS, under
   the red ribbon with the dates; then the timings measured on those runs, and the E2 note. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, line, stamp, devboard, analyzer, rreport, g } = D;
  const REC = [['E1 single-Chamber', 37], ['inhibition window', 24], ['hour: VVI · DDD', 3], ['E2 dual-Chamber', 16], ['programmer link', '2–4 each'], ['E3 injected faults', 16], ['E4 rate-adaptive', 29], ['E5 magnet · battery', 12]];
  const bx = i => 430 + (i % 4) * 134, byy = i => 64 + Math.floor(i / 4) * 116;
  const L1 = [190, 105, 240, 150], L2 = [190, 235, 240, 175];
  G.SCENES.F58 = {
    title: 'On the rig: a heart simulator',
    defaults: { duration: 41.36, cues: { rec: 8.48, meas: 33.2 } },
    svg: () =>
      g(devboard(40, 70, 'Target · PACEMAKER', { w: 150, h: 70 }), { id: 'tgt' }) +
      g(devboard(40, 200, 'heart simulator', { w: 150, h: 70 }), { id: 'hs' }) +
      g(analyzer(240, 130, { w: 140, h: 64, live: [0, 1, 2] }), { id: 'an' }) +
      g(line(...L1, 'cr'), { id: 'l1' }) + g(line(...L2, 'a'), { id: 'l2' }) +
      g(t(240, 222, 'pace · sense lines', { s: 12, c: 'd' }), { id: 'llab' }) +
      g(`<circle cx="${L1[0]}" cy="${L1[1]}" r="4" fill="${P.cr}" opacity="0"/>`, { id: 'p1' }) +
      g(`<circle cx="${L2[0]}" cy="${L2[1]}" r="4" fill="${P.a}" opacity="0"/>`, { id: 'p2' }) +
      REC.map(([nm, k], i) => {
        const x = bx(i), y = byy(i);
        return g(box(x, y, 124, 96, 'cr', { fo: 0.06, rx: 4 }) + t(x + 10, y + 24, nm, { s: 11.5, c: 'p', w: 700 }) + t(x + 10, y + 46, k + (typeof k === 'number' ? ' runs' : ''), { s: 12, c: 'd' }), { id: 'b' + i, cls: 'binder' }) +
          g(stamp(x + 62, y + 74, 'PASS', 'g', { s: 11, r: -5 }), { id: 's' + i, cls: 'bstamp' });
      }).join('') +
      g(D.ribbon(966, 318, '2026-11-22 to 11-29; the step changed 12-04 (B52)'), { id: 'rib' }) +
      g(rreport(40, 340, 920, 'measured on those runs', null, ['release lag ≤ 108.0 µs · sense edge to the Kernel\'s timestamp ≤ 64.4 µs · hold ≤ 81.4 µs', 'longest responses: pace 0.363 ms · sense_v 0.521 ms · sense_a 0.482 ms · control 1.080 ms'], { s: 13.5, h: 112 }), { id: 'rep' }) +
      g(t(40, 478, 'E2: 613 Paces judged against the instant each was due', { s: 13, c: 'd' }), { id: 'e2' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 41.36;

      // the bench: the Target, a second board that plays the heart, the analyzer
      A.pop(tl, $('#tgt'), 0.1, { from: 0.6, d: 0.45 });
      sfx('whoosh', 0.1, 0.25);
      const tHs = at('second', 0.9, 1.12);
      A.pop(tl, $('#hs'), tHs, { from: 0.6, d: 0.45 });
      tl.to($('#hs > text'), { fill: P.a, duration: 0.3, yoyo: true, repeat: 1 }, at('heart,', 2, 2.24));
      A.pop(tl, $('#an'), at('judge', 3.1, 3.28), { from: 0.6, d: 0.45 });
      // the pace and sense lines draw, then pulses travel along them into the analyzer
      const tLn = at('pace', 5.4, 5.6);
      A.draw(tl, $('#l1 line'), tLn, { d: 0.4 });
      A.draw(tl, $('#l2 line'), at('sense', 6, 6.16), { d: 0.4 });
      A.fadeIn(tl, $('#llab'), at('lines', 6.3, 6.48), 0.4);
      const live = $$('#an circle').slice(0, 3);
      const pulse = (el, L, from, every, phase) => {
        for (let s = from + phase; s + 0.5 < dur - 0.1; s += every) {
          tl.fromTo(el, { x: 0, y: 0, opacity: 1 }, { x: L[2] - L[0], y: L[3] - L[1], duration: 0.45, ease: 'none', immediateRender: false }, s);
          tl.set(el, { opacity: 0 }, s + 0.45);
        }
      };
      pulse($('#p1 circle'), L1, tLn + 0.5, 1.1, 0);
      pulse($('#p2 circle'), L2, tLn + 0.5, 1.1, 0.55);
      A.flash(tl, $('#an'), at('analyzer.', 7, 7.12), 1.05);
      A.pulse(tl, live, at('analyzer.', 7, 7.12), dur - 7.4, { to: 0.3 });

      // {rec}: the records fill in, one binder per run family as it is named
      const tB = [cue.rec, at('inhibition', 11.4, 11.52), at('hour-long', 12.8, 12.92), at('dual-chamber', 15, 15.12),
        at('programmer', 20.8, 20.96), at('injected', 22, 22.08), at('rate', 23.4, 23.48), at('magnet', 24.7, 24.8)];
      $$('.binder').forEach((b, i) => {
        tl.from(b, { y: -14, opacity: 0, duration: 0.4, ease: 'power2.out' }, tB[i]);
        if (i % 2 === 0) sfx('flip', tB[i], 0.2);
      });
      A.flash(tl, $('#b3'), at('thirteen', 17.1, 17.24), 1.06);
      A.flash(tl, $('#b2'), at('modes,', 14, 14.16), 1.05);
      // every run passed: each binder stamped PASS in turn
      const tPass = at('passed,', 27.7, 27.84) - 0.6;
      $$('.bstamp').forEach((s, i) => tl.from(s, { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power3.in' }, tPass + i * 0.13));
      sfx('stamp', tPass + 0.3, 0.45);
      sfx('stamp', tPass + 0.3 + 4 * 0.13, 0.35);
      // before the pacing step's last change, not repeated since: the ribbon
      const tRib = at('before', 28.6, 28.72);
      A.slideIn(tl, $('#rib'), tRib, { x: 40 });
      sfx('whoosh', tRib, 0.2);
      A.flash(tl, $('#rib'), at('repeated', 31.5, 31.68), 1.06);

      // {meas}: the timings measured on those runs
      tl.from($('#rep .ttybg'), { scaleY: 0, svgOrigin: '500 340', opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.meas);
      A.fadeIn(tl, $$('#rep > circle'), cue.meas + 0.2, 0.3);
      tl.from($('#rep > text'), { clipPath: 'inset(0 100% 0 0)', duration: 0.5, ease: 'steps(20)' }, cue.meas + 0.3);
      sfx('type', cue.meas + 0.3, 0.25);
      const rows = $$('#rep .pr');
      A.typeRow(tl, rows[0], at('release', 35, 35.12), { d: 0.9, steps: 30 });
      sfx('type', at('release', 35, 35.12), 0.2);
      A.typeRow(tl, rows[1], at('longest', 38.4, 38.48) - 0.2, { d: 0.9, steps: 30 });
      sfx('type', at('longest', 38.4, 38.48) - 0.2, 0.2);
      A.slideIn(tl, $('#rep .rib'), cue.meas + 0.8, { x: 24 });
      A.fadeUp(tl, $('#e2'), at('little', 39.6, 39.76), { y: 6 });

      // idle: the stamps breathe
      A.bob(tl, $$('.bstamp'), tPass + 1.6, dur - tPass - 1.8, 1.5);
    },
  };
})(window);
