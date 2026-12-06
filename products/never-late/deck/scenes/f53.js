/* F53 · The Analyzer's verdict (S14.3)
   The analysis report prints row by row; control's response-time bar grows term by term (C, then the
   blocking from sensor's section, then overheads) up to the deadline D, leaving a sliver of green slack;
   the verdict line; then the PLACEHOLDER TIMING stamp slams in; then where the evidence lives. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, line, panel, stamp, g, P } = D;
  const W = 800, x0 = 80, sc = W / 250000;
  const n = v => Math.round(v * 10) / 10;
  const xC = x0, wC = n(25000 * sc), xB = x0 + n(25000 * sc), wB = n(212500 * sc), xO = x0 + n(237500 * sc), wO = n(12200 * sc);
  const SL = [['slack 300 cycles = 12 µs', 'slack:', 17.92], [' · PASS', 'passes,', 20.72], [' · utilisation 89%', 'eighty-nine', 21.76]];
  G.SCENES.F53 = {
    title: "The Analyzer's verdict",
    defaults: { duration: 35.2, cues: { slack: 16.4, stamp: 24, where: 30.52 } },
    svg: () =>
      g(panel(40, 50, 920, ['part0.control (level A, Priority 7): T=250000 D=250000', '  C=25000  B=212500 (from part0.sensor#cs:state)  O=8400  J=500  + intake/housekeeping 3300', '  R=249700  schedulable  slack=300'], { title: 'rsk analysis report — result: PASS', s: 13 }), { id: 'rep' }) +
      g(`<rect x="${x0}" y="210" width="${W}" height="34" rx="2" fill="none" stroke="${P.k}" stroke-width="1.5"/>`, { id: 'track' }) +
      g(`<rect x="${xC}" y="210" width="${wC}" height="34" fill="${P.pa}" opacity=".8"/>`, { id: 'bC' }) +
      g(`<rect x="${xB}" y="210" width="${wB}" height="34" fill="${P.ru}" opacity=".7"/>`, { id: 'bB' }) +
      g(`<rect x="${xO}" y="210" width="${wO}" height="34" fill="${P.s}" opacity=".7"/>`, { id: 'bO' }) +
      g(line(x0 + W, 196, x0 + W, 258, 'a', { sw: 3 }) + t(x0 + W, 190, 'D', { a: 'middle', s: 13, c: 'a', w: 700 }), { id: 'dm' }) +
      g(t(x0 + 40, 272, 'C', { a: 'middle', s: 12, c: 'pa' }), { id: 'lC' }) +
      g(t(x0 + 360, 272, 'B: sensor\'s section', { a: 'middle', s: 12, c: 'ru' }), { id: 'lB' }) +
      g(t(x0 + W - 20, 272, 'O, J', { a: 'end', s: 12, c: 's' }), { id: 'lO' }) +
      g(`<rect x="${x0 + n(249700 * sc)}" y="206" width="3" height="42" fill="${P.g}"/>`, { id: 'sliver' }) +
      g(D.arr(928, 268, 886, 250, 'g', { sw: 2, h: 8 }) + t(932, 276, 'slack', { s: 12, c: 'g', w: 700 }), { id: 'sltag' }) +
      g(`<text x="500" y="312" font-size="17" fill="${P.g}" text-anchor="middle" font-weight="700" xml:space="preserve">` +
        SL.map(([s], i) => `<tspan class="sg" data-i="${i}" fill-opacity="1">${D.e(s)}</tspan>`).join('') + '</text>', { id: 'slack' }) +
      g(stamp(500, 380, 'PLACEHOLDER TIMING: NOT EVIDENCE', 'a', { s: 20, r: -4 }), { id: 'stamp' }) +
      g(t(500, 470, 'target/xtask-verify/evidence/ (analysis-rta-*)  ·  cargo run -p rsk-analyzer -- --model … --manifest … --placeholders', { a: 'middle', s: 12, c: 'd', m: 1 }), { id: 'where' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n: nn } = ctx;
      const dur = nn ? nn.duration : 35.2;

      // opening: the report panel, row by row
      A.fadeIn(tl, $$('#rep > rect, #rep > text'), 0.1, 0.4);
      const pr = $$('#rep .pr');
      A.typeRow(tl, pr[0], at('control.', 2, 3.44) - 1.0, { d: 1.0, steps: 30 });
      sfx('type', at('control.', 2, 3.44) - 1.0, 0.25);

      // the bar: the track and D first, then C, the blocking B, the overheads
      const tOwn = at('own', 4, 4.88) - 0.4;
      A.fadeIn(tl, $('#track'), tOwn - 0.6, 0.4);
      tl.from($('#dm'), { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, tOwn - 0.5);
      A.typeRow(tl, pr[1], tOwn, { d: 1.8, steps: 40 });
      tl.from($('#bC rect'), { scaleX: 0, svgOrigin: `${xC} 0`, duration: 0.5, ease: 'power1.out' }, tOwn + 0.2);
      A.fadeIn(tl, $('#lC'), tOwn + 0.5, 0.3);
      const tBlk = at('blocking', 5, 5.96) - 0.1;
      tl.from($('#bB rect'), { scaleX: 0, svgOrigin: `${xB} 0`, duration: 1.4, ease: 'power1.inOut' }, tBlk);
      A.fadeIn(tl, $('#lB'), tBlk + 0.7, 0.4);
      sfx('whoosh', tBlk, 0.2);
      const tOv = at('overheads', 8, 8.88) - 0.1;
      tl.from($('#bO rect'), { scaleX: 0, svgOrigin: `${xO} 0`, duration: 0.45, ease: 'power1.out' }, tOv);
      A.fadeIn(tl, $('#lO'), tOv + 0.3, 0.3);
      sfx('tick', tOv + 0.4, 0.25);
      // 249,700 cycles … against 250,000
      const tR = at('two', 9.6, 10) - 0.1;
      A.typeRow(tl, pr[2], tR, { d: 0.9, steps: 24 });
      A.flash(tl, $('#dm'), at('deadline', 12.5, 13.68), 1.2);
      A.pulse(tl, $('#bB'), 14.4, cue.slack - 14.5, { to: 0.75 });

      // slack: the green sliver between R and D, and the verdict line part by part
      const s0 = cue.slack;
      tl.from($('#sliver rect'), { scaleY: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, s0);
      A.flash(tl, $('#sliver'), s0 + 0.5, 1.6);
      A.fadeIn(tl, $('#sltag'), s0 + 0.3, 0.3);
      tl.from($('#sltag'), { x: 12, y: 8, duration: 0.4, ease: 'power2.out' }, s0 + 0.3);
      sfx('ding', s0 + 0.1, 0.3);
      const sg = $$('#slack .sg');
      tl.from($('#slack'), { y: 10, duration: 0.5, ease: 'power2.out' }, s0 + 0.2);
      SL.forEach(([, w, fb], i) => tl.from(sg[i], { attr: { 'fill-opacity': 0 }, duration: 0.35 }, i ? at(w, s0, fb) - 0.15 : s0 + 0.2));
      A.pulse(tl, $('#sliver'), s0 + 1.2, cue.stamp - s0 - 1.3, { to: 0.4 });

      // stamp: placeholder timing, not evidence
      const st = cue.stamp;
      A.stamp(tl, $('#stamp'), st, sfx);
      A.shake(tl, $('#stamp'), at('placeholder', st, 26.08), 3);
      A.glow(tl, $$('#bC, #bB, #bO'), at('placeholder', st, 26.08), { from: 0.4, repeat: 2 });
      A.bob(tl, $('#stamp'), st + 3.2, cue.where - st - 3.3, 2);

      // where: the evidence path and how to rerun the Analyzer
      const w0 = cue.where;
      A.fadeUp(tl, $('#where'), w0, { y: 8 });
      A.flash(tl, $('#where'), at('rerun', w0, 33.4), 1.04);
      A.pulse(tl, $('#stamp'), w0 + 0.6, dur - w0 - 0.8, { to: 0.6 });
    },
  };
})(window);
