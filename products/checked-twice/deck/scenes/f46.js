/* F46 · The tables, and the image (S10.3)
   Fourteen configuration tiles deal in; a periwinkle ✓ ticks across them (tables proved in Lean); then the card,
   its claims arriving as they are said, and the small print on evaluation in Lean's kernel. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, check, ecard, g } = D;
  const NAMES = ['Coverage', 'Cycles', 'CyclesFpu', 'Isolation', 'Measure', 'Nrf52840', 'Qemu', 'QemuFlood', 'Response', 'Stimulus', 'Stress', 'StressShort', 'Timing', 'TimingShort'];
  G.SCENES.F46 = {
    title: 'The tables, and the image',
    defaults: { duration: 22.32, cues: { card: 4.96 } },
    svg: () => NAMES.map((nm, i) => {
      const x = 40 + (i % 7) * 134, y = 70 + Math.floor(i / 7) * 70;
      return g(g(box(x, y, 122, 54, 'l', { fo: 0.06, rx: 6 }) + t(x + 10, y + 24, nm, { s: 13, m: 1, c: 'p' }), { cls: 'tile' }) +
        g(check(x + 104, y + 44, 'ln', 16), { cls: 'tk' }), { cls: 'cfg' });
    }).join('') +
      g(N.path('Tab/<Configuration>/Proofs.lean · Image.lean', 40, 226), { id: 'path' }) +
      g(ecard(40, 260, 920, 'Each table accessor returns for every argument; a dispatch binding names a Task of the configuration and one of the\nboard\'s lines; the image the Config_Checker reads is the image of the CONFIG the Kernel runs from.', 'LR', { s: 13.5 }), { id: 'card' }) +
      g(t(40, 360, 'the last by evaluation in Lean\'s kernel; and the generated crate asserts at compile time that the image encodes CONFIG', { s: 13, c: 'd' }), { id: 'small' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 22.32;
      const tiles = $$('.cfg .tile'), ticks = $$('.cfg .tk');

      // the fourteen tiles deal in, one after another, from the top-left
      tiles.forEach((el, k) => tl.from(el, { x: -60 - (k % 7) * 20, y: -30, rotation: -8, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, 0.15 + k * 0.12));
      sfx('dice', 0.15, 0.3);
      // the ✓s tick across as "proved in Lean" is said
      const tP = at('proved', 2.5, 3.36) - 0.15;
      ticks.forEach((el, k) => A.pop(tl, el, tP + k * 0.07, { d: 0.35, ease: 'back.out(3)' }));
      sfx('ding', tP + 0.1, 0.35);
      sfx('ding', tP + 0.75, 0.25);
      A.fadeIn(tl, $('#path'), tP + 0.6, 0.5);

      // {card}: the card slides up, its claims arriving as they are said
      A.fadeUp(tl, $('#card'), cue.card - 0.05, { y: 24, d: 0.6 });
      sfx('flip', cue.card, 0.35);
      tl.from($$('#card .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)', stagger: 0.15 }, cue.card + 0.45);
      const ln2 = $$('#card .ec > text tspan')[1];
      if (ln2) tl.from(ln2, { fillOpacity: 0, duration: 0.5 }, at('configuration', 11, 12.28) - 0.4);
      // "a real task and one of the board's interrupt lines": the tiles answer with a ripple
      ticks.forEach((el, k) => A.flash(tl, el, at('real', 8, 8.64) + k * 0.05, 1.35));
      // "the image of the configuration the kernel runs from": the tile names ripple
      tiles.forEach((el, k) => A.flash(tl, el, at('runs', 16, 17.16) - 0.4 + (k % 7) * 0.06 + Math.floor(k / 7) * 0.1, 1.04));
      // the small print: by evaluation, inside Lean's kernel
      A.fadeUp(tl, $('#small'), at('that', 18, 18.28), { y: 8, d: 0.5 });
      ticks.forEach((el, k) => A.flash(tl, el, at('evaluation', 19, 19.92) + k * 0.05, 1.35));

      // idle: the card breathes gently
      A.bob(tl, $('#card'), cue.card + 0.8, dur - cue.card - 1.1, 2);
    },
  };
})(window);
