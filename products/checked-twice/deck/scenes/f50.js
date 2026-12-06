/* F50 · The deadline theorem, in layers (S11.2)
   The statement at the top; then four periwinkle slabs slide in one per cue, each under the last, a little narrower
   and closer to the machine, each with its Lean caption. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, g } = D;
  const LAYERS = [['over an abstract run', 'Sched/Link.lean'], ['over the Kernel\'s extracted functions', 'property18_kernel_checked'], ['over entries', 'the entry cores\' run'], ['over a machine with the NVIC\'s pending bits, from reset', 'property18_from_reset']];
  G.SCENES.F50 = {
    title: 'The deadline theorem, in layers',
    defaults: { duration: 32.96, cues: { l1: 15.28, l2: 17.68, l3: 25.52, l4: 27.44 } },
    svg: () =>
      g(box(60, 60, 880, 80, 'g', { fo: 0.06 }), { id: 'st' }) +
      g(t(500, 96, 'A Task the Analyzer reports schedulable with bound R', { a: 'middle', s: 20, w: 700 }), { id: 'st1' }) +
      g(t(500, 124, 'has every Job finished within R.', { a: 'middle', s: 20, w: 700, c: 'g' }), { id: 'st2' }) +
      g(arr(48, 172, 48, 452, 's', { sw: 2, h: 9 }) + t(34, 312, 'closer to the machine', { a: 'middle', s: 13, c: 's', r: -90 }), { id: 'down' }) +
      LAYERS.map(([l, f], i) =>
        g(box(80 + i * 30, 170 + i * 74, 840 - i * 60, 60, 'ln', { fo: 0.08 + i * 0.04 }) + t(100 + i * 30, 207 + i * 74, `${i + 1}  ${l}`, { s: 16, c: 'ln', w: 700 }), { id: `L${i}` }) +
        g(t(900 - i * 30, 207 + i * 74, f, { a: 'end', s: 12, m: 1, c: 'd' }), { id: `F${i}` })).join('') +
      g(N.path('Lean only: a statement about runs', 80, 550), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.96;

      // opening: the statement, said in two halves
      A.pop(tl, $('#st'), 0.2, { from: 0.85, d: 0.6, ease: 'power2.out' });
      sfx('whoosh', 0.2, 0.3);
      A.flash(tl, $('#st'), at('pyramid', 1, 1.76), 1.02);
      A.fadeUp(tl, $('#st1'), at('if', 2, 2.88) - 0.1, { y: 8, d: 0.5 });
      A.fadeUp(tl, $('#st2'), at('every', 6, 7.04) - 0.1, { y: 8, d: 0.5 });
      sfx('ding', at('within', 8.5, 8.96), 0.35);
      // "proved in Lean, in layers, each closer to the real machine"
      A.fadeIn(tl, $('#path'), at('lean', 10, 11.12) - 0.1, 0.5);
      const tDown = at('closer', 12, 13.12) - 0.1;
      A.arrow(tl, $('#down g'), tDown, 0.8);
      A.fadeIn(tl, $('#down text'), tDown + 0.3, 0.5);

      // the four layers, one per cue, each sliding down under the last; its Lean caption follows
      const T = [cue.l1, cue.l2, cue.l3, cue.l4];
      T.forEach((tt, i) => {
        tl.from($(`#L${i}`), { y: -36, opacity: 0, duration: 0.55, ease: 'back.out(1.4)' }, tt);
        sfx(i === 3 ? 'whoosh' : 'pop', tt, 0.3);
        A.fadeIn(tl, $(`#F${i}`), tt + 0.6, 0.45);
      });
      // layer 2: "with the compiled input check's answer standing in for hypotheses"
      A.glow(tl, $('#F1 text'), at('answer', cue.l2, 22.16) - 0.1, { from: 0.35, d: 0.3, repeat: 4 });
      // layer 4: "the interrupt controller's pending bits, starting from reset"
      A.flash(tl, $('#L3'), at('pending', cue.l4, 30.76) - 0.1, 1.02);
      A.glow(tl, $('#F3 text'), at('reset', cue.l4, 32.24) - 0.2, { from: 0.35, d: 0.2, repeat: 2 });

      // idle: the arrow to the machine breathes; the statement's promise glows softly while the layers wait
      A.pulse(tl, $('#down'), tDown + 1.0, dur - tDown - 1.4, { to: 0.45 });
      A.pulse(tl, $('#st2'), 9.6, cue.l1 - 9.8, { to: 0.6 });
      A.pulse(tl, $('#L1'), cue.l2 + 1.0, cue.l3 - cue.l2 - 1.2, { to: 0.75 });
    },
  };
})(window);
