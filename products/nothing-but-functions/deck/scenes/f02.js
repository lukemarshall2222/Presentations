/* F02 · The term that never finishes */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, snake, term } = D;
  const OM = G.NBF.OMEGA, S = 46, at = i => term.at(500, OM, i, S, 'middle');
  // the holes are the two x's of the left body (glyphs 5 and 6); the argument is centred near glyph 12
  const HOLES = [5, 6], SRC = at(12);
  const arcs = HOLES.map((i, k) => `<path class="arc" d="M${SRC} 165 Q${(at(i) + SRC) / 2} ${k ? 225 : 245} ${at(i)} 165" fill="none" stroke="#ffbf5e" stroke-width="2.5" stroke-dasharray="6 6"/>`).join('');

  G.SCENES.F02 = {
    title: 'The term that never finishes',
    defaults: { duration: 16.8, cues: { swap: 4.88, same: 9.28, again: 12.96 } },
    svg: () =>
      `<g id="l1">${term(500, 150, OM, { s: S, a: 'middle' })}</g>` +
      `<g id="arcs">${arcs}</g>` +
      `<g id="cap">${t(500, 270, 'the argument goes into both holes', { a: 'middle', s: 15, c: 'a' })}</g>` +
      `<g id="ar">${t(140, 345, '→β', { s: 26, c: 'd', m: 1 })}</g>` +
      `<g id="l2">${term(530, 350, OM, { s: S, a: 'middle' })}</g>` +
      `<g id="p1">${pill(830, 400, 'step 1', 'd', { s: 15 })}</g>` +
      `<g id="many">${t(500, 450, '→β  →β  →β  →β  …', { a: 'middle', s: 24, c: 'r', m: 1 })}</g>` +
      `<g id="p2">${pill(800, 470, 'step 1,048,576', 'r', { s: 15 })}</g>` +
      `<g id="snk"><g id="coil">${snake(160, 480, { r: 34 })}</g>${t(160, 540, 'never finishes', { a: 'middle', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at: word, sfx }) {
      const dur = 16.8;
      // a second line types itself, then its wires draw
      const ty = A.typeTerm(tl, $('#l1'), 0.2, { per: 0.06 });
      sfx('type', 0.2, 0.35);
      A.wires(tl, $('#l1'), 0.3 + ty);
      // "nothing but functions": the two λs bump
      const fn = word('functions', 3, 3.76);
      tl.to($$('#l1 .gl[data-i="1"], #l1 .gl[data-i="9"]'), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, fn);

      // the swap: the right half is copied into both holes
      const sw = cue.swap;
      tl.to($$('#l1 .gl[data-i="5"], #l1 .gl[data-i="6"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3 }, sw);
      tl.from($$('#arcs .arc'), { opacity: 0, duration: 0.5, stagger: 0.15 }, sw + 0.3);
      sfx('whoosh', sw + 1.4, 0.45);
      const go = word('goes', sw, sw + 2.2);
      HOLES.forEach((i, k) => A.fly(tl, $('#fx'), '(λx. xx)', SRC, 178, at(i), 178, go + k * 0.35, { s: 18, lift: k ? -45 : -65, d: 0.9, c: '#ffbf5e' }));
      tl.to($$('#l1 .gl[data-i="5"], #l1 .gl[data-i="6"]'), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.18, yoyo: true, repeat: 1 }, go + 0.95);
      A.fadeUp(tl, $('#cap'), word('both', sw, sw + 2.8), { y: 8 });
      // the arcs shimmer while the swap is described
      tl.fromTo($$('#arcs .arc'), { strokeDashoffset: 0 }, { strokeDashoffset: 60, duration: cue.same - sw, ease: 'none' }, sw + 0.3);

      // out comes the identical term
      const sm = cue.same;
      tl.to($('#arcs'), { opacity: 0.25, duration: 0.5 }, sm);
      tl.to($$('#l1 .gl[data-i="5"], #l1 .gl[data-i="6"]'), { attr: { fill: '#5fd3e0' }, duration: 0.4 }, sm);
      A.fadeIn(tl, $('#ar'), sm + 0.1, 0.4);
      tl.from($('#l2'), { y: -200, opacity: 0, duration: 0.9, ease: 'power2.out' }, sm + 0.2);
      sfx('flip', sm + 0.3, 0.4);
      const ex = word('exactly', sm, sm + 1.5);
      tl.to($$('#l1 .glyphs, #l2 .glyphs'), { opacity: 0.35, duration: 0.2, yoyo: true, repeat: 3 }, ex);
      A.pop(tl, $('#p1'), ex + 0.6, { from: 0.4 });
      sfx('tick', ex + 0.6, 0.5);

      // again and again: arrows pile up, the counter spins, the snake turns
      const ag = cue.again;
      A.type(tl, $('#many text'), ag + 0.1, { d: 2.9 });
      [0, 1.15, 2.3].forEach(d => sfx('tick', ag + 0.2 + d, 0.4));
      A.pop(tl, $('#p2'), ag + 0.2, { from: 0.5 });
      const lbl = $('#p2 text'), st = { n: 2 };
      lbl.textContent = 'step 2';
      tl.to(st, { n: 1048576, duration: dur - ag - 0.4, ease: 'expo.in', onUpdate: () => { lbl.textContent = 'step ' + Math.round(st.n).toLocaleString('en-US'); } }, ag + 0.3);
      tl.to($('#l2'), { opacity: 0.45, duration: 0.18, yoyo: true, repeat: 1 }, ag + 0.3);
      tl.to($('#l2'), { opacity: 0.45, duration: 0.15, yoyo: true, repeat: 1 }, ag + 1.4);
      tl.to($('#l2'), { opacity: 0.45, duration: 0.12, yoyo: true, repeat: 7 }, ag + 2.4);
      A.pop(tl, $('#coil'), ag + 0.8, { from: 0.3 });
      tl.to($('#coil'), { rotation: 540, svgOrigin: '160 480', duration: dur + 1.2 - ag - 0.8, ease: 'none' }, ag + 0.8);
      A.fadeUp(tl, $('#snk text'), word('never', ag, 15.6), { y: 6 });
      sfx('zap', word('never', ag, 15.6), 0.35);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
