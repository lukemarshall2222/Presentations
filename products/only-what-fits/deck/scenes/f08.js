/* F08 · The two bracket rules match */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, badge } = D;
  // glyph centre inside a badge drawn with badge(x, y, ty, { s, a: 'start' })
  const bAt = (x, ty, i, s = 20) => D.term.at(x + badge.w(ty, s) / 2, ty, i, s, 'middle');
  const R0 = 'ρ → σ → τ', R1 = 'σ → τ', R2 = 'τ';

  G.SCENES.F08 = {
    title: 'The two bracket rules match',
    defaults: { duration: 20.24, cues: { app: 4.04, fit: 6.4, peel: 17.76 } },
    svg: () =>
      `<g id="r1l">${term(110, 80, 'α₁ → α₂ → α₃', { s: 26, type: true })}</g>` +
      `<g id="r1m">${t(430, 80, 'means', { s: 16, c: 'd' })}</g><g id="r1r">${term(500, 80, 'α₁ → (α₂ → α₃)', { s: 26, type: true })}</g>` +
      `<g id="r1c">${t(110, 112, 'arrows group to the right', { s: 14, c: 't' })}</g>` +
      `<g id="r2l">${term(110, 175, 'fxy', { s: 26, wires: false })}</g>` +
      `<g id="r2m">${t(430, 175, 'means', { s: 16, c: 'd' })}</g><g id="r2r">${term(500, 175, '(fx)y', { s: 26, wires: false })}</g>` +
      `<g id="r2c">${t(110, 207, 'application groups to the left', { s: 14, c: 'a' })}</g>` +
      `<g id="dec">${term(110, 275, 'f : ρ → σ → τ,   x : ρ,   y : σ', { s: 18, wires: false })}</g>` +
      `<g id="f0">${term(170, 340, 'f', { s: 26, a: 'end', wires: false })}</g><g id="b0">${badge(190, 332, R0, { s: 20, a: 'start' })}</g>` +
      `<g id="f1">${term(170, 400, 'fx', { s: 26, a: 'end', wires: false })}</g>` +
      `<g id="g1" opacity="0">${badge(190, 392, R0, { s: 20, a: 'start' })}</g><g id="b1">${badge(190, 392, R1, { s: 20, a: 'start' })}</g>` +
      `<g id="n1">${t(340, 398, '← ρ → peeled off', { s: 14, c: 'd' })}</g>` +
      `<g id="f2">${term(170, 460, 'fxy', { s: 26, a: 'end', wires: false })}</g>` +
      `<g id="g2" opacity="0">${badge(190, 452, R1, { s: 20, a: 'start' })}</g><g id="b2">${badge(190, 452, R2, { s: 20, a: 'start' })}</g>` +
      `<g id="n2">${t(250, 458, '← σ → peeled off', { s: 14, c: 'd' })}</g>` +
      `<g id="cap">${t(760, 400, 'one convention\nmirrors the other', { a: 'middle', s: 20, c: 'i', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.24;
      const gl = (id, ix) => $$(`${id} .gl`).filter(g => ix.includes(+g.dataset.i));
      // arrows group to the right
      A.typeTerm(tl, $('#r1l'), 0.3, { per: 0.05 });
      const ar = at('arrows', 1.5, 2.48);
      A.fadeIn(tl, $('#r1m'), ar, 0.3);
      tl.from($$('#r1r .gl').filter(g => ![5, 13].includes(+g.dataset.i)), { opacity: 0, duration: 0.01, stagger: 0.04 }, ar + 0.3);
      const rt = at('right,', ar, 3.44);
      tl.from(gl('#r1r', [5, 13]), { scale: 2, opacity: 0, transformOrigin: '50% 60%', duration: 0.35, ease: 'back.out(2)' }, rt - 0.2);
      A.fadeUp(tl, $('#r1c'), rt, { y: 6 });
      sfx('pop', rt - 0.1, 0.3);

      // application groups to the left
      const ap = cue.app;
      A.typeTerm(tl, $('#r2l'), ap + 0.1, { per: 0.08 });
      const gr = at('groups', ap, 5.04);
      A.fadeIn(tl, $('#r2m'), gr - 0.2, 0.3);
      tl.from($$('#r2r .gl').filter(g => ![0, 3].includes(+g.dataset.i)), { opacity: 0, duration: 0.01, stagger: 0.05 }, gr);
      tl.from(gl('#r2r', [0, 3]), { scale: 2, opacity: 0, transformOrigin: '50% 60%', duration: 0.35, ease: 'back.out(2)' }, gr + 0.3);
      A.fadeUp(tl, $('#r2c'), at('left.', ap, 5.6), { y: 6 });
      sfx('pop', gr + 0.3, 0.3);

      // made for each other: the two pairs of brackets light up together
      const ft = cue.fit;
      tl.to(gl('#r1r', [5, 13]), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 3 }, ft);
      tl.to(gl('#r2r', [0, 3]), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 3 }, ft);
      sfx('chime', ft + 0.1, 0.35);

      // f : ρ → σ → τ
      const iff = at('if', ft, 8.24);
      A.typeTerm(tl, $('#dec'), iff, { per: 0.05 });
      const tau = at('tau,', iff, 11.28);
      A.fadeUp(tl, $('#f0'), tau - 0.3, { y: 6 });
      A.pop(tl, $('#b0'), tau - 0.1, { from: 0.5 });
      sfx('pop', tau, 0.35);

      // each argument peels one arrow off the badge
      const peel = (T, f, g, b, n, ty, lab, y0, nx, ny) => {
        A.fadeUp(tl, $(f), T, { y: 6 });
        tl.set($(g), { opacity: 1 }, T);
        tl.from($(g), { y: -60, duration: 0.5, ease: 'power2.out' }, T);
        tl.to(gl(g, [0, 1, 2]), { opacity: 0, duration: 0.15 }, T + 0.6);
        A.fly(tl, $('#fx'), lab, bAt(190, ty, 1), y0 + 7, nx, ny, T + 0.6, { s: 20, c: '#b39dff', lift: 30, d: 0.6 });
        tl.to($(g), { opacity: 0, duration: 0.25 }, T + 0.7);
        A.pop(tl, $(b), T + 0.75, { from: 0.7 });
        A.fadeIn(tl, $(n), T + 1.2, 0.35);
        sfx('snip', T + 0.6, 0.35);
      };
      const fx = at('f', tau, 12.48) - 0.15;
      peel(fx, '#f1', '#g1', '#b1', '#n1', R0, 'ρ →', 392, 368, 398);
      const fxy = at('f', fx + 1, 15.28) - 0.15;
      peel(fxy, '#f2', '#g2', '#b2', '#n2', R1, 'σ →', 452, 278, 458);
      A.bob(tl, $$('#b0, #b1, #b2'), 13.8, 6.2, 2);

      // one convention mirrors the other
      const p = cue.peel;
      A.fadeUp(tl, $('#cap'), p, { y: 10 });
      sfx('chime', p, 0.35);
      const pl = at('peels', p, 18.64);
      tl.to($$('#n1 text, #n2 text'), { attr: { fill: '#b39dff' }, duration: 0.3, stagger: 0.25, yoyo: true, repeat: 1 }, pl);
      tl.to([gl('#b0', [2]), gl('#b0', [6])].flat(), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, stagger: 0.25, yoyo: true, repeat: 1 }, pl);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
