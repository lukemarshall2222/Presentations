/* F33 · Subject Reduction */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, box, term, check } = D;
  const KEY = 'Γ ⊢ (λx : σ. M)N : ρ';
  const BOX = [['Generation, (appl)', 'a', ['Γ ⊢ λx : σ. M : τ → ρ', 'Γ ⊢ N : τ']], ['Generation, (abst)', 'b', ['Γ, x : σ ⊢ M : φ', 'τ → ρ ≡ σ → φ']], ['Substitution Lemma', 't', ['Γ ⊢ M[x := N] : ρ']]];

  G.SCENES.F33 = {
    title: 'Subject Reduction',
    defaults: { duration: 33.68, cues: { nat: 8.16, example: 11.52, key: 16.8 } },
    svg: () =>
      `<g id="ban">${box(60, 18, 880, 80, 'g', { fo: 0.06 })}${t(80, 44, 'Subject Reduction', { s: 15, c: 'g', w: 800 })}</g>` +
      `<g id="b1">${t(80, 80, 'if', { s: 17, c: 'd' })}${term(100, 80, 'Γ ⊢ L : ρ', { s: 20, wires: false })}</g>` +
      `<g id="b2">${t(222, 80, 'and', { s: 17, c: 'd' })}${term(258, 80, 'L ↠β L′', { s: 20, wires: false })}</g>` +
      `<g id="b3">${t(352, 80, ', then', { s: 17, c: 'd' })}${term(408, 80, 'Γ ⊢ L′ : ρ', { s: 20, wires: false })}</g>` +
      `<g id="b4">${t(920, 80, 'computing never changes the type', { s: 14, c: 'd', a: 'end' })}</g>` +
      `<g id="n1">${term(80, 150, '3 + 5 : nat', { s: 20, wires: false })}</g><g id="na">${D.arrG('nar', 222, 144, 270, 144, 'd')}</g>` +
      `<g id="n2">${term(285, 150, '8 : nat', { s: 20, wires: false })}</g>` +
      `<g id="e1">${term(80, 205, O.CHK + ' : γ → β', { s: 17, wires: false })}</g>` +
      `<g id="ea">${D.arrG('ear', 425, 199, 470, 199, 'd')}${t(447, 190, 'β', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="e2">${term(485, 205, 'λu : γ. yx : γ → β', { s: 17, wires: false })}</g>` +
      `<g id="e3">${t(800, 205, 'same type', { s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="k0">${t(80, 262, 'the key case, one β step:', { s: 14, c: 'd' })}${term(260, 262, KEY, { s: 16, wires: false, hl: [[4, 15, 'b', 0.16], [15, 16, 'a', 0.25]] })}</g>` +
      BOX.map(([h, c, ls], i) =>
        `<g id="bx${i}">${box(60 + i * 300, 290, 270, 150, c, { fo: 0.06 })}${t(76 + i * 300, 316, h, { s: 15, c, w: 800 })}</g>` +
        ls.map((l, k) => `<g id="bl${i}${k}">${term(76 + i * 300, 352 + k * 30, l, { s: 14, wires: false, type: i === 1 && k === 1 })}</g>`).join('') +
        (i === 1 ? `<g id="so">${t(76 + i * 300, 422, 'so τ ≡ σ and ρ ≡ φ', { s: 14, c: 't' })}</g>` : '') +
        (i < 2 ? `<g id="ba${i}">${D.arrG('bar' + i, 336 + i * 300, 365, 356 + i * 300, 365, 'd')}</g>` : `<g id="ck">${check(76 + 2 * 300 + 40, 412, 'g', 26)}</g>`)).join('') +
      `<g id="cap">${t(500, 500, 'the input has exactly the type the function expects, so the substitution is safe', { a: 'middle', s: 15, c: 'i' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 33.68;
      const G_ = '#5fd99a', AMB = '#ffbf5e', T = '#b39dff';
      // the theorem banner, phrase by phrase
      A.fadeIn(tl, $('#ban rect'), 0.1);
      A.fadeIn(tl, $('#ban text'), at('Subject', 0, 1.76) - 0.2);
      sfx('chime', at('Subject', 0, 1.76), 0.3);
      A.fadeUp(tl, $('#b1'), at('If', 2, 3.44));
      A.fadeUp(tl, $('#b2'), at('everything', 3, 5.24));
      const same = at('same', 5, 6.96);
      A.fadeUp(tl, $('#b3'), at('has', 6, 6.56));
      A.fadeIn(tl, $('#b4'), same + 0.2);
      tl.to($$('#b1 .gl[data-i="8"], #b3 .gl[data-i="9"]'), { attr: { fill: G_ }, duration: 0.3, yoyo: true, repeat: 3 }, same);

      // 3 + 5 : nat  →  8 : nat
      const c1 = cue.nat;
      A.typeTerm(tl, $('#n1'), c1, { per: 0.05 });
      tl.to($$('#n1 .gl[data-i="8"], #n1 .gl[data-i="9"], #n1 .gl[data-i="10"]'), { attr: { fill: G_ }, duration: 0.3, yoyo: true, repeat: 1 }, at('number,', c1, c1 + 1.3));
      const eight = at('eight.', c1, c1 + 2.5);
      A.arrow(tl, $('#nar'), eight - 0.5, 0.35);
      A.pop(tl, $('#n2'), eight);
      sfx('pop', eight, 0.35);
      tl.to($$('#n2 .gl[data-i="4"], #n2 .gl[data-i="5"], #n2 .gl[data-i="6"]'), { attr: { fill: G_ }, duration: 0.3, yoyo: true, repeat: 1 }, eight + 0.3);

      // the type-checking example reduces in one step, same type
      const c2 = cue.example;
      A.typeTerm(tl, $('#e1'), c2, { per: 0.03 });
      sfx('type', c2, 0.25);
      const red = at('reduces', c2, c2 + 1);
      A.arrow(tl, $('#ear'), red);
      A.fadeIn(tl, $('#ea text'), red + 0.2, 0.3);
      A.fadeUp(tl, $('#e2'), at('step,', c2, c2 + 2.1) - 0.2);
      const gm = at('gamma', c2, c2 + 3.8);
      const tyL = [...Array(5)].map((_, k) => `#e1 .gl[data-i="${26 + k}"]`).join(', ');
      const tyR = [...Array(5)].map((_, k) => `#e2 .gl[data-i="${13 + k}"]`).join(', ');
      tl.to($$(tyL + ', ' + tyR), { attr: { fill: G_ }, duration: 0.35, yoyo: true, repeat: 3 }, gm - 0.1);
      A.pop(tl, $('#e3'), gm + 0.3);
      sfx('ding', gm + 0.3, 0.3);

      // the key case: three beats
      const c3 = cue.key;
      A.fadeUp(tl, $('#k0'), c3);
      const hls = $$('#k0 .hl');
      tl.from(hls, { opacity: 0, duration: 0.01 }, 0);
      const gen = at('Generation', c3, c3 + 3.4);
      A.pop(tl, $('#bx0'), gen, { from: 0.9 });
      sfx('flip', gen, 0.3);
      const fn = at('function', gen, gen + 2.2), ag = at('argument,', gen, gen + 3);
      tl.to(hls[0], { opacity: 1, duration: 0.3 }, fn - 0.2);
      A.fadeUp(tl, $('#bl00'), fn);
      tl.to(hls[1], { opacity: 1, duration: 0.3 }, ag - 0.2);
      A.fadeUp(tl, $('#bl01'), ag);
      const op = at('opens', ag, ag + 0.9);
      A.arrow(tl, $('#bar0'), op - 0.4, 0.35);
      A.pop(tl, $('#bx1'), op, { from: 0.9 });
      sfx('flip', op, 0.3);
      A.fadeUp(tl, $('#bl10'), op + 0.4);
      const ty = at('types', op, op + 2);
      A.fadeUp(tl, $('#bl11'), ty);
      const mt = at('match:', ty, ty + 1.1);
      A.fadeUp(tl, $('#so'), mt);
      tl.to($$('#bl11 .gl'), { attr: { fill: AMB }, duration: 0.3, yoyo: true, repeat: 3 }, mt);
      A.fadeUp(tl, $('#cap'), at('input', mt, mt + 0.8));
      const sb = at('Substitution', mt, mt + 4.6);
      A.arrow(tl, $('#bar1'), sb - 0.4, 0.35);
      A.pop(tl, $('#bx2'), sb, { from: 0.9 });
      sfx('flip', sb, 0.3);
      A.fadeUp(tl, $('#bl20'), at('Lemma', sb, sb + 0.7));
      const fin = at('finishes', sb, sb + 1.1);
      A.pop(tl, $('#ck'), fin + 0.15, { d: 0.45 });
      sfx('ding', fin + 0.2, 0.45);
      tl.to($('#bx2 rect'), { attr: { 'fill-opacity': 0.2 }, duration: 0.4, yoyo: true, repeat: 1 }, fin + 0.2);

      // gentle idle motion
      A.pulse(tl, $('#ban rect'), 1, 6, { to: 0.6 });
      A.pulse(tl, hls, ag + 0.6, Math.max(0.8, sb - ag - 1.2), { to: 0.5 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
