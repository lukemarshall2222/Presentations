/* F28 · More power, still safe */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = D.P, { t, card, checklist } = D;
  const LEFT = [['addition', 'ok'], ['multiplication', 'ok'], ['exponentiation', 'todo'], ['…', 'todo']];
  const RIGHT = [['addition', 'ok'], ['multiplication', 'ok'], ['exponentiation', 'ok'], ['Ackermann\'s function', 'ok']];
  const items = (id, x, L) => L.map((it, i) => `<g id="${id}${i}">${checklist(x, 125 + i * 36, [it], { s: 16, w: 300 })}</g>`).join('');

  // the Strong Normalisation gauge, with a needle that can turn: drawn pointing left (v = 0), turned by 180·v degrees
  const GX = 500, GY = 440, GR = 55;
  const gauge = () =>
    `<path d="M${GX - GR} ${GY} A${GR} ${GR} 0 0 1 ${GX + GR} ${GY}" fill="none" stroke="${P.k}" stroke-width="8.8" stroke-linecap="round"/>` +
    `<path id="gv" d="M${GX - GR} ${GY} A${GR} ${GR} 0 0 1 ${GX + GR} ${GY}" fill="none" stroke="${P.g}" stroke-width="8.8" stroke-linecap="round"/>` +
    `<line id="gn" x1="${GX}" y1="${GY}" x2="${GX - GR * 0.82}" y2="${GY}" stroke="${P.i}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="${GX}" cy="${GY}" r="6" fill="${P.i}"/>`;

  G.SCENES.F28 = {
    title: 'More power, still safe',
    defaults: { duration: 19.68, cues: { l2: 7.68, sn: 16.72 } },
    svg: () =>
      `<g id="lc">${card(60, 50, 400, 230, 'simple types, on numerals', [], 'b', { sans: 1 })}</g>` + items('li', 90, LEFT) +
      `<g id="rc">${card(540, 50, 400, 230, 'λ2', [], 'f', { sans: 1 })}</g>` + items('ri', 570, RIGHT) +
      `<g id="rcap">${t(740, 305, 'every function second-order arithmetic proves total', { a: 'middle', s: 13, c: 'f' })}</g>` +
      `<g id="gg">${gauge()}</g>` +
      `<g id="gl">${t(GX, GY + 28, 'every computation still ends', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="gc">${t(500, 530, 'Strong Normalisation (Girard, 1971)', { a: 'middle', s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 19.68, so = `${GX} ${GY}`;
      // simple types: add ✓, multiply ✓, and little else
      A.pop(tl, $('#lc'), 0.2, { from: 0.9 });
      sfx('flip', 0.2, 0.3);
      tl.to($('#lc rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.35, yoyo: true, repeat: 1 }, at('simple', 1, 2.4));
      const add = at('add', 3, 4.88), mul = at('multiply,', 4, 5.28), el = at('little', 5, 6.4);
      [[add, 0], [mul + 0.05, 1]].forEach(([ti, i]) => {
        tl.from($(`#li${i}`), { x: -16, opacity: 0, duration: 0.35, ease: 'power2.out' }, ti - 0.1);
        A.pop(tl, $(`#li${i} text:last-child`), ti + 0.05, { d: 0.35 });
        sfx('tick', ti, 0.35);
      });
      tl.from($$('#li2, #li3'), { opacity: 0, duration: 0.5, stagger: 0.15 }, el - 0.1);

      // λ2: every provably total function of second-order arithmetic
      const c1 = cue.l2;
      A.pop(tl, $('#rc'), c1 - 0.05, { from: 0.9 });
      sfx('whoosh', c1 - 0.05, 0.35);
      tl.from($$('#rc text'), { opacity: 0, duration: 0.3 }, c1 + 0.2);
      [c1 + 0.55, c1 + 0.85].forEach((ti, i) => {
        tl.from($(`#ri${i}`), { x: -16, opacity: 0, duration: 0.35, ease: 'power2.out' }, ti);
        A.pop(tl, $(`#ri${i} text:last-child`), ti + 0.15, { d: 0.35 });
      });
      sfx('tick', c1 + 0.6, 0.3);
      A.fadeUp(tl, $('#rcap'), at('every', c1, 9.2) - 0.1, { y: 8 });
      tl.to($$('#rcap text'), { attr: { fill: '#8be6d8' }, duration: 0.35, yoyo: true, repeat: 1 }, at('total:', c1, 11.92) - 0.2);
      const ex = at('exponentiation,', c1, 12.88), ak = at('ackermanns', c1, 14.2), far = at('far', c1, 15.44);
      [[ex, 2], [ak, 3]].forEach(([ti, i]) => {
        tl.from($(`#ri${i}`), { x: -16, opacity: 0, duration: 0.35, ease: 'power2.out' }, ti - 0.1);
        A.pop(tl, $(`#ri${i} text:last-child`), ti + 0.1, { d: 0.4 });
        sfx('pop', ti + 0.1, 0.4);
      });
      // simple types could not: its exponentiation row shudders
      A.shake(tl, $('#li2'), ex + 0.1, 3);
      // … and far beyond: the λ2 card glows
      tl.to($('#rc rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.4, yoyo: true, repeat: 1 }, far - 0.1);
      sfx('shimmer', far - 0.1, 0.3);
      A.pulse(tl, $$('#ri0 text:last-child, #ri1 text:last-child, #ri2 text:last-child, #ri3 text:last-child'), ak + 0.5, 1.6, { to: 0.45 });

      // and every computation still ends: the needle drops to zero
      const c2 = cue.sn;
      A.pop(tl, $('#gg'), c2 - 0.05, { from: 0.7, d: 0.4 });
      sfx('tick', c2, 0.3);
      tl.fromTo($('#gv'), { drawSVG: '0% 92%' }, { drawSVG: '0% 4%', duration: 1.6, ease: 'power2.inOut' }, c2 + 0.35);
      tl.fromTo($('#gn'), { rotation: 165.6, svgOrigin: so }, { rotation: 7.2, svgOrigin: so, duration: 1.6, ease: 'power2.inOut' }, c2 + 0.35);
      A.fadeUp(tl, $('#gl'), at('every', c2, 17.68) - 0.15, { y: 8 });
      const end = at('ends.', c2, 18.88);
      tl.to($('#gn'), { rotation: 0, svgOrigin: so, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, end - 0.2);
      sfx('ding', end - 0.1, 0.4);
      A.fadeIn(tl, $('#gc'), end - 0.3, 0.45);
      tl.to({}, { duration: 0.01 }, Math.min(dur + 0.4, end + 0.6));
    },
  };
})(window);
