/* F04 · A tiny vocabulary */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, mach, arrG } = D;
  const CODE = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0; let mut i = 0;', '    while i < n {', '        i += 1; s += i;', '        assert!(s >= i);', '    }', '    s', '}'];
  const FS = 15, LH = FS * 1.45, CX = 60, CY = 196;
  const ly = i => CY + 11 + FS + i * LH;
  // tag pills: [id, label, pill y, arrow target x, y, the code line it points at]
  const TAGS = [
    ['pre', 'precondition: true on entry', 196, 318, ly(0) - 5, 0],
    ['inv', 'loop invariant: true each pass', 252, 240, ly(2) - 5, 2],
    ['asrt', 'assertion: true at this line', 308, 300, ly(4) - 5, 4],
    ['post', 'postcondition: true on return', 380, 132, ly(6) - 5, 6],
  ];

  G.SCENES.F04 = {
    title: 'A tiny vocabulary',
    defaults: { duration: 46, cues: { triple: 3.8, tags: 13, pre: 15.1, inv: 17.8, asrt: 21, post: 23.6, engines: 26.8, sat: 29.2, smt: 32.3, note: 37 } },
    svg: () =>
      `<g id="tP">${box(300, 64, 100, 62, 'a', { l: '{P}', ls: 26 })}</g>` +
      `<g id="tC">${box(420, 64, 160, 62, 'b', { l: 'C', ls: 26 })}</g>` +
      `<g id="tQ">${box(600, 64, 100, 62, 'a', { l: '{Q}', ls: 26 })}</g>` +
      `<g id="tGloss">${t(500, 156, 'If P holds before C runs, Q holds after.', { a: 'middle', s: 17, c: 'd' })}</g>` +
      `<g id="code"><rect x="${CX}" y="${CY}" width="${33 * FS * 0.6 + 32}" height="${CODE.length * LH + 22}" rx="10" fill="#1b1f27" stroke="#343a46" stroke-width="1.5"/>` +
      CODE.map((l, i) => `<g class="cl" id="cl${i}">${t(CX + 16, ly(i), l, { s: FS, m: 1, c: 'b' })}</g>`).join('') + '</g>' +
      TAGS.map(([id, lbl, y, tx, ty, li]) => `<rect class="hl" id="hl_${id}" x="${CX + 8}" y="${ly(li) - FS}" width="${CODE[li].length * FS * 0.6 + 16}" height="${FS + 7}" rx="4" fill="#ffbf5e" opacity="0"/>` +
        `<g id="${id}">${pill(450, y, lbl, 'a', { s: 14, w: 250 })}</g>` + arrG(`ar_${id}`, 446, y + 16, tx, ty, 'a', { sw: 2 })).join('') +
      `<g id="sat">${mach(850, 230, { c: 'd', k: 0.8 })}${t(850, 294, 'SAT', { a: 'middle', s: 18, w: 800, c: 'i' })}</g>` +
      `<g id="satD">${t(850, 314, 'true / false puzzles', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="smt">${mach(850, 400, { c: 'd', k: 0.8 })}${t(850, 464, 'SMT', { a: 'middle', s: 18, w: 800, c: 'i' })}</g>` +
      `<g id="smtD">${t(850, 484, 'SAT + integers, arrays, functions', { a: 'middle', s: 13, c: 'd' })}</g>` +
      ['ℤ', '[ ]', 'f(x)'].map((s, i) => `<g class="chip">${pill(778 + i * 52, 340, s, 'd', { s: 12, w: 44, h: 22 })}</g>`).join('') +
      `<g id="note"><rect x="60" y="500" width="880" height="36" rx="10" fill="#5fd3e0" fill-opacity=".1" stroke="#5fd3e0" stroke-width="1.5"/>` +
      t(78, 524, 'Naming note: Verus and Creusot are deductive verifiers, built on automated theorem provers.', { s: 16, c: 'dv', w: 600 }) + '</g>',

    build(tl, { $, $$, cue, at, sfx }) {
      // {P} C {Q} assembles: three pieces fly in from different sides
      const tr = cue.triple;
      tl.from($('#tP'), { x: -260, rotation: -12, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, Math.max(0.3, tr - 0.2));
      tl.from($('#tC'), { y: -120, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, at('C,', tr, tr + 0.8) - 0.15);
      tl.from($('#tQ'), { x: 260, rotation: 12, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, at('Q.', tr, tr + 1.5) - 0.15);
      sfx('whoosh', Math.max(0.3, tr - 0.2), 0.5);
      sfx('whoosh', at('Q.', tr, tr + 1.5) - 0.15, 0.5);
      // "if P holds before C runs, then Q holds after": each box lights as it is named
      const ifP = at('If', tr, tr + 2.5);
      A.type(tl, $('#tGloss text'), ifP, { d: 3.6 });
      [['#tP', at('P', ifP, ifP + 0.3)], ['#tC', at('C', ifP, ifP + 1.5)], ['#tQ', at('Q', ifP, ifP + 3.2)]].forEach(([s, w]) =>
        tl.to($(`${s} rect`), { attr: { 'fill-opacity': 0.45 }, duration: 0.2, yoyo: true, repeat: 1 }, w));
      A.bob(tl, [$('#tP'), $('#tC'), $('#tQ')], ifP + 4, cue.tags - ifP - 3.5, 2);

      // the code arrives for the property shapes
      tl.from($('#code'), { y: 30, opacity: 0, duration: 0.7, ease: 'power2.out' }, cue.tags);

      // each shape: a tag flies onto the code and its line lights up
      TAGS.forEach(([id, , y]) => {
        const w = cue[id];
        // pre and post are born out of {P} and {Q}
        if (id === 'pre' || id === 'post') {
          const src = id === 'pre' ? $('#tP') : $('#tQ'), sx = id === 'pre' ? 300 : 600;
          const ghost = src.cloneNode(true);
          ghost.removeAttribute('id');
          src.parentNode.appendChild(ghost);
          tl.set(ghost, { opacity: 0 }, 0);
          tl.fromTo(ghost, { opacity: 1, x: 0, y: 0 }, { x: 450 - sx, y: y - 64, scaleX: 2.5, scaleY: 0.52, svgOrigin: `${sx} 64`, duration: 0.7, ease: 'power3.inOut', immediateRender: false }, w);
          tl.to(ghost, { opacity: 0, duration: 0.2 }, w + 0.6);
          tl.from($(`#${id}`), { opacity: 0, duration: 0.25 }, w + 0.6);
        } else {
          tl.from($(`#${id}`), { x: 80, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, w);
        }
        A.arrow(tl, $(`#ar_${id}`), w + 0.6, 0.35);
        tl.to($(`#hl_${id}`), { opacity: 0.22, duration: 0.3 }, w + 0.9);
        tl.to($(`#hl_${id}`), { opacity: 0.08, duration: 0.6 }, w + 2.2);
        sfx(id === 'pre' || id === 'post' ? 'whoosh' : 'pop', w, 0.55);
      });

      // two engines: SAT, then SMT (SAT plus theories) slides out of it
      const e = cue.engines;
      tl.to([$('#code'), ...TAGS.map(([id]) => $(`#${id}`)), ...TAGS.map(([id]) => $(`#ar_${id}`))], { opacity: 0.45, duration: 0.6 }, e);
      tl.to($$('.hl'), { opacity: 0.03, duration: 0.6 }, e);
      tl.from($('#sat'), { x: 140, opacity: 0, duration: 0.7, ease: 'back.out(1.5)' }, e + 0.2);
      sfx('whoosh', e + 0.2, 0.6);
      A.fadeUp(tl, $('#satD'), cue.sat);
      tl.to(A.pupil($('#sat')), { x: -8, duration: 0.2, yoyo: true, repeat: 3 }, cue.sat + 0.2);
      const m = cue.smt;
      tl.from($('#smt'), { y: -170, opacity: 0, duration: 0.8, ease: 'back.out(1.4)' }, m);
      sfx('pop', m + 0.6, 0.5);
      const chips = $$('.chip');
      [at('integers,', m, m + 2), at('arrays', m, m + 2.8), at('functions.', m, m + 3.4)].forEach((w, i) => {
        tl.from(chips[i], { y: -30, scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, w);
        sfx('pop', w, 0.35);
      });
      A.fadeUp(tl, $('#smtD'), m + 1);

      // the naming note
      const n = cue.note;
      tl.from($('#note'), { y: 40, opacity: 0, duration: 0.6, ease: 'back.out(1.4)' }, n);
      tl.to($('#note rect'), { attr: { 'fill-opacity': 0.25 }, duration: 0.3, yoyo: true, repeat: 1 }, at('ON', n, n + 6.8));
    },
  };
})(window);
