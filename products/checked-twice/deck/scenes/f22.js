/* F22 · Releases that do not drift (S5.1)
   Top lane: releases that each land a little late, sliding off their marks as the error adds up (red
   error bars grow). Bottom lane: the real releases, exactly on offset + k·period. Right: eight timer
   slots and a sweep hand that visits every slot, serving (filling green) only the armed, due ones.
   Then two Evidence Cards, and the "not claimed" note: a handler arms a slot the sweep has passed,
   and the hardware fires again. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, line, g, TL, ecard } = D;
  const T = TL({ x: 40, y: 70, w: 600, t0: 0, t1: 60, lanes: [['drift', 'r'], ['O + kT', 'a']], lh: 50, tick: 10, lw: 80 });
  const IDEAL = [5, 15, 25, 35, 45, 55], DRIFT = [5, 15.8, 26.6, 37.4, 48.2, 59];
  const SLOTS = [['g', 0.7], ['d', 0.1], ['a', 0.1], ['g', 0.7], ['d', 0.1], ['d', 0.1], ['g', 0.7], ['a', 0.1]];
  const CX = 830, CY = 140, R = 78;
  const slot = (k, c, fill) => { const a = -Math.PI / 2 + k * Math.PI / 4, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R;
    return `<circle class="slot" data-i="${k}" cx="${D.n1(x)}" cy="${D.n1(y)}" r="15" fill="${P[c]}" fill-opacity="${fill}" stroke="${P[c]}" stroke-width="2"/>`; };
  // the error of each late release: a red bar from its mark to where it landed
  const errs = () => DRIFT.map((v, k) => v > IDEAL[k] ? `<rect class="err" x="${T.X(IDEAL[k])}" y="${T.Y(0) + 50 - 11}" width="${D.n1(T.X(v) - T.X(IDEAL[k]))}" height="4" rx="2" fill="${P.r}" fill-opacity=".8"/>` : '').join('');
  // faint guides at offset + k·period, through both lanes
  const guides = () => IDEAL.map(v => line(T.X(v), T.Y(0) + 6, T.X(v), T.Y(1) + 42, 'a', { sw: 1, dash: 1, op: 0.35 })).join('');

  G.SCENES.F22 = {
    title: 'Releases that do not drift',
    defaults: { duration: 37.76, cues: { sweep: 12.64, cards: 19.6, not: 27.36 } },
    svg: () =>
      `<g id="axis" opacity=".55">${T.axis()}</g>` +
      g(guides(), { id: 'guides' }) +
      g(errs(), { id: 'errs' }) +
      g(DRIFT.map(v => T.rel(0, v, 'r')).join(''), { id: 'drift' }) +
      g(IDEAL.map(v => T.rel(1, v)).join(''), { id: 'exact' }) +
      g(t(T.X(50), 72, 'error accumulates', { a: 'middle', s: 12, c: 'r' }), { id: 'errT' }) +
      g(SLOTS.map(([c, f], k) => slot(k, c, f)).join(''), { id: 'slots' }) +
      g(line(CX, CY, CX, CY - 69, 'i', { sw: 3 }) + `<circle cx="${CX}" cy="${CY}" r="5" fill="${P.i}"/>`, { id: 'hand' }) +
      g(t(CX, 250, 'green: armed, due, served · amber: armed · grey: unarmed', { a: 'middle', s: 11, c: 'd' }), { id: 'leg' }) +
      g(ecard(40, 290, 440, 'A periodic Task is released at\noffset + k·period, with no drift.', 'VL', { s: 14 }), { id: 'c1' }) +
      g(ecard(520, 290, 440, 'A timer entry serves only armed, due slots,\nand its sweep reaches every slot.', 'VL', { s: 14 }), { id: 'c2' }) +
      g(N.path('periodic_release_served · Sched/Timer.lean · Sched/TimerAll.lean', 40, 400), { id: 'path' }) +
      g(D.note(40, 430, 920, 64, 'not claimed: that no slot is due when the entry returns. A handler may arm one the sweep has passed;\nthe compare then pends the time base again at once.', 'd', { s: 13 }), { id: 'note' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.76;

      // opening: the two lanes
      A.draw(tl, $$('#axis line'), 0.2, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 0.4, 0.4);

      // drift: each release lands at its mark, then slides late and reddens; the error bars add up
      const dr = $$('#drift .rel'), er = $$('#errs .err');
      const t0 = at('release', 1, 1.72) - 0.2;
      dr.forEach((r, k) => {
        const tk = t0 + k * 0.38, dx = T.X(DRIFT[k]) - T.X(IDEAL[k]);
        tl.from(r, { y: 10, opacity: 0, duration: 0.25, ease: 'back.out(2)' }, tk);
        if (dx > 0) {
          tl.from(r, { x: -dx, duration: 0.35, ease: 'power2.inOut' }, tk + 0.25);
          tl.from(r.querySelector('line'), { attr: { stroke: P.a }, duration: 0.35 }, tk + 0.25);
          tl.from(r.querySelector('polygon'), { attr: { fill: P.a }, duration: 0.35 }, tk + 0.25);
        }
      });
      er.forEach((e, k) => tl.from(e, { scaleX: 0, svgOrigin: `${e.getAttribute('x')} 0`, duration: 0.35, ease: 'power2.inOut' }, t0 + (k + 1) * 0.38 + 0.25));
      sfx('patter', t0, 0.25);
      const tAdd = at('add', t0, 3.92);
      A.fadeUp(tl, $('#errT'), tAdd - 0.1, { y: 6, d: 0.4 });
      A.flash(tl, er[er.length - 1], tAdd + 0.3, 1.4);
      sfx('blip', tAdd, 0.3);

      // exact: the real releases shoot up on offset + k·period; on "exactly" they flash on their guides
      const ex = $$('#exact .rel');
      const tRel = at('released', 5, 7.04) - 0.1;
      ex.forEach((r, k) => A.rel(tl, r, tRel + k * 0.42, k === 0 ? sfx : null));
      tl.from($$('#guides line'), { scaleY: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.45, ease: 'power2.out', stagger: 0.12 }, at('offset', tRel, 8.08));
      const tExact = at('exactly', tRel, 10.52);
      tl.to(ex, { y: -5, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out', stagger: 0.06 }, tExact);
      sfx('ding', tExact, 0.3);
      // "No drift": the drift lane fades back while the exact lane stays lit
      const tNo = at('drift', tExact, 11.76);
      tl.to($$('#drift, #errs, #errT'), { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tNo);

      // sweep: the ring of slots and the hand; served slots (armed and due) start amber and fill green as the hand passes
      const sl = $$('#slots .slot'), hand = $('#hand');
      sl.forEach((s, k) => A.pop(tl, s, cue.sweep + k * 0.06, { from: 0.3, d: 0.35 }));
      A.pop(tl, hand, cue.sweep + 0.4, { from: 0.3, d: 0.4 });
      sfx('pop', cue.sweep, 0.3);
      const tS = at('sweep', cue.sweep, 14.8) - 0.1, tS1 = at('due', tS, 18.8) - 0.2, per = (tS1 - tS) / 8;
      tl.to(hand, { rotation: 360, svgOrigin: `${CX} ${CY}`, duration: tS1 - tS, ease: 'none' }, tS);
      tl.to(hand, { rotation: 420.5, svgOrigin: `${CX} ${CY}`, duration: 0.5, ease: 'power2.out' }, tS1);
      sfx('tick', tS, 0.25);
      SLOTS.forEach(([c], k) => {
        const tv = tS + k * per;
        if (c === 'g') {
          tl.from(sl[k], { attr: { fill: P.a, stroke: P.a, 'fill-opacity': 0.1 }, duration: 0.25, ease: 'power1.out' }, tv);
          sfx('ding', tv, 0.25);
        } else tl.to(sl[k], { attr: { 'stroke-width': 3.5 }, duration: 0.12, yoyo: true, repeat: 1 }, tv);
      });
      A.fadeIn(tl, $('#leg'), at('armed', tS, 18.2) - 0.3, 0.4);
      A.pulse(tl, $$('#exact .rel'), cue.sweep + 0.5, 6.4, { to: 0.6 });

      // cards: Verus on its words, Lean on its words; on "reaches every slot" the hand laps once more
      tl.from($('#c1 .ec'), { y: 30, opacity: 0, duration: 0.5, ease: 'power3.out' }, cue.cards);
      tl.from($('#c2 .ec'), { y: 30, opacity: 0, duration: 0.5, ease: 'power3.out' }, cue.cards + 0.15);
      sfx('whoosh', cue.cards, 0.3);
      const tV = cue.cards + 0.4, tL = at('lean', cue.cards, 22.8);
      $$('.ec .bdg[data-k="V"]').forEach((b, k) => A.pop(tl, b, tV + k * 0.15, { from: 0, d: 0.35 }));
      $$('.ec .bdg[data-k="L"]').forEach((b, k) => A.pop(tl, b, tL + k * 0.15, { from: 0, d: 0.35 }));
      sfx('pop', tL, 0.3);
      const tLap = at('reaches', tL, 24.08);
      tl.to(hand, { rotation: 780.5, svgOrigin: `${CX} ${CY}`, duration: 1.0, ease: 'power1.inOut' }, tLap);
      tl.to(sl, { scale: 1.25, transformOrigin: '50% 50%', duration: 0.12, yoyo: true, repeat: 1, stagger: 0.12 }, tLap);
      sfx('shimmer', tLap, 0.25);
      A.fadeIn(tl, $('#path'), tL + 0.5, 0.4);
      A.bob(tl, $$('#c1, #c2'), cue.cards + 0.7, cue.not - cue.cards - 0.8, 1.5);

      // not claimed: the note; a handler arms a slot the sweep has passed (slot 1, behind the hand); the hardware fires again
      tl.from($('#note'), { y: 24, opacity: 0, duration: 0.55, ease: 'power3.out' }, cue.not);
      sfx('whoosh', cue.not, 0.25);
      A.flash(tl, $('#note'), at('not', cue.not, 28.72), 1.02);
      const s1 = sl[1], tArm = at('arm', cue.not, 33.36);
      tl.to(s1, { attr: { fill: P.a, stroke: P.a, 'fill-opacity': 0.25 }, duration: 0.3 }, tArm);
      tl.to(s1, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tArm);
      sfx('pop', tArm, 0.3);
      const tFire = at('fires', tArm, 36.72) - 0.2;
      tl.to(hand, { rotation: 780.5 + 360, svgOrigin: `${CX} ${CY}`, duration: 0.8, ease: 'power1.inOut' }, tFire);
      tl.to(s1, { attr: { fill: P.g, stroke: P.g, 'fill-opacity': 0.7 }, duration: 0.25 }, tFire + 0.7);
      sfx('zap', tFire, 0.3);
      sfx('ding', tFire + 0.45, 0.3);
      A.pulse(tl, $$('#slots .slot'), tLap + 1.4, Math.min(3.2, tArm - tLap - 1.6), { to: 0.6 });
      A.bob(tl, $('#note'), cue.not + 0.8, Math.min(dur - cue.not - 1, 5.6), 1.5);
    },
  };
})(window);
