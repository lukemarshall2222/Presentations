/* F06 · "Application" doesn't run anything */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, arr, gear, term } = D;
  const L = '(λx. √x)(7)', S = 56, X0 = 500 - [...L].length * S * 0.6 / 2, CW = S * 0.6;

  G.SCENES.F06 = {
    title: '"Application" doesn\'t run anything',
    defaults: { duration: 17.28, cues: { word: 5.04, turn: 13.36 } },
    svg: () =>
      `<g id="ul"><line id="ulF" x1="${X0 + 4}" y1="320" x2="${X0 + 8 * CW - 4}" y2="320" stroke="#6aa9ff" stroke-width="3" stroke-linecap="round"/>` +
      `<line id="ulA" x1="${X0 + 8 * CW + 4}" y1="320" x2="${X0 + 11 * CW - 4}" y2="320" stroke="#ffbf5e" stroke-width="3" stroke-linecap="round"/></g>` +
      `<g id="tm">${term(500, 300, L, { s: S, a: 'middle' })}</g>` +
      `<g id="cap">${t(500, 360, 'application: built, not run', { a: 'middle', s: 17, c: 'a' })}</g>` +
      `<g id="gearB"><g id="gD">${gear(500, 110, 48, 'd')}</g><g id="gG" opacity="0">${gear(500, 110, 48, 'g')}</g></g>` +
      `<g id="gcap">${t(500, 190, '"application" = writing a function next to its argument', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="a1">${arr(500, 380, 500, 430, 'g')}</g>` +
      `<g id="ans">${t(500, 500, '√7', { a: 'middle', s: 56, c: 'g', w: 800, m: 1 })}</g>` +
      `<g id="acap">${t(640, 490, 'the answer comes\nfrom β-reduction', { s: 15, c: 'g' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.28;
      // the function types in; the 7 slides up beside it
      const fnGl = $$('#tm .gl').filter(g => +g.dataset.i < 8), argGl = $$('#tm .gl').filter(g => +g.dataset.i >= 8);
      tl.from(fnGl, { opacity: 0, duration: 0.01, stagger: 0.07 }, 0.3);
      sfx('type', 0.3, 0.3);
      A.wires(tl, $('#tm'), 1.0);
      const sv = at('seven.', 2, 4.08);
      tl.from(argGl, { x: 80, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, sv - 0.5);
      sfx('pop', sv - 0.2, 0.35);

      // a still grey gear; "application" just means writing it next to its argument
      const w = cue.word;
      A.pop(tl, $('#gearB'), w, { from: 0.4 });
      sfx('pop', w, 0.4);
      A.fadeUp(tl, $('#gcap'), at('just', w, 6.96) - 0.3, { y: 8 });
      tl.from($('#ulF'), { drawSVG: 0, duration: 0.4 }, at('function', w + 2, 7.92) - 0.1);
      tl.from($('#ulA'), { drawSVG: 0, duration: 0.3 }, at('argument.', w, 8.96) - 0.1);
      // "builds a new expression, and nothing has happened yet": the caption, and a gear that won't move
      const bl = at('builds', w, 10.16);
      A.fadeUp(tl, $('#cap'), bl, { y: 8 });
      const nh = at('nothing', bl, 11.84);
      tl.to($('#gD'), { rotation: 6, svgOrigin: '500 110', duration: 0.08, yoyo: true, repeat: 5, ease: 'none' }, nh);
      tl.set($('#gD'), { rotation: 0, svgOrigin: '500 110' }, nh + 0.5);
      A.pulse(tl, $('#cap text'), nh + 0.6, 0.8, { to: 0.5 });
      A.bob(tl, $('#gcap'), 7.6, 4, 2);

      // the gear turns and goes green; only now does √7 appear
      const tn = cue.turn;
      tl.to($('#ul'), { opacity: 0, duration: 0.4 }, tn);
      tl.to($('#gG'), { opacity: 1, duration: 0.5 }, tn + 0.1);
      tl.to($('#gD'), { opacity: 0, duration: 0.5 }, tn + 0.1);
      tl.to($$('#gearB polygon'), { rotation: 360, svgOrigin: '500 110', duration: 1.4, ease: 'power2.inOut' }, tn + 0.1);
      sfx('chime', tn + 0.2, 0.4);
      tl.to($$('#tm .glyphs'), { opacity: 0.6, duration: 0.3, yoyo: true, repeat: 1 }, tn + 0.6);
      const rt = at('root', tn, 14.24);
      A.arrow(tl, $('#a1'), rt - 0.4, 0.35);
      tl.from($('#ans'), { y: -60, opacity: 0, duration: 0.7, ease: 'bounce.out' }, rt);
      sfx('ding', rt + 0.3, 0.45);
      A.fadeUp(tl, $('#acap'), at('reduce.', rt, 16.4) - 0.4, { y: 8 });
      tl.to($$('#gearB polygon'), { rotation: 540, svgOrigin: '500 110', duration: dur + 1.2 - tn - 1.5, ease: 'none' }, tn + 1.5);
      tl.to($('#ans text'), { attr: { fill: '#8ff0bd' }, duration: 0.5, yoyo: true, repeat: 1 }, rt + 1.2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
