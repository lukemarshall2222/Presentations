/* F31 · Church–Rosser */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, arr, line } = D;
  // the Diamond, split into parts we can bring in one by one (same geometry as D.diamond)
  const dia = (p, cx, y, w, h, L, s, al) => {
    const lab = (id, x, yy, v, c) => `<g id="${p}${id}">${t(x, yy, v, { a: 'middle', s, m: 1, c: c || 'i', w: 600 })}</g>`;
    const A_ = (id, x1, y1, x2, y2, c, o) => `<g id="${p}${id}" class="arrow">${arr(x1, y1, x2, y2, c, o)}</g>`;
    return lab('t', cx, y, L[0]) +
      A_('al', cx - 30, y + 12, cx - w / 2 + 30, y + h / 2 - s, 'i') + A_('ar', cx + 30, y + 12, cx + w / 2 - 30, y + h / 2 - s, 'i') +
      lab('l', cx - w / 2, y + h / 2 + s * 0.35, L[1]) + lab('r', cx + w / 2, y + h / 2 + s * 0.35, L[2]) +
      (al ? `<g id="${p}k1">${t(cx - w / 4 - 22, y + h / 4 + 2, al, { a: 'end', s: 13, c: 'd', m: 1 })}${t(cx + w / 4 + 22, y + h / 4 + 2, al, { s: 13, c: 'd', m: 1 })}</g>` : '') +
      A_('bl', cx - w / 2 + 30, y + h / 2 + s, cx - 30, y + h - s - 2, 'g', { dash: 1 }) + A_('br', cx + w / 2 - 30, y + h / 2 + s, cx + 30, y + h - s - 2, 'g', { dash: 1 }) +
      lab('b', cx, y + h + s * 0.35, L[3], 'g') +
      (al ? `<g id="${p}k2">${t(cx - w / 4 - 22, y + 3 * h / 4 + 6, al, { a: 'end', s: 13, c: 'g', m: 1 })}${t(cx + w / 4 + 22, y + 3 * h / 4 + 6, al, { s: 13, c: 'g', m: 1 })}</g>` : '');
  };

  G.SCENES.F31 = {
    title: 'Church–Rosser',
    defaults: { duration: 22.24, cues: { close: 5.12, arith: 11.84, proof: 17.2 } },
    svg: () =>
      dia('d', 260, 80, 320, 300, ['M', 'N₁', 'N₂', 'N₃'], 30, '↠β') +
      `<g id="cr">${t(260, 470, 'Church–Rosser (confluence)', { a: 'middle', s: 18, c: 'g', w: 700 })}</g>` +
      `<g id="div">${line(500, 50, 500, 500, 'k', { dash: 1 })}</g>` +
      dia('e', 745, 80, 330, 260, ['(3 + 5)·(7 − 3)', '8·(7 − 3)', '(3 + 5)·4', '8·4'], 17) +
      `<g id="ea" class="arrow">${arr(745, 355, 745, 400, 'g')}</g>` +
      `<g id="e32">${t(745, 430, '32', { a: 'middle', s: 26, c: 'g', w: 800, m: 1 })}</g>` +
      `<g id="pf">${t(500, 525, 'proof: "a little more than four pages" (Barendregt, 1992) · short algebraic proof: Takahashi (1995)', { a: 'middle', s: 14, c: 'd', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.24;
      // dashed arrows: grow the shaft by its end point (drawSVG would eat the dash pattern)
      const dash = (g, t0, d = 0.6) => {
        const l = g.querySelector('line');
        tl.from(l, { opacity: 0, duration: 0.05 }, t0);
        tl.from(l, { attr: { x2: l.getAttribute('x1'), y2: l.getAttribute('y1') }, duration: d, ease: 'power1.inOut' }, t0);
        tl.from(g.querySelector('polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, t0 + d * 0.85);
      };
      // M reduces two ways
      A.pop(tl, $('#dt'), at('term', 1, 2.16) - 0.2);
      const red = at('reduce', 2, 2.64);
      A.arrow(tl, $('#dal'), red, 0.5); A.arrow(tl, $('#dar'), red + 0.15, 0.5);
      A.fadeIn(tl, $('#dk1'), red + 0.4, 0.4);
      const diff = at('different', red, 3.6);
      A.pop(tl, $('#dl'), diff - 0.2); A.pop(tl, $('#dr'), diff + 0.1);
      sfx('pop', diff - 0.1, 0.3);
      A.bob(tl, $('#dt'), diff + 0.6, 4.6, 2);

      // the Diamond closes: a common reduct N₃
      const c = cue.close;
      dash($('#dbl'), c + 0.3); dash($('#dbr'), c + 0.5);
      A.fadeIn(tl, $('#dk2'), c + 0.8, 0.4);
      const tog = at('together.', c, 7.12);
      A.pop(tl, $('#db'), tog - 0.4, { from: 0.4 });
      sfx('shimmer', tog - 0.35, 0.45);
      A.fadeUp(tl, $('#cr'), at('Church-Rosser', tog, 8.8) - 0.1);
      tl.to($('#db text'), { attr: { fill: '#8ff0bd' }, duration: 0.4, yoyo: true, repeat: 1 }, at('confluence.', tog, 10.64));
      A.pulse(tl, $('#db'), 11.4, dur - 12.4, { to: 0.6 });

      // its arithmetic twin
      const ar = cue.arith;
      tl.from($('#div line'), { opacity: 0, duration: 0.05 }, ar);
      tl.from($('#div line'), { attr: { y2: 50 }, duration: 0.6, ease: 'power1.inOut' }, ar);
      A.type(tl, $('#et text'), ar + 0.3, { cps: 30 });
      const ord = at('order', ar, 14.24);
      A.arrow(tl, $('#eal'), ord - 0.5, 0.4); A.arrow(tl, $('#ear'), ord - 0.3, 0.4);
      A.pop(tl, $('#el'), ord - 0.05); A.pop(tl, $('#er'), ord + 0.3);
      sfx('pop', ord, 0.3);
      const chg = at('change', ord, 15.76);
      dash($('#ebl'), chg - 0.5, 0.45); dash($('#ebr'), chg - 0.35, 0.45);
      A.pop(tl, $('#eb'), chg);
      const ans = at('answer.', chg, 16.32);
      A.arrow(tl, $('#ea'), ans - 0.1, 0.35);
      A.pop(tl, $('#e32'), ans + 0.25, { from: 0.4 });
      sfx('ding', ans + 0.3, 0.45);

      // the proof is much harder than it looks
      const p = cue.proof;
      A.type(tl, $('#pf text'), p + 0.2, { cps: 48 });
      const hard = at('hard.', p, 21.72);
      tl.to($('#pf text'), { attr: { fill: '#ebe7e0' }, duration: 0.35, yoyo: true, repeat: 1 }, at('surprisingly', p, 20.84));
      A.shake(tl, $('#cr'), hard, 3);
      A.bob(tl, $('#e32'), ans + 1.0, dur - ans - 2.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
