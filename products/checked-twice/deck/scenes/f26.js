/* F26 · On the rig: release timing (S5.5)
   The Rig Report prints: its ribbon, the two run columns, a live strip of stimulus pulses and DMA traffic,
   both runs PASS. {lag}: releases, lag and hold rows type in. {pulse}: pulses answered and the rest.
   {bars}: the hour run's lag and hold grow toward their bound markers. {wraps}: the 13 wraps cell lights,
   and a counter dial spins through its wraps. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, stamp, rreport, bound, g, P } = D;

  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };
  const live = () => t(640, 82, 'stimulus', { s: 11, c: 'a', w: 600 }) + '<g class="lpg">' +
    [...Array(8)].map((_, k) => `<rect class="lp" x="${694 + k * 12}" y="70" width="4" height="13" rx="1" fill="${P.a}" opacity=".25"/>`).join('') + '</g>' +
    t(802, 82, 'DMA', { s: 11, c: 's', w: 600 }) + '<g class="ldg">' +
    [...Array(6)].map((_, k) => `<rect class="ld" x="${834 + k * 19}" y="71" width="15" height="11" rx="2" fill="${P.s}" opacity=".22"/>`).join('') + '</g>';
  const dial = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#111318" stroke="${P.s}" stroke-width="2"/>` +
    [0, 90, 180, 270].map(d => { const a = d * Math.PI / 180; return `<line x1="${x + Math.sin(a) * (r - 5)}" y1="${y - Math.cos(a) * (r - 5)}" x2="${x + Math.sin(a) * r}" y2="${y - Math.cos(a) * r}" stroke="${P.s}" stroke-width="1.5"/>`; }).join('') +
    `<line class="hand" x1="${x}" y1="${y}" x2="${x}" y2="${y - r + 6}" stroke="${P.a}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.5" fill="${P.a}"/>`;

  G.SCENES.F26 = {
    title: 'On the rig: release timing',
    defaults: { duration: 43.44, cues: { lag: 11.04, pulse: 25.2, bars: 28.64, wraps: 34.4 } },
    svg: () =>
      g(rreport(30, 54, 940, 'cargo xtask hil --release-timing', null, [], { date: '2026-12-04', h: 340 }), { id: 'rep' }) +
      g(live(), { id: 'live' }) +
      g(stamp(560, 76, 'PASS · PASS', 'g', { s: 14, r: -3 }), { id: 'ps' }) +
      g(N.tbl(48, 106, [{ w: 400 }, { w: 250, m: 1, s: 13 }, { w: 250, m: 1, s: 13 }], [
        ['', 'short · 180 s', 'hour · 3,660 s'],
        ['periodic Releases, all at O + kT', '40,487', '823,330'],
        ['largest release lag (bound 12,500 cycles)', '7,986 · 124.8 µs', '8,866 · 138.5 µs'],
        ['hold: longest a Kernel interrupt waited (bound 11,000)', '6,821 · 106.6 µs', '6,980 · 109.1 µs'],
        ['stimulus pulses answered', '9,999 / 9,999', '203,333 / 203,333'],
        ['pulse to response, median', '2,380 µs', '2,450 µs'],
        ['counter wraps handled', '0', 'a|13'],
        ['compares left to hardware · closest', '237,527 · 2 ticks', '4,835,881 · 1 tick']], { s: 13.5, rh: 34 }), { id: 'tb' }) +
      g(bound(120, 430, 520, 8866, 12500, { l: 'hour: largest release lag', v: '8,866', b: '12,500 cycles' }), { id: 'b1' }) +
      g(bound(120, 494, 520, 6980, 11000, { l: 'hour: hold', v: '6,980', b: '11,000 cycles' }), { id: 'b2' }) +
      g(`<rect x="690" y="290" width="56" height="28" rx="6" fill="none" stroke="${P.a}" stroke-width="2.5"/>`, { id: 'wrect' }) +
      g(t(830, 452, '13 wraps:\nthe clock proof,\nmet in practice', { s: 14, c: 'a', w: 700 }), { id: 'wtext' }) +
      g(dial(780, 470, 20), { id: 'dial' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 43.44;
      const rows = $$('#tb .trow');
      const cells = i => [...rows[i].querySelectorAll('text')];
      const typeIn = (els, at0, d = 0.45, st = 0.12) => tl.from(els, { clipPath: 'inset(0 100% 0 0)', duration: d, ease: 'steps(14)', stagger: st }, at0);

      // the report opens; the ribbon is there from the start
      A.fadeIn(tl, [$('#rep .ttybg'), ...$$('#rep > circle')], 0.1, 0.4);
      typeIn($('#rep > text'), 0.35, 0.7);
      sfx('type', 0.35, 0.3);
      A.slideIn(tl, $('#rep .rib'), 0.9, { x: 30 });
      A.draw(tl, $('#tb > line'), 1.3, { d: 0.6 });
      A.fadeUp(tl, cells(0)[1], at('three', 0, 2.64) - 0.1, { y: 6 });
      A.fadeUp(tl, cells(0)[2], at('hour', 3, 4.16) - 0.1, { y: 6 });

      // the live strip: stimulus pulsing, DMA chaining, until the end
      const s0 = at('stimulus', 4, 5.12), d0 = at('d-m-a', 6, 6.56), end = dur - 0.3;
      A.fadeIn(tl, [$('#live > text'), $('#live .lpg')], s0, 0.3);
      const lp = $$('#live .lp'), ld = $$('#live .ld');
      for (let k = 0, tt = s0 + 0.2; tt < end - 0.2; k++, tt += 0.2) tl.to(lp[k % lp.length], { opacity: 1, duration: 0.09, yoyo: true, repeat: 1 }, tt);
      for (let k = 0, tt = d0; tt < end - 0.4; k++, tt += 0.3) tl.to(ld[k % ld.length], { opacity: 0.85, duration: 0.15, yoyo: true, repeat: 1 }, tt);
      A.fadeIn(tl, [$$('#live > text')[1], $('#live .ldg')], d0 - 0.2, 0.3);

      // both runs pass
      A.stamp(tl, $('#ps'), at('both', 8, 9.2), sfx);

      // {lag}: the hour column lights; releases, lag, hold type in
      A.glow(tl, cells(0)[2], cue.lag, { from: 0.4, d: 0.25, repeat: 2 });
      typeIn(cells(1), at('eight', cue.lag, 12.4));
      sfx('type', at('eight', cue.lag, 12.4), 0.3);
      typeIn(cells(2), at('largest', cue.lag, 18.4));
      sfx('type', at('largest', cue.lag, 18.4), 0.3);
      typeIn(cells(3), at('ninety-five', cue.lag, 23.8) + 0.1);

      // {pulse}: every pulse answered, then the rest of the rows
      typeIn(cells(4), cue.pulse);
      sfx('type', cue.pulse, 0.3);
      [5, 6, 7].forEach((i, k) => typeIn(cells(i), cue.pulse + 0.9 + k * 0.55, 0.35, 0.08));

      // {bars}: the hour run's lag and hold as bars growing toward their bounds
      const bar = (id, t0, d) => {
        const b = $(id + ' .bnd'), f = b.querySelector('.bfill'), tx = b.querySelectorAll('text');
        tl.from([b.querySelector('rect'), b.querySelector('line'), tx[0], tx[2]], { opacity: 0, duration: 0.35 }, t0);
        tl.from(f, { scaleX: 0, svgOrigin: `${f.getAttribute('x')} 0`, duration: d, ease: 'power2.out' }, t0 + 0.2);
        tl.from(tx[1], { opacity: 0, y: -4, duration: 0.3 }, t0 + 0.2 + d * 0.85);
        sfx('whoosh', t0 + 0.2, 0.22);
      };
      bar('#b1', cue.bars, 1.2);
      bar('#b2', at('kernel', cue.bars, 29.6), 1.6);
      A.flash(tl, $('#b2 .bnd line'), at('bound', cue.bars + 3, 33.44), 1.3);

      // {wraps}: the 13 lights up; the counter dial wraps 13 times; the proof meets the real clock
      A.draw(tl, $('#wrect rect'), cue.wraps, { d: 0.5 });
      A.glow(tl, cells(6)[2], cue.wraps + 0.3, { from: 0.4, d: 0.2, repeat: 4 });
      A.pop(tl, $('#dial'), cue.wraps + 0.2, { d: 0.4 });
      tl.to($('#dial .hand'), { rotation: 13 * 360, svgOrigin: '780 470', duration: 2.0, ease: 'power1.inOut' }, cue.wraps + 0.5);
      sfx('shimmer', cue.wraps + 0.5, 0.3);
      A.fadeUp(tl, $('#wtext'), cue.wraps + 0.7, { y: 8 });
      A.glow(tl, $('#wtext'), at('proof', cue.wraps, 37.52), { from: 0.55, d: 0.3, repeat: 2 });

      // idle: the wraps box breathes, the dial hand keeps turning slowly
      idle(tl, $('#wrect rect'), { opacity: 0.4 }, at('happen', cue.wraps, 38.6) - 4.2, end, 0.8);
      tl.to($('#dial .hand'), { rotation: '+=360', svgOrigin: '780 470', duration: end - (cue.wraps + 2.6), ease: 'none' }, cue.wraps + 2.6);
    },
  };
})(window);
