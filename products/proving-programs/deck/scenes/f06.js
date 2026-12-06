/* F06 · Gauss pairs the numbers */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t } = D;
  const cx = i => 140 + i * 80, CY = 320;
  // arc k joins k+1 and 10-k; outermost first
  const ARCS = [0, 1, 2, 3, 4].map(k => {
    const xa = cx(k), xb = cx(9 - k), top = 292 - (5 - k) * 38, apex = 292 + 0.75 * (top - 292);
    return { d: `M${xa} 292 C${xa} ${top} ${xb} ${top} ${xb} 292`, apex };
  });
  const ROW = k => 330 + k * 85; // where the five 11s line up as a sum

  G.SCENES.F06 = {
    title: 'Gauss pairs the numbers',
    defaults: { duration: 19, cues: { nums: 4.2, pair: 6.1, pair2: 8.2, eleven: 10.6, five: 12.4, formula: 15.6 } },
    svg: () =>
      `<g id="title">${t(500, 58, 'Pairing the numbers', { a: 'middle', s: 26, w: 800 })}</g>` +
      `<g id="sumq">${t(500, 130, '1 + 2 + 3 + … + 10 = ?', { a: 'middle', s: 22, m: 1, c: 'b' })}</g>` +
      ARCS.map((a, k) => `<path class="arc" d="${a.d}" fill="none" stroke="#ffbf5e" stroke-width="2.5"/>`).join('') +
      [...Array(10)].map((_, i) => `<g class="num"><circle cx="${cx(i)}" cy="${CY}" r="25" fill="#6aa9ff" fill-opacity=".18" stroke="#6aa9ff" stroke-width="2.5"/>` +
        t(cx(i), CY + 7, String(i + 1), { a: 'middle', s: 20, w: 700, c: 'b' }) + '</g>').join('') +
      ARCS.map((a, k) => `<g class="el"><text x="500" y="${a.apex + 5}" font-size="15" fill="#ffbf5e" text-anchor="middle" font-weight="800" paint-order="stroke" stroke="#16181d" stroke-width="5">11</text></g>`).join('') +
      [0, 1, 2, 3].map(k => `<g class="plus">${t((ROW(k) + ROW(k + 1)) / 2, 417, '+', { a: 'middle', s: 22, c: 'd', w: 700 })}</g>`).join('') +
      `<g id="five">${t(500, 418, '5 pairs × 11 = 55', { a: 'middle', s: 26, w: 800 })}</g>` +
      `<g id="formula">${t(500, 476, '1 + 2 + … + n  =  n(n+1) / 2', { a: 'middle', s: 30, w: 800, c: 'a' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      tl.from($('#title'), { y: -16, opacity: 0, duration: 0.6 }, 0.2);
      A.fadeUp(tl, $('#sumq'), 1.8);

      // one to ten drop into a row
      const nums = $$('.num');
      tl.from(nums, { y: -140, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'bounce.out' }, cue.nums);
      sfx('patter', cue.nums + 0.2, 0.5);

      // pairs: arcs draw end to end, each lands with its 11
      const arcs = $$('.arc'), els = $$('.el');
      const when = [cue.pair + 0.3, cue.pair2 + 0.2, cue.pair2 + 1.2, cue.pair2 + 1.7, cue.pair2 + 2.2];
      arcs.forEach((a, k) => {
        A.draw(tl, a, when[k], { d: k < 2 ? 0.8 : 0.45 });
        const l = when[k] + (k < 2 ? 0.75 : 0.4);
        tl.from(els[k], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, l);
        tl.to([nums[k].querySelector('circle'), nums[9 - k].querySelector('circle')], { attr: { 'fill-opacity': 0.45 }, duration: 0.2, yoyo: true, repeat: 1 }, l - 0.1);
        sfx('pop', l, 0.35 + k * 0.08);
      });

      // every pair adds to eleven
      tl.to(els, { scale: 1.3, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.08 }, at('eleven,', cue.eleven, cue.eleven + 1));

      // five pairs: the 11s fall out of the arcs and line up as a sum
      const f = cue.five + 0.2;
      tl.to(arcs, { opacity: 0.25, duration: 0.5 }, f);
      tl.to($('#sumq'), { opacity: 0.35, duration: 0.5 }, f);
      els.forEach((e, k) => {
        const tx = e.querySelector('text'), y0 = +tx.getAttribute('y');
        tl.to(e, { x: ROW(k) - 500, y: 417 - y0, scale: 1.6, transformOrigin: '50% 50%', duration: 0.7, ease: 'power3.inOut' }, f + k * 0.08);
      });
      tl.from($$('.plus'), { opacity: 0, duration: 0.3, stagger: 0.05 }, f + 0.7);
      sfx('whoosh', f, 0.6);

      // ... fifty-five
      const ff = at('fifty-five.', cue.five, cue.five + 1.7);
      tl.to([...els, ...$$('.plus')], { opacity: 0, y: '+=10', duration: 0.3 }, ff - 0.1);
      tl.from($('#five'), { scale: 0.5, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.5)' }, ff);
      sfx('ding', ff + 0.05, 0.7);

      // in general
      const g = cue.formula;
      tl.to($('#five'), { y: -6, opacity: 0.5, duration: 0.5 }, g);
      tl.from($('#formula'), { y: 24, opacity: 0, scale: 0.9, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, g + 0.3);
      sfx('shimmer', g + 0.4, 0.6);
      tl.to($('#formula'), { scale: 1.04, transformOrigin: '50% 50%', duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('two.', g, g + 3.4));
    },
  };
})(window);
