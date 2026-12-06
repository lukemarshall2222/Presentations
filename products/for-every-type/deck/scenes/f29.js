/* F29 · Falsity */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, P = D.P, { t, term } = D;
  // ⊥ ≡ Πα : ∗. α, drawn as a name and a type, so the Π and its wire are teal
  const BX = 500 - 13 * 24 / 2;
  const J2 = '∅ ⊢ ? : ⊥', J3 = 'β : ∗, x : ⊥ ⊢ x β : β';

  G.SCENES.F29 = {
    title: 'Falsity',
    defaults: { duration: 26.08, cues: { logic: 7.04, none: 12.4, any: 19.2 } },
    svg: () =>
      `<g id="bot"><g id="bot1">${term(BX, 90, '⊥ ≡ ', { s: 40 })}</g><g id="bot2">${term(BX + 4 * 24, 90, 'Πα : ∗. α', { s: 40, type: true })}</g></g>` +
      `<g id="botc">${t(500, 145, '"a value of every type at once"', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="logic">${t(500, 190, 'as logic: "every proposition is true", falsity', { a: 'middle', s: 16, c: 'l', w: 600 })}</g>` +
      `<g id="j2">${term(500, 270, J2, { s: 26, a: 'middle', mark: { 4: 'a' } })}</g>` +
      `<g id="x">${t(620, 270, '✗', { s: 26, c: 'r', w: 800 })}</g>` +
      `<g id="j2c">${t(500, 310, 'no closed term: falsity has no proof, so the logic is consistent', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="j3">${term(500, 405, J3, { s: 26, a: 'middle' })}</g>` +
      `<g id="j3c">${t(500, 464, 'assume one anyway, and you get anything: from falsity, anything', { a: 'middle', s: 15, c: 'l' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.08;
      const gl = (root, i) => $(`${root} .gl[data-i="${i}"]`);
      // ⊥ arrives, then its definition types itself as "for every type alpha" is said
      A.pop(tl, gl('#bot1', 0), 0.1, { d: 0.5 });
      sfx('pop', 0.1, 0.35);
      tl.from(gl('#bot1', 2), { opacity: 0, duration: 0.3 }, 0.7);
      A.typeTerm(tl, $('#bot2'), at('for', 1, 1.44) - 0.1, { per: 0.06 });
      sfx('type', 1.35, 0.3);
      A.wires(tl, $('#bot2'), at('alpha,', 1, 2.24), { d: 0.7 });
      const an = at('alpha.', 2.5, 3.28);
      tl.to(gl('#bot2', 8), { y: -9, duration: 0.22, yoyo: true, repeat: 1 }, an - 0.05);
      A.fadeUp(tl, $('#botc'), at('value', 3.5, 4.4) - 0.2, { y: 8 });
      A.pulse(tl, $('#bot2 .twire'), 5.0, 1.6, { to: 0.35 });

      // as logic: every proposition is true, which is falsity
      const c1 = cue.logic;
      A.fadeUp(tl, $('#logic'), c1 - 0.05, { y: 10 });
      sfx('chime', c1, 0.3);
      tl.to(gl('#bot2', 0), { attr: { fill: P.l }, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.5 }, at('every', c1, 8.88));
      const fal = at('falsity.', c1, 11.28);
      tl.to(gl('#bot1', 0), { attr: { fill: P.l }, scale: 1.25, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 0.4 }, fal - 0.1);
      sfx('shimmer', fal - 0.1, 0.3);

      // no closed term has this type: an empty context, a ? that stays open, a red ✗
      const c2 = cue.none;
      A.fadeUp(tl, $('#j2'), c2 - 0.05, { y: 10, d: 0.45 });
      const q = gl('#j2', 4);
      A.pulse(tl, q, c2 + 0.5, 1.6, { to: 0.3 });
      const xx = at('term', c2, 13.2);
      A.pop(tl, $('#x'), xx, { from: 2, ease: 'power3.out', d: 0.35 });
      A.shake(tl, $('#j2'), xx + 0.2, 4);
      sfx('snip', xx + 0.05, 0.45);
      A.fadeUp(tl, $('#j2c'), at('which', c2, 14.8) - 0.15, { y: 8 });
      const cons = at('consistent.', c2, 17.92);
      tl.to($$('#j2c text'), { attr: { fill: '#9af0c0' }, duration: 0.35, yoyo: true, repeat: 1 }, cons - 0.1);
      sfx('ding', cons, 0.35);
      A.pulse(tl, $('#x'), cons + 0.5, 1.6, { to: 0.5 });

      // assume one anyway: ⊥ flies down into a context, and x β : β comes out for any β
      const c3 = cue.any, had = at('had', c3, 19.96), pr = at('produce', c3, 21.2);
      const ctx = [...$$('#j3 .gl')].filter(e => +e.dataset.i <= 11), rest = [...$$('#j3 .gl')].filter(e => +e.dataset.i >= 13);
      tl.from(ctx.filter(e => +e.dataset.i !== 11), { opacity: 0, duration: 0.3, stagger: 0.03 }, c3);
      const fx = O.at(500, J3, 11, 26), fy = 405;
      const d = A.fly(tl, $('#fx'), '⊥', BX + 12, 90, fx, fy, had - 0.5, { s: 32, c: P.t, lift: 40, d: 0.8 });
      tl.from(gl('#j3', 11), { opacity: 0, duration: 0.15 }, had - 0.5 + d);
      sfx('whoosh', had - 0.5, 0.35);
      A.wires(tl, $('#j3'), c3 + 0.4, { only: 'term', d: 0.4 });
      tl.from(gl('#j3', 13), { opacity: 0, duration: 0.2 }, pr - 0.2);
      tl.from(rest.filter(e => +e.dataset.i > 13), { opacity: 0, x: -10, duration: 0.3, stagger: 0.07 }, pr);
      A.wires(tl, $('#j3'), pr + 0.5, { only: 'type', d: 0.6 });
      sfx('type', pr, 0.3);
      const any = at('any', pr, 22.2);
      tl.to([gl('#j3', 17), gl('#j3', 21)], { y: -8, duration: 0.22, yoyo: true, repeat: 1, stagger: 0.12 }, any);
      sfx('blip', any, 0.3);
      const from = at('from', any, 23.68);
      A.fadeUp(tl, $('#j3c'), from - 0.15, { y: 8 });
      tl.to(gl('#j3', 11), { attr: { fill: P.l }, duration: 0.35, yoyo: true, repeat: 1 }, at('falsity,', from, 23.84));
      sfx('chime', from, 0.3);
      A.pulse(tl, $('#j3 .twire'), Math.min(from + 0.6, dur - 1.65), 1.6, { to: 0.35 });
    },
  };
})(window);
