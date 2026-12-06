/* F27 · The snake */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, brace, snake } = D;
  const OMEGA = G.NBF.OMEGA, S = 44, at = i => term.at(560, OMEGA, i, S, 'middle');
  const gl = (root, ix) => ix.map(i => `${root} .gl[data-i="${i}"]`).join(', ');
  const range = (a, b) => Array.from({ length: b - a }, (_, k) => a + k);

  G.SCENES.F27 = {
    title: 'The snake',
    defaults: { duration: 14.24, cues: { body: 6.24, again: 11.52 } },
    svg: () =>
      `<g id="om">${t(120, 140, 'Ω :=', { s: 40, m: 1, w: 700, c: 'r' })}</g>` +
      `<g id="w">${term(560, 140, OMEGA, { s: S, a: 'middle', hl: [[0, 16, 'a', 0.1]] })}</g>` +
      // braces under the body xx (glyphs 5–6) and the argument (glyphs 8–15)
      `<g id="bb">${brace(at(5) - 12, at(6) + 12, 165, 'body', 'a')}</g>` +
      `<g id="ba">${brace(at(8) - 10, at(15) + 12, 165, 'argument, copied twice', 'a')}</g>` +
      `<g id="ar">${t(120, 340, '→β', { s: 36, m: 1, c: 'd' })}</g>` +
      `<g id="w2">${term(560, 340, OMEGA, { s: S, a: 'middle' })}</g>` +
      `<g id="ag">${t(560, 400, '= Ω again', { a: 'middle', s: 20, c: 'r', w: 700 })}</g>` +
      `<g id="sn"><g id="sni">${snake(500, 480, { r: 38 })}</g></g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at: word, sfx }) {
      const dur = 14.24;
      // Ω, typed; named; the whole term is a redex
      const ty = A.typeTerm(tl, $('#w'), 0.3, { per: 0.05 });
      sfx('type', 0.3, 0.3);
      A.wires(tl, $('#w'), 0.4 + ty);
      A.pop(tl, $('#om'), word('omega.', 2, 3.04) - 0.2, { from: 0.5 });
      const red = word('whole', 3.5, 4.24);
      A.fadeIn(tl, $('#w .hl'), red, 0.4);
      tl.from($('#w .hl'), { scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.7, ease: 'power2.out' }, red);
      sfx('blip', red + 0.2, 0.3);
      A.pulse(tl, $('#w .hl'), red + 1.0, dur - red - 2, { to: 0.55 });

      // its body xx; both x's get a copy of the argument
      const b = cue.body;
      A.draw(tl, $('#bb path'), b + 0.1, { d: 0.4 });
      A.fadeIn(tl, $('#bb text'), b + 0.3, 0.3);
      const bump = (el, t0) => tl.to(el, { attr: { fill: '#ffbf5e' }, scale: 1.25, transformOrigin: '50% 70%', duration: 0.22, yoyo: true, repeat: 1 }, t0);
      bump($('#w .gl[data-i="5"]'), word('x', b, 7.28));
      bump($('#w .gl[data-i="6"]'), word('x,', b, 8.24));
      const both = word('both', b, 9.04);
      bump($$(gl('#w', [5, 6])), both + 0.3);
      A.draw(tl, $('#ba path'), both + 0.5, { d: 0.5 });
      A.fadeIn(tl, $('#ba text'), both + 0.8, 0.3);
      const copy = word('copy', b, 10.16) + 0.3;
      A.fly(tl, $('#fx'), '(λx. xx)', at(11.5), 140, at(3.5), 340, copy, { s: S, lift: 40, d: 0.9 });
      A.fly(tl, $('#fx'), '(λx. xx)', at(11.5), 140, at(11.5), 340, copy + 0.25, { s: S, lift: 20, d: 0.9 });
      sfx('whoosh', copy, 0.4);

      // which gives you Ω again; the snake eats its tail
      const g = cue.again;
      tl.from($$(gl('#w2', range(0, 8))), { opacity: 0, duration: 0.1 }, copy + 0.85);
      tl.from($$(gl('#w2', range(8, 16))), { opacity: 0, duration: 0.1 }, copy + 1.1);
      A.fadeIn(tl, $('#ar'), g, 0.4);
      A.wires(tl, $('#w2'), g + 0.2, { d: 0.4 });
      A.pop(tl, $('#sn'), g + 0.4);
      sfx('chomp', g + 0.5, 0.45);
      tl.fromTo($('#sni'), { rotation: 0 }, { rotation: 720, svgOrigin: '500 480', duration: dur + 1.2 - g - 0.4, ease: 'none' }, g + 0.4);
      A.fadeUp(tl, $('#ag'), word('omega,', g, 12.8) - 0.1);
      sfx('ding', word('again.', g, 13.72), 0.3);
    },
  };
})(window);
