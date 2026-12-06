/* F01 · Late is wrong (S0.1)
   The reference scene for this deck: the sketch's layout, its parts split into addressable groups,
   word-synced beats (cues + at()), a Timeline that plays in time order, idle motion throughout. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, arr, stamp, wheel, chip, TL, g } = D;
  const T = TL({ x: 400, y: 170, w: 560, t0: 0, t1: 60, lanes: [['brake', 'pa']], lh: 70, tick: 10, lw: 70 });
  G.SCENES.F01 = {
    title: 'Late is wrong',
    defaults: { duration: 16.96, cues: { rel: 3.96, late: 7.64, cap: 13.36 } },
    svg: () =>
      g(wheel(140, 250, 62), { id: 'wheel' }) +
      g(chip(300, 250, 70, { l: 'ECU' }), { id: 'ecu' }) +
      g(arr(210, 250, 252, 250, 's'), { id: 'wire' }) +
      g(t(140, 345, 'wheel speed', { a: 'middle', s: 13, c: 'd' }) + t(300, 345, 'brake controller', { a: 'middle', s: 13, c: 'd' }), { id: 'labs' }) +
      g(T.axis(), { id: 'axis' }) +
      g([0, 10, 20, 30, 40, 50].map(v => T.rel(0, v)).join(''), { id: 'rels' }) +
      g(T.job(0, 0.4, 2.6) + T.job(0, 10.4, 12.6, { op: 0.4 }), { id: 'quick' }) +
      g(T.job(0, 20.4, 60, { c: 'r', fo: 0.25 }), { id: 'late' }) +
      g(T.dl(0, 30, 'r'), { id: 'dl' }) + g(T.miss(0, 30), { id: 'miss' }) +
      g(t(T.X(45), 305, 'answer: right, but 30 ms late', { s: 14, c: 'r', a: 'middle' }), { id: 'lab' }) +
      g(`<circle cx="140" cy="250" r="72" fill="none" stroke="#ff6b6b" stroke-width="4"/>`, { id: 'redring' }) +
      g(stamp(140, 420, 'LOCKED', 'r', { s: 20 }), { id: 'locked' }) +
      g(N.cap('In hard real-time software, late is the same as wrong.', 'i', 500), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 16.96;

      // opening: the wheel and the controller, the wire between them, an empty Timeline
      A.pop(tl, $('#wheel'), 0.1, { from: 0.6, d: 0.6 });
      A.pop(tl, $('#ecu'), 0.35, { from: 0.6, d: 0.5 });
      A.arrow(tl, $('#wire g'), 0.8);
      A.fadeIn(tl, $('#labs'), 0.9);
      A.draw(tl, $$('#axis line'), 1.2, { d: 0.6, stagger: 0.03 });
      A.fadeIn(tl, $$('#axis text'), 1.5, 0.4);
      sfx('whoosh', 0.1, 0.3);

      // the Timeline plays: 10 ms of Timeline per 1.2 s of video from the 'rel' cue until the late answer starts
      const rate = 10 / 1.2, when = v => cue.rel + v / rate;
      const rels = $$('#rels .rel');
      [0, 10, 20].forEach((v, k) => A.rel(tl, rels[k], when(v), sfx));
      $$('#quick .job').forEach(j => A.jobs(tl, j, when(+j.dataset.a), { rate }));

      // the late answer: starts at release 20 on the 'late' cue and keeps running past its deadline
      const t20 = Math.max(when(20), cue.late - 0.2);
      const run = Math.min(3.2, cue.cap - t20 - 0.4), lrate = (60 - 20.4) / run;
      const at30 = t20 + (30 - 20.4) / lrate;
      A.jobs(tl, $('#late .job'), t20, { rate: lrate });
      [30, 40, 50].forEach((v, k) => A.rel(tl, rels[3 + k], t20 + (v - 20.4) / lrate, k ? null : sfx));
      A.fadeIn(tl, $('#dl'), at30 - 0.25, 0.25);
      A.fail(tl, $('#miss'), at30, sfx);
      // the wheel spins until the miss, then stops dead; the red ring and the stamp land
      tl.to($('#wheel .wheel'), { rotation: 900, svgOrigin: '140 250', duration: at30 + 0.5, ease: 'power1.in' }, 0);
      A.shake(tl, $('#wheel'), at30 + 0.5, 3);
      A.pop(tl, $('#redring'), at30 + 0.5, { from: 1.3, d: 0.4, ease: 'power2.out' });
      A.stamp(tl, $('#locked'), at('locked', cue.late, at30 + 0.9), sfx);
      A.fadeUp(tl, $('#lab'), t20 + run * 0.6, { y: 8 });

      // the caption, then idle: the red ring breathes until the end
      A.fadeUp(tl, $('#cap'), cue.cap, { y: 10, d: 0.6 });
      A.pulse(tl, $('#redring'), cue.cap + 0.6, dur - cue.cap - 0.8, { to: 0.45 });
      A.bob(tl, $('#locked'), at30 + 1.6, Math.min(dur - at30 - 1.8, cue.cap - at30 - 1.6), 2);
    },
  };
})(window);
