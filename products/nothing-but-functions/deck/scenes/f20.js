/* F20 · Pause and try */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term } = D;
  const Q = 'λx. x(λx. x)';
  const OPTS = [['(a)', 'λy. y(λx. x)', '✓ same wiring', 'g'], ['(b)', 'λy. y(λx. y)', '✗ inner returns the outer input', 'r'], ['(c)', 'λy. y(λy. x)', '✗ the last x is free', 'r']];
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F20 = {
    title: 'Pause and try',
    defaults: { duration: 18.32, cues: { reveal: 9.28 } },
    svg: () =>
      `<g id="q">${term(500, 100, Q, { s: 44, a: 'middle' })}</g>` +
      `<g id="qc">${t(500, 150, 'which are α-equivalent to this?', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="tm"><circle cx="880" cy="90" r="26" fill="none" stroke="#343a46" stroke-width="4"/>` +
      `<circle id="ring" cx="880" cy="90" r="26" fill="none" stroke="#b39dff" stroke-width="4" transform="rotate(-90 880 90)"/>` +
      ['3', '2', '1'].map(n => `<g class="n" data-n="${n}">${t(880, 99, n, { a: 'middle', s: 24, c: 'v', w: 800 })}</g>`).join('') + '</g>' +
      OPTS.map(([l, s], i) => `<g id="o${i}">${t(150, 260 + i * 100, l, { s: 22, c: 'd', w: 700 })}${term(220, 260 + i * 100, s, { s: 32, wires: false })}</g>`).join('') +
      OPTS.map(([l, s, v, c], i) => `<g id="w${i}">${term(220, 260 + i * 100, s, { s: 32, only: 'wires' })}</g><g id="v${i}">${t(560, 260 + i * 100, v, { s: 18, c, w: 700 })}</g>`).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 18.32;
      // the question term, its wires drawn as it is read
      A.typeTerm(tl, $('#q'), 0.2, { per: 0.04 });
      sfx('type', 0.2, 0.3);
      tl.from($('#q .wire[data-i="4"]'), { drawSVG: 0, duration: 0.5 }, at('x', 4, 4.32));
      tl.from($('#q .wire[data-i="10"]'), { drawSVG: 0, duration: 0.5 }, at('x?', 6, 6.32));
      A.fadeUp(tl, $('#qc'), at('which', 0.5, 1.12));
      [0, 1, 2].forEach(i => A.fadeUp(tl, $(`#o${i}`), at('these', 1, 1.52) + i * 0.3, { y: 10 }));

      // a 3-second ring timer while the viewer thinks
      const tP = at('pause,', 6.5, 7.28) - 0.8, ring = $('#ring'), ns = $$('#tm .n');
      A.pop(tl, $('#tm'), tP - 0.3, { from: 0.5 });
      tl.fromTo(ring, { drawSVG: '0% 100%' }, { drawSVG: '0% 0%', duration: cue.reveal - tP - 0.1, ease: 'none', immediateRender: false }, tP);
      tl.set(ns.slice(1), { opacity: 0 }, 0);
      const step = (cue.reveal - tP) / 3;
      ns.forEach((n, k) => {
        if (k) tl.fromTo(n, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.25, immediateRender: false }, tP + k * step);
        tl.to(n, { opacity: 0, duration: 0.15 }, tP + (k + 1) * step - 0.12);
        sfx('tick', tP + k * step, 0.35);
      });
      // reveal: the timer refills, settles back to 3 and dims
      const r0 = cue.reveal;
      tl.to(ring, { drawSVG: '0% 100%', duration: 0.4, ease: 'power2.out' }, r0);
      tl.to(ns[0], { opacity: 1, duration: 0.3 }, r0 + 0.1);
      tl.to($('#tm'), { opacity: 0.35, duration: 0.5 }, r0 + 0.4);

      // each option gets its wires and a verdict, in step with the voice
      const reveal = (i, tw, tv, snd) => {
        tl.from($$(`#w${i} .wire`), { drawSVG: 0, duration: 0.5, stagger: 0.1 }, tw);
        tl.from($$(`#w${i} .stub`), { opacity: 0, y: 6, duration: 0.35 }, tw + 0.2);
        A.fadeUp(tl, $(`#v${i}`), tv, { y: 8 });
        sfx(snd, tv, 0.4);
      };
      reveal(0, r0 + 0.1, at('first.', r0, 9.76), 'ding');
      tl.to($$('#q .wire, #w0 .wire'), { attr: { 'stroke-width': 3.4 }, duration: 0.3, yoyo: true, repeat: 1 }, r0 + 0.8);
      const tB = at('second,', r0, 10.96);
      reveal(1, tB - 0.2, at('returns', tB, 12.64) - 0.3, 'blip');
      // the offending wire: the inner body reaches past λx to the outer y
      tl.to($('#w1 .wire[data-i="10"]'), { attr: { stroke: '#ff6b6b', 'stroke-width': 3.4 }, duration: 0.3, yoyo: true, repeat: 3 }, at('outer', tB, 13.36));
      const tC = at('third,', tB, 15.04);
      reveal(2, tC - 0.2, at('last', tC, 15.92) - 0.2, 'blip');
      tl.to($('#w2 .stub'), { rotation: 14, svgOrigin: `${term.at(220, OPTS[2][1], 10, 32)} 434.4`, duration: 0.16, yoyo: true, repeat: 5 }, at('bound', tC, 17.04) - 0.2);
      tl.to($('#o2 .gl[data-i="10"]'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, at('x', tC, 16.32));
      breathe(tl, $('#v0'), tB + 0.2, dur + 1.1 - tB - 0.2, 0.55);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
