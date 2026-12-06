/* F31 · Coding it */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, logic, shelf } = D;
  const GS = '? : ' + O.GOAL;
  const cw = 28 * 0.6, LX = 250 - 7 * cw / 2, QX = 520 - 5 * cw / 2;   // left edges of Q(a, b) and Q a b
  // where each glyph of Q a b came from in Q(a, b): Q ← 0, a ← 2, b ← 5
  const FROM = { 0: 0, 2: 2, 4: 5 };

  G.SCENES.F31 = {
    title: 'Coding it',
    defaults: { duration: 23.76, cues: { type: 9.84, goal: 13.28 } },
    svg: () =>
      `<rect id="hq" x="${730 - 3.5 * cw - 4}" y="72" width="${5 * cw + 8}" height="36" rx="7" fill="${D.col('a')}" fill-opacity=".14" stroke="${D.col('a')}" stroke-width="1.5"/>` +
      `<g id="lq">${logic(250, 100, 'Q(a, b)', { s: 28, a: 'middle' })}</g>` +
      D.arrG('ar', 350, 92, 420, 92, 'd') +
      `<g id="qab">${term(520, 100, 'Q a b', { s: 28, a: 'middle', wires: false })}</g>` +
      `<g id="eq">${t(620, 100, '=', { s: 24, c: 'd' })}</g>` +
      `<g id="qab2">${term(730, 100, '(Q a) b', { s: 28, a: 'middle', wires: false })}</g>` +
      `<g id="cap">${t(500, 145, 'feed Q an a, then a b', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="qt">${term(500, 215, 'Q : S → S → ∗', { s: 28, a: 'middle', wires: false })}</g>` +
      `<g id="sh">${shelf(40, 300, 200, ['S : ∗', 'Q : S → S → ∗'])}</g>` +
      `<circle id="qglow" cx="${270 + 6}" cy="${370 - 6}" r="15" fill="${D.col('a')}" fill-opacity=".2" stroke="${D.col('a')}" stroke-width="1.5"/>` +
      `<g id="goal">${term(270, 370, GS, { s: 20, wires: false, mark: { 0: 'a' } })}</g>` +
      `<g id="find">${t(560, 420, 'find a term of this type', { a: 'middle', s: 15, c: 'a' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 23.76;
      const gl = (root, i) => $(`${root} .gl[data-i="${i}"]`);

      // Q of a pair
      A.pop(tl, $('#lq'), 0.1, { from: 0.8 });
      sfx('pop', 0.15, 0.35);
      tl.to($('#lq text'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('two', 0, 1.68));

      // curry it: the arrow draws and the pieces slide across, the brackets and comma left behind
      const cu = at('Curry', 0, 3.12);
      A.arrow(tl, $('#ar'), cu, 0.4);
      sfx('whoosh', cu, 0.3);
      Object.entries(FROM).forEach(([i, j], k) => {
        const dx = (LX + (+j + 0.5) * cw) - (QX + (+i + 0.5) * cw);
        tl.from(gl('#qab', i), { x: dx, opacity: 0, duration: 0.6, ease: 'power2.inOut' }, cu + 0.25 + k * 0.12);
      });
      const pr = at('pair', cu, 5.36);
      tl.to($('#lq text'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 1 }, pr - 0.2);

      // feed Q an a, then a b: (Q a) b
      const fd = at('feed', cu, 6.8), an = at('a,', fd, 7.76), bb = at('b.', an, 9.04);
      A.fadeIn(tl, $('#eq'), fd, 0.3);
      tl.from($$('#qab2 .gl'), { opacity: 0, y: -10, duration: 0.3, stagger: 0.06, ease: 'power2.out' }, fd);
      A.fadeUp(tl, $('#cap'), fd + 0.2, { y: 6, d: 0.4 });
      tl.from($('#hq'), { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.35, ease: 'power2.out' }, an - 0.2);
      sfx('blip', an - 0.15, 0.3);
      tl.to(gl('#qab2', 6), { y: -8, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, bb - 0.1);
      sfx('tick', bb - 0.1, 0.3);
      tl.to($('#hq'), { opacity: 0.35, duration: 0.4 }, bb + 0.3);

      // so Q : S → S → ∗, glyph by glyph as it is said
      const ty = cue.type;
      const hits = [ty + 0.05, at('has', ty, 10.68) - 0.1, at('S', ty, 11.28), at('to', ty, 11.6), at('S', ty + 1.8, 11.84), at('to', ty + 2, 12.16), at('star.', ty, 12.32)];
      const qg = [...$$('#qt .gl')];
      qg.forEach((g, i) => tl.from(g, { opacity: 0, y: 8, duration: 0.18, ease: 'power2.out' }, hits[i] - 0.05));
      tl.from(qg[qg.length - 1], { scale: 0.3, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, hits[6] - 0.05);
      sfx('pop', hits[6], 0.35);

      // the context shelf, and the theorem as a type with an amber goal
      const g0 = cue.goal;
      tl.from($('#sh'), { x: -60, opacity: 0, duration: 0.5, ease: 'power3.out' }, g0);
      sfx('whoosh', g0, 0.3);
      tl.from([gl('#goal', 0), gl('#goal', 2)], { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, at('type:', g0, 14.64) - 0.2);
      tl.from($('#qglow'), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35 }, at('type:', g0, 14.64) - 0.15);
      sfx('blip', at('type:', g0, 14.64) - 0.15, 0.3);
      // GOAL pieces in the full string (offset 4): (Πx : S. · Πy : S. · Q x y) · → · Πu : S. · Q u u
      const parts = [[4, 11, 'pi'], [13, 19, 'pi'], [21, 26, 'Q'], [28, 28, 'to'], [30, 36, 'pi'], [38, 42, 'Q']];
      let w = g0 + 1.5;
      parts.forEach(([a, b, word]) => {
        w = at(word, w + 0.1, w + 0.9);
        const els = [];
        for (let i = a; i <= b; i++) { const g = gl('#goal', i); if (g) els.push(g); }
        tl.from(els, { opacity: 0, y: 6, duration: 0.2, stagger: 0.05, ease: 'power2.out' }, w - 0.1);
      });
      sfx('type', at('pi', g0, 15.4) - 0.1, 0.3);
      const job = at('Our', g0, 21.04), fi = at('find', job, 22.12);
      A.fadeUp(tl, $('#find'), fi - 0.15, { y: 6, d: 0.4 });
      tl.to(gl('#goal', 0), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, job);
      sfx('ding', job, 0.3);

      // idle: the curried form drifts, the shelf rests, the goal's ? glows
      A.bob(tl, [$('#qab'), $('#qab2'), $('#hq')], bb + 0.6, dur - bb - 0.8, 2);
      A.pulse(tl, $('#qglow'), g0 + 1.5, dur - g0 - 1.7, { to: 0.35 });
    },
  };
})(window);
