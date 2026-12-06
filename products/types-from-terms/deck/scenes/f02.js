/* F02 · The missing cell */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, grid } = D;
  // the Dependency Grid at (286, 50), cells 170 x 70: tt at (366, 50), yt at (366, 128)
  const GX = 286, GY = 50, CW = 170, CH = 70, CX = GX + 80, YT = GY + CH + 8;
  const CARDS = [['types become families:\none type for every value', 40, 'c'], ['a statement is a type,\na proof is a program', 355, 't'], ['checking a proof\nis type checking', 670, 'g']];

  G.SCENES.F02 = {
    title: 'The missing cell',
    defaults: { duration: 20.88, cues: { cell: 4, fam: 8, logic: 12, check: 18.24 } },
    svg: () =>
      // an empty slot where the types-on-terms cell will light
      `<g id="slot">${box(CX, YT, CW, CH, 'k', { fo: 0.03, dash: 1 })}</g>` +
      `<g id="grid">${grid(GX, GY, { lit: ['tt', 'yt'], faint: ['ty', 'yy'], f: { yt: 1, tt: 9, ty: 7, yy: 8 }, cap: { ty: 'polymorphism', yy: 'type constructors' }, tags: { tt: 'ordinary functions', yt: 'families of types' } })}</g>` +
      `<rect id="ripple" x="${CX}" y="${YT}" width="${CW}" height="${CH}" rx="10" fill="none" stroke="${D.col('c')}" stroke-width="3" opacity="0"/>` +
      CARDS.map(([q, x, c], i) => `<g id="pc${i}">${box(x, 300, 290, 92, c, { fo: 0.08 })}${q.split('\n').map((ln, j) => t(x + 145, 338 + j * 21.25, ln, { a: 'middle', s: 17, w: 700, c })).join('')}</g>`).join(''),

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 20.88;
      const cell = k => $(`#grid .sf[data-f="${k}"]`);
      const tt = cell(9), yt = cell(1), faint = [cell(7), cell(8)];
      const head = [...$('#grid').children].filter(e => !e.classList.contains('sf'));

      // the grid: headers and faint cells settle in, then terms-on-terms lights blue
      A.fadeIn(tl, [...head, ...faint, $('#slot')], 0.05, 0.5);
      A.pop(tl, tt, 0.25, { from: 0.7 });
      sfx('pop', 0.3, 0.35);
      const tm = [at('terms', 0, 1.64), at('terms.', 2, 2.8)];
      tm.forEach(tx => tl.to(tt.querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.2, yoyo: true, repeat: 1 }, tx));

      // "now let types depend on terms": the cell directly below lights coral, with a ripple
      const c = cue.cell;
      tl.to($('#slot'), { opacity: 0, duration: 0.2 }, c);
      tl.from(yt, { scale: 0.5, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.2)' }, c);
      tl.fromTo($('#ripple'), { opacity: 0.95, scale: 1 }, { opacity: 0, scale: 1.3, transformOrigin: '50% 50%', duration: 0.8, ease: 'power2.out', immediateRender: false }, c + 0.15);
      sfx('shimmer', c, 0.4);
      const dep = at('depend', c, 5.04);
      tl.to(yt.querySelector('rect'), { attr: { 'fill-opacity': 0.42, 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1 }, dep);
      tl.to($$('#grid .sf[data-f="1"] .gl'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.03 }, at('terms,', dep, 5.6));
      // "two things happen": the faint neighbours dim, the two lit cells glow
      const two = at('two', c, 6.64);
      tl.to(faint, { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 1 }, two);

      // the three promises, one per sentence
      const drop = (i, tx) => {
        tl.from($(`#pc${i}`), { y: -70, opacity: 0, duration: 0.6, ease: 'bounce.out' }, tx);
        sfx('flip', tx, 0.35);
      };
      const f = cue.fam;
      drop(0, f);
      tl.to(yt, { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('families:', f, 8.88));
      const ev = at('every', f, 10.72);
      tl.to($('#pc0 rect'), { attr: { 'fill-opacity': 0.25 }, duration: 0.25, yoyo: true, repeat: 1 }, ev);

      const l = cue.logic;
      drop(1, l);
      const st = at('statement', l, 14.88), pr = at('proof', st, 16.64);
      const tsp = $$('#pc1 text');
      [[st, 0], [pr, 1]].forEach(([tx, k]) => {
        tl.to(tsp[k], { scale: 1.12, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tx);
        tl.to($('#pc1 rect'), { attr: { 'stroke-width': 3.6 }, duration: 0.2, yoyo: true, repeat: 1 }, tx);
      });
      sfx('tick', st, 0.3); sfx('tick', pr, 0.3);

      const k = cue.check;
      drop(2, k);
      const tc = at('type', k + 1, 19.84);
      tl.to($('#pc2'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tc);
      tl.to($('#pc2 rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.22, yoyo: true, repeat: 1 }, tc);
      sfx('chime', tc, 0.35);

      // idle: the lit cells breathe in turn, the cards bob after they land
      A.bob(tl, tt, 0.9, c - 1.1, 2);
      A.pulse(tl, $$('#grid .sf[data-f="9"] text:not(.gl)'), 3.2, Math.max(1.6, c - 3.2), { to: 0.55 });
      A.bob(tl, yt, dep + 0.6, f - dep - 0.6, 2);
      A.bob(tl, $('#pc0'), ev + 0.6, dur - ev - 0.8, 2);
      A.bob(tl, $('#pc1'), pr + 0.5, Math.max(2.8, k - pr - 0.4), 2);
      A.pulse(tl, yt.querySelector('rect'), f + 1.0, dur - f - 1.4, { to: 0.6 });
    },
  };
})(window);
