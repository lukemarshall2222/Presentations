/* F28 · A different road to the solver (Creusot) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, rail, mach, arr } = D;
  const stop = (id, x, y, l, c) => {
    const w = pill.width(l, 13);
    return `<g id="${id}" class="stop"><rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" rx="16" fill="#16181d"/>${pill(x - w / 2, y - 16, l, c, { s: 13 })}</g>`;
  };
  const SOLV = [[300, 'Alt-Ergo'], [360, 'Z3'], [420, 'CVC5']];

  G.SCENES.F28 = {
    title: 'A different road to the solver',
    defaults: { duration: 26, cues: { verus: 0, creusot: 9.3, mir: 11.3, coma: 15.8, highway: 20.9, fan: 23.8 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[6], -1)}</g><g id="rMir" opacity="0">${rail(G.RAIL[6], 2)}</g><g id="rComa" opacity="0">${rail(G.RAIL[6], [2, 4])}</g>` +
      // Verus: its own road
      `<g id="vTitle">${t(60, 100, 'Verus: its own road', { s: 17, c: 'dv', w: 700 })}</g>` +
      `<line id="lane1" x1="60" y1="150" x2="850" y2="150" stroke="#8b919c" stroke-width="10" stroke-linecap="round" opacity=".25"/>` +
      stop('vRust', 100, 150, 'Rust', 'd') + stop('vHir', 260, 150, 'HIR', 'd') + stop('vVir', 420, 150, 'VIR', 'd') + stop('vAir', 580, 150, 'AIR', 'd') +
      `<g id="vZ3">${mach(900, 150, { k: 0.7, l: 'Z3', c: 'g' })}</g>` +
      `<g id="vLbl">${t(260, 194, 'leaves Rust at HIR', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<circle id="car1" cx="60" cy="150" r="8" fill="#ebe7e0"/>` +
      // Creusot: onto the Why3 highway
      `<g id="cTitle">${t(60, 286, 'Creusot: drives onto the Why3 highway', { s: 17, c: 'dv', w: 700 })}</g>` +
      `<line id="lane2" x1="60" y1="360" x2="580" y2="360" stroke="#5fd3e0" stroke-width="10" stroke-linecap="round" opacity=".3"/>` +
      stop('cRust', 100, 360, 'Rust', 'dv') + stop('cMir', 250, 360, 'MIR', 'dv') + stop('cComa', 420, 360, 'Coma', 'dv') +
      `<g id="cLbl">${t(250, 404, 'leaves Rust at MIR, after the borrow checker', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="coLbl">${t(420, 430, 'a language of the Why3 platform', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="why3"><rect id="band" x="560" y="318" width="250" height="84" rx="18" fill="#8b919c" fill-opacity=".18" stroke="#8b919c" stroke-width="2"/>` +
      t(685, 368, 'Why3', { a: 'middle', s: 24, w: 800 }) + '</g>' +
      `<g id="fan">${arr(812, 345, 872, 300, 'd', { sw: 2 })}${arr(812, 360, 872, 360, 'd', { sw: 2 })}${arr(812, 375, 872, 420, 'd', { sw: 2 })}</g>` +
      SOLV.map(([y, l]) => `<g class="solv"><circle cx="892" cy="${y}" r="15" fill="#5fd99a" fill-opacity=".25" stroke="#5fd99a" stroke-width="2"/>${t(916, y + 5, l, { s: 14, c: 'g', w: 600 })}</g>`).join('') +
      `<circle id="car2" cx="60" cy="360" r="8" fill="#ebe7e0"/>` +
      SOLV.map(([y], i) => `<circle class="dot" id="dot${i}" cx="740" cy="360" r="6" fill="#5fd99a" opacity="0"/>`).join('') +
      `<g id="cap">${t(60, 500, 'Its own toolchain, or an established verification platform.', { s: 19, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // Verus's road, stop by stop, with a car driving it
      A.fadeUp(tl, $('#vTitle'), 0.1);
      A.draw(tl, $('#lane1'), 0.2, { d: 0.9 });
      A.pop(tl, $('#vRust'), 0.4, { from: 0.4 });
      tl.from($('#car1'), { opacity: 0, duration: 0.2 }, 0.6);
      const marks = [['#vHir', 'H-I-R', 260, 1.6], ['#vVir', 'V-I-R', 420, 3], ['#vAir', 'AIR', 580, 4.3]];
      let prev = 0.7;
      marks.forEach(([id, w, x, fb]) => {
        const tw = at(w, 0, fb);
        A.pop(tl, $(id), tw, { from: 0.4 });
        tl.to($('#car1'), { attr: { cx: x }, duration: Math.max(0.3, tw - prev), ease: 'power1.inOut' }, prev);
        sfx('pop', tw, 0.4);
        prev = tw;
      });
      A.fadeUp(tl, $('#vLbl'), at('H-I-R', 0, 1.6) + 0.3);
      const z = at('Z-three', 0, 5.6);
      tl.from($('#vZ3'), { x: 80, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, z - 0.3);
      tl.to($('#car1'), { attr: { cx: 850 }, duration: Math.max(0.4, z - prev + 0.3), ease: 'power1.in' }, prev);
      tl.to($('#car1'), { opacity: 0, duration: 0.2 }, z + 0.3);
      tl.to(A.pupil($('#vZ3')), { x: -6, duration: 0.2, yoyo: true, repeat: 3 }, z + 0.3);
      sfx('whoosh', prev, 0.5);

      // Creusot's road leaves Rust later, at MIR
      const c = cue.creusot;
      tl.to([$('#vTitle'), $('#lane1'), ...$$('#vRust, #vHir, #vVir, #vAir'), $('#vLbl'), $('#vZ3')], { opacity: 0.45, duration: 0.5 }, c);
      A.fadeUp(tl, $('#cTitle'), c);
      A.draw(tl, $('#lane2'), c + 0.2, { d: 0.8 });
      A.pop(tl, $('#cRust'), c + 0.4, { from: 0.4 });
      tl.from($('#car2'), { opacity: 0, duration: 0.2 }, c + 0.6);
      const m = cue.mir;
      tl.to($('#car2'), { attr: { cx: 250 }, duration: Math.max(0.4, m - c - 0.7), ease: 'power1.inOut' }, c + 0.7);
      A.pop(tl, $('#cMir'), m, { from: 0.4 });
      tl.to($('#rMir'), { opacity: 1, duration: 0.3 }, m);
      A.fadeUp(tl, $('#cLbl'), m + 0.6);
      sfx('pop', m, 0.5);

      // ... and becomes Coma
      const k = cue.coma;
      tl.to($('#car2'), { attr: { cx: 420 }, duration: 0.8, ease: 'power1.inOut' }, k - 0.4);
      A.pop(tl, $('#cComa'), k + 0.4, { from: 0.4 });
      tl.to($('#rComa'), { opacity: 1, duration: 0.3 }, k + 0.4);
      A.fadeUp(tl, $('#coLbl'), at('language', k, k + 1.8));
      sfx('pop', k + 0.4, 0.5);

      // onto the Why3 highway
      const h = cue.highway;
      tl.from($('#band'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.8, ease: 'power3.out' }, h);
      tl.from($('#why3 text'), { opacity: 0, duration: 0.4 }, h + 0.5);
      tl.to($('#car2'), { attr: { cx: 740 }, duration: 1.4, ease: 'power2.inOut' }, h + 0.4);
      tl.to($('#car2'), { attr: { r: 12 }, fill: '#5fd99a', duration: 0.4 }, h + 1.6);
      sfx('whoosh', h + 0.4, 0.7);

      // ... which fans out to MANY solvers
      const f = cue.fan;
      $$('#fan line').forEach((l, i) => A.draw(tl, l, f + i * 0.12, { d: 0.35 }));
      tl.from($$('#fan polygon'), { opacity: 0, duration: 0.2, stagger: 0.12 }, f + 0.3);
      tl.from($$('.solv'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.15, ease: 'back.out(2.4)' }, f + 0.3);
      tl.to($('#car2'), { opacity: 0, duration: 0.2 }, f + 0.2);
      SOLV.forEach(([y], i) => {
        tl.to($(`#dot${i}`), { opacity: 1, duration: 0.1 }, f + 0.2);
        tl.to($(`#dot${i}`), { attr: { cx: 892, cy: y }, duration: 0.7, ease: 'power2.inOut' }, f + 0.25 + i * 0.1);
      });
      sfx('shimmer', f + 0.3, 0.6);
      A.fadeUp(tl, $('#cap'), f + 1.2);
    },
  };
})(window);
