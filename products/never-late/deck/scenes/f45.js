/* F45 · An interrupt-released Task (S13.1)
   The peripheral chips for QEMU and the nRF52840 fill row by row, the Kernel owns the rest; part1's window and
   pulse's binding; then an interrupt travels the intake chain (interrupt → timestamp → mask line → check MIT →
   release pulse), each box lighting as it is named; then pulse's body acknowledges the event, and the 18 ms timer
   line lands green. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, arr, rs, g } = D;
  const Q = ['CMSDK_TIMER0', 'CMSDK_TIMER1', 'CMSDK_DUALTIMER', 'CMSDK_UART0', 'CMSDK_UART1', 'CMSDK_GPIO0'];
  const NR = ['GPIOTE', 'P0', 'SPIM0', 'TIMER1', 'RTC1', 'PWM0', 'SAADC', 'UARTE0'];
  const CH = ['interrupt', 'timestamp', 'mask line', 'check MIT', 'release pulse'];
  const cx = i => 40 + i * 150 + 68;

  G.SCENES.F45 = {
    title: 'An interrupt-released Task',
    defaults: { duration: 40.56, cues: { own: 10.72, intake: 19.6, ack: 28.08 } },
    svg: () =>
      g(t(40, 62, 'QEMU', { s: 13, c: 's', w: 700 }), { id: 'ql' }) +
      Q.map((p, i) => g(pill(100 + i * 140, 46, p, i === 2 ? 'pc' : 's', { s: 11, h: 24, w: 132, m: 1 }), { cls: 'qp', id: i === 2 ? 'dual' : null })).join('') +
      g(t(40, 98, 'nRF52840', { s: 13, c: 's', w: 700 }), { id: 'nl' }) +
      NR.map((p, i) => g(pill(124 + i * 82, 82, p, 's', { s: 11, h: 24, w: 76, m: 1 }), { cls: 'np' })).join('') +
      g(t(800, 98, '… Kernel owns the rest', { s: 12, c: 'ru' }), { id: 'kr' }) +
      g(box(40, 130, 300, 70, 'pc', { fo: 0.06 }) + t(56, 156, 'part1 · peripherals = [CMSDK_DUALTIMER]', { s: 12, m: 1 }), { id: 'p1' }) +
      g(t(56, 182, 'window 0x40002000 · 4 KiB', { s: 13, c: 'pc', m: 1, w: 700 }), { id: 'p1w' }) +
      g(t(360, 160, 'task pulse (sporadic, binds = CMSDK_DUALTIMER, mit = 15.ms(), …)', { s: 12, m: 1, c: 'p' }), { id: 'bind' }) +
      CH.map((s, i) => g(box(40 + i * 150, 230, 136, 50, 'ru', { l: s, ls: 14 }), { cls: 'cb' })).join('') +
      [0, 1, 2, 3].map(i => g(arr(178 + i * 150, 255, 188 + i * 150, 255, 'ru', { h: 6 }), { cls: 'ca' })).join('') +
      g(arr(cx(4), 226, cx(4), 202, 'a', { sw: 2.5, h: 8 }), { id: 'relA' }) +
      g(`<circle cx="${cx(0)}" cy="230" r="9" fill="${D.P.ru}" fill-opacity=".35"/><circle cx="${cx(0)}" cy="230" r="5" fill="${D.P.ru}"/>`, { id: 'dot' }) +
      g(rs(40, 310, ['pub fn pulse(mut cx: rsk_ctx::Pulse) {', '    pulse_source::acknowledge();   // TIMER1_INTCLR = 1', '    cx.count.with(|c| *c = c.saturating_add(1));', '}'], { s: 13, hl: [1] }), { id: 'code' }) +
      g(t(620, 330, 'the Job acknowledges the event itself:\nthe Kernel knows nothing about\nthe timer\'s registers', { s: 13, c: 'p' }), { id: 'n1' }) +
      g(t(620, 400, 'line unmasks one MIT after the event', { s: 13, c: 'ru' }), { id: 'n2' }) +
      g(t(40, 450, 'log starts the timer in its first Job: 18 ms per tick > 15 ms MIT → every event accepted', { s: 14, c: 'g' }), { id: 'gl' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 40.56;

      // opening: the QEMU row fills, then the nRF52840 row; the Kernel owns the rest
      const q0 = at('peripherals', 0.5, 1.36) - 0.4;
      A.fadeIn(tl, $('#ql'), q0, 0.4);
      tl.from($$('.qp'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)', stagger: 0.12 }, q0 + 0.2);
      sfx('pop', q0 + 0.2, 0.25);
      const n0 = at('becomes', q0, 3.28);
      A.fadeIn(tl, $('#nl'), n0, 0.4);
      tl.from($$('.np'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)', stagger: 0.1 }, n0 + 0.2);
      sfx('pop', n0 + 0.2, 0.25);
      A.flash(tl, $('#dual'), at('only', n0, 6.08), 1.12);
      A.fadeUp(tl, $('#kr'), at('kernel', n0, 8.72) - 0.1, { y: 6 });

      // own: part1 owns the dual timer, a 4 KiB window; pulse binds its interrupt with a 15 ms MIT
      const o = cue.own;
      A.slideIn(tl, $('#p1'), o, { x: -24 });
      sfx('whoosh', o, 0.25);
      const du = at('dual', o, 12.16);
      A.flash(tl, $('#dual'), du - 0.1, 1.15);
      A.glow(tl, $('#dual'), du + 0.3, { from: 0.5, repeat: 2 });
      A.fadeUp(tl, $('#p1w'), at('four-kilobyte', du, 13.32) - 0.1, { y: 6 });
      const pu = at('pulse', du, 15.16);
      A.typeRow(tl, $('#bind'), pu - 0.1, { d: 2.6, steps: 40 });
      sfx('type', pu, 0.25);
      A.bob(tl, $('#p1'), pu + 0.5, cue.intake - pu - 0.6, 2);

      // intake: the chain appears dim; an interrupt travels through it and each box lights as it is named
      const c = cue.intake, cbs = $$('.cb'), cas = $$('.ca');
      tl.fromTo(cbs, { opacity: 0 }, { opacity: 0.35, duration: 0.4, stagger: 0.08, immediateRender: true }, c);
      tl.fromTo(cas, { opacity: 0 }, { opacity: 0.35, duration: 0.4, stagger: 0.08, immediateRender: true }, c + 0.05);
      const fi = at('fires', c, 19.92);
      const T = [fi, at('timestamps', fi, 23.12), at('masks', fi, 23.88), at('checks', fi, 25.2), at('releases', fi, 26.56)];
      const dot = $('#dot');
      A.pop(tl, dot, fi - 0.1, { d: 0.35 });
      sfx('zap', fi, 0.25);
      T.forEach((tt, i) => {
        if (i) {
          tl.to(dot, { x: cx(i) - cx(0), duration: 0.35, ease: 'power2.inOut' }, tt - 0.3);
          tl.to(cas[i - 1], { opacity: 1, duration: 0.25 }, tt - 0.3);
        }
        tl.to(cbs[i], { opacity: 1, duration: 0.25 }, tt - 0.05);
        tl.to(cbs[i].querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.25, yoyo: true, repeat: 1 }, tt - 0.05);
        A.flash(tl, cbs[i], tt - 0.05, 1.06);
      });
      sfx('tick', T[1], 0.25);
      sfx('tick', T[3], 0.25);
      A.flash(tl, cbs[0], at('takes', fi, 22.08) - 0.1, 1.06);
      tl.to(dot, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.3 }, T[4] + 0.15);
      A.arrow(tl, $('#relA g'), T[4] + 0.1, 0.35);
      sfx('tick', T[4] + 0.1, 0.35);
      A.pulse(tl, $('#relA'), T[4] + 0.6, cue.ack - T[4] - 0.7, { to: 0.4 });

      // ack: pulse's body acknowledges the event itself; the line unmasks one MIT later; 18 ms > 15 ms → accepted
      const k = cue.ack;
      A.fadeIn(tl, $('#code .rsbg'), k, 0.35);
      A.lines(tl, $$('#code .rl'), k + 0.1, { per: 0.18 });
      sfx('type', k + 0.1, 0.25);
      tl.from($('#code .rhl'), { scaleX: 0, svgOrigin: '46 0', duration: 0.5, ease: 'power2.out' }, at('acknowledges', k, 28.6));
      A.fadeUp(tl, $('#n1'), at('because', k, 31.08) - 0.1, { y: 8 });
      A.fadeUp(tl, $('#n2'), at('registers', k, 33.52), { y: 6 });
      const tk = at('timer', 34, 34.64);
      A.typeRow(tl, $('#gl'), tk - 0.1, { d: 1.6, steps: 40 });
      const ac = at('accepted', tk, 39.76);
      A.flash(tl, $('#gl'), ac - 0.1, 1.04);
      sfx('ding', ac, 0.35);
      A.pulse(tl, $$('.cb'), k + 1, ac - k - 1.4, { to: 0.7 });
    },
  };
})(window);
