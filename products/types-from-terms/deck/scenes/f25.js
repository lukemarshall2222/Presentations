/* F25 · Implication is the arrow */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term, logic } = D;
  const X = 80, Y = 90, LH = 56, S = 18;
  const CH = [['A ⇒ B is true', 'l'], ['if A is true, B is true', 's'], ['if A is inhabited, B is inhabited', 's'],
    ['a function from proofs of A to proofs of B', 's'], ['A → B is inhabited', 't']];
  // one chain line (the same drawing as O.chain), with its ⟺ in its own group
  const ln = ([tx, k], i) => {
    const yy = Y + i * LH;
    return (i ? `<g id="eq${i}">${t(X - 26, yy, '⟺', { s: 16, c: 'd', a: 'middle' })}</g>` : '') +
      `<g id="c${i}">${k === 'l' ? logic(X, yy, tx, { s: S }) : k === 't' ? term(X, yy, tx, { s: S, wires: false }) : t(X, yy, tx, { s: S - 1, c: 'i' })}</g>`;
  };

  G.SCENES.F25 = {
    title: 'Implication is the arrow',
    defaults: { duration: 25.68, cues: { if: 4.8, fn: 11.6, arrow: 18.64 } },
    svg: () => CH.map(ln).join('') +
      `<g id="card"><g id="cbx">${box(620, 160, 330, 140, 'k', { fo: 0.05 })}</g>` +
      `<g id="lg">${logic(700, 220, 'A ⇒ B', { s: 28, a: 'middle' })}</g>` +
      D.arrG('ar', 760, 210, 820, 210, 'd') +
      `<g id="ty">${O.ty(880, 220, 'A → B', { s: 28, a: 'middle' })}</g>` +
      `<g id="k1">${t(785, 270, 'implication is the arrow', { a: 'middle', s: 15, c: 't', w: 700 })}</g></g>` +
      `<g id="k2">${t(785, 350, 'a proof of A ⇒ B: a function', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="k3">${t(785, 370, 'that turns proofs into proofs', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 25.68;
      const txt = i => $(`#c${i} text`);
      const eq = (i, tt) => { tl.from($(`#eq${i}`), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, tt); };

      // "What about implies?" A ⇒ B is true
      tl.from($('#c0'), { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.2);
      sfx('pop', 0.2, 0.35);
      const tr0 = at('true', 0, 3.84);
      tl.to($('#c0'), { scale: 1.08, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tr0 - 0.05);

      // "That means:" if A is true, B is true; if A is inhabited, B is inhabited
      eq(1, cue.if);
      sfx('flip', cue.if, 0.3);
      const if1 = at('if', cue.if, 5.68);
      A.type(tl, txt(1), if1 - 0.1, { d: 1.4 });
      sfx('type', if1 - 0.1, 0.25);
      const if2 = at('If', if1 + 1, 8.4);
      eq(2, if2 - 0.35);
      A.type(tl, txt(2), if2 - 0.05, { d: 1.6 });
      sfx('type', if2, 0.25);
      // "inhabited" twice: the line flashes green as each is said
      [at('inhabited', if2, 9.04), at('inhabited', if2 + 1, 10.4)].forEach(w =>
        tl.to(txt(2), { attr: { fill: D.col('g') }, duration: 0.2, yoyo: true, repeat: 1 }, w));

      // "So there is a function turning proofs of A into proofs of B. So A to B is inhabited."
      const fn = cue.fn;
      eq(3, fn);
      A.type(tl, txt(3), fn + 0.1, { d: 2.4 });
      sfx('type', fn + 0.1, 0.25);
      const so = at('So', fn + 1, 15.92);
      eq(4, so);
      A.typeTerm(tl, $('#c4'), at('A', so, 16.32) - 0.05, { per: 0.06 });
      const inh = at('inhabited', so, 17.36);
      tl.to($('#c4'), { scale: 1.08, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, inh);
      sfx('ding', inh, 0.35);

      // the coding card: A ⇒ B, the arrow draws, A → B
      const ar = cue.arrow;
      tl.from($('#cbx'), { scale: 0.85, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(1.6)' }, ar);
      tl.from($('#lg'), { x: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, ar + 0.1);
      sfx('whoosh', ar, 0.35);
      tl.to($('#c0'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, ar + 0.1);
      const fa = at('arrow', ar, 20.32);
      A.arrow(tl, $('#ar'), at('function', ar, 19.84) - 0.1, 0.45);
      A.pop(tl, $('#ty'), fa - 0.15, { from: 0.5 });
      sfx('pop', fa - 0.1, 0.4);
      tl.to($('#c4'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, fa);
      A.fadeUp(tl, $('#k1'), fa + 0.2, { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#k2'), at('proof', fa, 21.36) - 0.1, { y: 6, d: 0.45 });
      A.fadeUp(tl, $('#k3'), at('turns', fa, 23.6) - 0.1, { y: 6, d: 0.45 });
      // "proofs into proofs": the arrow flashes
      tl.to($('#ar line'), { attr: { stroke: D.col('i') }, duration: 0.25, yoyo: true, repeat: 1 }, at('proofs', fa + 2, 24));

      // idle: the opening line breathes, the arrows of the chain pulse, the card bobs
      A.bob(tl, $('#c0'), 0.8, 2.8, 2);
      A.pulse(tl, [$('#eq1'), $('#eq2')], 10.6, 6.4, { to: 0.5 });
      A.bob(tl, $('#ty'), fa + 0.6, Math.max(2.8, Math.min(4.2, dur - fa - 0.7)), 2);
    },
  };
})(window);
