/* F13 · The question: C ∧ ¬P (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rail, mach } = D;
  const EQ = ['s₀ = 0', 'i₀ = 0', 'i₁ = i₀ + 1', 's₁ = s₀ + i₁', 'i₂ = g₁ ? i₁ : i₀', 's₂ = g₁ ? s₁ : s₀'];
  const SCATTER = [[640, 140, -9], [760, 430, 7], [190, 470, -5], [470, 360, 10], [860, 250, -7], [330, 250, 5]];

  G.SCENES.F13 = {
    title: 'The question: C ∧ ¬P',
    defaults: { duration: 15, cues: { gather: 1.6, P: 3.5, flip: 6, formula: 8.5, caption: 11 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[3], 4)}</g>` +
      `<rect id="cBox" x="80" y="110" width="300" height="200" rx="12" fill="#6aa9ff" fill-opacity=".12" stroke="#6aa9ff" stroke-width="2.5"/>` +
      `<g id="cLbl">${t(100, 152, 'C', { s: 34, w: 800, c: 'b' })}</g>` +
      EQ.map((s, i) => `<g class="eq">${t(160, 152 + i * 28, s, { s: 16, m: 1, c: 'b' })}</g>`).join('') +
      `<g id="pCard"><g id="pFront">${box(480, 170, 320, 100, 'a', { fo: 1, fill: '#2a2418' })}${box(480, 170, 320, 100, 'a', { fo: 0, l: 'P:  2·s = n·(n+1)', ls: 20, lm: 1 })}</g>` +
      `<g id="pBack" opacity="0">${box(480, 170, 320, 100, 'r', { fill: '#2b1a1f', fo: 1, l: '¬P:  2·s ≠ n·(n+1)', ls: 20, lm: 1 })}</g></g>` +
      `<rect id="flash" x="470" y="160" width="340" height="120" rx="14" fill="none" stroke="#ff6b6b" stroke-width="3" opacity="0"/>` +
      `<g id="fC">${t(438, 440, 'C', { s: 60, w: 800, c: 'b', a: 'middle' })}</g>` +
      `<g id="fAnd">${t(500, 440, '∧', { s: 60, w: 800, a: 'middle' })}</g>` +
      `<g id="fNP">${t(574, 440, '¬P', { s: 60, w: 800, c: 'r', a: 'middle' })}</g>` +
      `<g id="cap">${t(500, 508, 'Not “is it always true?” but “find a way to make it false.”', { a: 'middle', s: 20, c: 'i', w: 600 })}</g>` +
      `<g id="mach">${mach(895, 330, { k: 0.8, l: 'solver' })}</g>`,

    build(tl, { $, $$, cue, sfx }) {
      const eqs = $$('.eq'), card = $('#pCard');
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // the loose equations drift in, then gather into block C
      const g0 = Math.max(0.5, cue.gather - 1.8);
      eqs.forEach((g, i) => {
        const cx = 160 + EQ[i].length * 4.8, cy = 147 + i * 28, [sx, sy, r] = SCATTER[i];
        tl.from(g, { x: sx - cx, y: sy - cy, rotation: r, transformOrigin: '50% 50%', duration: 1.3, ease: 'power3.inOut' }, g0 + i * 0.07);
        tl.from(g, { opacity: 0, duration: 0.4 }, 0.15 + i * 0.05);
      });
      sfx('whoosh', g0 + 0.3, 0.7);
      A.draw(tl, $('#cBox'), g0 + 0.6, { d: 0.9 });
      tl.from($('#cBox'), { attr: { 'fill-opacity': 0 }, duration: 0.6 }, g0 + 1.2);
      A.pop(tl, $('#cLbl'), cue.gather + 0.1, { ease: 'back.out(3)' });
      sfx('pop', cue.gather + 0.1);

      // P slides in beside it
      tl.from(card, { x: 280, opacity: 0, duration: 0.8, ease: 'back.out(1.4)' }, cue.P);
      sfx('whoosh', cue.P);
      A.bob(tl, card, cue.P + 0.9, Math.max(1.5, cue.flip - cue.P - 1.2), 3);

      // the flip: squash to an edge, swap faces, spring back as ¬P
      const f = cue.flip + 0.75;
      sfx('flip', f + 0.15);
      tl.to(card, { scaleX: 0, y: -16, svgOrigin: '640 220', duration: 0.3, ease: 'power2.in' }, f)
        .set($('#pFront'), { opacity: 0 }, f + 0.3)
        .set($('#pBack'), { opacity: 1 }, f + 0.3)
        .to(card, { scaleX: 1, y: 0, svgOrigin: '640 220', duration: 0.6, ease: 'back.out(2.6)' }, f + 0.3)
        .fromTo($('#flash'), { opacity: 0.95, scale: 1 }, { opacity: 0, scale: 1.18, svgOrigin: '640 220', duration: 0.8, ease: 'power2.out', immediateRender: false }, f + 0.55);

      // the question assembles from its two halves
      const q = cue.formula;
      tl.to([$('#cBox'), $('#cLbl'), ...eqs, card], { opacity: 0.32, duration: 0.6 }, q + 0.2);
      tl.from($('#fC'), { x: 100 - 438, y: 150 - 440, scale: 0.55, transformOrigin: '50% 50%', opacity: 0, duration: 1, ease: 'power3.out' }, q);
      tl.from($('#fNP'), { x: 640 - 574, y: 228 - 440, scale: 0.45, transformOrigin: '50% 50%', opacity: 0, duration: 1, ease: 'power3.out' }, q + 0.15);
      A.pop(tl, $('#fAnd'), q + 0.85, { ease: 'back.out(3)' });
      sfx('shimmer', q + 0.7, 0.8);

      // caption, and the solver turns up to hunt
      A.fadeUp(tl, $('#cap'), cue.caption);
      const m = $('#mach');
      tl.from(m, { x: 180, opacity: 0, duration: 0.8, ease: 'back.out(1.6)' }, cue.caption + 0.4);
      sfx('whoosh', cue.caption + 0.4, 0.7);
      tl.to(A.pupil(m), { x: -9, duration: 0.22, yoyo: true, repeat: 5, ease: 'power1.inOut' }, cue.caption + 1.3);
    },
  };
})(window);
