/* F27 · "For all" is Π */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term, logic } = D;
  const X = 80, Y = 100, LH = 60, S = 18;
  const CH = [['∀x∈S P(x) is true', 'l'], ['for each x in S, P x is inhabited', 's'], ['a function sending each x to a proof of P x', 's'], ['Πx : S. P x is inhabited', 't']];
  // one chain line (the same drawing as O.chain), with its ⟺ in its own group
  const ln = ([tx, k], i) => {
    const yy = Y + i * LH;
    return (i ? `<g id="eq${i}">${t(X - 26, yy, '⟺', { s: 16, c: 'd', a: 'middle' })}</g>` : '') +
      `<g id="c${i}">${k === 'l' ? logic(X, yy, tx, { s: S }) : k === 't' ? term(X, yy, tx, { s: S, wires: false }) : t(X, yy, tx, { s: S - 1, c: 'i' })}</g>`;
  };
  const PI = 'Πx : S. P x';

  G.SCENES.F27 = {
    title: '"For all" is Π',
    defaults: { duration: 24.72, cues: { fn: 9.44, pi: 19.04 } },
    svg: () => CH.map(ln).join('') +
      `<g id="cbx">${box(600, 160, 380, 170, 'k', { fo: 0.05 })}</g>` +
      `<g id="lg">${logic(680, 220, '∀x∈S P(x)', { s: 22, a: 'middle' })}</g>` +
      D.arrG('ar', 752, 212, 790, 212, 'd') +
      `<g id="ty">${O.ty(885, 220, PI, { s: 22, a: 'middle' })}</g>` +
      `<g id="k1">${t(885, 290, 'the wire: "for each x"', { a: 'middle', s: 13, c: 'c' })}</g>` +
      `<g id="k2">${t(790, 360, '"for all" is Π', { a: 'middle', s: 17, c: 'c', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 24.72;
      const txt = i => $(`#c${i} text`);
      const eq = tt => i => tl.from($(`#eq${i}`), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, tt);

      // "For all works the same way. For all x in S, P of x, is true."
      A.fadeIn(tl, $('#c0'), 0.1, 0.3);
      A.type(tl, txt(0), 0.1, { d: 4.6 });
      sfx('type', 0.15, 0.25);
      const tr = at('true', 2, 4.88);
      tl.to($('#c0'), { scale: 1.07, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tr);

      // "So for each x, P of x is inhabited."
      const so = at('So', tr, 5.84);
      eq(so)(1);
      A.type(tl, txt(1), so + 0.15, { d: 2.5 });
      sfx('type', so + 0.15, 0.25);
      tl.to(txt(1), { attr: { fill: D.col('g') }, duration: 0.2, yoyo: true, repeat: 1 }, at('inhabited', so, 8.24));

      // "So there's a function sending each x to a proof of P of x."
      const fn = cue.fn;
      eq(fn)(2);
      sfx('flip', fn, 0.3);
      A.type(tl, txt(2), fn + 0.1, { d: 3.4 });
      sfx('type', fn + 0.1, 0.25);

      // "And that function's type is a pi type: pi x in S, P of x."
      eq(at('pi', fn, 15.36) - 0.2)(3);
      const pp = at('pi', 16, 16.6);
      const gl = [...$$('#c3 .gl')];
      tl.from(gl, { opacity: 0, duration: 0.01, stagger: Math.min(0.09, (at('x', pp + 1, 18.24) + 0.3 - pp) / gl.length) }, pp - 0.05);
      sfx('type', pp, 0.25);
      tl.to($('#c3'), { scale: 1.07, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('x', pp + 1, 18.24) + 0.3);

      // "For all is pi": the coding card
      const p = cue.pi;
      tl.from($('#cbx'), { scale: 0.85, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(1.6)' }, p);
      tl.from($('#lg'), { x: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, p + 0.05);
      sfx('whoosh', p, 0.35);
      tl.to($('#c0'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, p + 0.05);
      const pi2 = at('pi', p, 20);
      A.arrow(tl, $('#ar'), at('is', p, 19.76) - 0.2, 0.4);
      A.pop(tl, $('#ty .glyphs'), pi2 - 0.15, { from: 0.5 });
      sfx('pop', pi2 - 0.1, 0.4);
      tl.to($('#c3'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, pi2);
      A.fadeUp(tl, $('#k2'), pi2 + 0.15, { y: 6, d: 0.4 });

      // "The wire from x into P of x is the for each x": the coral dependency wire draws
      const wr = at('wire', p, 21.04);
      A.wires(tl, $('#ty'), wr, { only: 'dep', d: 1.3 });
      sfx('zap', wr, 0.3);
      A.fadeUp(tl, $('#k1'), wr + 0.3, { y: 6, d: 0.4 });
      const xi = [...PI].indexOf('x'), xj = [...PI].lastIndexOf('x');
      tl.to($(`#ty .gl[data-i="${xi}"]`), { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('x', wr, 21.68));
      tl.to($(`#ty .gl[data-i="${xj}"]`), { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at('x', wr + 0.5, 22.72));
      tl.to($('#ty .dwire'), { attr: { 'stroke-width': 3.4 }, duration: 0.25, yoyo: true, repeat: 1 }, at('each', wr, 23.76));

      // idle
      A.bob(tl, $('#c0'), 5.2, 4.2, 2);
      A.pulse(tl, [$('#eq1'), $('#eq2')], 13.2, 4.8, { to: 0.5 });
      A.pulse(tl, $('#k2'), pi2 + 0.8, Math.min(3.2, dur - pi2 - 0.8), { to: 0.6 });
    },
  };
})(window);
