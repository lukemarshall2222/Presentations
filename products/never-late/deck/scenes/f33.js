/* F33 · One Partition, one Task (S10.2)
   The real declaration types in; one highlight bar steps through the header, the partition clause, the state
   and the task line on their cues, with a margin note for each; the task's four numbers are underlined as they
   are spoken; then a bare 10 turns red and the unit error slides up. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, rs, g } = D;
  const L = ['rsk::app! {',
    '    target = qemu_mps2_an386, profile = Ravenscar, operating_duration = 100.ms(),',
    '    safe_state = crate::halt, log_capacity = 16;',
    '',
    '    partition main (level = C, crate = tutorial_part, code = 32.KiB(), ram = 32.KiB(),',
    '                    stack = 4.KiB(), fault = RESTART_PARTITION, overrun = END_JOB,',
    '                    deadline_miss = RECORD_ONLY, mit_threshold = 10) {',
    '        peripherals = [];',
    '        state tick.count: u32 = 0;',
    '        task tick (periodic, period = 10.ms(), deadline = 10.ms(), budget = 1.ms(), priority = 1);',
    '    }',
    '}'];
  const X0 = 30, Y0 = 60, FS = 12.5, LH = FS * 1.5, CW = FS * 0.6, W = rs.size(L, FS).w;
  const barY = i => Y0 + 9 + i * LH - 1;
  // the four numbers on the task line: [start char, length]
  const T9 = L[9];
  const p1 = T9.indexOf('10.ms()'), p2 = T9.indexOf('10.ms()', p1 + 1), p3 = T9.indexOf('1.ms()'), p4 = T9.indexOf('= 1)') + 2;
  const NUMS = [[p1, 7], [p2, 7], [p3, 6], [p4, 1]];
  const baseY9 = Y0 + 9 + FS + 9 * LH;
  const under = ([s, n], c) => `<rect x="${D.n1(X0 + 16 + s * CW)}" y="${D.n1(baseY9 + 3)}" width="${D.n1(n * CW)}" height="2.5" rx="1" fill="${D.P[c]}"/>`;

  G.SCENES.F33 = {
    title: 'One Partition, one Task',
    defaults: { duration: 44.96, cues: { part: 8.16, state: 17.52, task: 25.28, unit: 33.28 } },
    svg: () =>
      g(rs(X0, Y0, L, { s: FS, title: 'apps/tutorial/decl/src/lib.rs' }), { id: 'code' }) +
      `<rect id="bar" class="rhl" x="${X0 + 6}" y="${D.n1(barY(1))}" width="${D.n1(W - 12)}" height="${D.n1(LH * 2)}" rx="4" fill="${D.P.a}" fill-opacity=".16"/>` +
      NUMS.map((p, i) => g(under(p, 'a'), { id: 'u' + i })).join('') +
      g(under(NUMS[0], 'r'), { id: 'ured' }) +
      g(t(30, 350, 'runs 100 ms on the QEMU board, then calls crate::halt', { s: 14, c: 'a' }), { id: 'n0' }) +
      g(t(30, 350, 'level C · 32 KiB of code and of RAM · a 4 KiB stack · its three responses', { s: 14, c: 'a' }), { id: 'n1' }) +
      g(t(30, 350, 'per-Task state: only tick touches it, so no lock is needed', { s: 14, c: 'a' }), { id: 'n2' }) +
      g(t(30, 375, 'the four numbers from the theory: period, deadline, Budget, priority', { s: 14, c: 'a' }), { id: 'n3' }) +
      g(box(30, 420, 940, 70, 'r', { fo: 0.1 }) + g(t(46, 448, 'task tick (periodic, period = 10, …', { s: 14, m: 1, c: 'r' }), { id: 'eline' }) +
        t(46, 474, 'error: a unit takes no arguments: write `10.ms()`', { s: 14, m: 1, c: 'r', w: 700 }), { id: 'err' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 44.96;

      // the declaration types in, a line at a time
      A.fadeIn(tl, $$('#code .rsbg, #code > text'), 0.05, 0.4);
      A.lines(tl, $$('#code .rl'), 0.2, { per: 0.17 });
      sfx('type', 0.2, 0.3);

      // the highlight bar steps through the clauses; each clause gets its note
      const bar = $('#bar');
      const tHd = at('header', 2.5, 2.88);
      A.fadeIn(tl, bar, tHd - 0.1, 0.35);
      A.fadeUp(tl, $('#n0'), tHd, { y: 8, d: 0.5 });
      A.flash(tl, $('#n0'), at('halt', 6.8, 7.2), 1.04);
      const step = (ti, i, k) => tl.to(bar, { attr: { y: barY(i), height: LH * k }, duration: 0.45, ease: 'power2.inOut' }, ti);
      step(cue.part, 4, 3);
      A.fadeOut(tl, $('#n0'), cue.part - 0.05, 0.3);
      A.fadeUp(tl, $('#n1'), cue.part + 0.25, { y: 8, d: 0.5 });
      step(cue.state, 8, 1);
      A.fadeOut(tl, $('#n1'), cue.state - 0.05, 0.3);
      A.fadeUp(tl, $('#n2'), cue.state + 0.25, { y: 8, d: 0.5 });
      A.flash(tl, $('#n2'), at('lock', 24, 24.48), 1.04);
      step(cue.task, 9, 1);
      A.fadeOut(tl, $('#n2'), cue.task - 0.05, 0.3);
      sfx('tick', cue.part, 0.2); sfx('tick', cue.state, 0.2); sfx('tick', cue.task, 0.2);
      // the bar breathes while each clause is talked through
      A.pulse(tl, bar, tHd + 0.6, cue.task + 0.6 - tHd - 0.6, { to: 0.55 });

      // the task's four numbers, underlined as they are spoken; then the caption
      const tn = [at('ten', 26.5, 27.12), at('ten-millisecond', 28, 28.48), at('one-millisecond', 30, 30.24), at('lowest', 31.5, 31.76)];
      tn.forEach((ti, i) => tl.from($('#u' + i), { scaleX: 0, svgOrigin: `${X0 + 16 + NUMS[i][0] * CW} 0`, duration: 0.35, ease: 'power2.out' }, ti));
      A.fadeUp(tl, $('#n3'), at('priority', 32, 32.16), { y: 8, d: 0.5 });

      // a bare 10: the period's underline turns red, the error slides up
      tl.from($('#ured'), { opacity: 0, duration: 0.3 }, cue.unit);
      A.shake(tl, $('#ured'), cue.unit + 0.3, 3);
      tl.to(bar, { attr: { fill: D.P.r }, duration: 0.3 }, cue.unit);
      tl.from($('#err'), { y: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, at('error', 34, 34.64) - 0.2);
      sfx('blip', at('error', 34, 34.64), 0.45);
      A.flash(tl, $('#eline'), at('bare', 36, 36.64), 1.05);
      A.flash(tl, $('#eline'), at('ticks', 39, 39.44), 1.05);
      // idle to the end: the red mark and the bar breathe
      A.pulse(tl, $$('#ured, #bar'), cue.unit + 1, dur - cue.unit - 1.3, { to: 0.45 });
    },
  };
})(window);
