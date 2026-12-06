/* F36 · The edge of the proofs: trusted leaves (S8.2)
   The call tree draws downward to the hardware trait; the thirteen leaves pop in by rows (ten trait functions,
   then the plain read and write); the dashed "below this line" rule draws; padlocks drop onto every leaf on
   "trusted"; then the three proved cards slide up above the line. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, line, g, trust, ecard } = D;
  const leaves = ['apply', 'ram_read', 'ram_write', 'read_label', 'svc_clear_pending', 'stacking_fault_discard', 'now', 'cycles', 'boot_checks', 'boot_info', 'read', 'write', 'write_u8'];
  const row = i => i < 5 ? 0 : i < 9 ? 1 : 2, col = i => i < 5 ? i : i < 9 ? i - 5 : i - 9;
  const lx = i => (row(i) ? 125 : 30) + col(i) * 190, ly = i => 196 + row(i) * 30;

  G.SCENES.F36 = {
    title: 'The edge of the proofs: trusted leaves',
    defaults: { duration: 35.76, cues: { leaves: 3.84, above: 20.96 } },
    svg: () =>
      g(box(420, 54, 160, 34, 'ru', { l: 'entry core', ls: 13 }), { id: 'b0' }) + g(arr(500, 90, 500, 104, 'd', { h: 7 }), { id: 'a0' }) +
      g(box(420, 106, 160, 34, 'ru', { l: 'drivers', ls: 13 }), { id: 'b1' }) + g(arr(500, 142, 500, 156, 'd', { h: 7 }), { id: 'a1' }) +
      g(box(400, 158, 200, 30, 's', { l: 'Cm4Hw (the hardware trait)', ls: 12 }), { id: 'b2' }) +
      leaves.map((l, i) => g(pill(lx(i), ly(i), l, 'tr', { s: 11, h: 24, m: 1, w: 180 }), { id: 'lf' + i, cls: 'leaf' }) + g(trust(lx(i) + 174, ly(i) + 7, { s: 0.7 }), { id: 'lk' + i, cls: 'lk' })).join('') +
      g(line(30, 288, 970, 288, 'tr', { dash: 1, sw: 2 }), { id: 'rule' }) +
      g(t(500, 306, 'below this line: nothing for a Rust prover to read · each leaf has a differential test on the rig', { a: 'middle', s: 13, c: 'tr' }), { id: 'rtxt' }) +
      g(ecard(30, 324, 300, 'What each driver writes to a\nregister file, and that it returns.', 'VLK', { s: 13 }), { id: 'c0' }) +
      g(ecard(350, 324, 300, 'The match from an action to a\ndriver is the model\'s step.', 'L', { s: 13 }), { id: 'c1' }) +
      g(ecard(670, 324, 300, 'After boot, no line\'s priority changes\nand no Kernel vector is disabled.', 'L', { s: 13 }), { id: 'c2' }) +
      g(N.path('Hw/Model.lean · Sched/ApplyHw.lean · Sched/VecPrio.lean · Sched/NeverDisabled.lean', 30, 430), { id: 'path' }),

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 35.76;

      // down the call tree
      A.fadeUp(tl, $('#b0'), 0.1, { y: -10, d: 0.45 });
      A.arrow(tl, $('#a0 g'), at('calls', 0, 0.48), 0.3);
      A.fadeUp(tl, $('#b1'), at('calls', 0, 0.48) + 0.25, { y: -10, d: 0.45 });
      A.arrow(tl, $('#a1 g'), at('down', 1, 1.52) - 0.3, 0.3);
      A.fadeUp(tl, $('#b2'), at('down', 1, 1.52), { y: -10, d: 0.45 });
      sfx('whoosh', 0.1, 0.25);
      A.flash(tl, $('#b2'), at('leaves', 2, 2.72), 1.06);

      // {leaves}: ten functions of the trait, row by row; then the plain read and write
      const lv = cue.leaves, L = $$('.leaf');
      const pop = (els, tt) => tl.from(els, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.1, ease: 'back.out(2)' }, tt);
      pop(L.slice(0, 5), lv + 0.05);
      pop(L.slice(5, 9), lv + 0.65);
      pop(L.slice(9, 10), lv + 1.1);
      sfx('pop', lv + 0.05, 0.3); sfx('pop', lv + 0.65, 0.25);
      const rd = at('read', lv, 6.8);
      pop(L.slice(10, 12), rd - 0.1);
      pop(L.slice(12), at('write', rd, 7.28));
      sfx('pop', rd, 0.25);
      // "a single register access or a single instruction": each leaf blinks once
      tl.to(L.map(l => l.querySelector('rect')), { attr: { 'fill-opacity': 0.4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.05 }, at('single', 8, 8.64));
      // "below that line": the dashed rule draws across; its caption reveals in two parts
      const bl = at('below', 11, 11.84);
      tl.from($('#rule line'), { scaleX: 0, svgOrigin: '30 288', duration: 0.8, ease: 'power2.inOut' }, bl);
      sfx('whoosh', bl, 0.2);
      const rt = $('#rtxt text');
      tl.fromTo(rt, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 44% 0 0)', duration: 0.9, ease: 'none', immediateRender: true }, at('nothing', bl, 13.04));
      // "stated as one step of the model and trusted": a padlock drops onto every leaf, landing by "trusted"
      const tr = at('trusted', bl, 18.0);
      tl.from($$('.lk'), { y: -30, opacity: 0, duration: 0.45, stagger: 0.09, ease: 'bounce.out' }, tr - 1.4);
      sfx('tick', tr - 1.0, 0.25); sfx('tick', tr - 0.4, 0.25); sfx('pop', tr, 0.3);
      // "each has a test on the rig"
      tl.to(rt, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'none' }, at('test', tr, 19.44) - 0.4);
      A.glow(tl, $$('.lk'), tr + 0.6, { from: 0.45, repeat: 2, d: 0.3 });

      // {above}: just above the line everything is proved: the tree flashes green, then the three cards slide up
      const ab = cue.above, pv = at('proved', ab, 23.12);
      tl.to($$('#b0 rect, #b1 rect, #b2 rect'), { stroke: P.g, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.6, stagger: 0.12 }, pv - 0.5);
      A.pulse(tl, $('#rule'), ab, 1.6, { to: 0.4 });
      const ct = [at('what', pv, 24.0), at('choosing', pv, 26.4) - 0.1, at('after', 29, 30.4) - 0.1];
      ct.forEach((tt, i) => {
        tl.from($('#c' + i), { y: 30, opacity: 0, duration: 0.55, ease: 'power2.out' }, tt);
        tl.from($$('#c' + i + ' .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.15, ease: 'back.out(2)' }, tt + 0.45);
        sfx('whoosh', tt, 0.2);
      });
      A.fadeIn(tl, $('#path'), ct[2] + 0.8, 0.5);
      A.bob(tl, $$('.lk'), tr + 2.4, 2.8, 2);
      A.pulse(tl, $$('#c0 .ec > rect, #c1 .ec > rect'), ct[2] + 0.8, Math.min(dur - ct[2] - 1.0, 4.8), { to: 0.55 });
    },
  };
})(window);
