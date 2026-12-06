/* F13 · The vocabulary */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, brace } = D;
  const GR = 'ΛT = V | (ΛT ΛT) | (λV : T. ΛT)';
  const J = 'y : α → β, z : α ⊢ yz : β', s = 34, n = [...J].length, cw = s * 0.6;
  const xs = i => O.at(500, J, i, s), i1 = O.idx(J, '⊢'), iz = O.idx(J, 'z');
  const EX = '⊢ λx : α. x : α → α';
  // a soft glow behind glyphs a..b of the judgement
  const glow = (id, a, b, c) => `<rect id="${id}" x="${(xs(a) - cw / 2 - 4).toFixed(1)}" y="${(230 - s * 0.92).toFixed(1)}" width="${(xs(b) - xs(a) + cw + 8).toFixed(1)}" height="${(s * 1.25).toFixed(1)}" rx="8" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.5" opacity="0"/>`;

  G.SCENES.F13 = {
    title: 'The vocabulary',
    defaults: { duration: 21.52, cues: { statement: 5.04, declaration: 7.76, context: 11.12, judgement: 15.92 } },
    svg: () =>
      `<g id="gr">${term(500, 70, GR, { s: 28, a: 'middle', wires: false })}</g>` +
      `<g id="grc">${t(500, 105, 'the same three ways to build, with a type slot on λ', { a: 'middle', s: 14, c: 'd' })}</g>` +
      glow('hj', 0, n - 1, '#5fd99a') + glow('hc', 0, i1 - 2, '#9aa3b5') + glow('hs', i1 + 2, n - 1, '#ebe7e0') + glow('hd', iz, i1 - 2, '#ebe7e0') +
      `<g id="jd">${term(500, 230, J, { s, a: 'middle' })}</g>` +
      `<g id="b1">${brace(xs(i1 + 2) - 8, xs(n - 1) + 8, 250, 'statement', 'i', { s: 15 })}</g>` +
      `<g id="b2">${brace(xs(iz) - 8, xs(i1 - 2) + 8, 250, 'declaration', 'i', { s: 15 })}</g>` +
      `<g id="b3">${brace(xs(0) - 10, xs(i1 - 2) + 10, 312, 'context', 's', { s: 15, d: 10 })}</g>` +
      `<g id="b4">${brace(xs(0) - 14, xs(n - 1) + 14, 380, 'judgement', 'g', { s: 16, d: 12 })}</g>` +
      `<g id="ec">${t(500, 505, 'the empty context is allowed:', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<rect id="slot" x="352" y="519" width="36" height="22" rx="5" fill="#232833" stroke="#9aa3b5" stroke-width="1.5" stroke-dasharray="4 3"/>` +
      `<g id="ex">${term(500, 535, EX, { s: 18, a: 'middle', wires: false })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 21.52;
      // the grammar of pre-typed terms, then the judgement we'll label
      A.typeTerm(tl, $('#gr'), 0.1, { per: 0.028 });
      sfx('type', 0.1, 0.3);
      A.fadeUp(tl, $('#grc'), at('Terms', 0, 1.76));
      const ic = O.idx(GR, ':');
      tl.to($$(`#gr .gl[data-i="${ic}"], #gr .gl[data-i="${ic + 2}"]`), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.28, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('type', 1, 3.12));
      A.typeTerm(tl, $('#jd'), 1.5, { per: 0.03 });
      A.wires(tl, $('#jd'), 2.4);

      // each word attaches to its part: glow, brace draws, label pops
      const name = (gid, bid, tc, tw, rest = 0.25) => {
        tl.to($(gid), { opacity: 1, duration: 0.3 }, tc);
        tl.to($(gid), { opacity: rest, duration: 0.6 }, tw + 1.6);
        A.draw(tl, $(`${bid} path`), tc + 0.05, { d: 0.45 });
        A.pop(tl, $(`${bid} text`), tw);
        sfx('pop', tw, 0.35);
      };
      name('#hs', '#b1', cue.statement, at('statement', cue.statement, 5.2), 0);
      name('#hd', '#b2', cue.declaration, at('declaration', cue.declaration, 7.92), 0);
      name('#hc', '#b3', cue.context, at('context', cue.context, 11.28), 0);
      // "each about a different variable": the two declared names hop
      tl.to($$('#jd .gl[data-i="0"], #jd .gl[data-i="' + iz + '"]'), { y: -8, duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out', stagger: 0.18 }, at('different', cue.context, 14.48));
      // judgement: green brace over everything; the ⊢ puts the context in front of the statement
      const cj = cue.judgement;
      name('#hj', '#b4', cj, at('judgement', cj, 16.16), 0);
      tl.to($('#hc'), { opacity: 0.9, duration: 0.25, yoyo: true, repeat: 1 }, at('context', cj, 17.12));
      tl.to($(`#jd .gl[data-i="${i1}"]`), { scale: 1.6, fill: '#5fd99a', transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, at('front', cj, 17.96));
      tl.to($('#hs'), { opacity: 0.9, duration: 0.25, yoyo: true, repeat: 1 }, at('statement.', cj, 18.6));

      // the empty context
      const em = at('The', 19, 19.36);
      A.fadeUp(tl, $('#ec'), em);
      A.typeTerm(tl, $('#ex'), em + 0.35, { per: 0.03 });
      A.pop(tl, $('#slot'), at('empty.', em, 20.8) - 0.1);
      sfx('blip', at('empty.', em, 20.8), 0.35);
      A.pulse(tl, $('#slot'), 21.4, 1.6, { to: 0.35 });

      // gentle life
      A.bob(tl, $('#gr'), 4.2, 17.2, 1.5);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
