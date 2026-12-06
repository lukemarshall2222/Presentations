/* F31 · Unique, up to conversion */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, checklist, badge } = D;
  const ITEMS = [['Subject Reduction', 'ok'], ['Church–Rosser', 'ok'], ['every computation ends', 'ok'], ['Uniqueness of Types', 'warn', 'up to conversion']];

  G.SCENES.F31 = {
    title: 'Unique, up to conversion',
    defaults: { duration: 30.48, cues: { unique: 11.36, example: 19.84 } },
    svg: () =>
      `<g id="cl">${checklist(80, 110, ITEMS, { s: 20, lh: 54, w: 330, f: [null, null, null, 1] })}</g>` +
      `<g id="cite">${t(80, 340, 'proofs not shown (Barendregt, 1992)', { s: 13, c: 'd' })}</g>` +
      `<g id="law">${term(80, 400, 'A : B₁  and  A : B₂   ⟹   B₁ =β B₂', { s: 22, wires: false, mark: { 8: 'd', 9: 'd', 10: 'd', 22: 'i' } })}</g>` +
      `<g id="x">${term(770, 130, 'x', { s: 34, a: 'middle', wires: false })}</g>` +
      D.arrG('a1', 750, 145, 690, 200, 'd') + D.arrG('a2', 790, 145, 850, 200, 'd') +
      `<g id="b1">${badge(660, 230, O.RED, { s: 15 })}</g>` +
      `<g id="b2">${badge(880, 230, 'β → β', { s: 15 })}</g>` +
      `<g id="eq">${t(770, 290, '=β', { a: 'middle', s: 24, c: 'f', w: 800, m: 1 })}</g>` +
      `<g id="cap">${t(770, 330, 'two types, one up to computing', { a: 'middle', s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 30.48;
      const C = [...$('#cl').children], txt = [C[0], C[2], C[4]], tick = [C[1], C[3], C[5]];
      const U = [...C[6].children];   // Uniqueness text, the amber !, its note

      // the guarantees that survive: three lines, each ticked green as it is said
      tl.from(txt, { opacity: 0, x: -14, duration: 0.45, stagger: 0.25, ease: 'power2.out' }, 0.3);
      sfx('patter', 0.3, 0.3);
      const T = [at('types', 3, 4.56), at('computing', 6, 7.36), at('ends', 8, 9.92)];
      T.forEach((tt, i) => {
        tl.to(txt[i], { fill: D.col('g'), duration: 0.25, yoyo: true, repeat: 1 }, tt - 0.4);
        A.pop(tl, tick[i], tt - 0.2);
        sfx('ding', tt - 0.2, 0.3);
      });
      A.fadeIn(tl, $('#cite'), T[2] + 0.4, 0.5);

      // one changes: Uniqueness of Types arrives, turns amber, and gets its note
      const u = cue.unique;
      tl.from(U[0], { opacity: 0, x: -14, duration: 0.45, ease: 'power2.out' }, u);
      const nl = at('longer', u, 13.68);
      tl.to(U[0], { fill: D.col('a'), duration: 0.4 }, nl - 0.2);
      A.pop(tl, U[1], nl - 0.2);
      A.shake(tl, U[0], nl + 0.2, 4);
      sfx('snip', nl - 0.2, 0.35);
      // any two types of the same term are beta-equal
      const any = at('any', nl, 16.24);
      A.typeTerm(tl, $('#law'), any - 0.1, { per: 0.04 });
      sfx('type', any - 0.1, 0.3);
      const be = at('beta-equal', any, 18.48);
      A.fadeUp(tl, U[2], be - 0.1, { y: 6, d: 0.4 });
      const lg = [...$$('#law .gl')].filter(e => +e.dataset.i >= 26);   // B₁ =β B₂
      tl.to(lg, { fill: D.col('f'), duration: 0.3 }, be);

      // the example: x, with two types
      const e = cue.example;
      A.pop(tl, $('#x'), e + 0.1);
      sfx('pop', e + 0.1, 0.35);
      const xx = at('x', e, 20.64);
      A.arrow(tl, $('#a1'), xx, 0.4);
      const lam = at('lambda', xx, 21.44);
      tl.from($('#b1'), { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, lam - 0.1);
      const also = at('also', lam, 25.28);
      A.arrow(tl, $('#a2'), also - 0.2, 0.4);
      tl.from($('#b2'), { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, also + 0.2);
      sfx('flip', also + 0.2, 0.3);
      const one = at('one', also, 28.24);
      A.pop(tl, $('#eq'), at('term', also, 27.6) - 0.1);
      sfx('chime', at('term', also, 27.6), 0.35);
      A.fadeUp(tl, $('#cap'), one + 0.1, { y: 6, d: 0.4 });

      // idle: the ticks breathe, the amber ! glows, then x bobs between its two types
      A.pulse(tl, tick, T[2] + 0.4, u - T[2] - 0.5, { to: 0.55 });
      A.pulse(tl, U[1], be + 0.5, e - be - 0.5, { to: 0.4 });
      A.bob(tl, $('#x'), lam + 0.5, one - lam - 0.6, 3);
      tl.to($('#eq'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, at('computing', one, 29.6) - 0.2);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
