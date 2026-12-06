/* F36 · Proving interactively: the goal panel (Lean) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, cardT, arrG, check } = D;
  const CODE = [
    ['a', 'theorem sumTo_eq (n : Nat) :'],
    ['a', '    2 * sumTo n = n * (n + 1) := by'],
    ['v', '  induction n with'],
    ['v', '  | zero => rfl'],
    ['v', '  | succ k ih =>'],
    ['v', '    simp only [sumTo, Nat.mul_add, ih]'],
    ['v', '    ring'],
  ];

  G.SCENES.F36 = {
    title: 'Proving interactively: the goal panel',
    defaults: { duration: 30, cues: { goal: 0.8, induction: 3.5, split: 5, rfl: 10, simp: 14, ring: 20, done: 22, caption: 23.5 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[7], 3)}</g>` +
      `<rect x="40" y="82" width="410" height="${CODE.length * 21 + 26}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      CODE.map(([c, s], i) => `<g id="L${i}">${t(56, 108 + i * 21, s, { s: 14.5, m: 1, c })}</g>`).join('') +
      `<g id="panel">${box(470, 66, 510, 432, 'k', { fo: 0.05 })}${t(486, 90, 'Lean infoview · goals', { s: 13, c: 'd' })}</g>` +
      cardT('g0', 486, 106, 478, 62, 'goal', ['⊢ 2 * sumTo n = n * (n + 1)'], 'a', { bs: 14.5 }) +
      cardT('gz', 486, 106, 478, 62, 'case zero', ['⊢ 2 * sumTo 0 = 0 * (0 + 1)'], 'a', { bs: 14.5 }) +
      `<g id="gs">${box(486, 182, 478, 92, 'a', { fo: 0.12 })}<rect id="ihHl" x="494" y="216" width="292" height="24" rx="5" fill="#ffbf5e" opacity="0"/>` +
      t(500, 208, 'case succ', { c: 'a', s: 15, w: 700 }) +
      `<g class="ln">${t(500, 233, 'ih : 2 * sumTo k = k * (k + 1)', { s: 14, m: 1, c: 'i' })}</g>` +
      `<g class="ln">${t(500, 258, '⊢ 2 * sumTo (k + 1) = (k + 1) * (k + 1 + 1)', { s: 13.5, m: 1, c: 'i' })}</g></g>` +
      `<g id="gzDone"><rect x="487" y="107" width="476" height="60" rx="10" fill="#111318" fill-opacity=".74"/>${t(944, 145, '✓ rfl', { a: 'end', s: 19, c: 'g', w: 800 })}</g>` +
      arrG('ga', 725, 278, 725, 300, 'a', { sw: 2 }) +
      cardT('gr', 486, 304, 478, 70, 'after simp only […, ih]', ['⊢ k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 2)'], 'a', { bs: 13 }) +
      `<g id="chip">${box(500, 218, 34, 22, 'a', { fo: 0.9, fill: '#ffbf5e', rx: 6 })}${t(517, 234, 'ih', { a: 'middle', s: 13, c: '#16181d', w: 800, m: 1 })}</g>` +
      `<g id="gDone"><rect x="487" y="183" width="476" height="192" rx="10" fill="#111318" fill-opacity=".78"/></g>` +
      `<g id="noGoals">${t(725, 440, '✓ ring · no goals', { a: 'middle', s: 26, c: 'g', w: 800 })}</g>` +
      `<g id="cap">${t(40, 330, 'Each tactic is a move.\nLean shows the board;\nyou choose the move.', { s: 21, w: 700 })}</g>` +
      `<g id="note">${t(40, 538, 'goal states are illustrative: replace with real infoview captures', { s: 11, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      A.fadeIn(tl, [$('#L0'), $('#L1'), $('#panel'), $('#note')], 0.1, 0.6);

      // the goal appears
      A.pop(tl, $('#g0'), cue.goal, { from: 0.7 });
      sfx('pop', cue.goal, 0.7);
      A.type(tl, $('#g0 .ln text'), cue.goal + 0.4, { cps: 50 });

      // induction: tactic types, goal splits in two
      A.type(tl, $('#L2 text'), cue.induction, { cps: 32 });
      sfx('type', cue.induction, 0.5);
      const s = cue.split;
      tl.to($('#g0'), { opacity: 0, duration: 0.25 }, s);
      tl.from($('#gz'), { opacity: 0, duration: 0.25 }, s);
      tl.from($('#gs'), { y: -76, opacity: 0, duration: 0.7, ease: 'back.out(1.5)' }, s + 0.1);
      sfx('whoosh', s + 0.1, 0.6);
      const ih = at('I-H', s, s + 4.5);
      tl.to($('#ihHl'), { opacity: 0.32, duration: 0.3, yoyo: true, repeat: 3 }, ih);

      // rfl closes the zero case
      const r = at('R-F-L', cue.rfl, cue.rfl + 1.8);
      A.type(tl, $('#L3 text'), r - 0.2, { cps: 30 });
      sfx('type', r - 0.2, 0.4);
      sfx('ding', r + 0.5, 0.6);
      tl.from($('#gzDone'), { opacity: 0, duration: 0.4 }, r + 0.5);
      tl.to($('#gz'), { scale: 0.97, transformOrigin: '50% 50%', duration: 0.4 }, r + 0.5);

      // simp: unfold, then ih is used to rewrite
      A.type(tl, $('#L4 text'), cue.simp, { cps: 34 });
      const u = at('unfold', cue.simp, cue.simp + 1);
      A.type(tl, $('#L5 text'), u, { cps: 30 });
      sfx('type', u, 0.5);
      const rw = at('rewrite', cue.simp, cue.simp + 2.6);
      A.pop(tl, $('#chip'), rw - 0.2, { d: 0.3 });
      tl.to($('#chip'), { x: 300, y: 112, duration: 0.8, ease: 'power2.inOut' }, rw + 0.2);
      sfx('whoosh', rw + 0.2, 0.6);
      sfx('pop', rw + 0.85, 0.6);
      tl.to($('#chip'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.25 }, rw + 1);
      A.arrow(tl, $('#ga'), rw + 0.6, 0.3);
      A.pop(tl, $('#gr'), rw + 0.85, { from: 0.6 });
      A.type(tl, $('#gr .ln text'), rw + 1.15, { cps: 46 });

      // ring finishes it
      const rg = at('ring', cue.ring, cue.ring + 2);
      A.type(tl, $('#L6 text'), rg - 0.1, { cps: 24 });
      sfx('type', rg - 0.1, 0.4);
      tl.from($('#gDone'), { opacity: 0, duration: 0.5 }, rg + 0.6);
      A.pop(tl, $('#noGoals'), cue.done, { ease: 'back.out(2.6)' });
      sfx('chime', cue.done);

      A.fadeUp(tl, $('#cap'), cue.caption);
    },
  };
})(window);
