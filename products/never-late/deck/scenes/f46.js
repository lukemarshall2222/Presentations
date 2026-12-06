/* F46 · Too often, and why 15 ms (S13.2, S13.3)
   Top: the timer fires every 10 ms; pulse runs, but events inside its MIT are deferred (dashed ghosts); control keeps
   every Job. Bottom: pulse is released at 0, sensor runs first with its section held, control lands twice, pulse runs
   after, its deadline at 15. Tried 2 ms: a miss (red marker, ✗, stamp); 10 ms: rejected (stamp). Today: ≈ 12.8 ms ✓. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, line, stamp, TL, g } = D;
  const T = TL({ x: 40, y: 70, w: 560, t0: 0, t1: 60, lanes: [['timer', 'pc'], ['pulse', 'pc'], ['control', 'pa']], lh: 38, tick: 10, lw: 76 });
  const W = TL({ x: 40, y: 300, w: 560, t0: 0, t1: 15, lanes: [['control', 'pa'], ['sensor', 'pa'], ['pulse', 'pc']], lh: 38, tick: 5, lw: 76 });
  const EV = [0, 10, 20, 30, 40, 50], PJ = [0, 15, 30, 45], GH = [10, 40];

  G.SCENES.F46 = {
    title: 'Too often, and why 15 ms',
    defaults: { duration: 52.72, cues: { why: 16.48, tried: 30.4, today: 36.4 } },
    svg: () =>
      g(T.axis(), { id: 'axT' }) +
      EV.map(v => g(line(T.X(v), T.Y(0) + 10, T.X(v), T.Y(0) + 28, 'pc', { sw: 2.5 }), { cls: 'ev' })).join('') +
      PJ.map(v => g(T.job(1, v, v + 1.2), { cls: 'pj' })).join('') +
      GH.map(v => g(T.job(1, v, v + 1.2, { dash: 1, fo: 0.1, op: 0.5 }), { cls: 'gh' })).join('') +
      EV.map(v => g(T.job(2, v, v + 1), { cls: 'cj' })).join('') +
      ['events inside the MIT: deferred', 'pulse runs less often', 'other lanes: every deadline met ✓'].map((s, i) => g(t(640, 140 + i * 16.25, s, { s: 13, c: 'p' }), { cls: 'nt' })).join('') +
      g(W.axis(), { id: 'axW' }) +
      g(W.job(1, 0, 5, { cs: [0, 5] }), { id: 'sen' }) + g(W.job(0, 5, 6), { cls: 'wc' }) + g(W.job(0, 10, 11), { cls: 'wc' }) +
      g(W.rel(2, 0, 'pc'), { id: 'prel' }) + g(W.job(2, 6, 7), { id: 'pjob' }) + g(W.dl(2, 15), { id: 'dl15' }) +
      g(t(640, 320, 'pulse\'s Job: well under 1 ms', { s: 13, c: 'pc' }), { id: 'under' }) +
      g(W.dl(2, 2, 'r'), { id: 'dl2' }) + g(g(W.miss(2, 2), { x: 8, y: 2 }), { id: 'x2' }) +
      g(stamp(700, 380, '2 ms: misses', 'r', { s: 13 }), { id: 'st1' }) + g(stamp(860, 380, '10 ms: rejected', 'r', { s: 13 }), { id: 'st2' }) +
      g(t(640, 438, 'analysis today: ≈ 12.8 ms (placeholder) ✓ < 15', { s: 13, c: 'g', w: 700 }), { id: 'today' }) +
      g(t(40, 520, 'on the nRF52840: released by a GPIOTE edge on P1.01; a cargo feature swaps the source, the declaration stays', { s: 12, c: 'd' }), { id: 'nrf' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 52.72;
      const grow = (el, a, d) => tl.from(el.querySelectorAll('rect'), { scaleX: 0, svgOrigin: `${el.querySelector('.job').dataset.x} 0`, duration: d, ease: 'none' }, a);

      // opening: the timer fires every 10 ms; pulse runs on accepted events, the in-MIT ones are deferred (ghosts)
      A.draw(tl, $$('#axT line'), 0.1, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axT text'), 0.3, 0.5);
      sfx('whoosh', 0.1, 0.2);
      const t0 = at('ten', 0.5, 1.52) - 0.3, when = v => t0 + v / 10;
      $$('.ev').forEach((e, k) => {
        tl.from(e.querySelector('line'), { drawSVG: 0, duration: 0.2, ease: 'power1.out' }, when(EV[k]));
        if (k % 2 === 0) sfx('tick', when(EV[k]), 0.2);
      });
      $$('.pj').forEach((j, k) => grow(j, when(PJ[k]), 0.12));
      $$('.cj').forEach((j, k) => grow(j, when(EV[k]) + 0.05, 0.1));
      const ghs = $$('.gh');
      ghs.forEach((j, k) => tl.from(j, { opacity: 0, duration: 0.3 }, when(GH[k])));
      const nts = $$('.nt'), df = at('deferred', 3, 6.2), le = at('less', df, 7.84), ev = at('every', le, 8.88);
      A.fadeUp(tl, nts[0], df - 0.1, { y: 6 });
      ghs.forEach(j => A.shake(tl, j, df + 0.1, 3));
      A.fadeUp(tl, nts[1], le - 0.1, { y: 6 });
      A.glow(tl, $$('.pj'), le, { from: 0.4, repeat: 2 });
      A.fadeUp(tl, nts[2], ev - 0.1, { y: 6 });
      A.glow(tl, $$('.cj'), ev + 0.2, { from: 0.4, repeat: 2 });
      sfx('ding', ev + 1.4, 0.3);
      A.pulse(tl, ghs, ev + 1.6, cue.why - ev - 1.8, { to: 0.2 });

      // why: pulse is released at 0, sensor runs first with its section held, control lands twice, then pulse
      const w = cue.why;
      A.draw(tl, $$('#axW line'), w, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axW text'), w + 0.2, 0.5);
      sfx('whoosh', w, 0.2);
      A.rel(tl, $('#prel'), at('pulse', w, 17.04), sfx);
      A.fadeUp(tl, $('#under'), at('well', w, 18.56) - 0.1, { y: 6 });
      const fd = at('fifteen-millisecond', w, 20.44);
      tl.from($('#dl15 line'), { drawSVG: 0, duration: 0.4 }, fd);
      tl.from($('#dl15 polygon'), { opacity: 0, y: -8, duration: 0.3, ease: 'back.out(2)' }, fd);
      const se = at('sensor', fd, 23.04);
      grow($('#sen'), se, 2.9);
      const sec = at('section', se, 27.16);
      tl.to($('#sen .cs'), { attr: { 'stroke-width': 4.5 }, duration: 0.25, yoyo: true, repeat: 3 }, sec);
      const wcs = $$('.wc'), co = at('control', sec, 28.24), tw = at('twice', co, 29.28);
      grow(wcs[0], co, 0.3);
      grow($('#pjob'), co + 0.35, 0.3);
      grow(wcs[1], tw, 0.3);
      sfx('pop', tw, 0.25);

      // tried: 2 ms → a miss each time they met; 10 ms → the Analyzer rejects the set
      const tr = cue.tried;
      tl.from($('#dl2 line'), { drawSVG: 0, duration: 0.35 }, tr + 0.05);
      tl.from($('#dl2 polygon'), { opacity: 0, y: -8, duration: 0.3, ease: 'back.out(2)' }, tr + 0.05);
      const mi = at('miss', tr, 31.6);
      A.fail(tl, $('#x2'), mi, sfx);
      A.stamp(tl, $('#st1'), at('every', mi, 32.0) - 0.05, sfx);
      A.stamp(tl, $('#st2'), at('reject', mi, 35.12) - 0.25, sfx);

      // today: ≈ 12.8 ms on placeholder timing, under 15 ✓; the trial markers leave; the nRF52840 caption
      const td = cue.today;
      A.fadeOut(tl, [$('#dl2'), $('#x2')], td, 0.5);
      A.typeRow(tl, $('#today'), td + 0.1, { d: 2.4, steps: 40 });
      const uf = at('under', td, 41.44);
      A.flash(tl, $('#dl15'), uf, 1.3);
      A.flash(tl, $('#today'), uf + 0.15, 1.04);
      sfx('ding', uf + 0.2, 0.4);
      A.bob(tl, [$('#st1'), $('#st2')], td + 0.5, uf - td - 0.8, 2);
      A.fadeUp(tl, $('#nrf'), at('n-r-f', uf, 47.6) - 0.3, { y: 6 });
      A.pulse(tl, $('#today'), uf + 0.8, dur - uf - 1.1, { to: 0.6 });
    },
  };
})(window);
