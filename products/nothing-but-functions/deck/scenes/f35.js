/* F35 · Recursive equations come free */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, term, check } = D;
  const EQ = 'M =β  … M …', cw = 22 * 0.6;
  const STEPS = [['1 · write the right side', '… M …'], ['2 · abstract M', 'L ≡ λz. … z …'], ['3 · take the fixed point', 'M := YL']];
  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F35 = {
    title: 'Recursive equations come free',
    defaults: { duration: 21.36, cues: { recipe: 7.76, worked: 13.12 } },
    svg: () =>
      `<g id="eq">${term(500, 80, EQ, { s: 38, a: 'middle', w: 700 })}</g>` +
      `<g id="both">${[0, 8].map(i => `<line x1="${term.at(500, EQ, i, 38, 'middle') - 13}" y1="93" x2="${term.at(500, EQ, i, 38, 'middle') + 13}" y2="93" stroke="#ffbf5e" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>` +
      `<g id="cap">${t(500, 120, 'M on both sides', { a: 'middle', s: 16, c: 'd' })}</g>` +
      STEPS.map(([h, b], i) => `<g id="s${i}">` + box(40 + i * 320, 170, 280, 110, i === 2 ? 'g' : 'b', { fo: 0.06 }) + t(60 + i * 320, 205, h, { s: 15, c: i === 2 ? 'g' : 'b', w: 700 }) +
        term(180 + i * 320, 255, b, { s: 22, a: 'middle' }) + '</g>').join('') +
      D.arrG('a0', 325, 225, 355, 225, 'd') + D.arrG('a1', 645, 225, 675, 225, 'd') +
      `<g id="wk">${box(40, 320, 920, 200, 'k', { fo: 0.04 })}${t(60, 355, 'worked example', { s: 15, c: 'd', w: 700 })}</g>` +
      `<g id="w1">${t(80, 405, 'find M with', { s: 22, m: 1 })}${term(80 + 13 * cw, 405, 'Mx =β xMx', { s: 22 })}</g>` +
      `<g id="w2">${t(80, 450, 'so', { s: 22, m: 1 })}${term(80 + 4 * cw, 450, 'M =β λx. xMx', { s: 22 })}</g>` +
      `<g id="w3">${t(560, 405, 'L :=', { s: 22, m: 1 })}${term(640, 405, 'λy. λx. xyx', { s: 22 })}</g>` +
      `<g id="w4">${t(560, 455, 'M := YL', { s: 26, m: 1, c: 'g', w: 700 })}</g>` +
      `<g id="ok">${check(720, 455)}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 21.36;
      // mo[0]: the equation, M on both sides
      A.fadeUp(tl, $('#eq'), 0.3, { y: 16 });
      sfx('flip', 0.3, 0.3);
      const bs = at('both', 4, 5.44);
      tl.from($$('#both line'), { drawSVG: '50% 50%', opacity: 0, duration: 0.35, stagger: 0.2 }, at('M', 3, 4.56));
      A.fadeUp(tl, $('#cap'), bs, { y: 8 });
      tl.to($$('#eq .gl[data-i="0"], #eq .gl[data-i="8"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, at('M', 3, 4.56));
      sfx('tick', bs, 0.3);

      // mo[1]: the recipe, card by card as it is spoken
      const r = cue.recipe, w2 = at('wrap', r, 10.24), w3 = at('take', r, 11.72);
      A.fadeUp(tl, $('#s0'), r, { y: 18 });
      sfx('flip', r, 0.35);
      A.arrow(tl, $('#a0'), w2 - 0.3, 0.3);
      A.fadeUp(tl, $('#s1'), w2, { y: 18 });
      sfx('flip', w2, 0.35);
      // the M of the right side becomes the bound z
      tl.from($('#s1 .wires'), { opacity: 0, duration: 0.5 }, w2 + 0.5);
      A.arrow(tl, $('#a1'), w3 - 0.3, 0.3);
      A.fadeUp(tl, $('#s2'), w3, { y: 18 });
      sfx('chime', w3 + 0.2, 0.35);

      // mo[2]: the worked example
      const k = cue.worked;
      A.fadeIn(tl, $('#wk'), k, 0.4);
      const f = at('find', k, 14.32);
      const t1 = A.typeTerm(tl, $('#w1'), f, { per: 0.04 });
      tl.from($('#w1 text:not(.gl)'), { opacity: 0, duration: 0.3 }, f);
      A.wires(tl, $('#w1'), f + t1);
      sfx('type', f, 0.3);
      const so = at('x', k + 4.2, 17.6);
      tl.from($('#w2 text:not(.gl)'), { opacity: 0, duration: 0.3 }, so);
      A.typeTerm(tl, $('#w2'), so, { per: 0.04 });
      A.wires(tl, $('#w2'), so + 0.5);
      const tk = at('this', k, 18.56);
      A.fadeUp(tl, $('#w3'), tk, { y: 10 });
      A.wires(tl, $('#w3'), tk + 0.3);
      sfx('pop', tk, 0.35);
      const ap = at('apply', k, 19.56);
      A.pop(tl, $('#w4'), ap, { from: 0.6 });
      A.pop(tl, $('#ok'), at('done.', k, 20.8));
      sfx('ding', at('done.', k, 20.8), 0.45);

      // idle
      A.pulse(tl, $('#both'), bs + 0.6, odd(5.5, 0.8), { to: 0.35 });
      A.bob(tl, $('#s2'), w3 + 0.8, odd(dur - w3 - 1, 1.4), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
