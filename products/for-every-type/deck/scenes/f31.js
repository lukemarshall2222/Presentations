/* F31 · Self-application, tamed */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term } = D;
  const BIG = 'λx : (Πα : ∗. α → α). x (σ → σ)(x σ)', BS = 24, BCW = BS * 0.6;
  const bx = i => 500 - [...BIG].length * BCW / 2 + i * BCW;           // left edge of glyph i in the big term
  const hl = (id, a, b, c, pl = 4, pr = 4) => `<rect id="${id}" x="${(bx(a) - pl).toFixed(1)}" y="${190 - BS * 0.95}" width="${((b - a) * BCW + pl + pr).toFixed(1)}" height="${BS * 1.32}" rx="6" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.6" opacity="0"/>`;
  const R1 = 'x (σ → σ) : (σ → σ) → σ → σ', R2 = 'x σ : σ → σ';
  // the input part of row 1's type, '(σ → σ)', indices 12..18
  const r1in = `<rect id="r1in" x="${(200 + 12 * 10.8 - 3).toFixed(1)}" y="${300 - 17}" width="${(7 * 10.8 + 6).toFixed(1)}" height="23" rx="5" fill="#b39dff" fill-opacity=".2" stroke="#b39dff" stroke-width="1.5" opacity="0"/>`;

  G.SCENES.F31 = {
    title: 'Self-application, tamed',
    defaults: { duration: 30.48, cues: { typed: 5.2, uses: 9.92, erase: 21.28 } },
    svg: () =>
      `<g id="top">${term(500, 65, 'λx. xx', { s: 30, a: 'middle' })}</g>` +
      `<g id="topc">${t(500, 100, 'in simple types: no type', { a: 'middle', s: 14, c: 'r' })}</g>` +
      // the typed version, with highlight boxes for the annotation and the two uses of x
      hl('hAnn', 5, 20, '#b39dff') + hl('hU1', 22, 31, '#6aa9ff', 4, -2) + hl('hU2', 31, 36, '#ffbf5e', -1, 4) +
      `<g id="big">${term(500, 190, BIG, { s: BS, a: 'middle' })}</g>` +
      `<g id="ctx">${t(500, 245, 'in context σ : ∗', { a: 'middle', s: 13, c: 'd' })}</g>` +
      r1in +
      `<g id="r1">${term(200, 300, R1, { s: 18, wires: false })}</g><g id="r1c">${t(640, 300, 'the first x: a function on σ → σ', { s: 14, c: 'b' })}</g>` +
      `<g id="r2">${term(200, 340, R2, { s: 18, wires: false })}</g><g id="r2c">${t(640, 340, 'the second x: its input', { s: 14, c: 'a' })}</g>` +
      `<g id="er">${t(500, 405, 'erase the types:  λx. xx', { a: 'middle', s: 18, w: 600 })}</g>` +
      `<g id="om">${term(500, 455, '(λx. xx)(λx. xx)', { s: 20, a: 'middle', ink: 'r', wires: false })}</g>` +
      `<g id="omc">${t(690, 455, 'still no type', { s: 14, c: 'r' })}</g>` +
      `<g id="sn">${t(500, 505, 'and every computation still ends', { a: 'middle', s: 16, c: 'g', w: 700 })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 30.48;
      // λx. xx types in; its wires draw on "applied to itself"; the red verdict
      A.typeTerm(tl, $('#top'), 0.15, { per: 0.06 });
      sfx('type', 0.15, 0.3);
      const self = at('applied', 0, 3.36);
      A.wires(tl, $('#top'), self, { d: 0.5 });
      tl.to($$('#top .gl[data-i="4"], #top .gl[data-i="5"]'), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, at('itself.', 0, 4.04));
      A.fadeUp(tl, $('#topc'), at('forbid:', 0, 1.72));
      A.shake(tl, $('#topc'), at('forbid:', 0, 1.72) + 0.6, 4);
      sfx('snip', at('forbid:', 0, 1.72) + 0.6, 0.35);

      // the typed version arrives; "let x be polymorphic" lights its annotation
      const c1 = cue.typed;
      tl.to($('#topc'), { opacity: 0.55, duration: 0.5 }, c1);
      const d1 = A.typeTerm(tl, $('#big'), c1, { per: 0.035 });
      sfx('type', c1, 0.35);
      A.wires(tl, $('#big'), c1 + d1 - 0.2, { only: 'term', d: 0.5 });
      A.fadeIn(tl, $('#ctx'), c1 + 0.9);
      const poly = at('polymorphic.', c1, 8.64);
      tl.to($('#hAnn'), { opacity: 1, duration: 0.35 }, at('Let', c1, 7.76));
      A.wires(tl, $('#big'), poly, { only: 'type', d: 0.6 });
      sfx('shimmer', poly, 0.3);

      // the two uses of x: feed it σ → σ, then σ
      const c2 = cue.uses, f2 = at('Feed', c2 + 1, 14.8);
      tl.to($('#hAnn'), { opacity: 0, duration: 0.35 }, c2 - 0.1);
      tl.to($('#hU1'), { opacity: 1, duration: 0.3 }, c2);
      A.fadeUp(tl, $('#r1'), c2 + 0.1, { y: 10 });
      sfx('tick', c2, 0.3);
      A.fadeUp(tl, $('#r1c'), at('function', c2, 12.72) - 0.2, { y: 8 });
      tl.to($('#hU1'), { opacity: 0, duration: 0.3 }, f2 - 0.1);
      tl.to($('#hU2'), { opacity: 1, duration: 0.3 }, f2);
      A.fadeUp(tl, $('#r2'), f2 + 0.1, { y: 10 });
      sfx('tick', f2, 0.3);
      A.fadeUp(tl, $('#r2c'), at('something', f2, 16.48) - 0.1, { y: 8 });
      // "exactly the input the first one wants": its type flies up into row 1's input
      const ex = at('exactly', f2, 18.64);
      A.fly(tl, $('#fx'), 'σ → σ', 200 + 8.5 * 10.8, 340, 200 + 15.5 * 10.8, 300, ex, { s: 18, c: '#b39dff', lift: 34, d: 0.8 });
      sfx('whoosh', ex, 0.3);
      tl.to($('#r1in'), { opacity: 1, duration: 0.25 }, ex + 0.75);
      tl.to($('#r1in'), { opacity: 0, duration: 0.5 }, ex + 2.0);
      tl.to($('#hU1'), { opacity: 1, duration: 0.3 }, ex + 0.75);
      tl.to($$('#hU1, #hU2'), { opacity: 0, duration: 0.4 }, cue.erase - 0.3);

      // erase the types, letter by letter, back to λx. xx; then restore
      const c3 = cue.erase;
      const ty = $$('#big .gl').filter(g => { const i = +g.dataset.i; return (i >= 2 && i <= 19) || (i >= 24 && i <= 30) || i === 34; });
      tl.to(ty, { opacity: 0.12, duration: 0.15, stagger: 0.03 }, c3);
      tl.to($$('#big .twire'), { opacity: 0, duration: 0.4 }, c3);
      tl.to($$('#r1, #r2, #r1c, #r2c, #ctx'), { opacity: 0.35, duration: 0.5 }, c3);
      sfx('snip', c3, 0.3);
      A.fadeUp(tl, $('#er'), c3 + 0.3);
      const xx = at('x', c3, 22.88);
      tl.to($$('#big .wire'), { attr: { 'stroke-width': 3.4 }, duration: 0.3, yoyo: true, repeat: 1 }, xx);
      const but = at('But', c3, 24.72);
      tl.to(ty, { opacity: 1, duration: 0.5 }, but);
      tl.to($$('#big .twire'), { opacity: 0.85, duration: 0.5 }, but);
      tl.to($$('#r1, #r2, #r1c, #r2c, #ctx'), { opacity: 1, duration: 0.5 }, but);
      // the looping term: still no type
      const lp = at('loops', but, 25.52);
      A.typeTerm(tl, $('#om'), lp - 0.3, { per: 0.03 });
      const nt = at('no', lp, 27.12);
      A.fadeUp(tl, $('#omc'), nt - 0.1, { y: 8 });
      A.shake(tl, $('#om'), nt, 4);
      sfx('zap', nt, 0.35);
      const ev = at('every', nt, 28.16);
      A.fadeUp(tl, $('#sn'), ev - 0.1);
      sfx('chime', ev, 0.35);

      // idle motion
      A.bob(tl, $('#top'), 0.8, Math.min(4.2, c1 - 0.9), 2);
      A.pulse(tl, $('#sn'), Math.min(ev + 0.6, dur - 1.7), 1.6, { to: 0.6 });
      A.bob(tl, $('#om'), nt + 0.4, Math.max(1.4, dur - nt - 0.6), 2);
    },
  };
})(window);
