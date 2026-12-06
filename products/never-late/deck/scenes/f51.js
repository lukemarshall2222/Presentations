/* F51 · The demo (S14.1)
   The summary line builds item by item as the narrator lists it; the seven-Task table fills row by row
   (letters coloured by Partition); the rate-monotonic side note, with pulse below sensor marked; then the
   level responses line, item by item, and the file-path caption. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, g, P } = D;
  // [text, word it lands on, fallback time]
  const SUM = [['3 Partitions', 'three', 2.44], [' · 7 Tasks', 'seven', 4.56], [' · 2 Resources with invariants', 'shared', 5.84], [' · a Signal', 'signal,', 8],
    [' · a timer Task', 'timer-driven', 8.8], [' · an FPU Task', 'floating-point', 10.32], [' · EasyDMA', 'DMA', 11.84], [' · 5 Endpoints', 'five', 13.28], [' · a chain', 'end-to-end', 14.64]];
  const RESP = [['A: RECORD_AND_CONTINUE', 'most', 30.8], [' · B, C: END_JOB', 'others', 34.48], [' · every upward message validated', 'Every', 36.24]];
  const spans = (x, y, segs, o) => `<text x="${x}" y="${y}" font-size="${o.s}" fill="${P[o.c]}" font-weight="500" xml:space="preserve">` +
    segs.map(([s], i) => `<tspan class="sg" data-i="${i}" fill-opacity="1">${D.e(s)}</tspan>`).join('') + '</text>';
  G.SCENES.F51 = {
    title: 'The demo',
    defaults: { duration: 45.44, cues: { tasks: 16.72, rm: 19.68, resp: 30.72 } },
    svg: () =>
      g(spans(40, 60, SUM, { s: 13, c: 'd' }), { id: 'sum' }) +
      g(`<rect x="32" y="188" width="736" height="64" rx="6" fill="${P.a}" fill-opacity=".07" stroke="${P.a}" stroke-width="1.5" stroke-dasharray="5 4"/>`, { id: 'mark' }) +
      g(N.tbl(40, 100, [{ w: 110, m: 1 }, { w: 150 }, { w: 60, a: 'middle' }, { w: 330 }, { w: 70, a: 'middle', m: 1 }], [
        ['Task', 'Partition', 'Prio', 'Release', 'letter'],
        ['pa|control', 'pa|part0 (A)', '7', 'every 10 ms', 'pa|A'], ['pa|echo', 'pa|part0 (A)', '6', 'sporadic · Signal tick · MIT 20 ms', 'pa|E'],
        ['pa|sensor', 'pa|part0 (A)', '5', 'every 20 ms, offset 5 · holds state 5 ms', 'pa|B'], ['pc|pulse', 'pc|part1 (C)', '4', 'sporadic · dual timer · MIT 15 ms', 'pc|D'],
        ['pb|filter', 'pb|part2 (B)', '3', 'every 25 ms · FPU', 'pb|F'], ['pc|log', 'pc|part1 (C)', '2', 'every 40 ms', 'pc|C'], ['pb|sampler', 'pb|part2 (B)', '1', 'every 100 ms · EasyDMA', 'pb|G']], { s: 14, rh: 36 }), { id: 'tbl' }) +
      g(t(800, 130, 'rate-monotonic\n10 · 20 · 25 · 40 · 100 ms\nsporadics by MIT\n(pulse below sensor\non purpose)', { s: 13, c: 'a' }), { id: 'rm' }) +
      g(spans(40, 420, RESP, { s: 14, c: 'p' }), { id: 'resp' }) +
      g(N.path('apps/p1-demo/decl/src/lib.rs: nearly every number was changed after a measurement or an analysis'), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 45.44;

      // opening: the summary line builds as the narrator lists it
      const sg = $$('#sum .sg');
      SUM.forEach(([, w, fb], i) => {
        const when = Math.max(0.1, at(w, i ? SUM[i - 1][2] : 1.5, fb) - 0.1);
        tl.from(sg[i], { attr: { 'fill-opacity': 0 }, duration: 0.35 }, when);
        if (i % 3 === 0) sfx('pop', when, 0.18);
      });
      tl.from($('#sum'), { y: 8, duration: 0.6, ease: 'power2.out' }, at('three', 1.5, 2.44) - 0.1);
      // the line breathes until the table arrives
      A.pulse(tl, $('#sum'), 15.3, cue.tasks - 15.4, { to: 0.7 });

      // tasks: the table, header first, then row by row
      const c0 = cue.tasks, rows = $$('#tbl .trow');
      A.fadeIn(tl, [rows[0], $('#tbl > line')], c0, 0.35);
      A.slideIn(tl, rows.slice(1), c0 + 0.3, { x: -16, d: 0.4, stagger: 0.22 });
      sfx('patter', c0 + 0.3, 0.25);
      // by priority: the Prio column flashes top to bottom
      const prio = rows.slice(1).map(r => r.querySelectorAll('text')[2]);
      A.flash(tl, prio, at('priority.', c0, 18.48), 1.3);

      // rm: the rate-monotonic note; pulse below sensor marked
      const r0 = cue.rm;
      A.fadeUp(tl, $('#rm'), r0, { y: 10 });
      sfx('pop', r0, 0.2);
      const periodic = [1, 3, 5, 6, 7].map(i => rows[i].querySelectorAll('text')[3]);
      A.flash(tl, periodic, at('rate-monotonic,', r0, 20.64) + 0.2, 1.04);
      const sporadic = [2, 4].map(i => rows[i].querySelectorAll('text')[3]);
      A.flash(tl, sporadic, at('sporadic', r0, 22.08), 1.04);
      const tPulse = at('pulse', r0, 27.28) - 0.2;
      tl.from($('#mark rect'), { scaleY: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, tPulse);
      A.glow(tl, rows[4], tPulse + 0.4, { from: 0.35, repeat: 2 });
      A.glow(tl, rows[3], at('sensor,', r0, 28.56), { from: 0.35, repeat: 2 });
      sfx('tick', tPulse, 0.25);
      A.pulse(tl, $('#mark'), tPulse + 1.2, cue.resp - tPulse - 1.3, { to: 0.5 });
      A.bob(tl, $('#rm'), r0 + 0.8, tPulse - r0 - 1, 2);

      // resp: level responses and validation, item by item; then the path caption
      const ps = $$('#resp .sg');
      RESP.forEach(([, w, fb], i) => tl.from(ps[i], { attr: { 'fill-opacity': 0 }, duration: 0.35 }, at(w, cue.resp, fb) - 0.15));
      tl.from($('#resp'), { y: 8, duration: 0.5, ease: 'power2.out' }, cue.resp - 0.1);
      sfx('pop', cue.resp, 0.2);
      A.glow(tl, [rows[1], rows[2], rows[3]], at('most', cue.resp, 30.8) + 0.3, { from: 0.4, repeat: 2 });
      const tPath = at('nearly', cue.resp, 39.52) - 0.1;
      A.fadeUp(tl, $('#path'), tPath, { y: 6 });
      A.pulse(tl, $('#tbl'), tPath + 0.8, dur - tPath - 1.0, { to: 0.75 });
      A.bob(tl, $('#rm'), cue.resp + 1, dur - cue.resp - 1.2, 1.5);
    },
  };
})(window);
