/* F31 · Verus vs. Creusot · Meeting Point #2b */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, rail, line, mp2 } = D;
  const ROWS = [
    ['Leaves Rust at', 'HIR', 'MIR', 'r1'],
    ['Intermediate repr.', 'VIR → AIR', 'Coma (Why3)', 'r2'],
    ['Solvers', 'Z3', 'Alt-Ergo, Z3, CVC5…', 'r3'],
    ['Handling &mut', 'ownership + tracked perms', 'prophecies (^x)', 'r4'],
    ['Ghost code', 'modes: spec / proof / exec', 'Pearlite, #[logic] fns', 'r4'],
  ];
  const SHARED = [['modular', 'modular'], ['unbounded', 'unbounded'], ['contracts + invariants', 'contracts'], ['human insight', 'human']];

  G.SCENES.F31 = {
    title: 'Verus vs. Creusot · Meeting Point #2b',
    defaults: { duration: 40, cues: { r1: 1.8, r2: 7.8, r3: 13.5, r4: 18.8, shared: 25.2, freeze: 34.7 } },
    svg: () => {
      let s = `<g id="rail">${rail(G.RAIL[6], -1)}</g>` +
        `<g id="table">` +
        `<g id="hV">${t(210, 90, 'Verus', { s: 17, c: 'dv', w: 800 })}</g><g id="hC">${t(420, 90, 'Creusot', { s: 17, c: 'dv', w: 800 })}</g>`;
      ROWS.forEach((r, i) => {
        const y = 128 + i * 44;
        s += `<g class="row" id="row${i}">${line(30, y - 28, 620, y - 28, 'k', { sw: 1 })}` +
          `<g class="lab">${t(30, y, r[0], { s: 14, c: 'd', w: 700 })}</g>` +
          `<g class="cv">${t(210, y, r[1], { s: 14 })}</g><g class="cc">${t(420, y, r[2], { s: 14 })}</g></g>`;
      });
      s += `</g>`;
      // the shared row
      s += `<g id="shared">${box(30, 352, 590, 56, 'dv', { fo: 0.12 })}${t(46, 344, 'Both:', { s: 13, c: 'dv', w: 800 })}`;
      let x = 46;
      SHARED.forEach(([l], i) => {
        const w = pill.width(l, 13);
        s += `<g class="sp" id="sp${i}">${pill(x, 364, l, 'dv', { s: 13 })}</g>`;
        x += w + 12;
      });
      s += `</g>`;
      // freeze-frame #2b: the two headers slide together over the shared picture
      s += `<g id="mvV" opacity="0">${t(0, 0, 'Verus', { a: 'end', s: 17, c: 'dv', w: 800 })}</g><g id="mvC" opacity="0">${t(0, 0, 'Creusot', { s: 17, c: 'dv', w: 800 })}</g>` +
        `<g id="approx">${t(800, 120, '≈', { a: 'middle', s: 22, c: 'dv', w: 800 })}</g>` +
        `<g id="mpTag">${t(800, 86, 'MEETING POINT #2b', { a: 'middle', s: 13, c: 'dv', w: 800 })}</g>` +
        `<g id="mp">${mp2(790, 240, 0.9, { portfolio: 1 })}</g>` +
        `<g id="mpCap">${t(800, 370, 'Code → functional program\n→ obligations', { a: 'middle', s: 16, w: 700 })}</g>` +
        `<g id="cap">${t(30, 470, 'Different roads, the same destination.', { s: 20, w: 700 })}</g>`;
      return s;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      tl.from([$('#hV'), $('#hC')], { y: -12, opacity: 0, duration: 0.5, stagger: 0.15 }, 0.2);

      // row by row: label, then Verus's answer from the left, Creusot's from the right
      const done = new Set();
      ROWS.forEach((r, i) => {
        const c = cue[r[3]], extra = done.has(r[3]) ? 1.6 : 0;
        done.add(r[3]);
        const row = $(`#row${i}`), b = c + extra;
        tl.from(row.querySelector('line'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.4 }, b);
        tl.from(row.querySelector('.lab'), { opacity: 0, duration: 0.3 }, b);
        tl.from(row.querySelector('.cv'), { x: -40, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, b + 0.2);
        const cc = extra ? b + 0.7 : at('Creusot', c, c + 2.4);
        tl.from(row.querySelector('.cc'), { x: 40, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, cc);
        sfx('pop', b + 0.2, 0.4);
        sfx('pop', cc, 0.4);
      });

      // underneath, they share everything that matters
      const sh = cue.shared;
      tl.from($('#shared > rect'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.6, ease: 'power3.out' }, sh);
      tl.from($('#shared > text'), { opacity: 0, duration: 0.3 }, sh + 0.3);
      SHARED.forEach(([, w], i) => {
        const tw = at(w, sh, sh + 2 + i * 1.3);
        A.pop(tl, $(`#sp${i}`), tw, { from: 0.4 });
        sfx('ding', tw, 0.3);
      });
      // the matching cells pulse together: same family
      tl.to($$('.row .cv text, .row .cc text'), { fill: '#5fd3e0', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.03 }, sh + 0.4);

      // freeze-frame #2b: the two column headers slide together into one
      const f = cue.freeze;
      tl.to($('#table'), { opacity: 0.35, duration: 0.6 }, f - 1.2);
      tl.fromTo($('#mvV'), { x: 210 + 52, y: 90, opacity: 0 }, { x: 788, y: 120, opacity: 1, duration: 1, ease: 'power3.inOut', immediateRender: false }, f - 1.2);
      tl.fromTo($('#mvC'), { x: 420, y: 90, opacity: 0 }, { x: 812, y: 120, opacity: 1, duration: 1, ease: 'power3.inOut', immediateRender: false }, f - 1.2);
      A.pop(tl, $('#approx'), f - 0.2, { ease: 'back.out(3)' });
      sfx('whoosh', f - 1.2, 0.6);
      A.fadeUp(tl, $('#mpTag'), f - 0.2);
      tl.from($('#mp'), { scale: 0.4, opacity: 0, svgOrigin: '790 240', duration: 0.8, ease: 'back.out(1.5)' }, f);
      A.fadeUp(tl, $('#mpCap'), at('obligations', f, f + 3));
      sfx('chime', at('obligations', f, f + 3), 0.7);
      A.fadeUp(tl, $('#cap'), f + 0.6);
      A.bob(tl, $('#mp'), f + 1, 3.5, 2);
    },
  };
})(window);
