/* F31 · On the rig: injected faults (S6.4)
   The --response Rig Report prints its rows in the spoken order (a zap on each fault kind) while a strip of
   45 event dots fills; part0's counters tick on until the safe state; the finding card slides in, then FIXED. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, g, rreport, note, stamp, spark } = D;
  const ROWS = ['overruns under each Overrun_Response', 'a memory fault', 'an overrun inside a Critical Section', 'a restart · a stop', 'the safe state', 'g|45 events, in the expected order'];
  const rowY = i => 54 + 40 + 14 + i * 14 * 1.55;
  const EV = 45, evX = i => 96 + i * 11, EVY = 276;
  const CNT = [['control', 190, ' Jobs (189–190 expected)'], ['echo', 63, ''], ['sensor', 90, '']];

  G.SCENES.F31 = {
    title: 'On the rig: injected faults',
    defaults: { duration: 36.8, cues: { p0: 17.76, find: 25.52 } },
    svg: () =>
      g(rreport(30, 54, 560, 'cargo xtask hil --response', 'PASS', ROWS, { s: 14, date: '2026-11-29' }), { id: 'rep' }) +
      g([0, 1, 2].map(i => g(spark(380, rowY(i) - 5, 'r', 8), { id: 'z' + i })).join(''), { id: 'zaps' }) +
      g(t(40, EVY + 4, 'events', { s: 12, c: 'd' }) +
        Array.from({ length: EV }, (_, i) => `<circle class="evd" cx="${evX(i)}" cy="${EVY}" r="3.6" fill="${P.s}"/>`).join(''), { id: 'ev' }) +
      g(box(620, 54, 350, 230, 'pa', { fo: 0.06 }) + t(640, 84, 'part0 · injects nothing', { s: 15, c: 'pa', w: 700 }) +
        CNT.map(([nm, v, sfx], i) => t(640, 124 + i * 36, nm, { s: 15, m: 1, c: 'pa' }) + g(t(740, 124 + i * 36, v + sfx, { s: 15, c: 'i', w: 700 }), { id: 'c' + i })).join('') +
        g(t(640, 250, 'until the safe state at 1.9 s', { s: 13, c: 'd' }), { id: 'until' }) +
        `<rect x="640" y="262" width="310" height="6" rx="3" fill="#2a2f39"/>` +
        `<rect id="tbar" x="640" y="262" width="310" height="6" rx="3" fill="${P.pa}"/>` +
        `<line id="safe" x1="950" y1="256" x2="950" y2="274" stroke="${P.s}" stroke-width="2.5"/>`, { id: 'p0' }) +
      g(note(30, 330, 940, 110, 'finding: a stacking fault left pending behind an entry that ended a Job\nwitness builds --stack-probe intake | spin reproduced it: safe state 0.86 ms after an intake\'s stack violation\nthen fixed; the witnesses are not part of the suite', 'r', { s: 14 }), { id: 'find' }) +
      g(stamp(900, 414, 'FIXED', 'g', { s: 16 }), { id: 'fixed' }),

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.8;

      // the report opens: its card, header and ribbon (the ribbon stays all the way through)
      A.fadeIn(tl, $('#rep'), 0.1, 0.45);
      A.slideIn(tl, $('#rep .rib'), 0.6, { x: 24, d: 0.45 });
      A.fadeIn(tl, $('#ev text'), 0.8, 0.4);
      tl.from($$('#ev .evd'), { opacity: 0, duration: 0.3, stagger: 0.012 }, 0.8);
      sfx('whoosh', 0.1, 0.3);

      // the rows print as each kind of fault is named; a zap on the three fault kinds
      const rowT = [at('overrun', 3, 3.92), at('touch', 5, 6.52), at('overrun', 7.5, 8.0), at('restart', 9, 10.24), at('safe', 12, 12.96), at('forty-five', 13, 14.16)];
      const rows = $$('#rep .pr');
      rowT.forEach((tt, i) => {
        A.typeRow(tl, rows[i], tt, { d: 0.45, steps: 16 });
        sfx('type', tt, 0.25);
      });
      [0, 1, 2].forEach(i => {
        tl.from($('#z' + i), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, rowT[i] + 0.35);
        tl.to($('#z' + i), { rotation: 45, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.out' }, rowT[i] + 0.65);
        sfx('zap', rowT[i] + 0.35, 0.3);
      });

      // the 45 events light up in order between the first fault and "forty-five", the fault ones red
      const evs = $$('#ev .evd'), t0 = rowT[0] + 0.2, t1 = rowT[5] + 0.3;
      evs.forEach((d, i) => {
        const tt = t0 + (t1 - t0) * i / (EV - 1);
        const ph = rowT.findIndex((r, k) => k === 5 || rowT[k + 1] > tt);
        tl.to(d, { fill: ph <= 2 ? P.r : P.a, attr: { r: 4.6 }, duration: 0.12 }, tt).to(d, { attr: { r: 3.6 }, duration: 0.25 }, tt + 0.12);
      });
      // "in the expected order": the strip turns green, the stamp slams
      tl.to(evs, { fill: P.g, duration: 0.3, stagger: 0.012 }, at('expected', 15, 16.44) - 0.3);
      A.stamp(tl, $('#rep .stamp'), at('order', 16, 16.8) - 0.15, sfx);

      // {p0}: part0 slides in; its counters tick up while the run plays, to the safe state at 1.9 s
      const p0 = cue.p0;
      A.slideIn(tl, $('#p0'), p0, { x: 30, d: 0.55 });
      sfx('whoosh', p0, 0.25);
      const c0 = p0 + 0.5, c1 = at('jobs', p0, 22.96) + 0.2;
      CNT.forEach(([nm, v, suf], i) => {
        const el = $('#c' + i + ' text'), st = { v: 0 };
        tl.fromTo(st, { v: 0 }, { v, duration: c1 - c0, ease: 'none', onUpdate: () => { el.textContent = Math.round(st.v) + suf; } }, c0);
      });
      tl.from($('#tbar'), { scaleX: 0, svgOrigin: '640 0', duration: c1 - c0, ease: 'none' }, c0);
      sfx('patter', c0, 0.18);
      A.flash(tl, $('#c0'), at('expected', 23, 24.32), 1.08);
      A.pulse(tl, $('#safe'), c1, 1.6, { to: 0.3 });
      A.glow(tl, $('#until'), c1, { from: 0.4, repeat: 2 });
      sfx('chime', c1, 0.25);

      // {find}: the finding card slides in, its lines appear as they are told; FIXED lands on "fixed"
      const fd = cue.find, tsp = $$('#find tspan');
      tl.from($('#find'), { x: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, fd);
      tl.from(tsp[0], { opacity: 0, duration: 0.4 }, fd + 0.2);
      tl.from(tsp[1], { opacity: 0, duration: 0.4 }, at('two', fd, 32.8));
      tl.from(tsp[2], { opacity: 0, duration: 0.4 }, at('and', 35, 35.36));
      sfx('blip', fd + 0.1, 0.3);
      A.stamp(tl, $('#fixed'), at('fixed', 35, 36.24) - 0.2, sfx);
      tl.to($('#find rect'), { stroke: P.g, fill: P.g, duration: 0.4 }, at('fixed', 35, 36.24) + 0.1);

      // idle: the report's green row breathes, part0's box bobs gently while the finding is told
      A.pulse(tl, $('#rep .pr[data-i="5"]'), 17.4, 7.6, { to: 0.6 });
      A.bob(tl, $('#p0'), c1 + 1.8, Math.min(dur - c1 - 2.2, 11.2), 2);
    },
  };
})(window);
