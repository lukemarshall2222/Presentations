/* F22 · Four clauses */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, line, sub } = D;
  const leaf = (x, y, v) => `<circle cx="${x}" cy="${y}" r="20" fill="#111318" stroke="#8b919c" stroke-width="2.2"/>` + t(x, y + 7, v, { a: 'middle', s: 20, m: 1, w: 700 });
  const frame = (id, x, y, rule) => `<g id="${id}">${box(x, y, 455, 215, 'k', { fo: 0.04 })}</g>` +
    `<g id="${id}r">${t(x + 20, y + 36, rule, { s: 19, m: 1, c: 'a', w: 600 })}</g>`;
  const lbl = (id, x, y) => `<g id="${id}">${t(x, y, '[x := N]', { a: 'middle', s: 14, c: 'a', m: 1 })}</g>`;

  G.SCENES.F22 = {
    title: 'Four clauses',
    defaults: { duration: 29.28, cues: { p2: 9.44, p3: 12.24, p4: 15.76, note: 22.68 } },
    svg: () =>
      // panel 1: x[x := N] ≡ N
      frame('p1', 30, 25, 'x[x := N] ≡ N') +
      `<g id="p1x">${leaf(150, 150, 'x')}</g><g id="p1a" class="arrow">${arr(195, 150, 285, 150, 'a')}</g>` +
      `<g id="p1n"><g id="p1nb">${sub(350, 145, 'N', 'a', { r: 30 })}</g></g>` +
      // panel 2: y[x := N] ≡ y
      frame('p2', 515, 25, 'y[x := N] ≡ y') +
      `<g id="p2y">${leaf(640, 150, 'y')}</g><g id="p2a" class="arrow">${arr(685, 150, 775, 150, 'd')}</g>` +
      `<g id="p2z">${leaf(830, 150, 'y')}</g><g id="p2c">${t(830, 205, 'nothing to do', { a: 'middle', s: 14, c: 'd' })}</g>` +
      // panel 3: (PQ)[x := N]
      frame('p3', 30, 255, '(PQ)[x := N]') +
      `<g id="p3t"><circle cx="250" cy="320" r="18" fill="#ffbf5e" fill-opacity=".16" stroke="#ffbf5e" stroke-width="2.2"/>` + t(250, 326, 'a', { a: 'middle', s: 17, c: 'a', w: 700 }) + '</g>' +
      `<g id="p3e">${line(250, 338, 170, 380, 'd')}${line(250, 338, 330, 380, 'd')}</g>` +
      `<g id="p3p">${sub(170, 410, 'P', 'p', { r: 26 })}</g><g id="p3q">${sub(330, 410, 'Q', 'p', { r: 26 })}</g>` +
      lbl('p3l', 110, 460) + lbl('p3m', 395, 460) +
      // panel 4: (λy. P)[x := N]
      frame('p4', 515, 255, '(λy. P)[x := N]') +
      `<g id="p4t"><rect id="p4pill" x="665" y="300" width="56" height="34" rx="17" fill="#6aa9ff" fill-opacity=".18" stroke="#6aa9ff" stroke-width="2.2"/>` + t(693, 323, 'λy', { a: 'middle', s: 17, c: 'b', w: 700, m: 1 }) + '</g>' +
      `<g id="p4e">${line(693, 334, 693, 380, 'd')}</g><g id="p4p">${sub(693, 410, 'P', 'p', { r: 26 })}</g>` + lbl('p4l', 620, 460) +
      `<g id="p4q">${t(770, 330, 'y free in N?', { s: 15, c: 'r', w: 700 })}</g><g id="p4f">${t(770, 352, 'rename y → z first', { s: 15, c: 'i' })}</g>` +
      // footnote
      `<g id="nt">${t(500, 515, 'P[x := N] is not a λ-term: it\'s an instruction, carried out until it disappears', { a: 'middle', s: 15, c: 'd', it: 1 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 29.28;
      // panel 1: frame, rule typed, then x is replaced by N's subtree
      A.fadeIn(tl, $('#p1'), 0.2, 0.6);
      A.type(tl, $('#p1r text'), 1.0, { cps: 24 });
      A.pop(tl, $('#p1x'), at('On', 6, 6.96));
      const getN = at('N.', 8, 8.64);
      A.arrow(tl, $('#p1a'), getN - 0.7);
      tl.to($('#p1x'), { opacity: 0.35, duration: 0.4 }, getN - 0.2);
      A.fly(tl, $('#fx'), 'N', 150, 157, 350, 169, getN - 0.5, { s: 22, lift: 50, d: 0.6 });
      A.pop(tl, $('#p1n'), getN + 0.05, { from: 0.3 });
      sfx('pop', getN + 0.05, 0.4);
      A.pulse(tl, $('#p1nb'), getN + 0.8, dur - getN - 1.8, { to: 0.6 });

      // panel 2: a different variable, nothing happens
      const p2 = cue.p2;
      A.fadeUp(tl, $('#p2'), p2, { y: 10 });
      A.type(tl, $('#p2r text'), p2 + 0.1, { cps: 30 });
      A.pop(tl, $('#p2y'), p2 + 0.3);
      A.arrow(tl, $('#p2a'), p2 + 0.7);
      A.pop(tl, $('#p2z'), p2 + 1.1);
      A.fadeIn(tl, $('#p2c'), at('nothing', p2, 10.88), 0.4);
      A.bob(tl, $('#p2z'), 11.6, dur - 12.6, 2);

      // panel 3: the substitution splits and goes down both branches
      const p3 = cue.p3;
      A.fadeUp(tl, $('#p3'), p3, { y: 10 });
      A.type(tl, $('#p3r text'), p3 + 0.1, { cps: 30 });
      A.pop(tl, $('#p3t'), p3 + 0.3);
      A.draw(tl, $$('#p3e line'), p3 + 0.5, { d: 0.4 });
      A.pop(tl, $('#p3p'), p3 + 0.7);
      A.pop(tl, $('#p3q'), p3 + 0.8);
      const both = at('substitute', p3, 13.52);
      tl.from($('#p3l'), { x: 140, y: -150, opacity: 0, duration: 0.9, ease: 'power2.inOut' }, both);
      tl.from($('#p3m'), { x: -145, y: -150, opacity: 0, duration: 0.9, ease: 'power2.inOut' }, both);
      sfx('snip', both + 0.1, 0.35);

      // panel 4: it enters the λ, but first asks whether y is free in N
      const p4 = cue.p4;
      A.fadeUp(tl, $('#p4'), p4, { y: 10 });
      A.type(tl, $('#p4r text'), p4 + 0.1, { cps: 30 });
      A.pop(tl, $('#p4t'), at('lambda,', p4, 16.32));
      A.draw(tl, $('#p4e line'), 16.6, { d: 0.3 });
      A.pop(tl, $('#p4p'), 16.8);
      tl.from($('#p4l'), { x: 50, y: -137, opacity: 0, duration: 0.9, ease: 'power2.inOut' }, at('inside...', p4, 17.2) - 0.2);
      const free = at('free', 18, 20);
      A.fadeUp(tl, $('#p4q'), free - 0.4);
      tl.to($('#p4pill'), { attr: { stroke: '#ff6b6b' }, duration: 0.25, yoyo: true, repeat: 3 }, free);
      sfx('blip', free, 0.35);
      A.fadeUp(tl, $('#p4f'), at('rename', free, 21.12));
      A.shake(tl, $('#p4t'), at('rename', free, 21.12) + 0.2, 3);
      A.pulse(tl, $('#p4q'), 22.2, dur - 23.2, { to: 0.6 });

      // footnote: an instruction, carried out until it disappears
      const nt = cue.note;
      A.fadeUp(tl, $('#nt'), nt + 0.1);
      const gone = at('disappears.', nt, 28.32);
      tl.to($$('#p3l, #p3m, #p4l'), { opacity: 0.15, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, gone - 0.3);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
