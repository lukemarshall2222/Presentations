/* F25 · Budgets and deadlines (S5.4)
   The Timeline plays: L runs and its Budget Meter drains; H preempts and L's meter freezes (a pause mark blinks);
   on {over} L resumes, the meter drains to zero and turns red, and one OVERRUN stamp lands, once.
   On {cards} two Evidence Cards; the padlock of the trusted cycle-counter read drops in on its words. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, stamp, ecard, g, P } = D;
  const T = D.TL({ x: 40, y: 64, w: 600, t0: 0, t1: 12, lanes: [['H', 'pa'], ['L', 'pc']], lh: 46, tick: 2, lw: 40 });

  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };
  const pauseMark = (x, y, c) => `<rect x="${x}" y="${y}" width="4" height="16" rx="1" fill="${P[c]}"/><rect x="${x + 8}" y="${y}" width="4" height="16" rx="1" fill="${P[c]}"/>`;

  G.SCENES.F25 = {
    title: 'Budgets and deadlines',
    defaults: { duration: 25.52, cues: { over: 8.32, cards: 14.96 } },
    svg: () =>
      g(T.axis(), { id: 'axis' }) +
      g(T.rel(1, 0), { id: 'relL' }) + g(T.job(1, 0, 4), { id: 'jobL' }) +
      g(T.rel(0, 4), { id: 'relH' }) + g(T.job(0, 4, 7), { id: 'jobH' }) +
      g(D.meter(700, 80, 1, { w: 60, h: 22, l: 'L running: drains' }), { id: 'm1' }) +
      g(D.meter(700, 130, 0.55, { w: 60, h: 22, c: 's', l: 'H running: frozen' }), { id: 'm2' }) +
      g(pauseMark(778, 133, 's'), { id: 'pz' }) +
      g(T.job(1, 7, 10, { c: 'r', fo: 0.3 }), { id: 'jobL2' }) +
      g(D.meter(700, 180, 0.55, { w: 60, h: 22 }), { id: 'm3a' }) +
      g(D.meter(700, 180, 0, { w: 60, h: 22, l: 'zero', lc: 'r' }), { id: 'm3' }) +
      g(stamp(860, 196, 'OVERRUN ×1', 'r', { s: 15 }), { id: 'over' }) +
      g(ecard(40, 260, 440, 'Time is charged only to the executing Job;\nan overrun is detected and reported once\nper Job; an armed Budget slot is the top Job\'s.', 'VL', { s: 14, as: 'the cycle-counter read' }), { id: 'c1' }) +
      g(ecard(520, 260, 440, 'An armed deadline slot belongs to a Task\nwith a Release pending or a Job in progress.', 'VL', { s: 14 }), { id: 'c2' }) +
      g(N.path('Sched/Overrun.lean · Sched/Slots.lean · Sched/Deadline.lean', 40, 420), { id: 'cpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 25.52;

      // opening: the two lanes
      A.draw(tl, $$('#axis line'), 0.1, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 0.2, 0.4);

      // the Timeline plays: 1 ms per second, L from 1.3 s; H's release lands near "preempted"
      const t0 = 1.3, rate = 1.0, when = v => t0 + v / rate;
      A.rel(tl, $('#relL .rel'), when(0) - 0.1, sfx);
      A.jobs(tl, $('#jobL .job'), when(0), { rate });
      A.fadeIn(tl, $('#m1'), when(0) - 0.3, 0.3);
      A.drain(tl, $('#m1'), when(0), 4 / rate, 0.55);
      // H preempts: L's meter is copied below and stays frozen while H runs
      A.rel(tl, $('#relH .rel'), when(4) - 0.1, sfx, 0.35);
      A.jobs(tl, $('#jobH .job'), when(4), { rate });
      A.fadeUp(tl, $('#m2'), when(4), { y: -30, d: 0.45 });
      A.pop(tl, $('#pz'), when(4) + 0.4, { d: 0.3 });
      sfx('pop', when(4) + 0.4, 0.25);
      idle(tl, $('#pz'), { opacity: 0.2 }, when(4) + 0.8, cue.over - 0.1, 0.4);
      A.flash(tl, $('#m2'), at('freezes', 5, 7.2), 1.1);

      // {over}: L resumes; its meter drains to zero and goes red; one OVERRUN, once
      const r0 = cue.over, zero = at('zero', cue.over, 9.44);
      A.jobs(tl, $('#jobL2 .job'), r0, { d: 1.9 });
      A.fadeUp(tl, $('#m3a'), r0 - 0.15, { y: -30, d: 0.4 });
      A.drain(tl, $('#m3a'), r0 + 0.25, zero - r0 - 0.25, 0);
      tl.to($('#m3a'), { opacity: 0, duration: 0.2 }, zero);
      A.fadeIn(tl, $('#m3'), zero, 0.2);
      A.shake(tl, $('#m3'), zero + 0.2, 3);
      sfx('blip', zero, 0.4);
      const ov = at('overrun', cue.over, 10.24);
      A.stamp(tl, $('#over'), ov, sfx);
      // "once": the ×1 flashes, and nothing more lands while L keeps running over
      A.flash(tl, $('#over'), at('once', cue.over, 12.24), 1.1);
      idle(tl, $('#jobL2 .job'), { opacity: 0.55 }, r0 + 2.1, cue.cards - 0.2, 0.7);

      // {cards}: the Budget card, then the deadline-slot card on its words
      A.fadeUp(tl, $('#c1 .ec'), cue.cards, { y: 16, d: 0.6 });
      sfx('flip', cue.cards, 0.3);
      A.fadeUp(tl, $('#c2 .ec'), at('deadline', cue.cards, 15.68) - 0.2, { y: 16, d: 0.6 });
      sfx('flip', at('deadline', cue.cards, 15.68) - 0.2, 0.25);
      [...$$('#c1 .bdg'), ...$$('#c2 .bdg')].forEach((b, k) => A.pop(tl, b, cue.cards + 0.5 + (k > 1 ? 0.4 : 0) + (k % 2) * 0.15, { d: 0.35 }));
      A.fadeIn(tl, $('#cpath'), at('progress', cue.cards, 20.08), 0.5);
      // the one trusted thing: the padlock drops onto the assumption line
      const tr = at('trusted', cue.cards, 22.08);
      const lock = $('#c1 .trust'), asl = $('#c1 .ec > text:last-of-type');
      tl.from(lock, { y: '-=26', opacity: 0, duration: 0.45, ease: 'bounce.out' }, tr - 0.1);
      tl.from(asl, { opacity: 0, x: -8, duration: 0.4 }, tr + 0.25);
      sfx('door', tr + 0.2, 0.3);
      A.glow(tl, asl, at('cycle', cue.cards, 24.4) - 0.3, { from: 0.5, d: 0.25, repeat: 2 });

      // idle: the stamp and the pause mark breathe
      idle(tl, $('#over'), { y: -3 }, ov + 0.8, dur - 0.3, 1.4);
      idle(tl, $('#pz'), { opacity: 0.45 }, cue.over + 0.2, dur - 0.3, 0.9);
    },
  };
})(window);
