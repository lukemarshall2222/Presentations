/* F30 · Choice matters */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, arr, term, snake } = D;
  const TOP = '(λu. v)Ω', S = 48, at = i => term.at(500, TOP, i, S, 'middle');
  const ROWS = [[G.NBF.HERO, '✓', '✓'], ['(λu. v)Ω', '✓', '✗'], ['Ω', '✗', '✗'], ['ΔΔ', '✗', '✗']];
  const mk = (id, x, y, v) => `<g id="${id}">${t(x, y, v, { a: 'middle', s: 20, c: v === '✓' ? 'g' : 'r', w: 800 })}</g>`;

  G.SCENES.F30 = {
    title: 'Choice matters',
    defaults: { duration: 25.52, cues: { a: 5.68, b: 11.92, table: 15.28 } },
    svg: () =>
      `<g id="top">${term(500, 80, TOP, { s: S, a: 'middle', hl: [[0, 8, 'o', 0.08], [7, 8, 'r', 0.3]] })}</g>` +
      `<g id="aa" class="arrow">${arr(430, 110, 260, 180, 'g')}</g>` +
      `<g id="al">${t(200, 170, 'path A', { a: 'middle', s: 15, c: 'g', w: 700 })}</g>` +
      `<g id="av">${term(220, 240, 'v', { s: 48, a: 'middle', mark: { 0: 'g' }, wires: false })}</g>` +
      `<g id="ac">${t(220, 280, 'one step, done', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="ba" class="arrow">${arr(570, 110, 740, 180, 'r')}</g>` +
      `<g id="bl">${t(800, 170, 'path B', { a: 'middle', s: 15, c: 'r', w: 700 })}</g>` +
      `<g id="sn"><g id="sni">${snake(700, 240, { r: 28 })}</g></g>` +
      `<g id="ct">${pill(760, 225, 'step 9,999…', 'r', { s: 14 })}</g>` +
      `<g id="tb">${box(150, 320, 700, 220, 'k', { fo: 0.04 })}</g>` +
      `<g id="hw">${t(560, 350, 'weakly', { a: 'middle', s: 15, c: 'd', w: 700 })}${t(560, 370, 'some path ends', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="hs">${t(720, 350, 'strongly', { a: 'middle', s: 15, c: 'd', w: 700 })}${t(720, 370, 'every path ends', { a: 'middle', s: 12, c: 'd' })}</g>` +
      ROWS.map(([s, w, st], i) => `<g id="r${i}">${term(180, 405 + i * 36, s, { s: 18, wires: false })}</g>` +
        mk(`w${i}`, 560, 405 + i * 36, w) + mk(`s${i}`, 720, 405 + i * 36, st)).join('') +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at: word, sfx }) {
      const dur = 25.52;
      const [hlO, hlR] = $$('#top .hl');
      // (λu. v)Ω, and its two redexes
      const ty = A.typeTerm(tl, $('#top'), 0.3, { per: 0.07 });
      sfx('type', 0.3, 0.3);
      A.wires(tl, $('#top'), 0.4 + ty);
      const two = word('two', 3, 4.24);
      A.fadeIn(tl, hlO, two, 0.4);
      A.fadeIn(tl, hlR, two + 0.3, 0.4);
      sfx('blip', two + 0.1, 0.3);

      // path A: the outer redex throws Ω away; v in one step
      const a = cue.a;
      tl.to(hlO, { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, word('outside', a, 6.16));
      A.arrow(tl, $('#aa'), a + 0.6);
      A.fadeIn(tl, $('#al'), a + 0.9, 0.4);
      const thrown = word('thrown', a, 8.56);
      A.fly(tl, $('#fx'), 'Ω', at(7), 80, 975, 30, thrown - 0.3, { s: S, c: '#ff6b6b', lift: 50, d: 0.8 });
      tl.to($('#top .gl[data-i="7"]'), { opacity: 0.25, duration: 0.3 }, thrown - 0.3);
      sfx('whoosh', thrown - 0.3, 0.35);
      const getV = word('v,', thrown, 10.08);
      A.fly(tl, $('#fx'), 'v', at(5), 80, 220, 240, getV - 0.7, { s: S, c: '#5fd99a', lift: 30, d: 0.7 });
      A.pop(tl, $('#av'), getV - 0.05, { from: 0.5 });
      sfx('ding', getV, 0.4);
      A.fadeUp(tl, $('#ac'), word('step.', getV, 11.04) - 0.3);

      // path B: keep reducing Ω, the counter spins forever
      const b = cue.b;
      tl.to($('#top .gl[data-i="7"]'), { opacity: 1, duration: 0.3 }, b);
      tl.to(hlR, { attr: { 'fill-opacity': 0.6 }, duration: 0.3, yoyo: true, repeat: 1 }, word('reducing', b, 12.4));
      A.arrow(tl, $('#ba'), b + 0.3);
      A.fadeIn(tl, $('#bl'), b + 0.6, 0.4);
      A.pop(tl, $('#sn'), b + 0.7);
      tl.fromTo($('#sni'), { rotation: 0 }, { rotation: 1800, svgOrigin: '700 240', duration: dur + 1.2 - b - 0.7, ease: 'none' }, b + 0.7);
      A.pop(tl, $('#ct'), b + 0.9, { from: 0.5 });
      const lab = $('#ct text'), st = { n: 1 };
      lab.textContent = 'step 1…';
      tl.fromTo(st, { n: 1 }, { n: 9999, duration: 2.6, ease: 'power3.in', onUpdate: () => { lab.textContent = `step ${Math.round(st.n).toLocaleString('en-US')}…`; } }, b + 1.0);
      for (let k = 0; k < 6; k++) sfx('tick', b + 1.1 + k * 0.4, 0.25);
      A.shake(tl, $('#ct'), word('never', b, 14.0), 3);
      A.pulse(tl, $('#ct'), b + 4.0, dur - b - 5, { to: 0.6 });

      // the table of examples: weakly vs strongly normalising
      const tb = cue.table;
      A.fadeIn(tl, $('#tb'), tb + 0.1, 0.5);
      ROWS.forEach((_, i) => A.fadeUp(tl, $(`#r${i}`), tb + 0.4 + i * 0.3, { y: 8 }));
      tl.to($('#r1'), { x: 8, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, word('miss', tb, 17.92));
      const wk = word('weakly', tb, 19.36);
      A.fadeUp(tl, $('#hw'), wk - 0.1);
      const some = word('some', wk, 20.8);
      ROWS.forEach((_, i) => A.pop(tl, $(`#w${i}`), some + i * 0.22));
      sfx('pop', some, 0.3);
      const sg = word('strongly', wk + 1, 22.8);
      A.fadeUp(tl, $('#hs'), sg - 0.1);
      const every = word('every', sg, 24.32);
      ROWS.forEach((_, i) => A.pop(tl, $(`#s${i}`), every + i * 0.18));
      sfx('pop', every, 0.3);
      tl.to($('#s1 text'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, every + 0.8);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
