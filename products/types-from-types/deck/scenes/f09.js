/* F09 · Kinds */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, term } = D;
  const GR = 'K = ∗ | K → K';
  // the grouping line: one string, so the glyphs share a grid; 'means' is drawn plain
  const RL = '∗ → ∗ → ∗   means   ∗ → (∗ → ∗)';
  const K = [['∗', 190, 270], ['∗ → ∗', 500, 270], ['∗ → ∗ → ∗', 810, 270], ['(∗ → ∗) → ∗', 190, 360], ['(∗ → ∗) → ∗ → ∗', 500, 360], ['∗ → (∗ → ∗) → ∗', 810, 360]];
  // where the machine-shaped (∗ → ∗) sits inside each of the last three kinds: [card, from, to] glyph ranges
  const MM = [[3, 0, 7], [4, 0, 7], [5, 4, 11]];

  G.SCENES.F09 = {
    title: 'Kinds',
    defaults: { duration: 27.84, cues: { right: 7.04, gallery: 14.56, types: 25.2 } },
    svg: () =>
      `<g id="gr">${term(500, 90, GR, { s: 40, a: 'middle', wires: false, type: true, ink: 'q', tyc: 'q', w: 700 })}</g>` +
      `<g id="grc">${t(420, 130, 'a kind is', { a: 'end', s: 15, c: 'd' })}${term(430, 131, '∗', { s: 15, a: 'middle', wires: false })}${t(438, 130, ', or an arrow between kinds', { s: 15, c: 'd' })}</g>` +
      `<g id="rl">${O.ty(500, 190, RL, { s: 22, a: 'middle', plain: [[12, 17]], mark: { 12: 'd', 13: 'd', 14: 'd', 15: 'd', 16: 'd' } })}</g>` +
      `<g id="rlb">${D.brace(O.at(500, RL, 24, 22) - 4, O.at(500, RL, 30, 22) + 4, 202, '', 'q', { d: 6 })}</g>` +
      K.map(([k, x, y], i) => `<g id="c${i}">${box(x - 130, y - 30, 260, 56, 'q', { fo: 0.07 })}</g>` +
        `<g id="mm${i}">${MM.find(m => m[0] === i) ? (() => { const [, a, b] = MM.find(m => m[0] === i), s = 20, x0 = O.at(x, k, a, s) - s * 0.3; return `<rect x="${x0 - 3}" y="${y - 12}" width="${(b - a) * s * 0.6 + 6}" height="25" rx="6" fill="${D.col('q')}" fill-opacity=".16" stroke="${D.col('q')}" stroke-width="1.3"/>`; })() : ''}</g>` +
        `<g id="k${i}">${O.ty(x, y + 7, k, { s: 20, a: 'middle' })}</g>`).join('') +
      `<g id="ty">${t(500, 460, 'kinds are the types of type constructors', { a: 'middle', s: 18, c: 'q', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.84;
      // the grammar of kinds
      tl.from($('#gr'), { y: -16, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.15);
      sfx('shimmer', 0.2, 0.3);
      const gl = $$('#gr .gl'), gi = i => gl.find(g => +g.dataset.i === i);
      const st = at('star', 3, 4), ar = at('arrow', st, 5.2);
      A.fadeIn(tl, $('#grc'), at('a', 2.5, 2.96), 0.45);
      tl.to(gi(4), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, st);
      tl.to([gi(8), gi(10), gi(12)], { scale: 1.3, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.12 }, ar);
      sfx('blip', st, 0.3);

      // grouping to the right: the bracket appears around the right-hand ∗ → ∗
      const r = cue.right, rg = $$('#rl .gl'), ri = (a, b) => rg.filter(g => +g.dataset.i >= a && +g.dataset.i < b);
      tl.from(ri(0, 9), { opacity: 0, y: 8, duration: 0.4, stagger: 0.06, ease: 'power2.out' }, r);
      sfx('flip', r, 0.3);
      const mn = at('means', r, 11.68);
      tl.from(ri(9, 18), { opacity: 0, duration: 0.3 }, mn - 0.1);
      const paren = ri(18, 31).filter(g => /[()]/.test(g.textContent)), rest = ri(18, 31).filter(g => !/[()]/.test(g.textContent));
      tl.from(rest, { opacity: 0, y: 8, duration: 0.35, stagger: 0.07, ease: 'power2.out' }, mn + 0.3);
      const grp = at('to', mn + 0.5, 12.92);
      tl.from(paren, { opacity: 0, scale: 2, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, grp);
      A.draw(tl, $('#rlb path'), grp + 0.15, { d: 0.5 });
      sfx('pop', grp, 0.4);
      A.pulse(tl, $('#rlb'), grp + 0.8, cue.gallery - grp - 0.9, { to: 0.4 });

      // the gallery: six empty cards, filled as each kind is named
      const g0 = cue.gallery;
      K.forEach((_, i) => tl.from($(`#c${i}`), { scale: 0.85, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(1.6)' }, g0 + i * 0.07));
      sfx('whoosh', g0, 0.3);
      const s1 = at('star', g0, 15.92), s2 = at('star', s1 + 0.5, 16.96), s3 = at('star', s2 + 1, 18.32), ad = at('and', s3, 20.48);
      [s1, s2, s3, ad + 0.3, ad + 0.8, ad + 1.3].forEach((tt, i) => {
        tl.from($(`#k${i}`), { opacity: 0, y: 10, duration: 0.4, ease: 'power2.out' }, tt);
        tl.to($(`#c${i} rect`), { attr: { 'fill-opacity': 0.22 }, duration: 0.2, yoyo: true, repeat: 1 }, tt);
        if (i < 4) sfx('pop', tt, 0.3);
      });
      // machines that take machines: the (∗ → ∗) inside the last three kinds lights
      const mt = at('machines', ad, 23.12);
      MM.forEach(([i], j) => tl.from($(`#mm${i} rect`), { opacity: 0, scaleX: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out' }, mt + j * 0.12));
      sfx('shimmer', mt, 0.3);
      A.pulse(tl, MM.map(([i]) => $(`#mm${i} rect`)), mt + 0.6, cue.types - mt - 0.6, { to: 0.35 });

      // the definition
      const ty = cue.types;
      A.fadeUp(tl, $('#ty'), ty, { y: 10, d: 0.5 });
      sfx('chime', ty + 0.1, 0.35);
      tl.to(K.map((_, i) => $(`#c${i} rect`)), { attr: { 'fill-opacity': 0.16 }, duration: 0.25, stagger: 0.08, yoyo: true, repeat: 1 }, ty + 0.4);

      // idle: the grammar breathes
      A.bob(tl, $('#gr'), 1.2, r - 1.4, 2);
      A.bob(tl, $('#gr'), g0 + 1, dur - g0 - 1.2, 2);
    },
  };
})(window);
