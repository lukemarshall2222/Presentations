/* F12 · Preemption, done by the hardware (S4.1, S4.2)
   L's Job runs, H is released and runs while L waits, L resumes; the rate-monotonic rule; then the Priority Ladder
   with the NVIC chip as referee: its arrow draws, the pending dots light; the Kernel rung glows, never masked. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, g, ladder, chip, arr } = D;
  const T = D.TL({ x: 40, y: 80, w: 540, t0: 0, t1: 12, lanes: [['H  7', 'pa'], ['L  2', 'pc']], lh: 56, tick: 2, lw: 70 });
  const KY = ladder.y(110, 8, 40);
  G.SCENES.F12 = {
    title: 'Preemption, done by the hardware',
    defaults: { duration: 34.72, cues: { rm: 9.6, nvic: 15.08, kern: 29.84 } },
    svg: () =>
      g(T.axis(), { id: 'axis' }) +
      g(T.rel(1, 0), { id: 'relL' }) + g(T.rel(0, 4), { id: 'relH' }) +
      g(T.job(1, 0, 4), { id: 'L1' }) + g(T.job(0, 4, 7), { id: 'H1' }) + g(T.job(1, 7, 10), { id: 'L2' }) +
      g(T.brk(1, 0, 10), { id: 'brk' }) +
      g(t(40, 270, 'run the most urgent released Job;', { s: 14, c: 'p' }), { id: 'rule1' }) +
      g(t(40, 287.5, 'suspend the current one the moment a more urgent one arrives', { s: 14, c: 'p' }), { id: 'rule2' }) +
      g(t(40, 340, 'rate-monotonic: shorter period → higher priority', { s: 15, c: 'a', w: 700 }), { id: 'rm' }) +
      g(t(40, 364, 'equal priorities never preempt: the one declared first goes first', { s: 14, c: 'd' }), { id: 'eq' }) +
      g(`<rect x="700" y="${KY - 16}" width="220" height="32" rx="6" fill="${D.P.ru}" fill-opacity=".18"/>`, { id: 'band' }) +
      g(ladder(720, 110, { h: 40, w: 180, tasks: { 7: ['H', 'pa'], 2: ['L', 'pc'] }, pend: [7, 2] }), { id: 'lad' }) +
      g(chip(810, 470, 50, { l: 'NVIC' }), { id: 'nvic' }) +
      g(arr(810, 440, 810, 404, 's'), { id: 'nArr' }) +
      g(t(610, 520, 'releasing a Task = lighting its interrupt\'s pending bit', { s: 13, c: 's' }), { id: 'lPend' }) +
      g(t(920, KY - 24, 'never masked', { s: 13, c: 'ru', w: 700, a: 'end' }), { id: 'lMask' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 34.72;

      // two lanes, H above L
      A.draw(tl, $$('#axis line'), 0.1, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 0.4, 0.4);
      sfx('whoosh', 0.1, 0.25);

      // L is released and runs ... H arrives, L stops at once, H runs, then L's second piece
      const tAlways = at('always', 2, 2.88), tArr = at('arrives', 6, 6.4), tSus = at('suspend', 7, 7.28);
      A.fadeUp(tl, $('#rule1'), tAlways - 0.1, { y: 8 });
      A.rel(tl, $('#relL .rel'), tAlways, sfx);
      const r1 = 4 / (tArr - tAlways - 0.4);
      A.jobs(tl, $('#L1 .job'), tAlways + 0.2, { rate: r1 });
      A.rel(tl, $('#relH .rel'), tArr - 0.15, sfx);
      A.flash(tl, $('#relH .rel'), tArr + 0.2, 1.3);
      A.jobs(tl, $('#H1 .job'), tArr + 0.1, { d: tSus + 0.9 - tArr });
      A.fadeUp(tl, $('#rule2'), tSus - 0.1, { y: 8 });
      A.shake(tl, $('#L1'), tSus, 3);
      const tRes = tSus + 1.0;
      A.jobs(tl, $('#L2 .job'), tRes, { d: 1.2 });
      A.fadeUp(tl, $('#brk'), tRes + 1.0, { y: 4, d: 0.5 });
      sfx('snip', tSus, 0.3);

      // rate-monotonic, and what happens on equal priorities
      A.fadeUp(tl, $('#rm'), cue.rm, { y: 10 });
      A.flash(tl, $('#rm'), at('shorter', 12, 12.28), 1.05);
      A.fadeUp(tl, $('#eq'), at('priority', 13.5, 14.24) - 0.6, { y: 8 });
      A.pulse(tl, $$('#L1 rect, #L2 rect'), 11.0, cue.nvic - 11.2, { to: 0.55 });

      // the hardware: the ladder builds rung by rung, the NVIC chip arrives below it
      A.fadeIn(tl, $$('#lad .ladder > line'), cue.nvic, 0.4);
      $$('#lad .rung').reverse().forEach((r, k) => tl.from(r, { opacity: 0, x: -14, duration: 0.3, ease: 'power2.out' }, cue.nvic + 0.1 + k * 0.14));
      sfx('whoosh', cue.nvic, 0.25);
      const tCtl = at('interrupt', 19, 19.64);
      A.pop(tl, $('#nvic'), tCtl - 0.1, { from: 0.4, d: 0.5 });
      sfx('pop', tCtl, 0.3);
      A.arrow(tl, $('#nArr g'), at('runs', 20.5, 21.04), 0.5);
      A.flash(tl, $('#nvic'), at('first', 22, 22.6) - 0.1, 1.08);
      // every Task gets its own interrupt: H on 7, L on 2
      const tks = $$('#lad .tk');
      A.pop(tl, tks[0], at('every', 24, 24.56), { from: 0.3, d: 0.45 });
      A.pop(tl, tks[1], at('own', 25, 25.52), { from: 0.3, d: 0.45 });
      // releasing a Task lights its pending bit
      A.fadeUp(tl, $('#lPend'), at('releasing', 26, 26.72) - 0.1, { y: 8 });
      const pends = $$('#lad .pend'), tLight = at('lights', 27.5, 28.08);
      pends.forEach((p, k) => tl.from(p, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, tLight + k * 0.25));
      sfx('tick', tLight, 0.35);
      A.flash(tl, $('#nvic'), tLight, 1.08);
      A.pulse(tl, pends, tLight + 0.9, dur - tLight - 1.0, { to: 0.35 });

      // the Kernel's rung, above 7: its band glows; nothing a Task declares can mask it
      tl.from($('#band rect'), { scaleX: 0, svgOrigin: `700 ${KY}`, opacity: 0, duration: 0.6, ease: 'power2.out' }, cue.kern);
      sfx('shimmer', cue.kern, 0.3);
      A.flash(tl, $('#lad .rung[data-l="8"]'), at('kernel', cue.kern, 30.08), 1.06);
      A.fadeUp(tl, $('#lMask'), at('nothing', 32, 32.56), { y: 6, d: 0.4 });
      A.pulse(tl, $('#band'), cue.kern + 0.8, dur - cue.kern - 0.9, { to: 0.45 });
    },
  };
})(window);
