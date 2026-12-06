/* F20 · Budgets (S6.1)
   A Job runs while its Budget Meter drains; the meter empties and END_JOB slams in; the six overrun responses
   slide in as they are named; RECORD_AND_CONTINUE is singled out; then temporal partitioning. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, meter, stamp, g } = D;
  const R = [['END_JOB', '✂', 'end this Job (escalates if it held a Resource)'], ['RESTART_PARTITION', '↻', 'wipe and restart the Partition'], ['STOP_PARTITION', '■', 'restart, then stay stopped'],
    ['SAFE_STATE', '⛨', 'the whole system to its safe state'], ['RECORD_ONLY', '✎', 'log it (deadline misses only)'], ['RECORD_AND_CONTINUE', '✎', 'log once, let the Job finish (most trusted only)']];

  G.SCENES.F20 = {
    title: 'Budgets',
    defaults: { duration: 38.72, cues: { out: 11.52, list: 16.4, rac: 22.96 } },
    svg: () =>
      g(`<rect id="jfill" x="40" y="90" width="300" height="40" rx="10" fill="${D.P.pc}" fill-opacity=".6"/>` + box(40, 90, 300, 40, 'pc', { fo: 0 }) +
        g(t(56, 116, 'Job', { s: 15, c: '#111318', w: 800 }), { id: 'jlab' }) + g(t(56, 116, 'Job', { s: 15, c: 'pc', w: 800 }), { id: 'jlab0' }), { id: 'job' }) +
      g(meter(270, 102, 1), { id: 'm1' }) + g(meter(270, 102, 0), { id: 'm0' }) +
      g(stamp(190, 190, 'END_JOB', 'r', { s: 18 }), { id: 'stamp' }) +
      R.map(([nm, gl, s], i) => g(box(400, 70 + i * 66, 560, 56, i === 5 ? 'a' : 'k', { fo: 0.1 }) + t(424, 106 + i * 66, gl, { a: 'middle', s: 22, c: 'a' }) +
        t(450, 96 + i * 66, nm, { s: 15, m: 1, w: 700 }) + t(450, 116 + i * 66, s, { s: 13, c: 'p' }), { id: 'r' + i })).join('') +
      g(t(40, 300, 'Every other Partition is cut off\nwhen its time runs out.', { s: 17, w: 700 }), { id: 'e1' }) +
      g(t(40, 360, 'So the analysis of the important code\ndoesn\'t depend on the unimportant code.', { s: 15, c: 'a' }), { id: 'e2' }) +
      g(t(40, 430, 'temporal partitioning', { s: 18, c: 'a', w: 800 }), { id: 'e3' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 38.72;

      // opening: the Job and its full Budget Meter; the Job runs (its block fills left to right) while the meter drains
      A.fadeIn(tl, $('#job rect:nth-of-type(2)'), 0.15, 0.4);
      A.pop(tl, $('#m1'), 0.5, { from: 0.4, d: 0.45 });
      sfx('pop', 0.5, 0.3);
      const t0 = 0.8, tEmpty = at('out', 12, 12.52) - 0.2;
      tl.from($('#jfill'), { scaleX: 0, svgOrigin: '40 0', duration: tEmpty - t0, ease: 'none' }, t0);
      tl.to($('#jlab0'), { opacity: 0, duration: 0.6 }, t0 + 1.0);
      tl.from($('#jlab'), { opacity: 0, duration: 0.6 }, t0 + 1.0);
      A.drain(tl, $('#m1'), t0, tEmpty - t0, 0);
      A.flash(tl, $('#m1'), at('budget', 2.5, 2.96), 1.25);
      A.shake(tl, $('#job'), at('buggy', 3.5, 4.0), 3);
      A.flash(tl, $('#m1'), at('timer', 10.5, 10.72), 1.2);
      // out: the meter flickers, empties and turns red; the stamp slams in
      tl.to($('#m1'), { opacity: 0.35, duration: 0.15, yoyo: true, repeat: 3, ease: 'none' }, cue.out);
      tl.set($('#m1'), { opacity: 0 }, tEmpty);
      A.pop(tl, $('#m0'), tEmpty, { from: 1.4, d: 0.3 });
      sfx('blip', tEmpty, 0.35);
      A.stamp(tl, $('#stamp'), at('applies', 12.8, 13.16), sfx);
      A.bob(tl, $('#stamp'), 14.0, cue.list - 14.2, 2);

      // list: the responses slide in one by one as they are named
      const tc = [cue.list, at('restart', 17, 17.52), at('stop', 18.5, 18.96), at('go', 19.5, 19.84), at('or', 21, 21.28) + 0.2, cue.rac];
      tc.forEach((tt, i) => {
        A.slideIn(tl, $('#r' + i), tt, { x: 40, d: 0.45 });
        sfx('flip', tt, 0.22);
      });

      // rac: the most trusted Partition's response, singled out
      const tRac = at('record', 24, 24.8);
      A.flash(tl, $('#r5'), tRac, 1.04);
      sfx('shimmer', tRac, 0.25);
      tl.to($$('#r0, #r1, #r2, #r3, #r4'), { opacity: 0.55, duration: 0.5 }, tRac + 0.2);
      A.pulse(tl, $('#r5 rect'), tRac + 0.8, dur - tRac - 1.0, { to: 0.5 });

      // everyone else is cut off: temporal partitioning
      A.fadeUp(tl, $('#e1'), at('every', 28, 28.48), { y: 10, d: 0.5 });
      A.shake(tl, $('#stamp'), at('cut', 29.5, 29.84), 4);
      A.fadeUp(tl, $('#e3'), at('temporal', 32, 32.44), { y: 10, d: 0.5 });
      sfx('pop', at('temporal', 32, 32.44), 0.25);
      A.fadeUp(tl, $('#e2'), at('lets', 33.8, 34.12), { y: 10, d: 0.5 });
      A.flash(tl, $('#e3'), at('ignore', 36, 36.16), 1.08);
    },
  };
})(window);
