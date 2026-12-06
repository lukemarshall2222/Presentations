/* F20 · Using it */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term } = D;
  const S = 19, X = 100;
  // [number, judgement, margin note, note colour]
  const ROWS = [['(5)', '∅ ⊢ D : ' + O.TW_T, 'derived', 'd'], ['(6)', 'Γ ⊢ D : ' + O.TW_T, 'Thinning', 'd'], ['(7)', 'Γ ⊢ nat : ∗', '(form)', 'f'],
    ['(8)', 'Γ ⊢ D nat : (nat → nat) → nat → nat', '(appl2) on (6), (7)', 'f'], ['(9)', 'Γ ⊢ suc : nat → nat', 'given', 'd'],
    ['(10)', 'Γ ⊢ D nat suc : nat → nat', '(appl) on (8), (9)', 'a'], ['(11)', 'Γ ⊢ D nat suc two : nat', '(appl), with two : nat', 'a']];
  const Y = i => 75 + i * 52;
  const gx = (i, k) => term.at(X, ROWS[i][1], k, S);
  // a glow strip behind glyphs a..b-1 of row i (drawn under the text, hidden until used)
  const strip = (id, i, a, b, c) => {
    const cw = S * 0.6, x0 = X + a * cw - 4, w = (b - a) * cw + 8;
    return `<rect id="${id}" x="${x0.toFixed(1)}" y="${(Y(i) - S * 0.95).toFixed(1)}" width="${w.toFixed(1)}" height="${(S * 1.3).toFixed(1)}" rx="6" fill="${D.col(c)}" fill-opacity=".22" stroke="${D.col(c)}" stroke-width="1.5" opacity="0"/>`;
  };

  G.SCENES.F20 = {
    title: 'Using it',
    defaults: { duration: 30.32, cues: { thin: 4.96, appl2: 10.56, suc: 19.36, two: 24.16 } },
    svg: () =>
      strip('hPi', 1, 8, 15, 'f') + strip('hA8', 3, 12, 25, 'a') + strip('hA10', 5, 16, 22, 'a') + strip('hN11', 6, 20, 23, 'g') + strip('hE5', 0, 0, 1, 'f') +
      ROWS.map(([n, j, why, c], i) => `<g id="r${i}"><g class="n">${t(80, Y(i), n, { s: 14, c: 'd', a: 'end', m: 1 })}</g>` +
        `<g class="j">${term(X, Y(i), j, { s: S, wires: false })}</g><g class="why">${t(950, Y(i), why, { s: 13, c, a: 'end' })}</g></g>`).join('') +
      `<g id="key">${t(950, 30, 'D = Twice', { s: 13, c: 'd', a: 'end' })}</g>` +
      `<g id="cap">${t(500, 470, 'each argument peels one layer off the type: first the Π, then one arrow each', { a: 'middle', s: 15, c: 'f' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const row = i => $(`#r${i}`), gl = (i, a, b = 99) => $$(`#r${i} .j .gl`).filter(e => +e.dataset.i >= a && +e.dataset.i < b);
      const note = (i, when) => tl.from(row(i).querySelector('.why'), { x: 16, opacity: 0, duration: 0.4, ease: 'power2.out' }, when);
      const num = (i, when) => A.fadeIn(tl, row(i).querySelector('.n'), when, 0.3);
      const flash = (id, when, hold = 0.35) => tl.to($(id), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: hold }, when);
      const fx = $('#fx');

      // (5): D's Π type, derived with nothing assumed
      num(0, 0.05);
      A.typeTerm(tl, row(0).querySelector('.j'), 0.1, { per: 0.03 });
      note(0, 0.9);
      A.fadeIn(tl, $('#key'), at('D', 2, 3.12) - 0.1);
      flash('#hE5', at('nothing', 0, 1.76), 0.5);
      tl.to(gl(0, 8, 15), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.03 }, at('pi', 2, 3.84));
      A.bob(tl, $('#key'), 3.4, 25.6, 2);

      // (6): Thinning drops the same judgement into any valid context Γ
      const th = cue.thin;
      num(1, th);
      tl.from(row(1).querySelector('.j'), { y: -52, opacity: 0, duration: 0.6, ease: 'power2.out' }, th);
      note(1, th + 0.3);
      sfx('whoosh', th, 0.35);
      tl.to(gl(1, 0, 1), { scale: 1.5, transformOrigin: '50% 50%', attr: { fill: '#9aa3b5' }, duration: 0.3, yoyo: true, repeat: 1 }, at('any', th, 8.88));

      // (7) nat : ∗ by (form); (8) the Π folds away as nat drops into D
      const ap = cue.appl2, natW = at('nat', ap, 11.2);
      num(2, ap);
      A.typeTerm(tl, row(2).querySelector('.j'), ap + 0.1, { per: 0.05 });
      note(2, natW + 0.2);
      sfx('type', ap + 0.1, 0.3);
      const rule = at('second-order', ap, 12.56), gives = at('gives', ap, 14.16);
      num(3, rule);
      tl.to($('#hPi'), { opacity: 1, duration: 0.3 }, rule);
      tl.to($('#hPi'), { opacity: 0, duration: 0.4 }, at('numbers.', gives, 18.4) + 0.4);
      tl.from(gl(3, 0, 10), { opacity: 0, y: 8, duration: 0.4, stagger: 0.03 }, gives);
      A.fly(tl, fx, 'nat', gx(2, 5), Y(2), gx(3, 7), Y(3), gives, { s: S, c: '#3fd1c0', lift: 30, d: 0.6 });
      sfx('flip', gives + 0.5, 0.4);
      note(3, gives + 0.5);
      const fn = at('function', gives, 16.24);
      tl.from(gl(3, 10), { opacity: 0, duration: 0.01, stagger: 0.07 }, fn);

      // (9) suc : nat → nat; (10) the first arrow peels off
      const sc = cue.suc;
      num(4, sc);
      A.typeTerm(tl, row(4).querySelector('.j'), sc + 0.1, { per: 0.04 });
      note(4, sc + 0.6);
      sfx('type', sc + 0.1, 0.3);
      const d10 = at('D', sc, 21.2);
      num(5, d10 - 0.3);
      tl.from(gl(5, 0, 14), { opacity: 0, y: 8, duration: 0.4, stagger: 0.02 }, d10 - 0.3);
      A.fly(tl, fx, 'suc', gx(4, 5), Y(4), gx(5, 11), Y(5), d10 - 0.1, { s: S, c: '#ffbf5e', lift: 30, d: 0.6 });
      flash('#hA8', at('suc', sc, 21.76), 0.4);
      const maps = at('maps', sc, 22.24);
      tl.from(gl(5, 14), { opacity: 0, duration: 0.01, stagger: 0.06 }, maps);
      note(5, maps + 0.2);
      sfx('flip', maps, 0.35);

      // (11) add two: the whole thing is a number
      const tw = cue.two;
      num(6, tw);
      tl.from(gl(6, 0, 18), { opacity: 0, y: 8, duration: 0.4, stagger: 0.02 }, tw);
      flash('#hA10', at('two,', tw, 24.88), 0.4);
      note(6, at('two,', tw, 24.88) + 0.2);
      const isN = at('number.', tw, 26.56);
      tl.from(gl(6, 18), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2.4)', stagger: 0.05 }, isN - 0.2);
      sfx('pop', isN - 0.2, 0.4);

      // each argument peels one layer off: Π, then one arrow, then another
      const ea = at('each', tw, 27.44), pe = at('peels', tw, 28.24);
      A.fadeUp(tl, $('#cap'), ea);
      [['#hPi', 0], ['#hA8', 0.4], ['#hA10', 0.8]].forEach(([id, d]) => flash(id, pe + d, 0.2));
      tl.to($('#hN11'), { opacity: 1, duration: 0.3 }, pe + 1.2);
      sfx('shimmer', pe, 0.3);
    },
  };
})(window);
