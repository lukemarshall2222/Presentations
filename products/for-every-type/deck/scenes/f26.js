/* F26 · Successor and addition */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, arr, term } = D;
  const SUC = 'Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)';
  const ADD = 'Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)';
  const R1 = '→β λβ : ∗. λf : β → β. λx : β. f(One β f x)';
  const R2 = '↠β λβ : ∗. λf : β → β. λx : β. f(fx)';
  const r2n = O.len(R2), r1n = O.len(R1);
  const dot = x => `<circle cx="${x}" cy="453" r="5" fill="#ebe7e0"/>`;

  G.SCENES.F26 = {
    title: 'Successor and addition',
    defaults: { duration: 17.44, cues: { one: 6.08, add: 9.52, three: 15.12 } },
    svg: () =>
      // Suc: run n (green), then one more f (amber)
      `<g id="suc">${term(500, 70, SUC, { s: 19, a: 'middle', twires: false, hl: [[46, 53, 'g', 0.16], [44, 45, 'a', 0.22]] })}</g>` +
      `<g id="succ">${t(500, 105, 'run n, then one more f', { a: 'middle', s: 14, c: 'd' })}</g>` +
      // Suc One reduces to Two
      `<g id="s1">${term(120, 165, 'Suc One', { s: 19 })}</g>` +
      `<g id="s2">${term(120, 205, R1, { s: 19, wires: false, mark: { [r1n - 12]: 'a', [r1n - 10]: 'g', [r1n - 9]: 'g', [r1n - 8]: 'g' } })}</g>` +
      `<g id="s3">${term(120, 245, R2, { s: 19, wires: false, mark: { [r2n - 5]: 'a', [r2n - 3]: 'g', [r2n - 2]: 'g' } })}</g>` +
      `<g id="two">${t(720, 245, '≡ Two ✓', { s: 20, c: 'g', w: 700 })}</g>` +
      // Add: run n from the start (green), then m on top (amber)
      `<g id="add">${term(500, 340, ADD, { s: 17, a: 'middle', twires: false, hl: [[54, 61, 'g', 0.16], [47, 52, 'a', 0.2]] })}</g>` +
      `<g id="addc">${t(500, 375, 'run n from the start, then run m on top', { a: 'middle', s: 14, c: 'd' })}</g>` +
      // Add One Two: three applications of f
      `<g id="a12">${term(250, 460, 'Add One Two', { s: 21, a: 'middle' })}</g>` +
      D.arrG('ar0', 340, 453, 400, 453, 'd') +
      `<g id="d0">${dot(420)}</g>` +
      [0, 1, 2].map(k => D.arrG('ar' + (k + 1), 430 + k * 60, 453, 482 + k * 60, 453, k < 2 ? 'g' : 'a') + `<g id="d${k + 1}">${dot(490 + k * 60)}</g>`).join('') +
      `<g id="cap">${t(500, 495, 'two from n (green), one from m (amber): three', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.44;
      // Suc types itself; its wires draw as "a numeral n" is said
      A.typeTerm(tl, $('#suc'), 0.1, { per: 0.024 });
      sfx('type', 0.1, 0.3);
      A.wires(tl, $('#suc'), at('numeral', 0, 1.64), { only: 'term', d: 0.6 });
      const hl = $$('#suc .hl');
      tl.from(hl[0], { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.45 }, at('run', 0, 2.88));
      A.fadeUp(tl, $('#succ'), at('then', 0, 3.68) - 0.2, { y: 8 });
      tl.from(hl[1], { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, at('step', 3, 4.32));
      sfx('blip', at('step', 3, 4.32), 0.35);
      tl.to($$('#suc .gl[data-i="44"]'), { y: -5, duration: 0.2, yoyo: true, repeat: 1 }, at('more', 4, 4.96));
      tl.to(hl[0], { attr: { 'fill-opacity': 0.32 }, duration: 0.4, yoyo: true, repeat: 1 }, 3.2);

      // Suc One ↠β Two
      const c1 = cue.one;
      A.fadeUp(tl, $('#s1'), c1 - 0.05, { y: 10, d: 0.45 });
      A.wires(tl, $('#s1'), c1 + 0.2);
      tl.from($('#s2'), { x: -24, opacity: 0, duration: 0.5, ease: 'power2.out' }, at('one', c1, 6.96));
      sfx('flip', at('one', c1, 6.96), 0.3);
      tl.from($('#s3'), { x: -24, opacity: 0, duration: 0.5, ease: 'power2.out' }, at('computes', c1, 7.44) + 0.15);
      A.pop(tl, $('#two'), at('two', c1, 8.16) - 0.05, { from: 0.4 });
      sfx('ding', at('two', c1, 8.16), 0.4);
      A.pulse(tl, $('#two'), 9.0, 5.6, { to: 0.55 });

      // Add
      const c2 = cue.add;
      A.typeTerm(tl, $('#add'), c2, { per: 0.02 });
      sfx('type', c2, 0.3);
      A.wires(tl, $('#add'), c2 + 0.9, { only: 'term', d: 0.6, stagger: 0.06 });
      const ah = $$('#add .hl');
      A.fadeUp(tl, $('#addc'), at('run', c2, 10.8) - 0.1, { y: 8 });
      tl.from(ah[0], { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.45 }, at('n', c2, 11.12));
      tl.from(ah[1], { opacity: 0, scaleX: 0.3, transformOrigin: '100% 50%', duration: 0.45 }, at('m', c2, 13.2));
      sfx('blip', at('m', c2, 13.2), 0.3);

      // Add One Two: two green runs from n, then one amber from m
      const c3 = cue.three;
      A.fadeUp(tl, $('#a12'), c3 - 0.05, { y: 10, d: 0.45 });
      A.wires(tl, $('#a12'), c3 + 0.15, { d: 0.45 });
      A.arrow(tl, $('#ar0'), at('plus', c3, 15.44) - 0.1, 0.3);
      A.pop(tl, $('#d0'), at('plus', c3, 15.44) + 0.2, { d: 0.3 });
      const tt = [at('two', c3, 15.84) - 0.05, at('two', c3, 15.84) + 0.25, at('three', c3, 16.48) - 0.05];
      tt.forEach((ti, k) => {
        A.arrow(tl, $('#ar' + (k + 1)), ti, 0.25);
        A.pop(tl, $('#d' + (k + 1)), ti + 0.2, { d: 0.3 });
      });
      sfx('tick', tt[0], 0.35); sfx('tick', tt[1], 0.35); sfx('pop', tt[2], 0.4);
      A.fadeUp(tl, $('#cap'), tt[2] + 0.15, { y: 8, d: 0.5 });
      tl.to(ah[1], { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, tt[2]);
      tl.to(ah[0], { attr: { 'fill-opacity': 0.35 }, duration: 0.3, yoyo: true, repeat: 1 }, tt[0]);
      A.pulse(tl, $('#ar0'), Math.min(c3 + 0.7, dur - 1.65), 1.6, { to: 0.4 });
    },
  };
})(window);
