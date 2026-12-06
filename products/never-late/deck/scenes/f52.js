/* F52 · The run, decoded (S14.2)
   The run's two letter rows print; the legend pins each letter to its Task as it is named (the other
   letters dim); the first letters lift onto a seven-lane Timeline at 0 ms in priority order, then A again
   at 10; the safe-state counters print and light as they are read, ending in RSK-OK; then --flood:
   the lower Partition's restart icons spin one after another while control's line holds green. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, pill, tty, letters, TL, check, g } = D;
  const run = 'AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA';
  const lanes = [['control', 'pa'], ['echo', 'pa'], ['sensor', 'pa'], ['pulse', 'pc'], ['filter', 'pb'], ['log', 'pc'], ['sampler', 'pb']];
  const T = TL({ x: 560, y: 60, w: 400, t0: 0, t1: 12, lanes, lh: 28, tick: 2, lw: 76 });
  // the first letters and where they land: [letter, lane, a, b, index in the run, word, fallback]
  const FIRST = [['A', 0, 0, 1, 0, 'control,', 16.6], ['F', 4, 1, 2.2, 1, 'filter,', 17.32], ['C', 5, 2.2, 3.6, 2, 'log', 17.84], ['G', 6, 3.6, 4.4, 3, 'sampler', 18.24]];
  const LEG = [['A', 'control', 'A', 4.56], ['E', 'echo', 'E', 6.08], ['B', 'sensor', 'B', 7.52], ['D', 'pulse', 'D', 9.04], ['F', 'filter', 'F', 10.48], ['C', 'log', 'C', 11.84], ['G', 'sampler', 'G', 13.28]];
  const HUE = { A: 'pa', E: 'pa', B: 'pa', D: 'pc', F: 'pb', C: 'pc', G: 'pb' };
  const FY = 300; // the flood card's top (the sketch's 260, moved down below the taller Timeline)
  G.SCENES.F52 = {
    title: 'The run, decoded',
    defaults: { duration: 47.6, cues: { zero: 14.96, count: 23.44, flood: 34.96 } },
    svg: () =>
      g(tty(40, 60, 480, 110, [letters(run.slice(0, 30)), letters(run.slice(30))]), { id: 'run' }) +
      LEG.map(([k, nm], i) => g(pill(40 + i * 69, 184, `${k} ${nm}`, D.P[HUE[k]], { s: 10, h: 22, w: 66 }), { cls: 'leg' })).join('') +
      g(T.axis({ s: 12 }), { id: 'axis' }) +
      g(FIRST.map(([l, i, a, b]) => T.job(i, a, b, { l })).join(''), { id: 'first' }) +
      g(T.job(0, 10, 11, { l: 'A' }), { id: 'next' }) +
      g(tty(40, 230, 480, 200, [[['control=20', 'g']], [['blocked_releases=9', 'g']], [['filter=8', 'g']], 'protocol_violations=2', 'pingpong_rejected=1', '…', [['RSK-OK', 'g']]], { title: 'safe state' }), { id: 'safe' }) +
      g(box(560, FY, 400, 170, 'r', { fo: 0.05 }), { id: 'fbox' }) +
      g(t(576, FY + 30, 'cargo xtask qemu --flood', { s: 14, m: 1, w: 700 }), { id: 'fcmd' }) +
      g(t(576, FY + 56, 'every reply invalid', { s: 13, c: 'p' }), { id: 'finv' }) +
      [0, 1, 2, 3, 4].map(i => g(pill(576 + i * 74, FY + 70, '↻', 'r', { s: 14, w: 60, h: 26 }), { cls: 'rst' })).join('') +
      g(t(576, FY + 124, 'control: every deadline met', { s: 15, c: 'g', w: 700 }), { id: 'fctl' }) +
      g(check(830, FY + 126), { id: 'fck' }) +
      g(t(576, FY + 152, 'temporal partitioning, made concrete', { s: 13, c: 'a' }), { id: 'ftag' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 47.6;
      const fx = $('#fx');

      // opening: the run's two letter rows print
      A.fadeIn(tl, $$('#run .ttybg, #run > circle'), 0, 0.3);
      const rr = $$('#run .tr');
      A.typeRow(tl, rr[0], 0.25, { d: 1.0, steps: 30 });
      A.typeRow(tl, rr[1], 1.25, { d: 1.0, steps: 29 });
      sfx('type', 0.25, 0.35);

      // the legend: each pill pops as its letter is named; the other letters dim for a moment
      const spans = $$('#run tspan');
      spans.forEach(s => s.setAttribute('fill-opacity', '1'));
      const legs = $$('.leg');
      LEG.forEach(([k, nm, w, fb], i) => {
        const when = at(w, i ? LEG[i - 1][3] : 4, fb) - 0.1;
        A.pop(tl, legs[i], when, { from: 0.5, d: 0.4 });
        const others = spans.filter(s => s.textContent !== k);
        tl.to(others, { attr: { 'fill-opacity': 0.25 }, duration: 0.2 }, when);
        tl.to(others, { attr: { 'fill-opacity': 1 }, duration: 0.3 }, when + 0.85);
        sfx('pop', when, 0.2);
      });

      // zero: the seven lanes draw; the first letters lift off the first row, in priority order
      const z0 = cue.zero;
      A.fadeIn(tl, $$('#axis text'), z0, 0.4);
      A.draw(tl, $$('#axis line'), z0, { d: 0.5, stagger: 0.02 });
      sfx('whoosh', z0, 0.3);
      const cw = 14 * 0.6, x0 = 54, y0 = 104;
      const jobs = $$('#first .job');
      const flyTo = (l, k, lane, a, b, when, job) => {
        const d = 0.6, tx = (T.X(a) + T.X(b)) / 2, ty = T.by(lane) + T.bh * 0.72;
        A.fly(tl, fx, l, x0 + k * cw + cw / 2, y0, tx, ty, when, { s: 14, c: HUE[l], lift: 60, d });
        A.jobs(tl, job, when + d - 0.25, { d: 0.35 });
        tl.to(spans[k], { attr: { 'fill-opacity': 0.3 }, duration: 0.12, yoyo: true, repeat: 1 }, when);
      };
      let prev = z0 + 0.6;
      FIRST.forEach(([l, lane, a, b, k, w, fb], j) => {
        const when = Math.max(prev, at(w, z0, fb) - 0.45);
        flyTo(l, k, lane, a, b, when, jobs[j]);
        prev = when + 0.4;
      });
      sfx('whoosh', z0 + 1.4, 0.2);
      const tTen = at('again,', z0, 21.92) - 0.3;
      flyTo('A', 4, 0, 10, 11, tTen, $('#next .job'));
      sfx('tick', tTen + 0.5, 0.3);
      A.pulse(tl, $('#first'), tTen + 1.0, cue.count - tTen - 1.1, { to: 0.7 });

      // count: the safe-state counters print, and light as they are read
      const c0 = cue.count, sr = $$('#safe .tr');
      A.fadeIn(tl, $$('#safe .ttybg, #safe > circle, #safe > text'), c0, 0.35);
      A.lines(tl, sr.slice(0, 6), c0 + 0.3, { per: 0.2 });
      sfx('type', c0 + 0.3, 0.3);
      [['twenty', 27.36, 0], ['nine', 28.8, 1], ['eight', 30.44, 2]].forEach(([w, fb, i]) => A.flash(tl, sr[i], at(w, c0, fb) - 0.05, 1.1));
      A.glow(tl, sr.slice(3, 6), at('more,', c0, 31.68) - 0.1, { from: 0.4, repeat: 2 });
      const tOk = at('R-S-K', c0, 33.04) - 0.05;
      A.pop(tl, sr[6], tOk, { from: 0.5, d: 0.4 });
      sfx('ding', tOk + 0.05, 0.35);
      A.pulse(tl, sr[6], tOk + 0.6, dur - tOk - 0.8, { to: 0.55 });

      // flood: the red card; every reply invalid; the restarts spin one after another; control holds green
      const f0 = cue.flood;
      A.fadeUp(tl, $('#fbox'), f0, { y: 16 });
      A.typeRow(tl, $('#fcmd'), f0 + 0.2, { d: 0.7, steps: 24 });
      sfx('blip', f0, 0.3);
      A.fadeUp(tl, $('#finv'), at('invalid.', f0, 37.2) - 0.2, { y: 6 });
      const rst = $$('.rst');
      const tLow = at('lower', f0, 38.4) - 0.1;
      A.pop(tl, rst, tLow, { from: 0.4, d: 0.35 });
      A.fadeUp(tl, $('#fctl'), tLow + 0.3, { y: 6 });
      const tRej = at('rejected', f0, 39.56) - 0.1;
      rst.forEach((r, i) => {
        const x = 576 + i * 74 + 30, y = FY + 70 + 13, glyph = r.querySelector('text');
        A.spin(tl, glyph, tRej + i * 0.42, x, y, { deg: 360, d: 0.6 });
        A.spin(tl, glyph, tRej + 2.3 + i * 0.3, x, y, { deg: 720, d: 0.6 });
        tl.fromTo(r.querySelector('rect'), { attr: { 'fill-opacity': 0.5 } }, { attr: { 'fill-opacity': 0.14 }, duration: 0.5, immediateRender: false }, tRej + i * 0.42);
      });
      sfx('flip', tRej, 0.25);
      sfx('flip', tRej + 2.3, 0.2);
      // control keeps every deadline: the ✓, and control's lane glows
      const tKeep = at('keeps', f0, 43.04);
      A.pass(tl, $('#fck'), tKeep, sfx);
      A.glow(tl, $$('#first .job[data-lane="0"], #next .job'), tKeep + 0.1, { from: 0.4, repeat: 2 });
      A.fadeUp(tl, $('#ftag'), at('temporal', f0, 45.24) - 0.3, { y: 6 });
      A.pulse(tl, $('#fctl'), tKeep + 0.8, dur - tKeep - 1.0, { to: 0.65 });
    },
  };
})(window);
