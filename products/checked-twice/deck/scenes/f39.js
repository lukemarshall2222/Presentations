/* F39 · Reset, and checksums (S8.5)
   A reset timeline: PRIMASK held from the reset's first action to start's clear, instant 0 only at start.
   Then the CRC card: the Kernel's and the Config_Checker's checksums converge on one Lean definition. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, pill, arr, line, ecard, check, g, P } = D;
  const x0 = 80, W = 840;
  G.SCENES.F39 = {
    title: 'Reset, and checksums',
    defaults: { duration: 27.52, cues: { crc: 17.84 } },
    svg: () =>
      g(line(x0, 130, x0 + W, 130, 'k', { sw: 2 }), { id: 'axis' }) +
      g(t(x0, 92, 'reset', { s: 13, c: 'd' }), { id: 'lReset' }) +
      g(t(x0 + 240, 92, 'boot checks', { s: 13, c: 'd' }), { id: 'lBoot' }) +
      g(t(x0 + 600, 92, 'start', { s: 13, c: 'd' }), { id: 'lStart' }) +
      g(`<rect x="${x0}" y="108" width="620" height="16" rx="4" fill="${P.ru}" fill-opacity=".5"/>`, { id: 'bar' }) +
      g(t(x0 + 10, 121, 'PRIMASK held', { s: 12, c: 'i', w: 700 }), { id: 'barlab' }) +
      g(line(x0 + 620, 100, x0 + 620, 140, 'a', { sw: 2 }) + t(x0 + 640, 92, 'instant 0', { s: 13, c: 'a', w: 700 }), { id: 'zero' }) +
      g(ecard(40, 160, 920, 'PRIMASK is held from the reset\'s first action to the start\'s clear; instant 0 comes only after a boot that passed.', 'VLX', { s: 14 }), { id: 'card1' }) +
      g(N.path('reset_bracket · the Link_Checker checks Reset masks first in each binary', 40, 240), { id: 'path1' }) +
      g(ecard(40, 270, 920, 'The Kernel\'s and the Config_Checker\'s CRC-32 cover a stated image, every field once and in order.', 'VL', { s: 14 }), { id: 'card2' }) +
      g(N.path('Tools/CrcSpec.lean · Sched/CrcImage.lean', 40, 350), { id: 'path2' }) +
      // the two checksums converging on one Lean definition
      g(pill(150, 425, 'Kernel CRC-32', 'ru', { s: 13, w: 200 }), { id: 'crcK' }) +
      g(pill(650, 425, 'Config_Checker CRC-32', 'l', { s: 13, w: 210 }), { id: 'crcC' }) +
      g(arr(354, 440, 396, 440, 'ru'), { id: 'aK' }) + g(arr(646, 440, 604, 440, 'l'), { id: 'aC' }) +
      g(box(400, 410, 200, 60, 'ln', { fo: 0.12 }) + t(500, 436, 'crc32 (one definition)', { a: 'middle', s: 13, c: 'ln', w: 700 }) +
        t(500, 456, 'Lean', { a: 'middle', s: 12, c: 'd' }), { id: 'lean' }) +
      g(check(500, 500, 'g', 22), { id: 'ck' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 27.52;

      // the empty timeline
      A.draw(tl, $('#axis line'), 0.1, { d: 0.6 });
      sfx('whoosh', 0.1, 0.25);
      // reset: the bar starts at the reset's first action and grows until start clears it
      const tReset = at('reset\'s', 1, 1.88), tStart = at('start', 3, 3.92), tClear = at('clears', 4, 4.32);
      A.fadeUp(tl, $('#lReset'), at('from', 1, 1.44) - 0.1, { y: 6, d: 0.4 });
      tl.from($('#bar rect'), { scaleX: 0, svgOrigin: `${x0} 0`, duration: tClear + 0.4 - tReset, ease: 'none' }, tReset);
      A.fadeIn(tl, $('#barlab'), tReset + 0.3, 0.4);
      A.fadeUp(tl, $('#lBoot'), tReset + 0.9, { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#lStart'), tStart, { y: 6, d: 0.4 });
      sfx('tick', tStart, 0.3);
      // interrupts stay masked: the bar glows
      A.glow(tl, $('#bar'), at('masked', 5, 6.32) - 0.3, { from: 0.45, d: 0.3, repeat: 2 });
      // instant 0 lands only at start, after a boot that passed its checks
      const tZero = at('zero', 7, 7.6);
      tl.from($('#zero line'), { scaleY: 0, svgOrigin: `${x0 + 620} 140`, duration: 0.35, ease: 'back.out(2)' }, tZero);
      A.fadeUp(tl, $('#zero text'), tZero + 0.1, { y: -8, d: 0.4 });
      sfx('pop', tZero, 0.3);
      A.flash(tl, $('#lBoot'), at('boot', 8.5, 9.12), 1.15);
      A.flash(tl, $('#zero text'), at('passed', 9, 9.68), 1.15);
      // the first card; the link checker's badge on its words
      const tC1 = at('checks', 9.5, 10.24) + 0.3;
      A.fadeUp(tl, $('#card1'), tC1, { y: 12 });
      sfx('flip', tC1, 0.3);
      const b1 = $$('#card1 .bdg');
      A.pop(tl, b1[0], tC1 + 0.4, { d: 0.35 }); A.pop(tl, b1[1], tC1 + 0.6, { d: 0.35 });
      const tLink = at('link', 11, 11.48);
      A.pop(tl, b1[2], tLink, { d: 0.4 });
      A.fadeIn(tl, $('#path1'), tLink + 0.4, 0.5);
      A.glow(tl, b1[2], at('reset', 14, 14.72), { from: 0.4, d: 0.25, repeat: 4 });
      A.pulse(tl, $('#bar'), tLink + 1.6, cue.crc - tLink - 1.8, { to: 0.6 });

      // {crc}: the second card; two checksum chips converge on one Lean definition
      A.fadeUp(tl, $('#card2'), cue.crc, { y: 12 });
      sfx('flip', cue.crc, 0.3);
      $$('#card2 .bdg').forEach((b, k) => A.pop(tl, b, cue.crc + 0.5 + k * 0.2, { d: 0.35 }));
      A.fadeIn(tl, $('#path2'), cue.crc + 0.9, 0.5);
      const tK = at('kernel\'s', 17.8, 18.08), tCC = at('config', 19, 19.44);
      tl.from($('#crcK'), { x: -110, opacity: 0, duration: 0.5, ease: 'power2.out' }, tK);
      tl.from($('#crcC'), { x: 110, opacity: 0, duration: 0.5, ease: 'power2.out' }, tCC);
      sfx('pop', tK, 0.25); sfx('pop', tCC, 0.25);
      const tSame = at('same', 21, 21.68);
      A.pop(tl, $('#lean'), tSame, { from: 0.6, d: 0.5 });
      sfx('whoosh', tSame, 0.25);
      const tBoth = at('both', 24, 24.96);
      A.arrow(tl, $('#aK g'), tBoth, 0.35);
      A.arrow(tl, $('#aC g'), tBoth + 0.15, 0.35);
      const tLean = at('lean', 26, 26.32);
      A.glow(tl, $('#lean'), tLean - 0.6, { from: 0.55, d: 0.2, repeat: 2 });
      A.pass(tl, $('#ck'), tLean, sfx);
      // idle: the chips lean in while they wait
      A.bob(tl, $('#crcK'), tCC + 0.6, tBoth - tCC - 0.8, 2);
      A.bob(tl, $('#crcC'), tCC + 1.0, tBoth - tCC - 1.2, 2);
      A.pulse(tl, $('#bar'), cue.crc + 0.5, Math.min(4.8, dur - cue.crc - 0.8), { to: 0.7 });
    },
  };
})(window);
