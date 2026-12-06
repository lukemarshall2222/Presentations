/* F17 · Six rules */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, rule, line } = D;
  const XS = [150, 470, 790];

  G.SCENES.F17 = {
    title: 'Six rules',
    defaults: { duration: 11.76, cues: { twins: 4.2, legal: 7.2 } },
    svg: () =>
      `<g id="a0">${rule(150, 140, '(var)', [], 'Γ ⊢ x : σ', 'd', { s: 14, ns: 14, side: 'x : σ in Γ' })}</g>` +
      `<g id="a1">${rule(470, 140, '(appl)', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', 'a', { s: 13, ns: 14 })}</g>` +
      `<g id="a2">${rule(790, 140, '(abst)', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 13, ns: 14 })}</g>` +
      XS.map((x, i) => `<g id="k${i}">${line(x, 175, x, 245, 'f', { sw: 1.5, dash: 1 })}</g>`).join('') +
      `<g id="b0">${rule(150, 320, '(form)', [], 'Γ ⊢ B : ∗', 'f', { s: 14, ns: 14, side: 'B\'s type variables declared' })}</g>` +
      `<g id="b1">${rule(470, 320, '(appl2)', ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], 'Γ ⊢ M B : A[α := B]', 'f', { s: 13, ns: 14 })}</g>` +
      `<g id="b2">${rule(790, 320, '(abst2)', ['Γ, α : ∗ ⊢ M : A'], 'Γ ⊢ λα : ∗. M : Πα : ∗. A', 'f', { s: 13, ns: 14 })}</g>` +
      `<g id="lg">${t(500, 450, 'legal: in some λ2-context Γ, with some type ρ,', { a: 'middle', s: 17, c: 'g', w: 600 })}</g>` +
      `<g id="lj">${term(500, 490, 'Γ ⊢ M : ρ', { s: 22, a: 'middle', wires: false })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 11.76;
      // the three rules of simple types
      [0, 1, 2].forEach(i => tl.from($(`#a${i}`), { y: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.1 + i * 0.25));
      sfx('flip', 0.15, 0.3);
      // "six rules": six beats would come; "the three of simple types" glow
      const th = at('three', 2, 2.92);
      [0, 1, 2].forEach(i => tl.to($$(`#a${i} > text`)[0], { scale: 1.25, transformOrigin: '0% 50%', duration: 0.22, yoyo: true, repeat: 1 }, th + i * 0.15));
      sfx('tick', th, 0.3);

      // step 1: three teal twins pin up underneath, joined by dashed links
      const ct = cue.twins;
      const pin = [at('three', ct, 4.4), at('new', ct, 4.64), at('ones,', ct, 4.96)];
      XS.forEach((x, i) => {
        // dashed links grow down (drawSVG would wipe their dashes)
        tl.from($(`#k${i} line`), { scaleY: 0, svgOrigin: `${x} 175`, duration: 0.35, ease: 'power1.out' }, pin[i] - 0.15);
        tl.from($(`#b${i}`), { y: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, pin[i]);
      });
      sfx('pop', pin[0], 0.35); sfx('pop', pin[2], 0.3);
      // "a twin for each": each pair of names lights together
      const tw = at('twin', ct, 5.68);
      XS.forEach((_, i) => {
        tl.to([$$(`#a${i} > text`)[0], $$(`#b${i} > text`)[0]], { scale: 1.12, transformOrigin: '0% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tw + i * 0.18);
        tl.to($(`#k${i} line`), { attr: { 'stroke-width': 3.5 }, duration: 0.2, yoyo: true, repeat: 1 }, tw + i * 0.18);
      });
      sfx('chime', tw, 0.3);

      // step 2: what "legal" means
      const cl = cue.legal;
      A.fadeUp(tl, $('#lg'), cl, { y: 10 });
      A.typeTerm(tl, $('#lj'), at('legal', cl, 7.84), { per: 0.05 });
      sfx('type', at('legal', cl, 7.84), 0.3);
      const gl = i => $(`#lj .gl[data-i="${i}"]`);
      tl.to(gl(0), { scale: 1.5, fill: '#9aa3b5', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('context,', cl, 9.68) - 0.2);
      tl.to(gl(8), { scale: 1.5, fill: '#b39dff', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('type.', cl, 11.12) - 0.15);
      sfx('blip', at('type.', cl, 11.12) - 0.1, 0.3);

      // gentle life
      A.pulse(tl, $$('#k0 line, #k1 line, #k2 line'), 6.6, 4.8, { to: 0.45 });
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
