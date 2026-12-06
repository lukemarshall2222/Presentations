/* F10 · Kani: every input, bit for bit, at one size (S1.5)
   The harness types in and kani::any() lights up, fanning out into a cloud of u32 values; the compiled function
   becomes one formula, CBMC sweeps it and finds no counterexample; the three properties, and the dashed
   (bounded) Kani bracket lands on Compiled code, its dashes marching. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, check, rs, ladder5, bracket, g } = D;
  const CODE = ['#[kani::proof]', 'fn uj_007_frame_layout() {', '    let entry: u32 = kani::any();', '    let tramp: u32 = kani::any();', '    …', '}'];
  const HEX = ['0x00000000', '0xFFFFFFFF', '0x2000_0F18', '0x0000_4C01', '0x8000_0000', '0x1FFF_FFF8', '…every u32'];
  G.SCENES.F10 = {
    title: 'Kani: every input, bit for bit, at one size',
    defaults: { duration: 33.04, cues: { cbmc: 7.6, bits: 17.12 } },
    svg: () =>
      g(rs(40, 74, CODE, { s: 14, bc: 'ka' }), { id: 'card' }) +
      g(rs(40, 74, CODE, { s: 14, only: 'hl', hl: [2, 3], hc: 'ka' }), { id: 'hl' }) +
      g(HEX.map((v, i) => g(t(420 + (i % 2) * 150, 96 + Math.floor(i / 2) * 28, v, { s: 13, m: 1, c: 'ka', op: i === 6 ? 1 : 0.8 }), { cls: 'hex' })).join(''), { id: 'cloud' }) +
      g(arr(330, 140, 400, 130, 'ka', { dash: 1 }), { id: 'fan' }) +
      g(box(40, 290, 170, 50, 'ln', { l: 'compiled function', ls: 14 }), { id: 'fn' }) +
      D.arrG('a1', 212, 315, 250, 315, 'd') +
      g(box(252, 290, 140, 50, 'ka', { l: 'one formula', ls: 14 }), { id: 'form' }) +
      D.arrG('a2', 394, 315, 432, 315, 'd') +
      g(box(434, 290, 100, 50, 'ka', { l: 'CBMC', ls: 16 }), { id: 'cbmc' }) +
      `<g id="sweep"><rect x="256" y="294" width="6" height="42" rx="3" fill="${P.ka}" opacity=".55"/></g>` +
      g(t(484, 362, 'searching for a counterexample…', { a: 'middle', s: 12, c: 'ka', m: 1 }), { id: 'srch' }) +
      D.arrG('a3', 536, 315, 574, 315, 'd') +
      g(t(584, 320, 'no counterexample', { s: 16, c: 'g', w: 700 }), { id: 'none' }) + g(check(760, 324, 'g', 26), { id: 'ok' }) +
      ['bit-precise', 'the compiled code', 'one configuration\'s sizes'].map((s, i) => g(pill(40 + i * 200, 390, s, 'ka', { s: 13, w: 186, dash: i === 2 }), { id: 'pp' + i })).join('') +
      g(ladder5(700, 380, { w: 150, h: 26, ls: 11 }), { id: 'mini' }) +
      g(bracket(860, 380, 2, 2, 'ka', 'Kani', { h: 26, ls: 11, dash: 1, bw: 9 }), { id: 'brk' }) +
      g(t(40, 470, 'a second check of what Verus proves for every size;', { s: 14, c: 'p' }), { id: 'l1' }) +
      g(t(40, 487.5, 'the first check of bit encodings (MPU region words)', { s: 14, c: 'p' }), { id: 'l2' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 33.04;

      // opening: the harness types in; kani::any() lights up and fans out into every u32 at once
      A.fadeIn(tl, $('#card .rsbg'), 0.1, 0.4);
      $$('#card .rl text').forEach((el, k) => tl.from(el, { clipPath: 'inset(0 100% 0 0)', duration: 0.35, ease: 'steps(14)' }, 0.3 + k * 0.32));
      sfx('type', 0.3, 0.3);
      const tAny = at('"kani', 2, 3.68);
      tl.from($$('#hl rect'), { opacity: 0, scaleX: 0.2, svgOrigin: '46 0', duration: 0.4, ease: 'power2.out', stagger: 0.15 }, tAny - 0.1);
      tl.from($('#fan'), { opacity: 0, x: -20, duration: 0.4, ease: 'power2.out' }, tAny + 0.4);
      const hex = $$('#cloud .hex');
      hex.forEach((h, k) => tl.from(h, { x: -60 - (k % 2) * 80, y: 30 - Math.floor(k / 2) * 10, opacity: 0, scale: 0.5, transformOrigin: '0% 50%', duration: 0.45, ease: 'power2.out' }, tAny + 0.7 + k * 0.22));
      sfx('dice', tAny + 0.7, 0.35);
      A.flash(tl, hex[6], at('every', tAny, 5.28) + 0.4, 1.15);
      // the cloud shimmers: every value at once
      hex.slice(0, 6).forEach((h, k) => A.pulse(tl, h, 6.4 + k * 0.27, 3.3, { to: 0.35 }));

      // cbmc: compiled function → one formula → CBMC, a sweep, no counterexample
      A.pop(tl, $('#fn'), cue.cbmc + 0.05, { from: 0.6 });
      A.arrow(tl, $('#a1'), at('becomes', cue.cbmc, 8.72) - 0.1, 0.35);
      A.pop(tl, $('#form'), at('formula,', cue.cbmc, 9.84) - 0.5, { from: 0.6 });
      sfx('pop', cue.cbmc + 0.05, 0.3);
      const tC = at('C-B-M-C', cue.cbmc, 11.84);
      A.arrow(tl, $('#a2'), tC - 0.6, 0.35);
      A.pop(tl, $('#cbmc'), tC - 0.25, { from: 0.6 });
      const tS = at('searches', tC, 13.12) - 0.2, tNone = at('none.', tS, 16.08);
      A.fadeIn(tl, $('#sweep'), tS, 0.2);
      tl.to($('#sweep rect'), { x: 124, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 3 }, tS);
      A.fadeOut(tl, $('#sweep'), tS + 2.45, 0.25);
      A.fadeIn(tl, $('#srch'), tS + 0.1, 0.3);
      A.fadeOut(tl, $('#srch'), tNone - 0.6, 0.3);
      sfx('patter', tS, 0.3);
      A.arrow(tl, $('#a3'), tNone - 0.55, 0.35);
      A.fadeUp(tl, $('#none'), tNone - 0.25, { y: 6, d: 0.4 });
      A.pass(tl, $('#ok'), tNone + 0.05, sfx);

      // bits: the three properties, then the dashed bracket on Compiled code
      A.pop(tl, $('#pp0'), cue.bits + 0.2, { from: 0.6 });
      A.pop(tl, $('#pp1'), at('compiled', cue.bits, 19.68) - 0.1, { from: 0.6 });
      A.pop(tl, $('#pp2'), at('sizes', cue.bits, 21.44) - 0.1, { from: 0.6 });
      sfx('pop', cue.bits + 0.2, 0.3);
      const tM = at('configuration.', 21, 22.4);
      A.fadeUp(tl, $$('#mini .shelf'), tM - 0.4, { y: 8, d: 0.4, stagger: 0.07 });
      tl.from($('#brk'), { x: 80, opacity: 0, duration: 0.6, ease: 'power3.out' }, tM + 0.35);
      sfx('whoosh', tM + 0.35, 0.3);
      A.flash(tl, $('#mini .shelf[data-i="2"]'), tM + 0.9, 1.06);
      A.fadeUp(tl, $('#l1'), at('second', tM, 24.72) - 0.2, { y: 6 });
      A.fadeUp(tl, $('#l2'), at('first', 26, 28.16) - 0.2, { y: 6 });
      A.flash(tl, $('#pp2'), at('every', 26, 26.8), 1.08);

      // idle: the ✓ glows, the bracket's dashes march (bounded), the cloud shimmers again
      A.glow(tl, $('#ok'), tNone + 0.8, { from: 0.55, d: 0.4, repeat: 2 });
      tl.fromTo($('#brk rect'), { strokeDashoffset: 0 }, { strokeDashoffset: -54, duration: dur - tM - 1.1, ease: 'none', immediateRender: false }, tM + 1);
      hex.slice(0, 6).forEach((h, k) => A.pulse(tl, h, 24 + k * 0.4, dur - 24 - k * 0.4 - 0.2, { to: 0.45 }));
    },
  };
})(window);
