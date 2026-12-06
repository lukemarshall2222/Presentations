/* F41 · The event log, and where the Analyzer fits (S11.7, S11.8)
   The safe-state report prints its two events; the event-kind chips pop; slow with a 2 ms deadline prints four
   misses, then (STOP_PARTITION) one miss and a stop; the verify card slides in; the blocking card slides up. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, tty, g, P } = D;
  const KINDS = [['1', 'panic'], ['2', 'MemManage'], ['6', 'overrun'], ['7', 'deadline miss'], ['9', 'MIT violation'], ['16', 'restart'], ['17', 'stop'], ['19', 'Job ended']];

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

  G.SCENES.F41 = {
    title: 'The event log, and where the Analyzer fits',
    defaults: { duration: 47.2, cues: { kinds: 10.08, miss: 12.56, verify: 24.64, block: 31.92 } },
    svg: () =>
      g(tty(40, 60, 420, 120, ['events=2', '  kind 10  EV_OPERATING_END', '  kind 18  EV_SAFE_STATE'], { title: 'safe state report' }) +
        `<rect id="walk" x="48" y="90" width="404" height="20" rx="4" fill="${P.s}" fill-opacity=".14"/>`, { id: 'rep' }) +
      KINDS.map(([k, nm], i) => g(pill(490 + (i % 4) * 118, 70 + Math.floor(i / 4) * 40, `${k} ${nm}`, 'd', { s: 12, w: 110, h: 28 }), { id: 'k' + i })).join('') +
      g(tty(40, 200, 420, 120, [[['7 7 7 7', 'r'], ['   four misses, one per Release', 'p']], '', [['7 ', 'r'], ['17', 'r'], ['   STOP_PARTITION: tick freezes too', 'p']]], { title: 'slow: deadline 2 ms' }), { id: 'miss' }) +
      g(box(490, 200, 470, 90, 'a', { fo: 0.06 }) + t(506, 228, 'cargo xtask verify → the Analyzer', { s: 15, m: 1, w: 700 }) +
        t(506, 254, 'Task Model + WCET records (or placeholders)', { s: 13, c: 'p' }) + t(506, 276, 'fails the job if any R > D', { s: 13, c: 'r' }), { id: 'ver' }) +
      g(box(40, 350, 920, 110, 'ru', { fo: 0.05 }) + t(56, 380, 'blocking comes from Critical Sections', { s: 16, c: 'ru', w: 700 }) +
        t(56, 408, 'a long section in a low Task shows up as a deadline problem of the high Task', { s: 14, c: 'p' }) +
        t(56, 438, 'demo: sensor\'s 8 ms section put control at exactly its 10 ms deadline → now 5 ms', { s: 14, c: 'a' }), { id: 'blk' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 47.2;

      // the safe-state report: the Terminal opens, the safe state walks the log, two events print
      A.fadeUp(tl, $('#rep'), 0.1, { y: 10, d: 0.5 });
      const walk = $('#walk'), tWalk = at('walk', 2, 3.24) - 0.1;
      tl.fromTo(walk, { opacity: 0, y: 0 }, { opacity: 1, duration: 0.2, immediateRender: true }, tWalk);
      tl.to(walk, { y: 40, duration: 0.9, ease: 'power1.inOut' }, tWalk + 0.2);
      tl.to(walk, { opacity: 0, duration: 0.3 }, tWalk + 1.1);
      const rr = $$('#rep .tr');
      A.typeRow(tl, rr[0], at('two', 5, 5.76) - 0.3, { d: 0.35, steps: 8 });
      A.typeRow(tl, rr[1], at('operating', 6, 6.72) - 0.1, { d: 0.6 });
      A.typeRow(tl, rr[2], at('safe', 8, 8.48) - 0.1, { d: 0.6 });
      sfx('type', at('two', 5, 5.76) - 0.3, 0.3);
      sfx('type', at('operating', 6, 6.72) - 0.1, 0.25);
      sfx('type', at('safe', 8, 8.48) - 0.1, 0.25);
      A.flash(tl, rr[0], at('two', 5, 5.76) + 0.2, 1.1);

      // the kinds you'll meet: chips pop one after another
      KINDS.forEach((_, i) => A.pop(tl, $('#k' + i), cue.kinds + 0.05 + i * 0.12, { from: 0.4, d: 0.4 }));
      sfx('pop', cue.kinds + 0.05, 0.3);
      sfx('pop', cue.kinds + 0.5, 0.22);

      // slow, deadline 2 ms: four misses, one per Release
      A.fadeUp(tl, $('#miss'), cue.miss, { y: 10, d: 0.45 });
      const mt = $$('#miss .tr text');
      const t7 = at('deadline', at('two-millisecond', cue.miss, 13.44) + 0.5, 15.44) - 0.15;
      const tRel = at('releases', t7, 17.12);
      const step = Math.min(0.45, (tRel - t7 - 0.2) / 4);
      reveal(tl, mt[0], [[1, t7, 0.08], [3, t7 + step, 0.08], [5, t7 + 2 * step, 0.08], [7, t7 + 3 * step, 0.08], [38, tRel - 0.1, 0.6]]);
      sfx('blip', t7, 0.35);
      [1, 2, 3].forEach(k => sfx('tick', t7 + k * step, 0.3));
      A.flash(tl, $$('#miss > text')[0], at('two-millisecond', cue.miss, 13.44), 1.12);
      // make misses stop the Partition: the old line dims; one miss, then a stop; tick freezes too
      const tStop = at('stop', cue.miss + 4, 18.96);
      tl.to(mt[0], { opacity: 0.4, duration: 0.4 }, tStop - 0.3);
      reveal(tl, mt[2], [[2, at('one', tStop, 20.72) - 0.1, 0.15], [4, at('stop', tStop + 1, 21.76) - 0.1, 0.2], [mt[2].textContent.length, at("tick's", tStop + 1, 22.56) - 0.2, 0.9]]);
      sfx('blip', at('one', tStop, 20.72), 0.3);
      sfx('stamp', at('stop', tStop + 1, 21.76), 0.35);
      A.shake(tl, $$('#miss .tr')[2], at('freezes', tStop, 23.28), 3);

      // the verify card slides in
      const ver = $('#ver'), vt = ver.querySelectorAll('text');
      tl.from(ver, { x: 40, opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.verify);
      sfx('whoosh', cue.verify, 0.25);
      A.fadeIn(tl, vt[1], at('same', cue.verify, 27.2) - 0.1, 0.4);
      A.fadeUp(tl, vt[2], at('fails', cue.verify, 28.32) - 0.1, { y: 6, d: 0.4 });
      sfx('blip', at('fails', cue.verify, 28.32), 0.3);
      A.flash(tl, vt[2], at('longer', cue.verify, 30.16), 1.08);

      // the blocking card slides up
      const blk = $('#blk'), bt = blk.querySelectorAll('text');
      tl.from(blk, { y: 50, opacity: 0, duration: 0.5, ease: 'back.out(1.4)' }, cue.block);
      sfx('blip', cue.block + 0.1, 0.35);
      A.fadeUp(tl, bt[1], at('long', cue.block, 34.64) - 0.2, { y: 6, d: 0.45 });
      const dl = bt[2].textContent, iSec = dl.indexOf('section') + 7, iArr = dl.indexOf(' →');
      reveal(tl, bt[2], [[iSec, at("sensor's", cue.block, 39.8) - 0.3, 1.0], [iArr, at('exactly', cue.block, 42.64) - 0.4, 1.6], [dl.length, at('five', cue.block, 45.8) - 0.2, 0.5]]);
      sfx('ding', at('five', cue.block, 45.8), 0.3);

      // idle: the chips bob, the miss report breathes, the blocking card breathes at the end
      A.bob(tl, $$('[id^="k"]'), cue.kinds + 1.2, cue.miss - cue.kinds - 1.0 + 2.8, 1.5);
      A.pulse(tl, $$('#miss .tr')[2], at('freezes', tStop, 23.28) + 0.5, cue.verify - at('freezes', tStop, 23.28) + 1.0, { to: 0.6 });
      A.pulse(tl, $('#ver rect'), at('longer', cue.verify, 30.16) + 0.5, cue.block - at('longer', cue.verify, 30.16) + 2.4, { to: 0.5 });
      A.pulse(tl, $('#blk rect'), at('five', cue.block, 45.8) - 8.5, 8.6, { to: 0.5 });
    },
  };
})(window);
