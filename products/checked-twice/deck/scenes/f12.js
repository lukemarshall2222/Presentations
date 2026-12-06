/* F12 · The Ladder, so far (S1.6)
   Every bracket slides onto the Ladder as the narration names it, its shelf glowing as it lands;
   then the Chip shelf's empty dashed bracket and its "?" pulse: none of this reaches the silicon. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, ladder5, bracket, g } = D;
  const x = 180, y = 66, w = 340, h = 70;
  // [id, column, shelf, colour, label, options, spoken word]
  const BR = [
    ['bVe', 540, 1, 've', 'Verus', {}, 'Verus'],
    ['bCr', 700, 1, 'cr', 'Creusot · apps', {}, 'Creusot'],
    ['bLn', 540, 2, 'ln', 'Lean', {}, 'Lean'],
    ['bKa', 700, 2, 'ka', 'Kani · bounded', { dash: 1 }, 'Kani'],
    ['bX', 540, 3, 'l', 'checkers', {}, 'checkers'],
    ['bSt', 700, 3, 'ln', 'Lean · stubs', { bw: 6 }, 'stub'],
  ];
  G.SCENES.F12 = {
    title: 'The Ladder, so far',
    defaults: { duration: 14.16, cues: { chip: 8.88 } },
    svg: () =>
      g(ladder5(x, y, { w, h, ls: 17, crack: 1 }), { id: 'lad' }) +
      BR.map(([id, bx, s, c, l, o]) => g(bracket(bx, y, s, s, c, l, Object.assign({ h }, o)), { id })).join('') +
      g(bracket(540, y, 4, 4, 'd', '?', { h, dash: 1, ls: 20 }), { id: 'bQ' }) +
      g(t(500, 470, 'None of this reaches the silicon.', { a: 'middle', s: 22, w: 700 }), { id: 'none' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 14.16;

      // opening: the Ladder builds shelf by shelf, the crack between compiled code and binary draws
      A.fadeUp(tl, $$('#lad .shelf'), 0.1, { y: 10, d: 0.4, stagger: 0.12 });
      A.draw(tl, $('#lad .crack'), 0.8, { d: 0.5 });

      // every bracket slides onto its shelf as it is named; the shelf glows as it lands
      let last = 0, prev = 0;
      BR.forEach(([id, bx, s, c, l, o, word], k) => {
        const tw = Math.max(at(word, prev, 1.6 + k * 0.9) - 0.25, last + 0.3);
        tl.from($('#' + id), { x: 120, opacity: 0, duration: 0.5, ease: 'power3.out' }, tw);
        const sh = $(`#lad .shelf[data-i="${s}"] rect`);
        tl.fromTo(sh, { attr: { 'fill-opacity': 0.06 } }, { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, tw + 0.4);
        sfx(k % 2 ? 'snip' : 'whoosh', tw, 0.25);
        last = tw; prev = tw + 0.3;
      });
      // the dashed Kani bracket's dashes march: bounded
      tl.fromTo($('#bKa rect'), { strokeDashoffset: 0 }, { strokeDashoffset: -45, duration: 7, ease: 'none', immediateRender: false }, 5);
      // a gentle sweep down the filled brackets before the chip beat
      A.glow(tl, $$('#bVe rect, #bCr rect, #bLn rect, #bX rect, #bSt rect'), last + 0.7, { from: 0.55, d: 0.3, repeat: 2 });

      // chip: the empty dashed bracket and its "?" on the Chip shelf; the shelf pulses
      A.pop(tl, $('#bQ'), cue.chip, { from: 0.5, d: 0.45 });
      sfx('blip', cue.chip + 0.1, 0.3);
      const chipShelf = $('#lad .shelf[data-i="4"]');
      A.flash(tl, chipShelf, cue.chip + 0.2, 1.04);
      A.pulse(tl, chipShelf, cue.chip + 0.7, dur - cue.chip - 0.9, { to: 0.45 });
      A.glow(tl, $('#bQ text'), cue.chip + 0.7, { from: 0.15, d: 0.4, repeat: 4 });
      A.fadeUp(tl, $('#none'), at('None', cue.chip, 10.56) - 0.1, { y: 10, d: 0.6 });
    },
  };
})(window);
