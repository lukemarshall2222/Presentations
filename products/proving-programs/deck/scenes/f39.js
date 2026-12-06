/* F39 · Four freeze-frames, side by side (S8)
   The four Meeting Point pictures sit on one wide "camera" group. The camera starts zoomed on the first,
   pans column to column as each is named, then pulls back to show all four and a spectrum bar. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, mp1, mp2, mp3, P } = D;
  const COLS = [
    [125, 'CBMC · Kani', 'mc', 'code → constraints', () => mp1(140, 250, 0.68)],
    [375, 'Verus', 'dv', 'code → obligations', () => mp2(385, 250, 0.78)],
    [625, 'Creusot', 'dv', 'code → functional program\n→ obligations', () => mp2(615, 250, 0.64, { portfolio: 1 })],
    [875, 'Lean', 'pa', 'code is already math', () => mp3(875, 250, 0.72)],
  ];
  const K = 1.7, FY = 246; // zoom level while panning, and the vertical centre of the panels
  // camera framing as an SVG transform string; GSAP tweens the numbers inside it
  const cam = (x, k) => `translate(${(500 - k * x).toFixed(2)} ${(281.25 - k * FY).toFixed(2)}) scale(${k})`;

  G.SCENES.F39 = {
    title: 'Four freeze-frames, side by side',
    defaults: { duration: 28, cues: { mc: 2.9, verus: 8, creusot: 13, lean: 18.4, all: 23.7 } },
    svg: () =>
      `<g id="cam" transform="${cam(COLS[0][0], K)}">` +
      COLS.map(([x, h, c, cap, pic], i) =>
        `<g class="col" id="col${i}">${box(x - 118, 96, 236, 300, c, { fo: 0.06 })}` +
        `<g class="hd">${t(x, 128, h, { a: 'middle', s: 18, w: 800, c })}</g>` +
        `<g class="pic">${pic()}</g>` +
        `<g class="cap">${t(x, 360, cap, { a: 'middle', s: 14, w: 600 })}</g></g>`).join('') +
      `</g>` +
      `<g id="title">${t(500, 60, 'Where the program and its properties meet', { a: 'middle', s: 26, w: 800 })}</g>` +
      `<defs><linearGradient id="spec" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="960" y2="0"><stop offset="0" stop-color="${P.mc}"/><stop offset=".5" stop-color="${P.dv}"/><stop offset="1" stop-color="${P.pa}"/></linearGradient></defs>` +
      `<line id="bar" x1="40" y1="440" x2="960" y2="440" stroke="url(#spec)" stroke-width="8" stroke-linecap="round"/>` +
      `<g id="barL">${t(40, 474, '← push a button', { s: 15, c: 'mc', w: 700 })}</g>` +
      `<g id="barR">${t(960, 474, 'write the proof yourself →', { a: 'end', s: 15, c: 'pa', w: 700 })}</g>` +
      `<g id="tag">${t(500, 520, 'Four pictures, one spectrum.', { a: 'middle', s: 22, w: 700 })}</g>`,

    build(tl, { $, $$, cue, sfx }) {
      const camG = $('#cam'), cols = $$('.col');
      const keys = ['mc', 'verus', 'creusot', 'lean'];

      // starts zoomed in on the first panel (set in the markup); the others wait off to the right
      A.fadeIn(tl, cols[0].querySelector('rect'), 0.1, 0.6);

      keys.forEach((k, i) => {
        const at0 = cue[k], col = cols[i];
        // pan to this column (the first one is already framed)
        if (i) {
          tl.to(camG, { attr: { transform: cam(COLS[i][0], K) }, duration: 1.1, ease: 'power3.inOut' }, at0 - 0.5);
          sfx('whoosh', at0 - 0.45, 0.5);
          tl.from(col.querySelector('rect'), { opacity: 0, duration: 0.5 }, at0 - 0.4);
        }
        // the picture assembles: heading drops, picture springs up, caption types
        tl.from(col.querySelector('.hd'), { y: -18, opacity: 0, duration: 0.5, ease: 'power2.out' }, at0 - 0.1);
        tl.from(col.querySelector('.pic'), { scale: 0.55, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.7)' }, at0 + 0.15);
        sfx('pop', at0 + 0.2, 0.55);
        col.querySelectorAll('.cap text').forEach(x => {
          const lines = x.querySelectorAll('tspan');
          if (lines.length) lines.forEach((ln, j) => A.type(tl, ln, at0 + 0.9 + j * 0.9, { cps: 26 }));
          else A.type(tl, x, at0 + 0.9, { cps: 26 });
        });
        // a gentle idle wobble until the pull-back
        A.bob(tl, col.querySelector('.pic'), at0 + 1, Math.max(1.4, cue.all - at0 - 1), 2.5);
      });

      // pull back: all four at once, a title, and the spectrum underneath
      const p = cue.all;
      tl.to(camG, { attr: { transform: 'translate(0.00 0.00) scale(1)' }, duration: 1.4, ease: 'power3.inOut' }, p - 0.3);
      sfx('whoosh', p - 0.25, 0.7);
      A.fadeUp(tl, $('#title'), p + 0.8);
      A.draw(tl, $('#bar'), p + 1.1, { d: 1.1 });
      sfx('shimmer', p + 1.2, 0.6);
      A.fadeIn(tl, [$('#barL'), $('#barR')], p + 1.7, 0.5);
      A.fadeUp(tl, $('#tag'), p + 2.1);
      tl.to(cols.map(c => c.querySelector('rect')), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.15 }, p + 2.4);
    },
  };
})(window);
