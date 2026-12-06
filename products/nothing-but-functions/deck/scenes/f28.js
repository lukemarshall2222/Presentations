/* F28 · Many steps, both directions */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term } = D;
  const CHAIN = 'M₀ →β M₁ →β M₂ →β … →β Mₙ';
  const ZZ = '(λy. yv)z  →β  zv  ←β  (λx. zx)v';
  const ALL = 'all β-equal:  ' + G.NBF.HERO + '   (λy. yv)z   (λx. zx)v   zv';
  const idx = (s, c) => [...s].reduce((a, ch, i) => (ch === c ? a.concat(i) : a), []);
  const gl = (root, ix) => ix.map(i => `${root} .gl[data-i="${i}"]`).join(', ');
  const range = (a, b) => Array.from({ length: b - a }, (_, k) => a + k);

  G.SCENES.F28 = {
    title: 'Many steps, both directions',
    defaults: { duration: 19.28, cues: { zigzag: 4, square: 12.24 } },
    svg: () =>
      `<g id="k1">${t(60, 80, '↠β', { s: 32, m: 1, c: 'o', w: 700 })}</g>` +
      `<g id="ch">${term(150, 80, CHAIN, { s: 24, wires: false })}</g>` +
      `<g id="c1">${t(150, 115, 'zero or more steps, left to right', { s: 15, c: 'd' })}</g>` +
      `<g id="k2">${t(60, 200, '=β', { s: 32, m: 1, c: 'o', w: 700 })}</g>` +
      `<g id="zz">${term(150, 200, ZZ, { s: 22, wires: false })}</g>` +
      `<g id="c2">${t(150, 235, 'a zigzag: arrows may point either way', { s: 15, c: 'd' })}</g>` +
      `<g id="all">${term(150, 275, ALL, { s: 15, wires: false, ink: 'o' })}</g>` +
      `<g id="sq">${box(40, 320, 920, 200, 'p', { fo: 0.04 })}</g>` +
      `<g id="sqt">${t(60, 350, 'completing the square: calculating backwards on purpose', { s: 15, c: 'p', w: 700 })}</g>` +
      `<g id="q1">${t(80, 400, 'ax² + bx + c  ←  a(x² + (b/a)x) + c', { s: 21, m: 1, c: 'p' })}</g>` +
      `<g id="q2">${t(80, 445, '              ←  a(x + b/2a)² − b²/4a + c', { s: 21, m: 1, c: 'p' })}</g>` +
      `<g id="q3">${t(80, 495, 'extreme value  c − b²/4a,  at  x = −b/2a', { s: 18, m: 1, c: 'g', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 19.28;
      // ↠β: a chain of single steps, always left to right
      tl.from($$('#ch .gl'), { opacity: 0, duration: 0.01, stagger: 0.04 }, 0.2);
      sfx('type', 0.2, 0.3);
      A.fadeIn(tl, $('#c1'), 1.3, 0.5);
      const dbl = at('double-headed', 1.5, 2.36);
      A.pop(tl, $('#k1'), dbl, { from: 0.4 });
      sfx('pop', dbl + 0.1, 0.35);
      // the steps light up in order, again and again
      const arrows = idx(CHAIN, '→').map(i => $$(gl('#ch', [i, i + 1])));
      for (let c = 0, t0 = dbl + 0.5; t0 + 1.4 < dur - 0.5; c++, t0 += 2.2) {
        arrows.forEach((g, k) => tl.to(g, { attr: { fill: '#ff9f6b' }, duration: 0.18, yoyo: true, repeat: 1 }, t0 + k * 0.32));
      }

      // =β: a zigzag, arrows either way
      const z = cue.zigzag;
      A.pop(tl, $('#k2'), z + 0.05, { from: 0.4 });
      const fw = ZZ.indexOf('→'), bw = ZZ.indexOf('←'), zv = ZZ.indexOf('zv');
      tl.from($$(gl('#zz', range(0, fw))), { opacity: 0, duration: 0.01, stagger: 0.04 }, z + 0.2);
      tl.from($$(gl('#zz', range(fw, bw))), { opacity: 0, duration: 0.01, stagger: 0.04 }, at('allow', z, 4.56));
      const either = at('either', z, 5.36);
      tl.from($$(gl('#zz', [bw, bw + 1])), { opacity: 0, x: 14, duration: 0.35, ease: 'back.out(2)' }, either);
      tl.from($$(gl('#zz', range(bw + 2, [...ZZ].length))), { opacity: 0, duration: 0.01, stagger: 0.04 }, either + 0.35);
      sfx('flip', either, 0.35);
      const zig = at('zigzag', z, 9.92);
      A.fadeUp(tl, $('#c2'), zig - 0.1);
      tl.to($$(gl('#zz', [fw])), { x: 6, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, zig);
      tl.to($$(gl('#zz', [bw])), { x: -6, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, zig);
      tl.to($$(gl('#zz', [zv, zv + 1])), { attr: { fill: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1 }, zig + 0.2);
      const conn = at('connects', zig, 11.12);
      tl.from($$('#all .gl'), { opacity: 0, duration: 0.01, stagger: 0.012 }, conn - 0.4);
      sfx('type', conn - 0.4, 0.25);

      // completing the square: backwards on purpose
      const s = cue.square;
      A.fadeIn(tl, $('#sq'), s, 0.5);
      A.type(tl, $('#sqt text'), s + 0.2, { cps: 40 });
      const back = at('backwards', s, 15.04);
      A.type(tl, $('#q1 text'), at('calculate', s, 14.72) - 0.3, { cps: 36 });
      A.type(tl, $('#q2 text'), back + 0.8, { cps: 44 });
      const cs = at('Completing', back, 16.8);
      A.fadeUp(tl, $('#q3'), cs + 0.5);
      sfx('ding', cs + 0.6, 0.35);
      tl.to($('#q3 text'), { attr: { fill: '#8ff0bd' }, duration: 0.5, yoyo: true, repeat: 1 }, cs + 1.4);
      A.pulse(tl, $("#all"), conn + 0.9, dur - conn - 2.2, { to: 0.65 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
