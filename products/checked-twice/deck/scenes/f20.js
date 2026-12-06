/* F20 · Pause: why prove it twice? (S4.4)
   The question card; the 4-second ring through the recorded gap; then the answer: a small Ladder of
   Levels whose Source and Compiled code shelves light, the Verus and Lean brackets sliding onto
   their two different shelves, and the line about two different checking kernels. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, g, ladder5, bracket } = D;
  const LX = 170, LY = 280, LW = 220, LH = 38;

  G.SCENES.F20 = {
    title: 'Pause: why prove it twice?',
    defaults: { duration: 27.789, cues: { pause: 10.08, ans: 15.229 } },
    svg: () =>
      g(box(120, 90, 760, 150, 'a', { fo: 0.06 }), { id: 'qbox' }) +
      g(t(500, 150, 'Every Kernel function is proved to return.', { a: 'middle', s: 22, w: 700 }), { id: 'q1' }) +
      g(t(500, 192, 'Why prove the same thing again in Lean?', { a: 'middle', s: 22, w: 700, c: 'a' }), { id: 'q2' }) +
      N.pause(0) +
      g(ladder5(LX, LY, { w: LW, h: LH, ls: 12 }), { id: 'lad' }) +
      g(bracket(400, LY, 1, 1, 've', 'Verus reads the source', { h: LH }), { id: 'bV' }) +
      g(bracket(400, LY, 2, 2, 'ln', 'Lean reads what the compiler made', { h: LH }), { id: 'bL' }) +
      g(t(672, 360, 'a mistake must slip past both,', { s: 15, c: 'g', w: 700 }), { id: 'a1' }) +
      g(t(672, 379, 'each checked by a different kernel', { s: 15, c: 'g', w: 700 }), { id: 'a2' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 27.789;

      // the question
      A.pop(tl, $('#qbox'), 0.2, { from: 0.85, d: 0.5 });
      sfx('pop', 0.2, 0.3);
      A.fadeUp(tl, $('#q1'), at('every', 1, 1.92) - 0.1, { y: 10, d: 0.5 });
      A.fadeUp(tl, $('#q2'), at('why', 5, 6.52) - 0.1, { y: 10, d: 0.5 });
      sfx('whoosh', at('why', 5, 6.52), 0.25);
      A.flash(tl, $('#q2'), at('lean', 7, 8.4), 1.05);

      // pause: ring + spoken cue, the countdown drains through the recorded gap; only the card breathes
      const gap = A.pauseBeat(tl, ctx, cue.pause);
      tl.to($('#qbox rect'), { attr: { 'fill-opacity': 0.14 }, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, gap.at);

      // the answer: the Ladder slides in, its two middle shelves light on "different text"
      const ta = cue.ans;
      tl.to($('.cue'), { opacity: 0, duration: 0.4 }, ta);
      const shelves = $$('#lad .shelf');
      tl.from(shelves, { x: -24, opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.08 }, ta);
      sfx('whoosh', ta, 0.25);
      const tDiff = at('different', ta, 16.51);
      [1, 2].forEach(i => {
        const r = shelves[i].querySelector('rect');
        tl.to(r, { attr: { 'fill-opacity': 0.18, 'stroke-width': 2.5 }, duration: 0.35, ease: 'power1.out' }, tDiff + (i - 1) * 0.15);
      });
      A.flash(tl, [shelves[1], shelves[2]], tDiff + 0.1, 1.04);
      // Verus reads the source, Lean reads what the compiler made: each bracket slides onto its shelf
      const tV = at('verus', ta, 18.03), tL = at('lean', ta, 20.03);
      tl.from($('#bV .brkt'), { x: 60, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, tV - 0.1);
      sfx('snip', tV + 0.3, 0.3);
      tl.from($('#bL .brkt'), { x: 60, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, tL - 0.1);
      sfx('snip', tL + 0.3, 0.3);
      A.glow(tl, $('#bL .brkt rect'), at('compiler', tL, 20.99), { from: 0.4, repeat: 2 });
      // a mistake must slip past both, each checked by a different kernel
      A.fadeUp(tl, $('#a1'), at('mistake', tL, 22.75) - 0.1, { y: 8, d: 0.5 });
      A.flash(tl, [$('#bV .brkt'), $('#bL .brkt')], at('both', tL, 24.71), 1.06);
      const tK = at('different', at('each', 25, 25.39), 26.51);
      A.fadeUp(tl, $('#a2'), at('checked', 25, 25.87) - 0.15, { y: 8, d: 0.5 });
      sfx('ding', tK, 0.35);
      // idle after the answer lands
      A.bob(tl, $('#lad'), ta + 0.8, dur - ta - 1.0, 1.5);
      A.pulse(tl, $('#qbox'), ta + 0.6, 6.5, { to: 0.6 });
    },
  };
})(window);
