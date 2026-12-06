/* F11 · Three more numbers (S3.3)
   The tick lane plays (period 10 ms, a 3 ms Job each time); the deadline markers drop in; the Budget Meter
   appears and drains to what one Job uses; the priority ladder builds rung by rung with tick on rung 7. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, g, meter, ladder } = D;
  const T = D.TL({ x: 40, y: 120, w: 920, t0: 0, t1: 30, lanes: [['tick', 'pa']], lh: 90, tick: 5, lw: 80 });
  const LAD = ladder(820, 380, { h: 18, w: 120, kernel: false, tasks: { 7: ['tick', 'pa'] } }).replace(/font-size="13"/g, 'font-size="11"');
  // a full-opacity element dims and comes back n times
  const blink = (tl, el, at, n) => tl.to(el, { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 2 * n - 1, ease: 'sine.inOut' }, at);
  G.SCENES.F11 = {
    title: 'Three more numbers',
    defaults: { duration: 32.56, cues: { dl: 7.92, bud: 17.44, prio: 26.88 } },
    svg: () =>
      g(T.axis(), { id: 'axis' }) +
      g([0, 10, 20, 30].map(v => T.rel(0, v)).join(''), { id: 'rels' }) +
      g([0, 10, 20].map(v => T.job(0, v + 0.2, v + 3.2, { l: '3 ms' })).join(''), { id: 'jobs' }) +
      g(T.span(0, 10, 'period 10 ms'), { id: 'span' }) +
      g([10, 20, 30].map(v => T.dl(0, v)).join(''), { id: 'dls' }) +
      g(t(T.X(10), 112, 'deadline', { a: 'middle', s: 13, c: 'a', w: 700 }), { id: 'lDl' }) +
      g(meter(T.X(10.2) + 6, 145, 0.55, { l: 'Budget' }), { id: 'meter' }) +
      g(t(500, 330, 'Budget ≥ WCET (worst-case execution time, measured on hardware)', { a: 'middle', s: 15, c: 'a' }), { id: 'wcet' }) +
      g(LAD, { id: 'lad' }) +
      g(t(630, 420, 'priority 1–7', { s: 14, c: 'p' }), { id: 'p1' }) +
      g(t(630, 437.5, '7 most urgent', { s: 14, c: 'p' }), { id: 'p2' }) +
      g(t(630, 455, 'fixed at build time', { s: 14, c: 'p' }), { id: 'p3' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.56;

      // the tick lane plays: a Release every 10 ms, a 3 ms Job after each
      A.draw(tl, $$('#axis line'), 0.1, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 0.4, 0.4);
      sfx('whoosh', 0.1, 0.25);
      const t0 = at('every', 0.5, 1.2), rate = 30 / (at('time', 4, 4.64) + 0.6 - t0);
      const when = v => t0 + v / rate;
      const rels = $$('#rels .rel');
      [0, 10, 20, 30].forEach((v, k) => A.rel(tl, rels[k], when(v), k === 0 ? sfx : null));
      $$('#jobs .job').forEach(j => A.jobs(tl, j, when(+j.dataset.a), { rate: Math.min(rate, 4.5) }));
      A.fadeUp(tl, $('#span'), at('milliseconds', 1.5, 1.84), { y: 6, d: 0.45 });
      A.pulse(tl, $('#span'), 5.6, 2.0, { to: 0.6 });

      // a deadline: the markers drop in at each next Release; at most the period, one Job in flight
      const dls = $$('#dls .dl');
      dls.forEach((d, k) => tl.from(d, { y: -26, opacity: 0, duration: 0.4, ease: 'bounce.out' }, cue.dl + 0.05 + k * 0.18));
      sfx('pop', cue.dl + 0.05, 0.3);
      A.fadeUp(tl, $('#lDl'), at('deadline', cue.dl, 8.08) + 0.1, { y: 6, d: 0.4 });
      A.flash(tl, $('#span'), at('period', 12, 13.44), 1.1);
      const jobs = $$('#jobs .job rect');
      blink(tl, jobs, at('one', 14, 14.64), 1);
      A.pulse(tl, dls, at('flight', 15, 16.56) - 0.4, cue.bud - 16.2, { to: 0.5 });

      // a budget: a small amber meter on the second Job; it drains to what one Job uses
      const tBud = at('budget', cue.bud, 17.76);
      A.pop(tl, $('#meter'), cue.bud + 0.05, { from: 0.4, d: 0.45 });
      sfx('pop', cue.bud + 0.05, 0.3);
      const fill = $('#meter .mfill');
      tl.from(fill, { scaleX: 1 / 0.55, svgOrigin: `${fill.getAttribute('x')} 0`, duration: 1.8, ease: 'none' }, at('use', 20, 20.88) - 1.6);
      blink(tl, jobs[1], tBud + 0.6, 2);
      A.fadeUp(tl, $('#wcet'), at('worst-case', 21, 22.96) - 0.2, { y: 10 });
      A.flash(tl, $('#wcet'), at('hardware', 25, 25.96) - 0.1, 1.04);

      // a priority: the ladder builds rung by rung from 1 to 7, then tick takes rung 7
      const tPrio = at('priority', cue.prio, 27.28);
      A.fadeIn(tl, $$('#lad .ladder > line'), cue.prio, 0.4);
      const rungs = $$('#lad .rung').reverse();
      rungs.forEach((r, k) => tl.from(r, { opacity: 0, x: -12, duration: 0.3, ease: 'power2.out' }, cue.prio + 0.15 + k * 0.17));
      sfx('patter', cue.prio + 0.15, 0.2);
      A.fadeUp(tl, $('#p1'), at('from', 28, 28.24), { y: 6, d: 0.4 });
      const tUrg = at('seven', 29.3, 29.68);
      A.pop(tl, $('#lad .tk'), tUrg, { from: 0.3, d: 0.45 });
      sfx('pop', tUrg, 0.35);
      A.fadeUp(tl, $('#p2'), tUrg + 0.1, { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#p3'), at('fixed', 31, 31.28), { y: 6, d: 0.4 });
      // idle: the meter breathes, the tick pill glows on its rung until the end
      A.pulse(tl, $('#meter'), tPrio - 0.5, tUrg - tPrio, { to: 0.6 });
      A.bob(tl, $('#lad .tk'), tUrg, dur - tUrg, 2);
    },
  };
})(window);
