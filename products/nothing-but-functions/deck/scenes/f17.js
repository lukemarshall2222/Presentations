/* F17 · Closed terms */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term } = D;
  const TERMS = [['λxyz. xxy', 150], ['λxy. xxy', 270], ['λx. xxy', 390]];
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };
  const glow = (s, y, id) => `<rect id="${id}" x="138" y="${y - 72}" width="${D.term.w(s, 38) + 24}" height="88" rx="12" fill="#5fd99a" fill-opacity=".1" stroke="#5fd99a" stroke-width="1.5"/>`;

  G.SCENES.F17 = {
    title: 'Closed terms',
    defaults: { duration: 13.6, cues: { closed: 5.56 } },
    svg: () =>
      glow(TERMS[0][0], 150, 'g1') + glow(TERMS[1][0], 270, 'g2') +
      TERMS.map(([s, y], i) => `<g id="c${i + 1}">${term(150, y, s, { s: 38 })}</g>`).join('') +
      `<g id="l1">${t(600, 150, 'closed ✓', { s: 22, c: 'g', w: 700 })}</g>` +
      `<g id="l2">${t(600, 270, 'closed ✓', { s: 22, c: 'g', w: 700 })}</g>` +
      `<g id="l3">${t(600, 390, 'not closed: y dangles', { s: 22, c: 'd', w: 700 })}</g>` +
      `<g id="cap">${t(500, 490, 'closed term = combinator', { a: 'middle', s: 20, c: 'i', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 13.6;
      // three terms type in, each followed by its wires
      [1, 2, 3].forEach((k, i) => {
        const tt = 0.2 + i * 0.5, d = A.typeTerm(tl, $(`#c${k}`), tt, { per: 0.035 });
        A.wires(tl, $(`#c${k}`), tt + d, { d: 0.45, stagger: 0.08 });
      });
      sfx('type', 0.2, 0.3);
      // "no dangling wires": the one stub on screen blinks
      const stub = $('#c3 .stub');
      tl.to(stub, { opacity: 0.2, duration: 0.2, yoyo: true, repeat: 3 }, at('dangling', 2, 2.48));

      // closed = combinator
      const c0 = cue.closed;
      A.fadeUp(tl, $('#cap'), c0 + 0.1);
      tl.to($('#cap text'), { attr: { fill: '#5fd99a' }, duration: 0.35, yoyo: true, repeat: 1 }, at('combinators.', c0, 7.12));
      // these two are closed: green glow and a tick each
      const tT = at('two', c0, 8.96);
      [['#g1', '#l1', '#c1'], ['#g2', '#l2', '#c2']].forEach(([g, l, c], i) => {
        const tt = tT - 0.3 + i * 0.4;
        A.fadeIn(tl, $(g), tt, 0.4);
        A.pop(tl, $(l), tt + 0.1, { from: 0.5 });
        tl.to($$(`${c} .wire`), { attr: { 'stroke-width': 3.4 }, duration: 0.25, yoyo: true, repeat: 1 }, tt);
        sfx('ding', tt + 0.1, 0.35);
      });
      // this one isn't: y hangs loose and swings
      const tN = at('isn\'t:', c0, 10.96);
      A.fadeUp(tl, $('#l3'), tN - 0.2);
      tl.to($('#c3 .gl[data-i="6"]'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, tN);
      const ln = stub.querySelector('line'), sx = ln.getAttribute('x1'), sy = ln.getAttribute('y1');
      tl.to(stub, { rotation: 16, svgOrigin: `${sx} ${sy}`, duration: 0.2, yoyo: true, repeat: 7, ease: 'sine.inOut' }, at('hanging', tN, 12.56) - 0.2);
      sfx('blip', at('hanging', tN, 12.56), 0.3);
      breathe(tl, $$('#g1, #g2'), tT + 1.4, dur + 1.1 - tT - 1.4, 0.45);
      breathe(tl, $$('#c1 .wires, #c2 .wires'), c0 + 0.6, tT - c0 - 1.0, 0.5, 0.6);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
