/* F02 · Three doors */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, door, nl } = D;
  const DOORS = [
    ['d1', 135, 'Search every case\nmodel checkers', 'mc', 'every path'],
    ['d2', 435, 'Turn it into math\ndeductive verifiers', 'dv', '∀ n. …'],
    ['d3', 735, 'Write the proof yourself\nproof assistants', 'pa', 'proof : P'],
  ];
  const DY = 100;

  G.SCENES.F02 = {
    title: 'Three doors',
    defaults: { duration: 17, cues: { d1: 5.4, d2: 7.7, d3: 10.2, open: 13.6 } },
    svg: () =>
      `<g id="gap">${nl(160, 500, 680, { ticks: 24, m: [0, 1, 2, 3, 4, 5].map(i => [0.002 + i * 0.0015, '', 'g', 2.5]) })}` +
      t(160, 524, '6 tested', { s: 12, c: 'g' }) + t(840, 524, '4,294,967,296 inputs', { a: 'end', s: 12, c: 'd' }) + '</g>' +
      `<g id="title">${t(500, 62, 'Three ways to close the gap', { a: 'middle', s: 28, w: 800 })}</g>` +
      DOORS.map(([id, x, lbl, c, inner]) => {
        const C = D.col(c);
        return `<g id="${id}"><g class="shut">${door(x, DY, lbl, c)}</g>` +
          `<g class="open">${door(x, DY, lbl, c, { open: true, inner: t(x + 80, DY + 106, inner, { a: 'middle', s: 13, c, w: 700, m: 1 }) })}` +
          `<rect class="glow" x="${x - 6}" y="${DY - 6}" width="142" height="212" rx="12" fill="none" stroke="${C}" stroke-width="2" opacity=".0"/></g></g>`;
      }).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#gap'), 0, 0.6);
      tl.from($('#title'), { y: -16, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.4);
      // the gap: the six tested specks pulse once while "that gap" is said
      tl.to($$('#gap circle'), { attr: { r: 4.5 }, duration: 0.2, yoyo: true, repeat: 3 }, at('gap.', 0, 4.2));
      $$('.open').forEach(o => tl.set(o, { opacity: 0 }, 0));

      // doors slide up one by one, with an overshoot
      DOORS.forEach(([id], i) => {
        const at0 = cue[id];
        tl.from($(`#${id}`), { y: 60, opacity: 0, duration: 0.7, ease: 'back.out(2)' }, at0);
        sfx('whoosh', at0, 0.6);
        A.bob(tl, $(`#${id} .shut`), at0 + 0.8, Math.max(1.5, cue.open - at0 - 1), 2);
      });

      // each door swings open (a squash towards the hinge), light spills out
      const o = cue.open + 0.3;
      DOORS.forEach(([id, x], i) => {
        const w = o + i * 0.35 + (i === 2 ? 0 : 0);
        const shut = $(`#${id} .shut`).querySelectorAll('rect, circle');
        tl.to(shut, { scaleX: 0.2, svgOrigin: `${x + 3} ${DY + 100}`, duration: 0.45, ease: 'power2.in' }, w);
        tl.to(shut, { opacity: 0, duration: 0.15 }, w + 0.35);
        tl.to($(`#${id} .open`), { opacity: 1, duration: 0.35 }, w + 0.3);
        tl.fromTo($(`#${id} .glow`), { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.12, transformOrigin: '50% 50%', duration: 0.9, ease: 'power2.out', immediateRender: false }, w + 0.35);
        sfx('door', w + 0.1, 0.6);
      });
      sfx('shimmer', o + 0.9, 0.6);
    },
  };
})(window);
