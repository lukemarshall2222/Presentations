/* F24 · Order matters */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, arr, term } = D;
  const LEMMA = 'M[x := N][y := L]  ≡  M[y := L][x := N[y := L]]';
  const tok = (id, x, y, s) => `<text id="${id}" x="${x}" y="${y + 10}" font-size="28" fill="#ffbf5e" text-anchor="middle" font-weight="700" class="mono">${s}</text>`;
  // one conveyor belt; tokens ride it from the input x through both pills to the output
  const belt = (k, y, a, b, out, c, toks) =>
    `<g id="b${k}">${box(40, y - 40, 920, 70, 'k', { fo: 0.04 })}${term(90, y + 8, 'x', { s: 28, a: 'middle', wires: false, w: 700 })}</g>` +
    `<g id="b${k}a1" class="arrow">${arr(115, y, 175, y, 'd')}</g>` +
    `<g id="b${k}p1">${pill(185, y - 18, a, 'a', { s: 16, w: 150 })}</g>` +
    `<g id="b${k}a2" class="arrow">${arr(345, y, 405, y, 'd')}</g>` +
    `<g id="b${k}p2">${pill(415, y - 18, b, 'a', { s: 16, w: 150 })}</g>` +
    `<g id="b${k}a3" class="arrow">${arr(575, y, 635, y, 'd')}</g>` +
    `<g id="b${k}o">${term(680, y + 10, out, { s: 32, a: 'middle', wires: false, mark: { 0: c }, w: 800 })}</g>` +
    `<g id="b${k}t">${tok(`b${k}t0`, 198, y, toks[0])}${tok(`b${k}t1`, 428, y, toks[1])}${tok(`b${k}t2`, 680, y, toks[2])}</g>`;

  G.SCENES.F24 = {
    title: 'Order matters',
    defaults: { duration: 23.36, cues: { belt2: 8.48, lemma: 11.36, boring: 18.24 } },
    svg: () =>
      belt(1, 90, '[x := y]', '[y := x]', 'x', 'g', ['x', 'y', 'x']) +
      belt(2, 200, '[y := x]', '[x := y]', 'y', 'r', ['x', 'x', 'y']) +
      `<g id="diff">${t(840, 150, 'different!', { a: 'middle', s: 20, c: 'r', w: 700 })}</g>` +
      `<g id="lb">${box(40, 270, 920, 150, 'a', { fo: 0.06 })}</g>` +
      `<g id="lf">${term(500, 320, LEMMA, { s: 24, a: 'middle', wires: false, w: 600, hl: [[37, 46, 'a', 0.22]] })}</g>` +
      `<g id="lc">${t(500, 375, 'provided x ≠ y and x is not free in L', { a: 'middle', s: 18, c: 'a', w: 700 })}</g>` +
      `<g id="q1">${t(500, 480, '"not hard, but rather boring"', { a: 'middle', s: 20, c: 'd', it: 1 })}</g>` +
      `<g id="q2">${t(500, 510, 'the book, on this proof', { a: 'middle', s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.36;
      // run one belt: tokens ride from the input (x = 90) to the output (x = 680)
      const run = (k, t0, t1, t2, tOut) => {
        const [a, b, c] = [0, 1, 2].map(i => $(`#b${k}t${i}`));
        const ride = (el, dx, at0, d) => { tl.set(el, { opacity: 1 }, at0); tl.from(el, { x: -dx, duration: d, ease: 'power1.inOut' }, at0); tl.to(el, { opacity: 0, duration: 0.15 }, at0 + d - 0.05); };
        [a, b, c].forEach(el => tl.set(el, { opacity: 0 }, 0));
        ride(a, 78, t0, 0.55);
        tl.to($(`#b${k}p1 rect`), { attr: { 'fill-opacity': 0.5 }, duration: 0.2, yoyo: true, repeat: 1 }, t0 + 0.5);
        ride(b, 90, t1, 0.6);
        tl.to($(`#b${k}p2 rect`), { attr: { 'fill-opacity': 0.5 }, duration: 0.2, yoyo: true, repeat: 1 }, t1 + 0.55);
        ride(c, 115, t2, tOut - t2);
        A.pop(tl, $(`#b${k}o`), tOut - 0.05, { from: 0.3 });
      };
      // belt 1 builds, then x → [x := y] → [y := x] → x
      A.fadeIn(tl, $('#b1'), 0.2, 0.5);
      ['a1', 'a2', 'a3'].forEach((a, i) => A.arrow(tl, $(`#b1${a}`), 0.6 + i * 0.5, 0.35));
      A.pop(tl, $('#b1p1'), 0.9); A.pop(tl, $('#b1p2'), 1.4);
      sfx('snip', 1.0, 0.3);
      const put = at('Put', 3, 4.08), then = at('then', put, 5.52), back = at('x', then + 1, 7.44);
      run(1, put, then, back - 0.6, back);
      sfx('blip', put + 0.5, 0.35); sfx('blip', then + 0.55, 0.35); sfx('ding', back, 0.4);
      A.bob(tl, $('#b1o'), back + 0.6, dur - back - 1.6, 2);

      // belt 2: the other order sends the same x to y
      const b2 = cue.belt2;
      A.fadeIn(tl, $('#b2'), b2, 0.4);
      ['a1', 'a2', 'a3'].forEach((a, i) => A.arrow(tl, $(`#b2${a}`), b2 + 0.15 + i * 0.3, 0.25));
      A.pop(tl, $('#b2p1'), b2 + 0.3); A.pop(tl, $('#b2p2'), b2 + 0.6);
      const getY = at('y.', b2, 10.4);
      run(2, b2 + 0.7, b2 + 1.4, getY - 0.6, getY);
      sfx('blip', b2 + 1.2, 0.35); sfx('blip', b2 + 1.95, 0.35);
      A.pop(tl, $('#diff'), getY + 0.25, { from: 0.5 });
      A.shake(tl, $('#b2o'), getY + 0.35, 4);
      sfx('zap', getY + 0.3, 0.4);
      A.pulse(tl, $('#diff'), getY + 1.0, dur - getY - 2, { to: 0.5 });

      // the safe swap (Lemma 1.6.5)
      const lm = cue.lemma;
      A.fadeIn(tl, $('#lb'), lm, 0.5);
      const ty = A.typeTerm(tl, $('#lf'), lm + 0.3, { per: 0.035 });
      sfx('type', lm + 0.3, 0.3);
      const into = at('also', lm, 13.56);
      A.fadeIn(tl, $('#lf .hl'), into, 0.4);
      tl.from($('#lf .hl'), { scaleX: 0.3, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, into);
      A.pulse(tl, $('#lf .hl'), into + 1.0, dur - into - 2, { to: 0.45 });
      A.fadeUp(tl, $('#lc'), at('make', into, 15.52) - 0.1);
      tl.to($('#lc text'), { attr: { fill: '#ebe7e0' }, duration: 0.3, yoyo: true, repeat: 1 }, at('free', into, 16.88));

      // "not hard, but rather boring"
      const bo = cue.boring;
      A.fadeUp(tl, $('#q2'), bo + 0.3);
      const q = $('#q1 text'), full = q.textContent, cut = full.indexOf(',') + 1, st = { n: 0 };
      q.textContent = '';
      const show = () => { q.textContent = full.slice(0, Math.round(st.n)); };
      tl.to(st, { n: cut, duration: 0.5, ease: 'none', onUpdate: show }, at('Not', bo, 20.0));
      tl.to(st, { n: full.length, duration: 0.7, ease: 'none', onUpdate: show }, at('but', bo + 2, 21.84));
      tl.to($('#q1'), { y: -3, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('boring.', bo, 22.56));
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
