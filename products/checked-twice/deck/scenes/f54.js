/* F54 · On the rig: the numbers the theorem takes (S11.6)
   The measure-configuration report prints, PASS, ribbon; its numbers drop into hypothesis 3's padlock.
   --cycles: two Tasks spin the same loop, one preempted (its bar splits around a Kernel entry).
   The variants: floating point passes, the plain variant FAILS and stays open (red dot); Δ_entry. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, trust, rreport, g } = D;
  G.SCENES.F54 = {
    title: 'On the rig: the numbers the theorem takes',
    defaults: { duration: 39.28, cues: { cyc: 11.6, var: 20.4 } },
    svg: () =>
      g(rreport(30, 54, 440, 'measure configuration', 'PASS', ['Releases ............ 40,495', 'largest lag ......... 5,964 · 93.2 µs', 'hold ................ 5,784 · 90.4 µs', 'pulses answered ..... 9,999 / 9,999', 'median latency ...... 110 µs'], { s: 13, h: 184, date: '2026-12-04' }), { id: 'rep' }) +
      D.arrG('dn', 64, 248, 64, 298, 'a') +
      g(trust(54, 318, { s: 1.2, l: 'hypothesis 3: Kernel sections within their measured bounds', ls: 13 }), { id: 'lock' }) +
      // --cycles
      g(box(500, 54, 470, 140, 's', { fo: 0.05 }), { id: 'cbox' }) +
      g(t(516, 80, '--cycles: the same spin, twice', { s: 14, w: 700, c: 's' }), { id: 'ctit' }) +
      g(box(516, 96, 200, 30, 'pa', { fo: 0.5, rx: 4, l: 'control: not preempted', ls: 12 }), { id: 'cc' }) +
      g(box(516, 136, 90, 30, 'pc', { fo: 0.5, rx: 4 }), { id: 'cA' }) +
      g(box(612, 136, 20, 30, 'ru', { fo: 0.6, rx: 2 }), { id: 'cK' }) +
      g(box(638, 136, 110, 30, 'pc', { fo: 0.5, rx: 4, l: 'log', ls: 12 }), { id: 'cB' }) +
      g(t(764, 116, 'accounts\nshould agree', { s: 13, c: 'p' }), { id: 'agree' }) +
      // the variants
      g(N.tbl(500, 230, [{ w: 170 }, { w: 90 }, { w: 210 }], [['variant', 'verdict', 'difference'], ['plain', 'r|FAIL · open', '12.14 % vs 10 %'], ['floating point', 'g|pass', '10.86 % vs 15 %'], ['older, shorter spin', 'g|pass', '5.30 % vs 10 %']], { s: 13.5, rh: 30 }), { id: 'tbl' }) +
      g(`<circle cx="958" cy="256" r="7" fill="${P.r}"/>`, { id: 'dot' }) +
      g(t(500, 362, 'a Job\'s account includes Kernel entries that interrupt it without a switch', { s: 12.5, c: 'd' }), { id: 'n1' }) +
      g(t(500, 377.6, '(about 3,500–3,700 cycles each); a change to the judgement is queued', { s: 12.5, c: 'd' }), { id: 'n2' }) +
      g(pill(500, 410, 'Δ_entry: 2,837 cycles plain · 2,965 FP', 'a', { s: 13 }), { id: 'pill' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 39.28;
      const pr = $$('#rep .pr');

      // the measurement configuration's report: opens, prints, PASS, ribbon
      tl.from($('#rep .ttybg'), { scaleY: 0, svgOrigin: '250 54', opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.05);
      sfx('whoosh', 0.05, 0.25);
      A.fadeIn(tl, $$('#rep > circle'), 0.35, 0.3);
      tl.from($('#rep > text'), { clipPath: 'inset(0 100% 0 0)', duration: 0.5, ease: 'steps(20)' }, 0.4);
      const tCfg = at('configuration', 2, 2.4);
      A.lines(tl, pr, tCfg, { per: 0.22 });
      sfx('type', tCfg, 0.25);
      A.stamp(tl, $('#rep .stamp'), at('measuring:', 3.5, 3.68), sfx);
      A.slideIn(tl, $('#rep .rib'), 4.2, { x: 24 });
      // each number as it is spoken
      A.flash(tl, pr[0], at('forty', 4.6, 4.8), 1.05);
      A.flash(tl, pr[1], at('ninety-three', 7.5, 7.76), 1.05);
      A.flash(tl, pr[2], at('ninety.', 10.2, 10.48) - 0.2, 1.05);
      // the numbers feed the theorem: the arrow drops into hypothesis 3's padlock
      const tDn = at('ninety.', 10.2, 10.48) + 0.25;
      A.arrow(tl, $('#dn'), tDn, 0.4);
      tl.from($('#lock .trust'), { y: '-=26', opacity: 0, duration: 0.45, ease: 'bounce.out' }, tDn + 0.35);
      A.fadeIn(tl, $('#lock > text'), tDn + 0.5, 0.4);
      sfx('door', tDn + 0.6, 0.3);

      // {cyc}: two Tasks spin the same loop, one preempted
      A.fadeIn(tl, $('#cbox'), cue.cyc, 0.4);
      tl.from($('#cbox rect'), { scaleY: 0, svgOrigin: '735 54', duration: 0.45, ease: 'power2.out' }, cue.cyc);
      A.fadeUp(tl, $('#ctit'), cue.cyc + 0.2, { y: 6 });
      sfx('whoosh', cue.cyc, 0.25);
      const tSpin = at('spin', 15.4, 15.68), tPre = at('preempted,', 17.3, 17.52);
      // both bars grow together; log's second half starts right behind its first (no gap yet)
      tl.from($('#cc rect'), { scaleX: 0, svgOrigin: '516 0', duration: 2.2, ease: 'none' }, tSpin - 0.4);
      A.fadeIn(tl, $('#cc text'), tSpin + 1.2, 0.3);
      tl.from($('#cA rect'), { scaleX: 0, svgOrigin: '516 0', duration: 0.95, ease: 'none' }, tSpin - 0.4);
      tl.from($('#cB rect'), { scaleX: 0, svgOrigin: '638 0', duration: 1.25, ease: 'none' }, tSpin + 0.55);
      tl.from($('#cB'), { x: -32, duration: 0.4, ease: 'power2.out' }, tPre);
      // preempted: the bar splits and a Kernel entry pops into the gap
      A.pop(tl, $('#cK'), tPre + 0.15, { from: 0.2, d: 0.35 });
      A.fadeIn(tl, $('#cB text'), tPre + 0.3, 0.3);
      sfx('zap', tPre + 0.15, 0.3);
      A.fadeUp(tl, $('#agree'), at('accounts', 18.7, 18.92), { y: 8 });
      A.flash(tl, $('#cK'), at('agree.', 19.5, 19.68), 1.3);

      // {var}: the variants table
      const rows = $$('#tbl .trow'), cell = (r, j) => rows[r].querySelectorAll('text')[j];
      A.fadeIn(tl, $('#tbl > line'), cue.var, 0.4);
      A.lines(tl, rows[0], cue.var);
      // floating point: they do
      const tFP = at('floating', 20.6, 20.76), tDo = at('do.', 21.6, 21.76);
      A.lines(tl, rows[2], tFP);
      tl.from(cell(2, 1), { opacity: 0, scale: 1.8, transformOrigin: '0% 50%', duration: 0.3, ease: 'back.out(2)' }, tDo);
      sfx('ding', tDo, 0.3);
      A.lines(tl, rows[3], tDo + 0.45);
      tl.from(cell(3, 1), { opacity: 0, duration: 0.3 }, tDo + 0.45);
      // plain: they don't, by twelve percent against ten: FAIL, open, its red dot
      const tPl = at('plain', 22.6, 22.8), tDont = at('don\'t,', 23.7, 23.92);
      A.lines(tl, rows[1], tPl);
      tl.from(cell(1, 1), { opacity: 0, scale: 1.8, transformOrigin: '0% 50%', duration: 0.3, ease: 'back.out(2)' }, tDont);
      A.fail(tl, $('#dot'), tDont + 0.1, sfx);
      A.flash(tl, cell(1, 2), at('twelve', 24.6, 24.72), 1.12);
      A.flash(tl, cell(1, 2), at('ten:', 26.5, 26.72), 1.12);
      // why: Kernel entries that interrupt it without a switch (the Kernel slice in --cycles lights again)
      A.fadeUp(tl, $('#n1'), at('job\'s', 27.4, 27.68), { y: 6 });
      A.flash(tl, $('#cK'), at('entries', 29.5, 29.68), 1.35);
      // open, and a change to the judgement is queued; the failure stays a failure
      A.flash(tl, cell(1, 1), at('open,', 32.8, 32.96), 1.15);
      A.fadeUp(tl, $('#n2'), at('change', 33.6, 33.76), { y: 6 });
      // the difference per entry becomes a parameter: Δ_entry
      A.pop(tl, $('#pill'), at('difference', 35.8, 36) + 0.1, { from: 0.5, d: 0.45 });
      sfx('pop', at('difference', 35.8, 36) + 0.1, 0.3);
      A.flash(tl, $('#pill'), at('parameter', 37.4, 37.6), 1.06);

      // idle: the open failure's dot keeps pulsing; the padlock and the PASS breathe
      const dot = $('#dot circle'), t0 = tDont + 0.9, len = dur - 0.2 - t0;
      let r = Math.floor(len / 0.6) - 1; if (r % 2 === 0) r--;
      tl.to(dot, { scale: 1.45, transformOrigin: '50% 50%', duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: Math.max(1, r) }, t0);
      A.bob(tl, $('#lock'), tDn + 1.2, cue.var - tDn - 1.4, 2);
      A.bob(tl, $('#rep .stamp'), 4.5, 6.5, 2);
      A.pulse(tl, $('#cK rect'), at('agree.', 19.5, 19.68) + 0.6, 9, { to: 0.5 });
    },
  };
})(window);
