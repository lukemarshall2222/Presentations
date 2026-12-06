/* F40 · The representation table (S8)
   Built row by row. A highlight bar steps down to the row being read; each cell drops out of its
   column header on the word that names it (at(word)), so the table fills in step with the voice. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, P } = D;
  const C = [30, 210, 465, 735];                 // column x
  const HEAD = [['CBMC · Kani', 'mc'], ['Verus · Creusot', 'dv'], ['Lean', 'pa']];
  // [cue, label, cells, words that land each cell]
  const ROWS = [
    ['prog', 'Program becomes', ['GOTO CFG → SSA → bits', 'VIR/AIR or Coma → formulas', 'Expr: a term'], ['bits', 'formulas', 'term']],
    ['ann', 'Annotations become', ['ASSERT / ASSUME', 'contracts → VCs', 'types (Props)'], ['assertions', 'verification', 'types']],
    ['meet', 'They meet as', ['one formula: C ∧ ¬P', 'per-function obligations', 'term : type'], ['formula', 'obligations', 'term']],
    ['loops', 'Loops', ['unrolled k times', 'cut open by invariants', 'recursion + induction'], ['unrolled', 'invariants', 'induction']],
    ['engine', 'Engine', ['SAT solver', 'SMT solver(s)', 'you + tactics; kernel checks'], ['SAT', 'S-M-T', 'you']],
    ['human', 'Your job', ['harness + bounds', 'specs, invariants, hints', 'the proof'], ['harness', 'specs', 'proof']],
    ['yes', '“Yes” means', ['no bug up to the bound', 'all inputs*', 'kernel-checked'], ['bound', 'solver', 'kernel']],
    ['no', '“No” gives you', ['a concrete trace', 'failed obligation at a line', 'an open goal'], ['trace', 'obligation', 'goal']],
  ];
  const Y0 = 120, DY = 49;
  const rowY = i => Y0 + i * DY;

  G.SCENES.F40 = {
    title: 'The representation table',
    defaults: { duration: 55, cues: { prog: 3.2, ann: 11.4, meet: 17.2, loops: 24.7, engine: 29.8, human: 36.7, yes: 42.3, no: 50.3 } },
    svg: () =>
      `<rect id="hl" x="22" y="${rowY(0) - 30}" width="956" height="${DY - 4}" rx="8" fill="${P.a}" fill-opacity=".09" stroke="${P.a}" stroke-opacity=".5" stroke-width="1.5"/>` +
      HEAD.map(([h, c], i) => `<g class="hd" id="hd${i}"><rect x="${C[i + 1] - 8}" y="44" width="${i === 2 ? 245 : 247}" height="34" rx="8" fill="${P[c]}" fill-opacity=".14" stroke="${P[c]}" stroke-width="2"/>${t(C[i + 1] + 4, 67, h, { s: 16, w: 800, c })}</g>`).join('') +
      `<g id="rule">${line(22, 88, 978, 88, 'd', { sw: 1.5 })}</g>` +
      ROWS.map(([, lab, cells], i) => `<g class="row" id="r${i}">` +
        `<g class="lab">${t(C[0], rowY(i), lab, { s: 14, c: 'd', w: 700 })}</g>` +
        cells.map((cell, j) => `<g class="cell">${t(C[j + 1], rowY(i), cell, { s: 15, c: 'i', w: 500 })}</g>`).join('') +
        `<g class="rl">${line(22, rowY(i) + 20, 978, rowY(i) + 20, 'k', { sw: 1 })}</g></g>`).join('') +
      `<g id="foot">${t(C[2], 530, '* modulo trusting the solver and the encoding', { s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      // headers arrive in their family colours
      $$('.hd').forEach((h, i) => tl.from(h, { y: -30, opacity: 0, duration: 0.6, ease: 'back.out(1.8)' }, 0.3 + i * 0.18));
      A.draw(tl, $('#rule line'), 0.8, { d: 0.8 });
      sfx('whoosh', 0.3, 0.5);
      tl.set($('#hl'), { opacity: 0 }, 0);

      ROWS.forEach(([k, , , words], i) => {
        const c0 = cue[k], row = $(`#r${i}`);
        // the highlight bar slides to this row
        if (i === 0) tl.fromTo($('#hl'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, c0 - 0.2);
        else tl.to($('#hl'), { attr: { y: rowY(i) - 30 }, duration: 0.5, ease: 'power3.inOut' }, c0 - 0.2);
        tl.from(row.querySelector('.lab'), { x: -24, opacity: 0, duration: 0.45, ease: 'power2.out' }, c0);
        A.draw(tl, row.querySelector('.rl line'), c0 + 0.1, { d: 0.6 });
        // each cell drops from its column header onto the row, on its word
        row.querySelectorAll('.cell').forEach((cell, j) => {
          const w = at(words[j], c0, c0 + 1 + j * 1.6);
          tl.from(cell, { y: 76 - rowY(i), opacity: 0, scale: 0.7, transformOrigin: '0% 50%', duration: 0.55, ease: 'power3.out' }, w - 0.15);
          tl.to($(`#hd${j} rect`), { attr: { 'fill-opacity': 0.42 }, duration: 0.15, yoyo: true, repeat: 1 }, w - 0.15);
          sfx('tick', w - 0.1, 0.6);
        });
      });

      // footnote on the trust caveat, then the bar lifts and the whole table settles
      A.fadeUp(tl, $('#foot'), at('solver', cue.yes, cue.yes + 5));
      const end = cue.no + 4.4;
      tl.to($('#hl'), { opacity: 0, duration: 0.6 }, end);
      tl.to($$('.hd rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.15 }, end + 0.1);
      sfx('ding', end + 0.1, 0.5);
    },
  };
})(window);
