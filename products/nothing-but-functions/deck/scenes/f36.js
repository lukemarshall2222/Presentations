/* F36 · Numbers from nothing */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term } = D;
  const ROWS = [['zero', 'λfx. x', 0], ['one', 'λfx. fx', 1], ['two', 'λfx. f(fx)', 2]];
  // "apply f, k times": dots joined by k hops (same drawing as the storyboard), with hooks to animate
  const hops = (x, y, k) => {
    let s = '';
    for (let j = 0; j < k; j++) s += `<g class="hop"><path d="M${x + j * 60 + 7} ${y - 4} q23 -24 46 0" fill="none" stroke="#5fd3e0" stroke-width="2"/><polygon points="${x + j * 60 + 53},${y - 4} ${x + j * 60 + 43},${y - 9} ${x + j * 60 + 46},${y + 1}" fill="#5fd3e0"/></g>`;
    for (let j = 0; j <= k; j++) s += `<circle class="hd" cx="${x + j * 60}" cy="${y}" r="5" fill="#ebe7e0"/>`;
    return s + t(x - 18, y + 5, 'x', { a: 'end', s: 13, c: 'd', m: 1 });
  };
  const CHAIN = ['add one one', '↠β λfx. one f (one f x)', '↠β λfx. one f (f x)', '↠β λfx. f (f x)'];
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F36 = {
    title: 'Numbers from nothing',
    defaults: { duration: 17.76, cues: { add: 11.2, chain: 13.2 } },
    svg: () => `<g id="fe">${t(970, 30, 'from the exercises', { a: 'end', s: 12, c: 'd', it: 1 })}</g>` +
      ROWS.map(([n, s, k], i) => `<g id="n${i}">${t(60, 90 + i * 60, n + ' :=', { s: 22, m: 1, c: 'i' })}</g>` +
        `<g id="r${i}">${term(200, 90 + i * 60, s, { s: 22 })}</g><g id="h${i}">${hops(540, 84 + i * 60, k)}</g>`).join('') +
      `<g id="ntimes">${t(700, 220, 'apply f, n times', { s: 16, c: 'b', w: 700 })}</g>` +
      `<g id="add">${t(60, 290, 'add :=', { s: 22, m: 1 })}${term(200, 290, 'λmnfx. mf(nfx)', { s: 22 })}</g>` +
      `<g id="ch">${box(40, 330, 920, 200, 'k', { fo: 0.04 })}</g>` +
      CHAIN.map((c, i) => `<g id="c${i}">${term(70, 370 + i * 45, c, { s: 22, wires: false, hues: 1 })}</g>`).join('') +
      `<g id="two">${t(500, 505, '≡ two  ✓', { s: 24, m: 1, c: 'g', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.76;
      A.fadeIn(tl, $('#fe'), 0.2);
      // mo[0]: the numerals, each as it is spoken; the names appear while "build numbers" is said
      const bn = at('build', 2, 3.0);
      tl.from($$('#n0, #n1, #n2'), { opacity: 0, x: -12, duration: 0.4, stagger: 0.2 }, bn);
      sfx('tick', bn, 0.3);
      const T = [at('Zero', 4, 5.2), at('one', 7, 7.68), at('two', 9, 9.44)];
      ROWS.forEach((r, i) => {
        const s = T[i];
        const ty = A.typeTerm(tl, $(`#r${i}`), s, { per: 0.05 });
        A.wires(tl, $(`#r${i}`), s + ty, { d: 0.4 });
        sfx('type', s, 0.3);
        tl.from($$(`#h${i} .hd, #h${i} text`), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.25, stagger: 0.06 }, s + 0.2);
        $$(`#h${i} .hop`).forEach((h, j) => {
          tl.from(h.querySelector('path'), { drawSVG: 0, duration: 0.35, ease: 'power1.inOut' }, s + 0.6 + j * 0.4);
          tl.from(h.querySelector('polygon'), { opacity: 0, duration: 0.1 }, s + 0.9 + j * 0.4);
        });
      });
      A.fadeUp(tl, $('#ntimes'), T[2] + 1.1, { y: 10 });

      // mo[1]: add
      const a = cue.add;
      tl.from($('#add text:not(.gl)'), { opacity: 0, duration: 0.3 }, a);
      const ta = A.typeTerm(tl, $('#add'), a + 0.1, { per: 0.045 });
      A.wires(tl, $('#add'), a + 0.1 + ta, { stagger: 0.08 });
      sfx('type', a + 0.1, 0.3);

      // mo[2]: add one one reduces, step by step, to two
      const c = cue.chain;
      A.fadeIn(tl, $('#ch'), c, 0.4);
      const CT = [at('adding', c, 13.52), at('really', c, 14.64), at('reduce', c, 15.48), at('step', c, 16.0)];
      CT.forEach((s, i) => { A.fadeUp(tl, $(`#c${i}`), s, { y: -10, d: 0.4 }); sfx('blip', s, 0.3); });
      const tw = at('two', 16.5, 17.2);
      A.pop(tl, $('#two'), tw - 0.1, { from: 0.5 });
      sfx('ding', tw, 0.45);

      // idle: the hops of two keep lightly pulsing; the add line bobs
      A.pulse(tl, $$('#h2 .hop'), T[2] + 1.6, odd(dur - T[2] - 1.8, 0.8), { to: 0.45 });
      A.pulse(tl, $$('#h1 .hop'), T[1] + 1.4, odd(dur - T[1] - 1.6, 0.8), { to: 0.45 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
