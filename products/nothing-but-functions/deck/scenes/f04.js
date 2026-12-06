/* F04 · From expression to function */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, term } = D;
  const FN = 'λx. x² + 1', S = 44, CW = S * 0.6;
  // the bare tail x² + 1 would sit centred two cells further left than it does once λx. is in front
  const TAIL_DX = -2 * CW;

  G.SCENES.F04 = {
    title: 'From expression to function',
    defaults: { duration: 28.8, cues: { dial: 5.68, lambda: 8.8, cards: 22.24 } },
    svg: () =>
      `<g id="ex">${term(560, 110, 'x² + 1', { s: S, a: 'middle', wires: false })}</g>` +
      `<g id="dial"><circle cx="300" cy="95" r="34" fill="#1b1f27" stroke="#8b919c" stroke-width="2"/>` +
      [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<circle cx="${(300 + 26 * Math.sin(a)).toFixed(1)}" cy="${(95 - 26 * Math.cos(a)).toFixed(1)}" r="1.6" fill="#8b919c"/>`; }).join('') +
      `<line id="needle" x1="300" y1="95" x2="300" y2="66" stroke="#ebe7e0" stroke-width="3" stroke-linecap="round"/><circle cx="300" cy="95" r="4" fill="#ebe7e0"/>` +
      t(300, 150, 'x', { a: 'middle', s: 16, c: 'd', m: 1 }) + '</g>' +
      `<g id="x3">${t(300, 178, 'x = 3', { a: 'middle', s: 15, c: 'a', m: 1 })}</g>` +
      `<g id="a1">${arr(660, 96, 720, 96, 'd')}</g>` +
      `<g id="ten">${t(740, 112, '10', { s: 40, c: 'g', w: 800, m: 1 })}</g>` +
      `<g id="fn">${term(500, 270, FN, { s: S, a: 'middle' })}</g>` +
      `<g id="fcap">${t(500, 315, 'the function mapping x to x² + 1', { a: 'middle', s: 17, c: 'b' })}</g>` +
      `<g id="cL">${box(110, 370, 360, 150, 'p', { fo: 0.06 })}<g id="xsq">${term(290, 425, 'x²', { s: 36, a: 'middle', wires: false })}</g>` +
        t(290, 470, 'a number:', { a: 'middle', s: 15, c: 'p', w: 700 }) + t(290, 493, 'the square of some fixed x', { a: 'middle', s: 15, c: 'd' }) + '</g>' +
      `<g id="cR">${box(530, 370, 360, 150, 'b', { fo: 0.06 })}<g id="lsq">${term(710, 425, 'λx. x²', { s: 36, a: 'middle' })}</g>` +
        t(710, 470, 'a function:', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(710, 493, 'give it any x, get x²', { a: 'middle', s: 15, c: 'd' }) + '</g>',

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28.8;
      // the expression and its dial
      A.typeTerm(tl, $('#ex'), 0.3, { per: 0.07 });
      sfx('type', 0.3, 0.3);
      A.pop(tl, $('#dial'), 0.5, { from: 0.5 });
      tl.to($$('#ex .gl[data-i="0"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, at('x', 0.5, 1.2));
      tl.to($('#needle'), { rotation: -25, svgOrigin: '300 95', duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('input.', 3, 4.64));

      // the dial turns to 3; out comes 10
      const d = cue.dial;
      tl.to($('#needle'), { rotation: 60, svgOrigin: '300 95', stroke: '#ffbf5e', duration: 0.8, ease: 'back.out(1.6)' }, d + 0.1);
      sfx('tick', d + 0.3, 0.45);
      A.fadeUp(tl, $('#x3'), at('three,', d, 6.4), { y: -8 });
      tl.to($$('#ex .gl[data-i="0"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3 }, at('three,', d, 6.4));
      A.arrow(tl, $('#a1'), at('out', d, 7.36) - 0.2, 0.35);
      const tn = at('ten.', d, 7.84), txt = $('#ten text'), st = { n: 1 };
      tl.from($('#ten'), { opacity: 0, duration: 0.2 }, tn - 0.3);
      tl.fromTo(st, { n: 1 }, { n: 10, duration: 0.45, ease: 'power1.in', onUpdate: () => { txt.textContent = String(Math.round(st.n)); } }, tn - 0.3);
      tl.from($('#ten'), { scale: 1.4, transformOrigin: '0% 50%', duration: 0.4, ease: 'back.out(3)' }, tn + 0.15);
      sfx('ding', tn + 0.1, 0.4);

      // λx. slides in from the left and pushes the expression right; its wire draws on
      const l = cue.lambda, tail = $$('#fn .gl').filter(g => +g.dataset.i >= 4), head = $$('#fn .gl').filter(g => +g.dataset.i < 4);
      tl.fromTo(tail, { x: 7.2, y: -160, opacity: 0 }, { x: TAIL_DX, y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, l);
      const lam = at('lambda', l, 9.12);
      tl.from(head, { x: -160, opacity: 0, duration: 0.55, ease: 'power2.out', stagger: -0.05 }, lam);
      tl.to(tail, { x: 0, duration: 0.5, ease: 'power2.out' }, lam + 0.2);
      sfx('whoosh', lam, 0.4);
      A.wires(tl, $('#fn'), at('front,', l, 10.08), { d: 0.7 });
      tl.to($$('#ex .gl[data-i="0"]'), { attr: { fill: '#ebe7e0' }, duration: 0.4 }, at('front,', l, 10.08));
      A.fadeUp(tl, $('#fcap'), at('mapping', l, 13.44) - 0.4, { y: 8 });
      // "a placeholder for whatever comes in": the bound x and its binder pulse
      const ph = at('placeholder', l, 20.08);
      tl.to($$('#fn .gl[data-i="1"], #fn .gl[data-i="4"]'), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, ph - 0.2);
      tl.to($$('#fn .wire'), { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 3 }, ph - 0.2);
      A.pulse(tl, $('#fcap'), 14.8, 4.2, { to: 0.6 });

      // two cards: a number, and a function
      const c = cue.cards;
      A.fadeUp(tl, $('#cL'), c, { y: 20 });
      sfx('pop', c + 0.1, 0.4);
      tl.to($('#xsq'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, at('number.', c, 24.64));
      const lw = at('Lambda', c + 1, 25.6);
      A.fadeUp(tl, $('#cR'), lw, { y: 20 });
      sfx('pop', lw + 0.1, 0.4);
      A.wires(tl, $('#lsq'), lw + 0.5);
      tl.to($$('#lsq .gl[data-i="0"]'), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, at('function.', lw, 28));
      A.bob(tl, $('#ten'), 9, 12.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
