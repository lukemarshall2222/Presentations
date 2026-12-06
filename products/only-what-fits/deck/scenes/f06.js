/* F06 · One arrow */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, card, badge, box } = D;
  const ghost = (id, x, y, w, h) => `<rect id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#b39dff" fill-opacity=".1" stroke="#b39dff" stroke-width="2" opacity="0"/>`;

  G.SCENES.F06 = {
    title: 'One arrow',
    defaults: { duration: 28.24, cues: { grammar: 15.04, examples: 16.08, aside: 21.04 } },
    svg: () =>
      `<g id="c1">${card(60, 30, 410, 100, 'type variable', [], 't', { sans: 1 })}</g>` +
      `<g id="c1t">${t(80, 100, 'α, β, γ, … are types', { s: 20, c: 'i', w: 600 })}</g>` +
      `<g id="c2">${card(530, 30, 410, 100, 'arrow type', [], 't')}</g>` +
      `<g id="c2a">${t(550, 92, 'if σ and τ are types,', { s: 18 })}</g>` +
      `<g id="c2b">${term(550, 118, 'so is σ → τ', { s: 18, wires: false, mark: { 6: 't', 8: 't', 10: 't' } })}</g>` +
      ghost('g1', 60, 30, 410, 100) + ghost('g2', 530, 30, 410, 100) +
      `<g id="gr">${term(500, 200, 'T = V | T → T', { s: 38, a: 'middle', type: true })}</g>` +
      `<g id="e1">${badge(150, 285, 'γ', { s: 20 })}</g><g id="e2">${badge(320, 285, 'β → γ', { s: 20 })}</g>` +
      `<g id="e3">${badge(700, 285, '(γ → α) → (α → (β → γ))', { s: 20 })}</g>` +
      `<g id="as">${box(150, 345, 700, 160, 'k', { fo: 0.04 })}</g>` +
      `<g id="al">${term(330, 410, 'λx : α. x', { s: 26, a: 'middle', wires: false })}</g>` +
      `<g id="alc">${t(330, 450, 'α: a type variable', { a: 'middle', s: 15, c: 't', w: 600 })}</g>` +
      `<g id="be">${term(670, 410, '(λx. x)y →β y', { s: 26, a: 'middle', wires: false })}</g>` +
      `<g id="bec">${t(670, 450, 'β: the name of computing', { a: 'middle', s: 15, c: 'd', w: 600 })}</g>` +
      `<g id="same">${t(500, 488, 'same letters, different jobs', { a: 'middle', s: 13, c: 'd', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.24;
      // card 1: type variables, named one by one
      A.fadeUp(tl, $('#c1'), 0.3, { y: 12 });
      sfx('pop', 0.4, 0.3);
      const al = at('alpha,', 2, 2.56);
      A.type(tl, $('#c1t text'), al - 0.1, { d: at('on.', al, 4.68) - al + 0.3 });
      A.bob(tl, $$('#c1, #c1t'), 5.2, 8.4, 2);

      // card 2: the one way to build more
      A.fadeUp(tl, $('#c2'), at('build', 5, 7.24) - 0.4, { y: 12 });
      sfx('pop', 6.9, 0.3);
      A.type(tl, $('#c2a text'), at('if', 7.5, 8.32), { cps: 18 });
      const so = at('so', 10, 10.56);
      A.typeTerm(tl, $('#c2b'), so, { per: 0.07 });
      const ar = at('arrow', so, 11.44);
      tl.to($$('#c2b .gl[data-i="8"]'), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, ar);
      tl.to($('#c2 rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.4, yoyo: true, repeat: 1 }, at('functions', ar, 13.04));

      // that's all: the two cards collapse into one line
      const g = cue.grammar;
      [['#g1'], ['#g2']].forEach(([id], i) => {
        tl.set($(id), { opacity: 1 }, g + i * 0.08);
        tl.to($(id), { attr: { x: 352, y: 168, width: 296, height: 46 }, opacity: 0, duration: 0.7, ease: 'power2.inOut' }, g + 0.01 + i * 0.08);
      });
      sfx('whoosh', g, 0.35);
      tl.from($('#gr'), { scale: 0.6, opacity: 0, svgOrigin: '500 188', duration: 0.45, ease: 'back.out(2)' }, g + 0.5);
      tl.to($$('#gr .gl[data-i="10"]'), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, g + 1.0);

      // examples, nested as deep as you like
      const ex = cue.examples;
      [[1, ex], [2, at('beta', ex, 16.8)], [3, at('nested', ex, 18.76) - 0.2]].forEach(([k, tt]) => { A.pop(tl, $('#e' + k), tt, { from: 0.4 }); sfx('pop', tt + 0.05, 0.35); });
      A.bob(tl, $$('#e1, #e2, #e3'), 19.6, 8.4, 2);
      A.pulse(tl, $$('#gr .gl'), 17, 4, { to: 0.7 });

      // the aside: same letters, different jobs
      const as = cue.aside;
      A.fadeIn(tl, $('#as'), as, 0.4);
      const th = at('these', as, 22.4);
      A.fadeUp(tl, $('#al'), th - 0.1, { y: 8 });
      const alc = at('alphas', th, 22.72);
      tl.to($$('#al .gl[data-i="5"]'), { scale: 1.6, transformOrigin: '50% 60%', duration: 0.35, yoyo: true, repeat: 1 }, alc);
      A.fadeUp(tl, $('#alc'), at('types.', th, 24.24) - 0.3, { y: 6 });
      sfx('blip', alc, 0.3);
      A.fadeUp(tl, $('#be'), at('they', th, 24.64), { y: 8 });
      A.fadeUp(tl, $('#bec'), at('renaming,', th, 26.08) - 0.2, { y: 6 });
      const br = at('beta-reduction.', th, 27.36);
      tl.to($$('#be .gl[data-i="10"]'), { scale: 1.6, attr: { fill: '#ffbf5e' }, transformOrigin: '50% 60%', duration: 0.35, yoyo: true, repeat: 1 }, br);
      sfx('blip', br, 0.3);
      A.fadeIn(tl, $('#same'), br + 0.2, 0.5);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
