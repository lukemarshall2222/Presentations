/* F02 · The promise (S0.2)
   The Terminal prints the demo's output row by row; the first four letters lift off onto the seven
   Timeline lanes; the partitions light by hue; then the title card lands. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, tty, letters, TL, g } = D;
  const run = 'AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA';
  const lanes = [['control', 'pa'], ['echo', 'pa'], ['sensor', 'pa'], ['pulse', 'pc'], ['filter', 'pb'], ['log', 'pc'], ['sampler', 'pb']];
  const T = TL({ x: 560, y: 90, w: 410, t0: 0, t1: 12, lanes, lh: 34, tick: 2, lw: 76 });
  // the first four letters and where they land: [letter, lane, a, b]
  const FIRST = [['A', 0, 0, 1], ['F', 4, 1, 2.2], ['C', 5, 2.2, 3.6], ['G', 6, 3.6, 4.4]];
  G.SCENES.F02 = {
    title: 'The promise',
    defaults: { duration: 21.2, cues: { lanes: 3.88, title: 17.6 } },
    svg: () =>
      g(tty(28, 90, 500, 300, [letters(run.slice(0, 30)), letters(run.slice(30)), '', 'RSK-SAFE-STATE', 'control=20', 'sensor=9', 'blocked_releases=9', '…', [['RSK-OK', 'g']]], { title: 'cargo xtask qemu' }), { id: 'tty' }) +
      g(T.axis({ s: 12 }), { id: 'axis' }) +
      g(FIRST.map(([l, i, a, b]) => T.job(i, a, b, { l })).join(''), { id: 'first' }) +
      g(T.job(0, 10, 11, { l: 'A', op: 0.5 }), { id: 'next' }) +
      g(t(765, 362, 'schematic: the first four letters, at 0 ms', { a: 'middle', s: 11, c: 'd' }), { id: 'note' }) +
      g(t(500, 470, 'Never Late', { a: 'middle', s: 50, w: 800 }), { id: 'title' }) +
      g(t(500, 505, 'Rust on a Cortex-M4 that can show it meets every deadline', { a: 'middle', s: 17, c: 'd' }), { id: 'sub' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 21.2;

      // opening: the Terminal pops up and prints its rows (two letter rows typed, then the counters)
      A.fadeIn(tl, $('#tty .ttybg'), 0, 0.35);
      A.fadeIn(tl, $$('#tty > circle, #tty > text'), 0.1, 0.35);
      const rows = $$('#tty .tr');
      A.typeRow(tl, rows[0], 0.35, { d: 0.9, steps: 30 });
      A.typeRow(tl, rows[1], 1.25, { d: 0.9, steps: 29 });
      sfx('type', 0.35, 0.35);
      A.lines(tl, rows.slice(2, 8), 2.2, { per: 0.17 });
      sfx('type', 2.2, 0.25);
      A.pop(tl, rows[8], 3.3, { from: 0.6, d: 0.4 });
      sfx('pop', 3.3, 0.3);

      // the lanes: the Timeline axis draws on at the 'lanes' cue
      A.fadeIn(tl, $$('#axis text'), cue.lanes, 0.4);
      A.draw(tl, $$('#axis line'), cue.lanes, { d: 0.5, stagger: 0.02 });
      sfx('whoosh', cue.lanes, 0.3);

      // the first four letters lift off the first terminal row and land on their lanes, in order
      const cw = 14 * 0.6, x0 = 28 + 14, y0 = 134;
      const t0 = at('letter', cue.lanes, cue.lanes + 0.2) + 0.15;
      FIRST.forEach(([l, i, a, b], k) => {
        const when = t0 + k * 0.42, d = 0.65;
        const tx = (T.X(a) + T.X(b)) / 2, ty = T.by(i) + T.bh * 0.72;
        A.fly(tl, $('#fx'), l, x0 + k * cw + cw / 2, y0, tx, ty, when, { s: 14, c: ['pa', 'pb', 'pc', 'pb'][k], lift: 70, d });
        A.jobs(tl, $$('#first .job')[k], when + d - 0.3, { d: 0.35 });
        // the source letter blinks as it leaves
        tl.fromTo(rows[0], { opacity: 1 }, { opacity: 0.55, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, when);
      });
      sfx('whoosh', t0, 0.25);
      A.fadeUp(tl, $('#note'), t0 + 2.0, { y: 6 });

      // "three walled-off partitions": each partition's lane names flash in turn
      const names = $$('#axis text');
      const byHue = c => names.filter(el => lanes.some(([nm, h]) => h === c && el.textContent === nm));
      const tThree = at('three', cue.lanes, 7.04);
      [['pa', 0], ['pc', 0.45], ['pb', 0.9]].forEach(([c, dt]) => A.flash(tl, byHue(c), tThree + dt, 1.18));
      sfx('pop', tThree, 0.25);

      // "every deadline holds": the next control Job runs at 10 ms
      const tHold = at('holds', cue.lanes, 12.96) - 0.4;
      A.jobs(tl, $('#next .job'), tHold, { d: 0.5 });
      sfx('tick', tHold, 0.3);
      // "the hardware holds every wall": RSK-OK flashes
      A.flash(tl, rows[8], at('wall', cue.lanes, 16.56) - 0.2, 1.15);

      // idle: the first Jobs breathe while the narrator talks
      A.pulse(tl, $('#first'), t0 + 3.2, tHold - t0 - 3.4, { to: 0.7 });
      A.pulse(tl, rows[8], tHold + 0.8, 3.0, { to: 0.6 });

      // the title card
      A.pop(tl, $('#title'), cue.title, { from: 0.85, d: 0.6, ease: 'back.out(1.6)' });
      sfx('shimmer', cue.title, 0.4);
      A.fadeUp(tl, $('#sub'), at('software', cue.title, cue.title + 0.9), { y: 10, d: 0.6 });
      A.pulse(tl, $('#first'), cue.title + 0.8, dur - cue.title - 1.0, { to: 0.7 });
      A.bob(tl, $('#title'), cue.title + 0.7, dur - cue.title - 0.8, 2);
    },
  };
})(window);
