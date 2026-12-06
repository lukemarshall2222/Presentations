/* F19 · A bridge: Meeting Point #1, plus Rust (Kani) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, rail, mp1 } = D;
  const FX = 735, FY = 236, FK = 1.05;

  G.SCENES.F19 = {
    title: 'A bridge · Meeting Point #1 + Rust',
    defaults: { duration: 23, cues: { contracts: 0.2, loops: 5.3, describe: 9, freeze: 14.3, rust: 19.4 } },
    svg: () =>
      `<g id="rail" opacity=".45">${rail(G.RAIL[4])}</g>` +
      `<g id="c1">${box(50, 100, 380, 44, 'a', { l: '#[kani::requires] · #[kani::ensures]', ls: 15, lm: 1 })}</g>` +
      `<g id="c1t">${pill(50, 152, 'function contracts · experimental', 'd', { s: 12, h: 24 })}</g>` +
      `<g id="c2">${box(50, 200, 380, 44, 'a', { l: '#[kani::loop_invariant]', ls: 15, lm: 1 })}</g>` +
      `<g id="c2t">${pill(50, 252, 'loop contracts · experimental', 'd', { s: 12, h: 24 })}</g>` +
      `<g id="d1">${t(50, 330, 'Describe what code does,', { s: 21, c: 'dv', w: 700 })}</g>` +
      `<g id="d2">${t(50, 360, 'instead of exploring everything it might do.', { s: 18, c: 'd' })}</g>` +
      `<g id="mp">${mp1(FX, FY, FK)}</g>` +
      `<g id="rust">${pill(FX + 60 * FK, FY - 86 * FK, '+ Rust', 'mc', { s: 14, h: 28 })}</g>` +
      `<g id="mpCap">${t(FX - 30, 380, 'Rust’s semantics supply properties for free.', { a: 'middle', s: 16, w: 600 })}</g>` +
      `<g id="next">${t(500, 492, 'Next: deductive verifiers', { a: 'middle', s: 22, c: 'dv', w: 700 })}</g>` +
      `<path id="nextA" d="M650 485 L960 485" stroke="#5fd3e0" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>` +
      `<polygon id="nextH" points="975,485 961,478 961,492" fill="#5fd3e0"/>`,

    build(tl, { $, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.5);

      // contract badges drop in, each with its "experimental" tag
      tl.from($('#c1'), { y: -70, opacity: 0, duration: 0.7, ease: 'bounce.out' }, cue.contracts + 0.3);
      A.fadeUp(tl, $('#c1t'), cue.contracts + 1.4);
      sfx('whoosh', cue.contracts + 0.3, 0.5);
      tl.from($('#c2'), { y: -70, opacity: 0, duration: 0.7, ease: 'bounce.out' }, cue.loops);
      A.fadeUp(tl, $('#c2t'), cue.loops + 1.6);
      sfx('whoosh', cue.loops, 0.5);

      // describe, don't explore: the verb that names the next family
      A.type(tl, $('#d1 text'), cue.describe, { cps: 30 });
      A.fadeUp(tl, $('#d2'), cue.describe + 1.2);
      tl.to([$('#c1'), $('#c2')], { opacity: 0.55, duration: 0.6 }, cue.describe + 0.2);

      // Meeting Point #1 returns, now with a Rust badge
      tl.from($('#mp'), { scale: 0.4, opacity: 0, rotation: -6, svgOrigin: `${FX} ${FY}`, duration: 0.8, ease: 'back.out(1.6)' }, cue.freeze);
      sfx('pop', cue.freeze, 0.6);
      tl.to($('#mp'), { scale: 1.03, svgOrigin: `${FX} ${FY}`, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 3 }, cue.freeze + 1);
      tl.from($('#rust'), { y: -60, rotation: -20, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2.4)' }, cue.rust);
      sfx('ding', cue.rust, 0.5);
      A.fadeUp(tl, $('#mpCap'), cue.rust + 0.5);

      // a dashed arrow points off-frame, toward the next family
      const n = cue.rust + 1.8;
      A.fadeUp(tl, $('#next'), n);
      tl.from($('#nextA'), { scaleX: 0, svgOrigin: '650 485', duration: 0.6, ease: 'power2.out' }, n + 0.2);
      tl.from($('#nextH'), { opacity: 0, x: -20, duration: 0.3 }, n + 0.7);
      sfx('whoosh', n + 0.2, 0.6);
    },
  };
})(window);
