/* F29 · What counts as an answer */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, snake, balloon } = D;
  const LOOP = 'Ω  →β  Ω  →β  Ω  →β  …', GROW = 'ΔΔ → ΔΔΔ → ΔΔΔΔ → …';
  const BAL = [[620, 0.7], [700, 1], [800, 1.4], [920, 1.9]];
  const gl = (root, ix) => ix.map(i => `${root} .gl[data-i="${i}"]`).join(', ');

  G.SCENES.F29 = {
    title: 'What counts as an answer',
    defaults: { duration: 16.4, cues: { omega: 7.12, delta: 12.32 } },
    svg: () =>
      `<g id="zv">${term(220, 140, 'zv', { s: 72, a: 'middle', mark: { 0: 'g', 1: 'g' }, wires: false })}</g>` +
      `<g id="n1">${t(420, 110, 'β-normal form:', { s: 22, c: 'g', w: 700 })}</g>` +
      `<g id="n2">${t(420, 145, 'no redex left. An outcome.', { s: 18, c: 'i' })}</g>` +
      `<g id="n3">${t(420, 180, '"M has a normal form": M =β some normal form', { s: 15, c: 'd' })}</g>` +
      `<g id="sn"><g id="sni">${snake(160, 330, { r: 42 })}</g></g>` +
      `<g id="lp">${term(260, 340, LOOP, { s: 22 })}</g>` +
      `<g id="lc">${t(260, 380, 'only reduces to itself', { s: 15, c: 'r' })}</g>` +
      `<g id="dd">${term(600, 290, 'Δ := λx. xxx', { s: 20 })}</g>` +
      BAL.map(([x, k], i) => `<g id="b${i}"><g id="bi${i}">${balloon(x, 460, k)}</g></g>`).join('') +
      `<g id="gc">${term(760, 530, GROW, { s: 18, a: 'middle', wires: false, ink: 'r' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 16.4, end = dur + 1.2;
      // zv: no redex left, so it turns green
      tl.from($$('#zv .gl'), { opacity: 0, y: 10, duration: 0.4, stagger: 0.15 }, 0.2);
      const nf = at('normal', 1.5, 2.56);
      tl.from($$('#zv .gl'), { attr: { fill: '#ebe7e0' }, duration: 0.6 }, nf);
      tl.to($('#zv'), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' }, nf);
      sfx('chime', nf + 0.1, 0.4);
      A.fadeUp(tl, $('#n1'), nf + 0.2);
      A.fadeUp(tl, $('#n2'), at('answer,', nf, 4.16) - 0.1);
      A.fadeUp(tl, $('#n3'), at('one.', nf, 6.24) - 0.6);
      tl.to($$('#zv .gl'), { attr: { fill: '#8ff0bd' }, duration: 0.4, yoyo: true, repeat: 1 }, at('z', nf, 5.36));
      A.pulse(tl, $('#n1'), 7.0, dur - 8.0, { to: 0.6 });

      // Ω: the snake, reducing only to itself
      const o = cue.omega;
      A.pop(tl, $('#sn'), o + 0.3);
      sfx('chomp', o + 0.4, 0.4);
      tl.fromTo($('#sni'), { rotation: 0 }, { rotation: 900, svgOrigin: '160 330', duration: end - o - 0.3, ease: 'none' }, o + 0.3);
      const om = at('Omega', o, 9.28);
      tl.from($$('#lp .gl'), { opacity: 0, duration: 0.01, stagger: 0.07 }, om - 0.2);
      sfx('type', om - 0.2, 0.25);
      A.fadeUp(tl, $('#lc'), at('itself.', om, 11.28) - 0.4);
      // the Ω's flash red in turn, round and round
      const omegas = [...LOOP].reduce((a, c, i) => (c === 'Ω' ? a.concat(i) : a), []).map(i => $(`#lp .gl[data-i="${i}"]`));
      for (let t0 = om + 1.2; t0 + 1.0 < end; t0 += 1.2) omegas.forEach((g, k) => tl.to(g, { attr: { fill: '#ff6b6b' }, duration: 0.18, yoyo: true, repeat: 1 }, t0 + k * 0.3));

      // ΔΔ: every step makes it bigger (the balloon)
      const d = cue.delta;
      tl.from($$('#dd .gl'), { opacity: 0, duration: 0.01, stagger: 0.05 }, at('delta', d, 12.56) - 0.2);
      A.wires(tl, $('#dd'), d + 0.9, { d: 0.4, stagger: 0.08 });
      const pumps = [at('worse:', d, 13.6), at('every', d, 14.48), at('makes', d, 15.28), at('bigger.', d, 15.76) + 0.1];
      BAL.forEach(([x], i) => {
        tl.from($(`#bi${i}`), { scale: 0, opacity: 0, svgOrigin: `${x} 460`, duration: 0.55, ease: 'back.out(1.6)' }, pumps[i] - 0.1);
        sfx('pop', pumps[i], 0.25 + i * 0.08);
        const sw = end - pumps[i] - 0.6, n = Math.max(1, Math.floor(sw / 0.9));
        tl.to($(`#b${i}`), { rotation: i % 2 ? -3 : 3, svgOrigin: `${x} 515`, duration: sw / (n + 1), yoyo: true, repeat: n, ease: 'sine.inOut' }, pumps[i] + 0.5);
      });
      const gc = $$('#gc .gl');
      tl.from(gc, { opacity: 0, duration: 0.01, stagger: (pumps[3] - pumps[0]) / gc.length }, pumps[0]);
      tl.to({}, { duration: 0.01 }, end);
    },
  };
})(window);
