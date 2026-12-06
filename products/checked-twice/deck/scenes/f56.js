/* F56 · PACEMAKER: two safety properties (S12.2)
   Two Chambers beside a cardiac Timeline that plays: atrial marks, ventricular Paces. P1: a red upper-rate
   window shades in after each ventricular Pace. P2: the amber escape-interval bracket. Then the suppositions
   not yet discharged for every Mode, and the caption. Intervals are illustrative. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, line, ecard, trust, g } = D;
  const T = D.TL({ x: 250, y: 70, w: 710, t0: 0, t1: 2400, lanes: [['atrium', 'cr'], ['ventricle', 'cr']], lh: 50, tick: 400, lw: 90 });
  const V = [200, 1000, 1800], AT = [600, 1400, 2200];
  G.SCENES.F56 = {
    title: 'PACEMAKER: two safety properties',
    defaults: { duration: 37.52, cues: { p1: 15.28, p2: 22.44, as: 32.8 } },
    svg: () =>
      g(box(40, 70, 170, 50, 'cr', { l: 'atrium', ls: 14 }), { id: 'ca' }) +
      g(box(40, 126, 170, 50, 'cr', { l: 'ventricle', ls: 14 }), { id: 'cv' }) +
      g(t(40, 206, 'therapy · comms · diag', { s: 12, c: 'd' }), { id: 'parts' }) +
      g(V.map(v => T.win(1, v, v + 500, 'r', 0.15)).join(''), { id: 'win' }) +
      g(T.axis(), { id: 'axis' }) +
      g(V.map(v => line(T.X(v), T.Y(1) + 14, T.X(v), T.Y(1) + 42, 'cr', { sw: 3 })).join(''), { id: 'vp' }) +
      g(AT.map(v => line(T.X(v), T.Y(0) + 18, T.X(v), T.Y(0) + 42, 'cr', { sw: 2, op: 0.6 })).join(''), { id: 'ap' }) +
      g(line(T.X(0), 74, T.X(0), 168, 'i', { sw: 1.5, op: 0.5 }), { id: 'head' }) +
      g(t(T.X(2300), 66, 'intervals illustrative', { a: 'end', s: 11, c: 'd' }), { id: 'ill' }) +
      g(t(T.X(450), 210, 'upper-rate interval: no ventricular Pace', { a: 'middle', s: 12.5, c: 'r', w: 700 }), { id: 'wlab' }) +
      g(`<path d="M${T.X(200)} 236 v6 H${T.X(1200)} v-6" fill="none" stroke="${P.a}" stroke-width="2"/>`, { id: 'brk' }) +
      g(t(T.X(700), 260, 'escape interval: a Pace pending within it', { a: 'middle', s: 12.5, c: 'a', w: 700 }), { id: 'blab' }) +
      g(ecard(40, 290, 450, 'P1 · No ventricular Pace within the\nupper-rate interval.', 'C', { s: 15 }), { id: 'p1' }) +
      g(ecard(510, 290, 450, 'P2 · A Pace is pending within the escape\ninterval, across changes of State and commands.', 'C', { s: 15 }), { id: 'p2' }) +
      g(trust(60, 410, { s: 1.2, l: 'two suppositions not yet discharged for every Mode: url_floor, the order of events', ls: 14 }), { id: 'lock' }) +
      g(N.path('pm-core · 197 files · both solver pairs · not a medical device', 40, 450), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.52;

      // the pacemaker: two Chambers, its Partitions, an empty cardiac Timeline
      const tPm = at('pacemaker,', 2.2, 2.4);
      A.pop(tl, $('#ca'), 0.6, { from: 0.6, d: 0.45 });
      A.pop(tl, $('#cv'), 0.85, { from: 0.6, d: 0.45 });
      sfx('whoosh', 0.6, 0.25);
      A.fadeUp(tl, $('#parts'), tPm, { y: 6 });
      A.draw(tl, $$('#axis line'), at('built', 3.4, 3.6), { d: 0.6, stagger: 0.03 });
      A.fadeIn(tl, $$('#axis text'), at('built', 3.4, 3.6) + 0.2, 0.4);
      A.fadeIn(tl, $('#ill'), at('specification', 5, 5.12), 0.4);

      // the Timeline plays: a playhead sweeps, each atrial mark and ventricular Pace appears as it is reached
      const t0 = at('specification', 5, 5.12) + 0.3, span = 7.6, when = v => t0 + v / 2400 * span;
      const head = $('#head line');
      A.fadeIn(tl, head, t0 - 0.2, 0.2);
      tl.to(head, { x: T.X(2400) - T.X(0), duration: span, ease: 'none' }, t0);
      tl.to(head, { opacity: 0, duration: 0.3 }, t0 + span);
      const vp = $$('#vp line'), ap = $$('#ap line');
      V.forEach((v, k) => {
        tl.from(vp[k], { drawSVG: '100% 100%', duration: 0.18, ease: 'power2.out' }, when(v));
        A.flash(tl, $('#cv rect'), when(v), 1.06);
        sfx('tick', when(v), 0.3);
      });
      AT.forEach((v, k) => {
        tl.from(ap[k], { drawSVG: '100% 100%', duration: 0.18, ease: 'power2.out' }, when(v));
        A.flash(tl, $('#ca rect'), when(v), 1.04);
      });

      // {p1}: after each ventricular Pace, the upper-rate window: no Pace allowed in it
      const wins = $$('#win rect');
      wins.forEach((w, k) => tl.from(w, { scaleX: 0, opacity: 0, svgOrigin: `${T.X(V[k])} 0`, duration: 0.45, ease: 'power2.out' }, cue.p1 + 0.1 + k * 0.3));
      vp.forEach((l, k) => tl.to(l, { stroke: P.r, duration: 0.2, yoyo: true, repeat: 1 }, cue.p1 + 0.1 + k * 0.3));
      sfx('whoosh', cue.p1 + 0.1, 0.25);
      const c1 = $('#p1 .ec');
      tl.from(c1, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, at('ventricle', 16.3, 16.48));
      sfx('flip', at('ventricle', 16.3, 16.48), 0.3);
      A.fadeUp(tl, $('#wlab'), at('upper-rate', 18.2, 18.4), { y: 6 });
      tl.to(wins, { attr: { 'fill-opacity': 0.35 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, at('fast.', 21, 21.28) - 0.2);

      // {p2}: the escape interval: a Pace pending within it, across every change of State and command
      const c2 = $('#p2 .ec');
      tl.from(c2, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.p2 + 0.05);
      sfx('flip', cue.p2 + 0.05, 0.3);
      const tPend = at('pending', 24.5, 24.64);
      tl.from($('#brk path'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, tPend);
      A.flash(tl, vp[1], tPend + 0.8, 1.25);
      sfx('tick', tPend + 0.8, 0.3);
      A.fadeUp(tl, $('#blab'), at('escape', 25.3, 25.52), { y: 6 });
      A.flash(tl, c2, at('state,', 29.3, 29.52), 1.02);
      A.flash(tl, c2, at('command', 30.5, 30.64), 1.02);
      tl.from(c2.querySelector('.bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, cue.p2 + 0.6);
      tl.from(c1.querySelector('.bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, at('ventricle', 16.3, 16.48) + 0.6);

      // {as}: two suppositions not yet discharged; not a medical device
      tl.from($('#lock .trust'), { y: '-=24', opacity: 0, duration: 0.45, ease: 'bounce.out' }, cue.as);
      A.fadeIn(tl, $('#lock > text'), cue.as + 0.2, 0.5);
      sfx('door', cue.as + 0.3, 0.3);
      A.fadeIn(tl, $('#path'), at('discharged', 35.6, 35.8), 0.5);

      // idle: the heart keeps a slow beat on the ventricle box; the windows breathe
      const tB = when(2400) + 0.6;
      for (let s = tB; s < cue.p1 - 0.5; s += 0.9) A.flash(tl, $('#cv rect'), s, 1.03);
      A.pulse(tl, wins, at('fast.', 21, 21.28) + 0.6, dur - 22.2, { to: 0.6 });
      A.bob(tl, $('#lock'), cue.as + 1, dur - cue.as - 1.2, 2);
    },
  };
})(window);
