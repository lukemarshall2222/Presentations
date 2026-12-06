/* F16 · Computing the free variables */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term } = D;
  // a soft bar behind a rule line, lit while the rule is in use
  const bar = (id, y, c) => `<rect id="${id}" x="200" y="${y - 25}" width="600" height="34" rx="8" fill="${D.col(c)}" fill-opacity=".16" stroke="${D.col(c)}" stroke-width="1.5" opacity="0"/>`;
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F16 = {
    title: 'Computing the free variables',
    defaults: { duration: 16.4, cues: { worked: 12.64 } },
    svg: () =>
      `<g id="bx">${box(180, 40, 640, 170, 'k', { fo: 0.05 })}</g>` +
      bar('b1', 90, 'i') + bar('b2', 135, 'a') + bar('b3', 180, 'b') +
      `<g id="r1">${t(220, 90, 'FV(x)     = {x}', { s: 24, m: 1 })}</g>` +
      `<g id="r2">${t(220, 135, 'FV(MN)    = FV(M) ∪ FV(N)', { s: 24, m: 1, c: 'a' })}</g>` +
      `<g id="r3">${t(220, 180, 'FV(λx. M) = FV(M) \\ {x}', { s: 24, m: 1, c: 'b' })}</g>` +
      `<g id="w1">${t(220, 270, 'FV(λx. xy) = FV(xy) \\ {x}', { s: 22, m: 1 })}</g>` +
      `<g id="w2">${t(388, 315, '= ({x} ∪ {y}) \\ {x}', { s: 22, m: 1 })}</g>` +
      `<g id="w3">${t(388, 360, '= {x, y} \\ {x}', { s: 22, m: 1 })}</g>` +
      `<g id="w4">${t(388, 405, '= {y}', { s: 26, m: 1, c: 'g', w: 700 })}</g>` +
      `<g id="wt">${term(800, 330, 'λx. xy', { s: 34, a: 'middle' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 16.4;
      const lit = (id, tt, len = 1.6) => {
        tl.to($(id), { opacity: 1, duration: 0.25 }, tt);
        tl.to($(id), { opacity: 0, duration: 0.4 }, tt + len);
      };
      // three rules, set out faintly, each brightening as it is read
      A.fadeIn(tl, $('#bx'), 0.1, 0.4);
      [['#r1', 2.6], ['#r2', 5.68], ['#r3', 9.6]].forEach(([id, fb], i) => {
        tl.fromTo($(id), { opacity: 0, y: 10 }, { opacity: 0.3, y: 0, duration: 0.5, ease: 'power2.out' }, 0.3 + i * 0.25);
      });
      const tR1 = at('variable', 2, 2.96) - 0.3, tR2 = at('application', 6, 7.24) - 1.2, tR3 = at('lambda', 9, 9.92) - 0.3;
      [['#r1', '#b1', tR1, 2.3], ['#r2', '#b2', tR2, 3.0], ['#r3', '#b3', tR3, 2.3]].forEach(([r, b, tt, len]) => {
        tl.to($(r), { opacity: 1, duration: 0.3 }, tt);
        lit(b, tt, len);
        sfx('blip', tt, 0.3);
      });
      // "removes its own variable": rule 3 nudges
      tl.to($('#r3 text'), { x: 6, duration: 0.25, yoyo: true, repeat: 1 }, at('removes', 10, 10.48));

      // worked example on λx. xy
      const w0 = cue.worked;
      A.fadeUp(tl, $('#wt'), w0, { y: -10 });
      A.wires(tl, $('#wt'), w0 + 0.4, { d: 0.5 });
      const steps = [['#w1', w0 + 0.3, '#b3'], ['#w2', at('y,', w0, 14.16) - 0.2, '#b2'], ['#w3', at('that', w0, 14.88), null], ['#w4', at('leaves', w0, 15.04) + 0.3, null]];
      steps.forEach(([id, tt, b], i) => {
        A.fadeUp(tl, $(id), tt, { y: 10, d: 0.45 });
        if (b) lit(b, tt, 0.6);
        if (b === '#b2') lit('#b1', tt, 0.6);
        sfx(i === 3 ? 'ding' : 'tick', tt, i === 3 ? 0.45 : 0.3);
      });
      // the answer: y, the one dangling stub on the term
      const tY = at('y.', w0, 15.76);
      tl.to($('#w4 text'), { scale: 1.2, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tY);
      tl.to($('#wt .stub'), { scale: 1.6, transformOrigin: '50% 100%', duration: 0.25, yoyo: true, repeat: 1 }, tY);
      tl.to($('#wt .gl[data-i="5"]'), { attr: { fill: '#5fd99a' }, duration: 0.4 }, tY);
      breathe(tl, $('#bx rect'), 0.6, w0 - 0.8, 0.5, 1.2);
      breathe(tl, $('#wt .wires'), w0 + 1.2, dur + 1.1 - w0 - 1.2, 0.5, 0.6);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
