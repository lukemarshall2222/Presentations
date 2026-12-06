/* F05 · Safe, and rigid */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, box, pill, grid } = D;
  const PILLS = [['Uniqueness of Types', 141], ['Subject Reduction', 403], ['Strong Normalisation', 649]];
  const COPIES = [['λx : nat. x', 220], ['λx : bool. x', 500], ['λx : list. x', 780]];
  // a small red padlock, centred on (x, y)
  const lock = (x, y) => `<g class="lock"><path d="M${x - 5} ${y - 2} v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="#ff6b6b" stroke-width="2"/>` +
    `<rect x="${x - 8}" y="${y - 3}" width="16" height="12" rx="2.5" fill="#2a1d22" stroke="#ff6b6b" stroke-width="1.8"/></g>`;

  G.SCENES.F05 = {
    title: 'Safe, and rigid',
    defaults: { duration: 29.2, cues: { grid: 10, rigid: 20.32, weak: 25.2 } },
    svg: () =>
      PILLS.map(([l, x], i) => `<g id="p${i}">${pill(x, 30, l + ' ✓', 'g', { s: 15 })}</g>`).join('') +
      `<g id="grid">${grid(286, 135, { lit: ['tt'], faint: [], f: { tt: 20, ty: 21, yy: 22, yt: 23 }, tags: { tt: 'first order' } })}</g>` +
      COPIES.map(([tm, x], i) => `<g id="c${i}">${box(x - 105, 340, 210, 50, 'k', { fo: 0.05 })}${term(x, 372, tm, { s: 17, a: 'middle', wires: false })}</g>` +
        `<g id="k${i}">${lock(x + 100, 342)}</g>`).join('') +
      `<g id="ccap">${t(500, 420, 'one copy per type', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="weak">${t(500, 490, 'on numbers: add and multiply, and little else', { a: 'middle', s: 17, c: 'r', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 29.2;
      const cell = k => $(`#grid .sf[data-f="${k}"]`);

      // three guarantees: ghost pills first, each lights on its sentence
      const lightAt = [at('Every', 2, 2.32), at('Computing', 4, 5.04), at('And', 7, 7.44)];
      PILLS.forEach((_, i) => {
        const g = $(`#p${i}`);
        tl.fromTo(g, { opacity: 0, y: 12 }, { opacity: 0.25, y: 0, duration: 0.5, ease: 'power2.out' }, 0.1 + i * 0.15);
        tl.to(g, { opacity: 1, duration: 0.25 }, lightAt[i]);
        tl.to(g, { scale: 1.1, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, lightAt[i]);
        sfx('ding', lightAt[i], 0.35);
      });

      // the grid: only the blue cell, terms on terms; first order
      const gc = cue.grid;
      tl.from($$('#grid > text'), { opacity: 0, duration: 0.45, stagger: 0.08 }, gc);
      tl.from([cell(21), cell(22), cell(23), cell(20).querySelector('rect')], { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 }, gc + 0.1);
      const tt = cell(20), ttR = tt.querySelector('rect'), tOn = at('terms', gc, 10.84);
      tl.fromTo(ttR, { attr: { stroke: '#343a46', 'fill-opacity': 0.03 } }, { attr: { stroke: '#6aa9ff', 'fill-opacity': 0.16 }, duration: 0.45 }, tOn);
      tl.to(ttR, { attr: { 'fill-opacity': 0.45 }, duration: 0.25, yoyo: true, repeat: 1 }, tOn + 0.45);
      tl.from(tt.querySelectorAll('.gl'), { opacity: 0, duration: 0.01, stagger: 0.05 }, tOn + 0.1);
      sfx('shimmer', tOn, 0.35);
      const gl = i => tt.querySelector(`.gl[data-i="${i}"]`);
      tl.to([gl(0), gl(1)], { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('lambda', 13, 13.52));
      tl.to(gl(8), { scale: 1.6, fill: '#ffbf5e', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('feeds', 16, 16.8));
      sfx('blip', at('lambda', 13, 13.52), 0.3);
      sfx('blip', at('feeds', 16, 16.8), 0.3);
      const tag = tt.querySelector(':scope > text'), tFo = at('first', 18, 19.04);
      A.pop(tl, tag, tFo - 0.1, { from: 0.4 });
      sfx('chime', tFo, 0.3);

      // rigid: one copy per type, each locked to its type
      const rg = cue.rigid;
      COPIES.forEach((_, i) => tl.from($(`#c${i}`), { y: 24, opacity: 0, duration: 0.5, ease: 'power2.out' }, rg + i * 0.18));
      sfx('whoosh', rg, 0.35);
      A.fadeUp(tl, $('#ccap'), at('function', 21, 21.84) - 0.1, { y: 8 });
      const tys = COPIES.map(([tm], i) => [...$$(`#c${i} .gl`)].filter(e => +e.dataset.i >= 5 && +e.dataset.i <= [...tm].length - 4));
      tl.to(tys.flat(), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('one', 22.8, 23.04));
      const tSt = at('stays', 23.5, 24);
      COPIES.forEach((_, i) => A.pop(tl, $(`#k${i}`), tSt + i * 0.12, { d: 0.4 }));
      sfx('stamp', tSt, 0.4);

      // weak: on numbers, add and multiply, and little else
      const wk = cue.weak;
      A.fadeUp(tl, $('#weak'), wk, { y: 12 });
      sfx('zap', wk + 0.1, 0.3);
      A.shake(tl, $('#weak'), at('not', 27.8, 28.16), 4);

      // gentle life
      A.bob(tl, $$('#p0, #p1, #p2'), 9.2, 8.4, 2);
      A.pulse(tl, $$('#k0, #k1, #k2'), 25.4, 3.2, { to: 0.5 });
      A.bob(tl, $('#grid'), 20.3, 8.4, 2);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
