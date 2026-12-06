/* F53 · On the rig: stress (S11.5)
   The --stress Rig Report: PASS · PASS for the short and the hour-long run, the earlier-binary ribbon;
   the table fills; part0's rows get the green outline, the storm and Kernel-figure rows light in turn;
   then the Analyzer's verdict on the whole configuration, FAIL by design, and what the run claims. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, stamp, rreport, g } = D;
  const RH = 34, Y0 = 108;
  G.SCENES.F53 = {
    title: 'On the rig: stress',
    defaults: { duration: 46, cues: { res: 13.84, fail: 32.84 } },
    svg: () =>
      g(rreport(30, 54, 940, 'cargo xtask hil --stress', null, [], { h: 400, date: '2026-12-04' }), { id: 'rep' }) +
      g(`<rect x="40" y="${Y0 + 4 * RH - 22}" width="920" height="30" rx="4" fill="${P.a}" fill-opacity=".14"/>`, { id: 'hl' }) +
      g(stamp(640, 66, 'PASS · PASS', 'g', { s: 14 }), { id: 'pass' }) +
      g(N.tbl(46, Y0, [{ w: 400 }, { w: 250, m: 1, s: 12.5 }, { w: 250, m: 1, s: 12.5 }], [
        ['', 'short · 180 s', 'hour · 3,660 s'],
        ['pa|part0.control: Jobs · longest · WCRT', '18,000 · 0.767 · 8.717 ms', '366,000 · 0.767 · 8.717 ms'],
        ['pa|part0.echo', '5,999 · 0.319 · 9.128 ms', '121,999 · 0.375 · 9.128 ms'],
        ['pa|part0.sensor, longest response', '5.930 ms', '5.970 ms'],
        ['storm: intakes vs 15 ms MIT windows', '11,944 of ≤ 12,001', '242,850 of ≤ 244,001'],
        ['intake handler (bound 2,600 cycles)', '≤ 2,296 · 35.9 µs', '≤ 2,296'],
        ['largest release lag (bound 12,500)', '9,492', '10,708'],
        ['hold (bound 11,000)', '7,450 · 116.4 µs', '7,450']], { s: 13.5, rh: RH }), { id: 'tbl' }) +
      g(`<rect x="40" y="114" width="920" height="106" rx="6" fill="none" stroke="${P.g}" stroke-width="2.5"/>`, { id: 'p0' }) +
      g(t(46, 410, 'part1.log, part2.sampler: not schedulable', { s: 14, c: 'r' }), { id: 'ns' }) +
      g(stamp(470, 404, 'Analyzer: FAIL by design', 'r', { s: 13, r: -3 }), { id: 'fail' }) +
      g(t(620, 410, 'the claim: part0, with a 15 % margin', { s: 14, c: 'g', w: 700 }), { id: 'claim' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 46;
      const rows = $$('#tbl .trow'), cells = r => r.querySelectorAll('text');

      // opening: the report opens, its title prints, the ribbon slides in
      tl.from($('#rep .ttybg'), { scaleY: 0, svgOrigin: '500 54', opacity: 0, duration: 0.55, ease: 'power2.out' }, 0.05);
      sfx('whoosh', 0.05, 0.3);
      A.fadeIn(tl, $$('#rep circle'), 0.4, 0.3);
      tl.from($('#rep > text'), { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'steps(24)' }, 0.5);
      sfx('type', 0.5, 0.25);
      A.slideIn(tl, $('#rep .rib'), at('purpose.', 2, 2.32), { x: 30 });

      // the table fills as the trouble is named: header, part0's rows, the storm, the Kernel figures
      A.fadeIn(tl, $('#tbl > line'), 1.2, 0.4);
      A.fadeIn(tl, cells(rows[0])[0], 1.2, 0.3);
      const tLow = at('lower-criticality', 3, 3.44);
      A.lines(tl, rows.slice(1, 4), tLow, { per: 0.35 });
      sfx('type', tLow, 0.25);
      const tSt = at('storms', 6.8, 7.2);
      A.lines(tl, rows[4], tSt);
      A.lines(tl, rows.slice(5), tSt + 1.4, { per: 0.35 });
      sfx('type', tSt + 1.4, 0.2);
      // the two columns: three minutes, an hour; then both PASS
      const tShort = at('three', 11.3, 11.6), tHour = at('hour.', 12.6, 12.88);
      tl.from(cells(rows[0])[1], { opacity: 0, y: -6, duration: 0.35, ease: 'power2.out' }, tShort);
      tl.from(cells(rows[0])[2], { opacity: 0, y: -6, duration: 0.35, ease: 'power2.out' }, tHour);
      A.stamp(tl, $('#pass'), tHour + 0.35, sfx);

      // {res}: the protected Partition doesn't notice: part0's rows outlined green
      A.draw(tl, $('#p0 rect'), cue.res, { d: 0.7 });
      sfx('ding', cue.res + 0.4, 0.3);
      A.flash(tl, rows[1], at('control', 16.3, 16.56), 1.025);
      const tLong = at('longest', 20, 20.4), tW = at('eight', 24.8, 24.96);
      tl.to(cells(rows[1])[2], { fill: P.g, duration: 0.3, yoyo: true, repeat: 1 }, tLong);
      tl.to(cells(rows[1])[2], { scale: 1.06, transformOrigin: '0% 50%', duration: 0.3, yoyo: true, repeat: 1 }, tW);
      A.pulse(tl, $('#p0 rect'), cue.res + 1, 12, { to: 0.45 });
      // the storm row, then the intake handler, the lag, the hold, each against its bound
      const hl = $('#hl rect'), tStorm = at('storm', 26.5, 26.72);
      tl.from(hl, { opacity: 0, scaleX: 0, svgOrigin: '40 0', duration: 0.4, ease: 'power2.out' }, tStorm);
      A.flash(tl, rows[4], at('one', 27.9, 28.08), 1.025);
      const tK = [at('every', 29.6, 29.84), at('figure', 30.4, 30.56), at('inside', 31, 31.28)];
      tK.forEach((tk, k) => {
        tl.to(hl, { y: (k + 1) * RH, duration: 0.3, ease: 'power2.inOut' }, tk);
        tl.to(cells(rows[5 + k])[0], { fill: P.g, duration: 0.25 }, tk + 0.15);
      });
      sfx('ding', tK[2] + 0.3, 0.25);
      tl.to(hl, { opacity: 0, duration: 0.4 }, cue.fail);

      // {fail}: the configuration as a whole: two Partitions not schedulable, FAIL by design
      A.fadeUp(tl, $('#ns'), cue.fail + 0.25, { y: 8 });
      A.stamp(tl, $('#fail'), at('fail,', 35.9, 36.16) - 0.25, sfx);
      A.flash(tl, $('#ns'), at('unprotected', 38, 38.24), 1.04);
      // the claim: part0, with a 15 % margin
      const tCl = at('claims', 41.5, 41.84);
      A.slideIn(tl, $('#claim'), tCl, { x: 20 });
      tl.to($('#p0 rect'), { opacity: 1, strokeWidth: 4, duration: 0.3, yoyo: true, repeat: 1 }, at('protected', 42.4, 42.64));
      A.flash(tl, $('#claim'), at('fifteen', 44.2, 44.44), 1.05);
      sfx('ding', at('fifteen', 44.2, 44.44), 0.3);
      // idle: the verdicts breathe
      A.bob(tl, $('#pass'), 14.2, 17.5, 2);
      A.bob(tl, $('#fail'), 37, dur - 37.2, 2);
    },
  };
})(window);
