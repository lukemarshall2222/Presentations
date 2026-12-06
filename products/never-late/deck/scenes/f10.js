/* F10 · Where Releases come from (S3.2)
   Periodic lane: Releases on a fixed grid; one Job runs late (amber) and the next Release still lands on time.
   Sporadic lane: events at irregular times, the MIT bar, a too-soon event deferred to the end of the window. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, g } = D;
  const P1 = D.TL({ x: 40, y: 80, w: 920, t0: 0, t1: 50, lanes: [['periodic', 'pa']], lh: 70, tick: 10, lw: 100 });
  const S1 = D.TL({ x: 40, y: 300, w: 920, t0: 0, t1: 50, lanes: [['sporadic', 'pc']], lh: 70, tick: 10, lw: 100 });
  G.SCENES.F10 = {
    title: 'Where Releases come from',
    defaults: { duration: 33.6, cues: { late: 8.16, spor: 14.8, defer: 27.12 } },
    svg: () =>
      g(P1.axis(), { id: 'pAxis' }) +
      g([0, 10, 20, 30, 40, 50].map(v => P1.rel(0, v)).join(''), { id: 'pRels' }) +
      g(P1.job(0, 0.3, 3), { id: 'pJ0' }) +
      g(P1.job(0, 10.3, 17, { c: 'a' }), { id: 'pLate' }) +
      g(P1.job(0, 20.3, 23) + P1.job(0, 30.3, 33), { id: 'pJobs' }) +
      g(t(P1.X(13.5), 76, 'late Job', { a: 'middle', s: 12, c: 'a' }), { id: 'lLate' }) +
      g(t(P1.X(20), 76, 'still on the grid', { a: 'middle', s: 12, c: 'a', w: 700 }), { id: 'lGrid' }) +
      g(S1.axis(), { id: 'sAxis' }) +
      g(`<rect x="${S1.X(3)}" y="${S1.Y(0) + 2}" width="${S1.X(15) - S1.X(3)}" height="8" fill="${D.P.pc}" opacity=".35"/>`, { id: 'mit' }) +
      g(t(S1.X(9), 296, 'MIT', { a: 'middle', s: 12, c: 'pc', w: 700 }), { id: 'lMit' }) +
      g(S1.rel(0, 3, 'pc') + S1.job(0, 3.3, 5), { id: 'ev0' }) +
      g(S1.rel(0, 21, 'pc') + S1.job(0, 21.3, 23), { id: 'ev1' }) +
      g(S1.rel(0, 41, 'pc') + S1.job(0, 41.3, 43), { id: 'ev2' }) +
      g(S1.rel(0, 11, 'r'), { id: 'evR' }) +
      g(S1.job(0, 15.3, 17, { dash: 1, fo: 0.35 }), { id: 'ghost' }) +
      g(t(S1.X(11), 450, 'too soon: deferred to 15', { a: 'middle', s: 12, c: 'r' }), { id: 'lSoon' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 33.6;

      // periodic: the lane, the clock's first Release and its Job, then the rest of the grid left to right
      A.draw(tl, $$('#pAxis line'), 0.1, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#pAxis text'), 0.4, 0.4);
      sfx('whoosh', 0.1, 0.25);
      const rels = $$('#pRels .rel');
      const tClock = at('clock', 3, 4.56);
      A.rel(tl, rels[0], tClock - 0.2, sfx);
      A.jobs(tl, $('#pJ0 .job'), tClock + 0.1, { d: 0.6 });
      const tGrid = at('grid', 5, 5.84);
      rels.slice(1).forEach((r, k) => tl.from(r, { y: 10, opacity: 0, duration: 0.3, ease: 'back.out(2)' }, tGrid - 0.2 + k * 0.22));
      sfx('patter', tGrid - 0.2, 0.25);

      // one Job runs late (amber): it keeps going well past its usual length
      const tRun = at('runs', cue.late, 8.92);
      A.flash(tl, rels[1], cue.late, 1.25);
      A.jobs(tl, $('#pLate .job'), cue.late + 0.15, { d: at('late', cue.late, 9.12) + 0.9 - cue.late });
      A.fadeUp(tl, $('#lLate'), at('late', cue.late, 9.12), { y: 6, d: 0.4 });
      // ... yet the next Release lands right on its grid point
      const tLands = at('lands', 10, 11.04);
      A.flash(tl, rels[2], at('release', 10, 10.36), 1.35);
      sfx('tick', at('release', 10, 10.36), 0.35);
      A.fadeUp(tl, $('#lGrid'), tLands, { y: 6, d: 0.45 });
      const pj = $$('#pJobs .job');
      A.jobs(tl, pj[0], tLands + 0.2, { d: 0.5 });
      A.flash(tl, rels[3], at('drifts', 12.5, 13.44) - 0.5, 1.25);
      A.jobs(tl, pj[1], at('drifts', 12.5, 13.44) - 0.4, { d: 0.5 });
      A.pulse(tl, $('#lGrid'), tLands + 1.2, cue.spor - tLands - 1.4, { to: 0.5 });

      // sporadic: a second lane; events arrive at irregular times (a timer, a pin edge, a signal)
      A.draw(tl, $$('#sAxis line'), cue.spor, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#sAxis text'), cue.spor + 0.2, 0.4);
      A.flash(tl, $('#sAxis text'), at('event', cue.spor, 17.04), 1.15);
      [['timer', 17.84, '#ev0'], ['pin', 18.64, '#ev1'], ['signal', 19.68, '#ev2']].forEach(([w, fb, id]) => {
        const tt = at(w, cue.spor, fb);
        A.rel(tl, $(id + ' .rel'), tt, sfx);
        A.jobs(tl, $(id + ' .job'), tt + 0.2, { d: 0.35 });
      });

      // the promise: a minimum inter-arrival time, drawn as a bar from the first event
      const tMin = at('minimum', 22, 23.44);
      tl.from($('#mit rect'), { scaleX: 0, svgOrigin: `${S1.X(3)} 0`, duration: 1.2, ease: 'power1.inOut' }, tMin);
      A.fadeUp(tl, $('#lMit'), at('m-i-t', 24, 25.68) - 0.1, { y: 6, d: 0.4 });
      A.pulse(tl, $('#mit'), tMin + 1.3, cue.defer - tMin - 1.5, { to: 0.55 });

      // too soon: a red event inside the window; its Job is held, slides to the end of the window
      A.rel(tl, $('#evR .rel'), cue.defer + 0.1);
      sfx('blip', cue.defer + 0.1, 0.4);
      A.shake(tl, $('#evR'), at('soon', cue.defer, 28.32), 3);
      A.fadeUp(tl, $('#lSoon'), at('too', cue.defer, 28.08), { y: 6, d: 0.4 });
      const ghost = $('#ghost'), tDef = at('deferred', 28.5, 29.16);
      tl.from(ghost, { opacity: 0, duration: 0.3 }, tDef - 0.5);
      tl.from(ghost, { x: S1.X(11.3) - S1.X(15.3), duration: 0.9, ease: 'power2.inOut' }, at('end', 29.5, 29.84) - 0.4);
      sfx('whoosh', at('end', 29.5, 29.84) - 0.4, 0.2);
      A.flash(tl, $('#mit'), at('window', 30, 30.4), 1.06);
      // the Kernel enforces the promise: the window and the held Job breathe to the end
      A.pulse(tl, $('#mit'), at('enforces', 31, 32.08) - 0.3, dur - 32.1 + 0.2, { to: 0.5 });
      A.pulse(tl, $('#ghost .job'), at('window', 30, 30.4) + 0.4, dur - 31.0, { to: 0.5 });
    },
  };
})(window);
