/* F34 · On the rig: the access matrix (S7.3)
   The --isolation Rig Report: a walker per Partition steps through its grid of forbidden addresses; every attempt
   with an address sparks (a skipped one dims); no walker survived, PASS. EasyDMA 5 refused / 2 accepted.
   Then the footprint: a 64-byte buffer between 8-byte guards, four transfers fill it, the guards stay untouched. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, g, rreport, spark, check, cross } = D;
  const W = [['part0.control', 'pa', 25], ['part1.log', 'pc', 24], ['part2.sampler', 'pb', 24]];
  const XF = ['SPIM0 · 8 Mbps', 'SPIM0 · 1 Mbps', 'SPIM0 · 125 kbps', 'SPIM1 · 8 Mbps'];

  G.SCENES.F34 = {
    title: 'On the rig: the access matrix',
    defaults: { duration: 36.96, cues: { fault: 8.36, dma: 18.08, foot: 22.88 } },
    svg: () =>
      g(rreport(30, 54, 940, 'cargo xtask hil --isolation', 'PASS', [], { date: '2026-11-29', h: 300 }), { id: 'rep' }) +
      W.map(([nm, c], i) => g(t(50, 120 + i * 50, nm, { s: 14, m: 1, c, w: 700 }), { id: 'wn' + i }) +
        g(Array.from({ length: 14 }, (_, k) => `<rect class="cell" x="${210 + k * 26}" y="${104 + i * 50}" width="20" height="20" rx="3" fill="#20242c" stroke="${P.k}"/>`).join(''), { id: 'cells' + i }) +
        `<circle id="wk${i}" cx="220" cy="${114 + i * 50}" r="6" fill="${P[c]}"/>`).join('') +
      W.map(([n, c, f], i) => g(Array.from({ length: 14 }, (_, k) => k === 13 && i === 1 ? '' : D.spark(220 + k * 26, 114 + i * 50, 'r', 7)).join(''), { id: 'sp' + i }) +
        g(t(590, 120 + i * 50, `27 attempts · ${f} with an address · ${f} faults`, { s: 13, c: 'p' }), { id: 'cnt' + i })).join('') +
      g(t(50, 268, 'each fault followed by END_JOB · skipped: no such window in this configuration · no walker survived an attempt', { s: 13, c: 'g' }), { id: 'sum' }) +
      g(t(50, 304, 'EasyDMA:', { s: 14, w: 700, c: 'p' }), { id: 'dmal' }) +
      g(t(130, 304, '5 of 5 bad requests refused · 2 of 2 good ones accepted', { s: 14, c: 'g' }), { id: 'dmat' }) +
      g([0, 1, 2, 3, 4].map(k => cross(510 + k * 22, 306, 'r', 16)).join(''), { id: 'dmax' }) +
      g([0, 1].map(k => check(630 + k * 22, 306, 'g', 16)).join(''), { id: 'dmak' }) +
      // the EasyDMA footprint
      g(`<rect id="gl" x="120" y="396" width="40" height="40" rx="3" fill="${P.g}" fill-opacity=".2" stroke="${P.g}" stroke-width="2"/>` +
        `<rect id="gr" x="480" y="396" width="40" height="40" rx="3" fill="${P.g}" fill-opacity=".2" stroke="${P.g}" stroke-width="2"/>` +
        t(140, 456, 'guard 8 B', { a: 'middle', s: 11, c: 'g' }) + t(500, 456, 'guard 8 B', { a: 'middle', s: 11, c: 'g' }), { id: 'guards' }) +
      g(`<rect id="buf" x="160" y="396" width="320" height="40" fill="${P.a}" fill-opacity=".45" stroke="${P.a}" stroke-width="2"/>` +
        `<rect id="xfer" x="161" y="397" width="318" height="38" fill="${P.a}" opacity="0"/>` +
        t(320, 422, '64-byte buffer', { a: 'middle', s: 13, c: 'i', w: 700 }), { id: 'bufg' }) +
      XF.map((s, i) => g(t(320, 386, s, { a: 'middle', s: 12, c: 'a', w: 700 }), { id: 'xl' + i, op: 0 })).join('') +
      g(t(560, 404, 'SPIM0 at 8 Mbps, 1 Mbps, 125 kbps · SPIM1 at 8 Mbps', { s: 13, c: 'p' }), { id: 'rates' }) +
      g(t(560, 428, 'guards untouched in all four', { s: 14, c: 'g', w: 700 }), { id: 'unt' }) + g(check(780, 432, 'g', 20), { id: 'fck' }) +
      g(t(560, 452, 'measurement configuration · 2026-12-04', { s: 12, c: 'd' }), { id: 'conf' }),

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.96;

      // the report opens with its ribbon; a walker per Partition and its grid
      tl.from($$('#rep > rect, #rep > circle, #rep > text'), { opacity: 0, duration: 0.45 }, 0.1);
      A.slideIn(tl, $('#rep .rib'), 0.5, { x: 24, d: 0.45 });
      sfx('whoosh', 0.1, 0.3);
      const wp = at('partition', 1, 1.92);
      [0, 1, 2].forEach(i => {
        A.slideIn(tl, $('#wn' + i), wp - 0.3 + i * 0.2, { x: -12, d: 0.4 });
        tl.from($$('#cells' + i + ' .cell'), { opacity: 0, duration: 0.2, stagger: 0.025 }, wp - 0.1 + i * 0.2);
      });
      // they walk the matrix: each walker steps across its cells, each cell lighting as it is tried
      const w0 = at('walks', 2, 2.56), w1 = 7.6, step = (w1 - w0) / 13;
      W.forEach(([nm, c], i) => {
        tl.from($('#wk' + i), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.3 }, w0 - 0.2);
        tl.to($('#wk' + i), { attr: { cx: 220 + 13 * 26 }, duration: w1 - w0, ease: 'steps(13)' }, w0);
        $$('#cells' + i + ' .cell').forEach((cl, k) => tl.to(cl, { attr: { stroke: P[c] }, duration: 0.12 }, w0 + k * step));
        tl.to($('#wk' + i), { opacity: 0, duration: 0.3 }, cue.fault - 0.3);
      });
      sfx('patter', w0, 0.18);

      // {fault}: every attempt with an address sparks, left to right; a few low zaps
      const f = cue.fault;
      [0, 1, 2].forEach(i => tl.from($$('#sp' + i + ' .spark'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.09, ease: 'back.out(3)' }, f + i * 0.12));
      [0, 0.6, 1.2].forEach(d => sfx('zap', f + d, 0.2));
      // the counts per walker as "ends the job" is said
      const ej = at('ends', f, 11.08);
      [0, 1, 2].forEach(i => A.fadeUp(tl, $('#cnt' + i), ej - 0.2 + i * 0.25, { y: 6, d: 0.45 }));
      // the skipped attempt dims on "skipped"
      const sk = at('skipped', f, 15.32);
      const skc = $$('#cells1 .cell')[13];
      tl.to(skc, { opacity: 0.3, attr: { 'stroke-dasharray': '3 3' }, duration: 0.4 }, sk);
      // the summary line reveals in three parts with the words
      const sum = $('#sum text');
      tl.fromTo(sum, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 70% 0 0)', duration: 0.6, ease: 'none', immediateRender: true }, ej + 0.6);
      tl.to(sum, { clipPath: 'inset(0 26% 0 0)', duration: 0.8, ease: 'none' }, at('the', ej, 12.32));
      const ns = at('survived', sk, 16.96);
      tl.to(sum, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'none' }, ns - 0.6);
      A.stamp(tl, $('#rep .stamp'), ns, sfx);
      A.pulse(tl, $$('#sp0, #sp1, #sp2'), f + 2.4, 4.8, { to: 0.5 });

      // {dma}: 5 bad requests refused, 2 good ones accepted
      const dm = cue.dma;
      A.fadeIn(tl, $('#dmal'), dm, 0.4);
      const dmt = $('#dmat text'), rf = at('refused', dm, 20.08), ac = at('accepted', rf, 22.04);
      tl.fromTo(dmt, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 48% 0 0)', duration: 0.6, ease: 'none', immediateRender: true }, dm + 0.4);
      tl.from($$('#dmax .x'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.12, ease: 'back.out(3)' }, rf - 0.3);
      sfx('blip', rf - 0.3, 0.3);
      tl.to(dmt, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'none' }, at('two', rf, 21.12));
      tl.from($$('#dmak .ck'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.15, ease: 'back.out(2)' }, ac - 0.4);
      sfx('ding', ac - 0.3, 0.35);

      // {foot}: the buffer between its guards; four transfers fill it; the guards stay untouched
      const ft = cue.foot;
      A.fadeUp(tl, $('#bufg'), ft, { y: 10 });
      sfx('whoosh', ft, 0.25);
      const gd = at('eight-byte', ft, 30.04);
      tl.from($$('#guards rect'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.15, ease: 'back.out(2)' }, gd - 0.3);
      tl.from($$('#guards text'), { opacity: 0, duration: 0.4 }, gd);
      sfx('pop', gd - 0.2, 0.25);
      const T = [at('transfer', ft, 27.56) + 0.1, at('three', gd, 32.24), at('rates', gd, 32.72) + 0.1, at('second', gd, 33.76)];
      const xf = $('#xfer'), XL = [0, 1, 2, 3].map(i => $('#xl' + i));
      T.forEach((tt, i) => {
        const d = i === 0 ? 0.6 : 0.35;
        tl.fromTo(xf, { scaleX: 0, opacity: 0.55 }, { scaleX: 1, svgOrigin: '161 0', duration: d, ease: 'power1.in', immediateRender: false }, tt);
        tl.to(xf, { opacity: 0, duration: 0.15 }, tt + d + 0.05);
        if (i < 3) tl.fromTo(XL[i], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, tt).to(XL[i], { opacity: 0, duration: 0.12 }, (T[i + 1] || tt + 0.6) - 0.1);
        else tl.fromTo(XL[i], { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, tt).to(XL[i], { opacity: 0, duration: 0.3 }, tt + 1.0);
        sfx('tick', tt, 0.25);
      });
      tl.from($('#buf'), { attr: { 'fill-opacity': 0.06 }, duration: 0.3 }, T[3] + 0.4);
      A.fadeIn(tl, $('#rates'), T[1] - 0.2, 0.4);
      A.fadeIn(tl, $('#conf'), T[3] + 0.3, 0.4);
      const gu = at('guards', T[3], 35.36);
      A.fadeUp(tl, $('#unt'), gu, { y: 6, d: 0.45 });
      A.glow(tl, $$('#guards rect'), gu, { from: 0.35, repeat: 2, d: 0.25 });
      A.pass(tl, $('#fck'), at('touched', gu, 36.24) - 0.2, sfx);
      A.bob(tl, $('#bufg'), ft + 0.8, Math.min(T[0] - ft - 1.0, 4.2), 2);
    },
  };
})(window);
