/* F21 · One judgement, three questions */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term } = D;
  const J = 'A : ∗, P : A → ∗ ⊢ ' + O.L18 + ' : ' + O.T18, JS = 20, cw = JS * 0.6, X0 = 500 - O.len(J) * cw / 2;
  const iT = O.len('A : ∗, P : A → ∗ ⊢ '), nT = O.len(O.L18), iY = iT + nT + 3, nY = O.len(O.T18);
  // a highlight band behind glyphs [i, i + n) of the judgement
  const band = (id, i, n, c) => `<rect id="${id}" x="${X0 + i * cw - 4}" y="${80 - JS * 0.92}" width="${n * cw + 8}" height="${JS * 1.3}" rx="6" fill="${D.col(c)}" fill-opacity=".16" stroke="${D.col(c)}" stroke-width="1.5"/>`;
  const Q = [['Is this term\nwell typed?', 40], ['Does it have\nthis type?', 355], ['Is there any term\nof this type?', 670]];
  const card = (i, c, fo, tc) => box(Q[i][1], 160, 290, 100, c, { fo }) + t(Q[i][1] + 145, 202, Q[i][0], { a: 'middle', s: 18, w: 700, c: tc });

  G.SCENES.F21 = {
    title: 'One judgement, three questions',
    defaults: { duration: 16.64, cues: { q: 3.52, last: 10.8 } },
    svg: () =>
      band('hT', iT, nT, 'p') + band('hY', iY, nY, 't') + band('hQ', iT, nT, 'a') +
      `<g id="jd">${term(500, 80, J, { s: JS, a: 'middle', wires: false })}</g>` +
      `<g id="qm">${t(X0 + (iT + nT / 2) * cw, 80 + JS * 1.55, '?', { a: 'middle', s: 22, c: 'a', w: 800, m: 1 })}</g>` +
      `<g id="q1">${card(0, 'k', 0.05, 'i')}</g><g id="q2">${card(1, 'k', 0.05, 'i')}</g>` +
      `<g id="q3">${card(2, 'k', 0.05, 'i')}</g><g id="q3a">${card(2, 'a', 0.12, 'a')}</g>` +
      D.arrG('ar', 815, 270, 815, 340, 'g') +
      `<g id="gc"><g id="gb">${box(670, 350, 290, 80, 'g', { fo: 0.12 })}</g>` +
      `<g id="gt">${t(815, 398, 'Is this statement true?', { a: 'middle', s: 19, w: 800, c: 'g' })}</g></g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 16.64;
      const jg = i => $(`#jd .gl[data-i="${i}"]`);
      const range = (i, k) => Array.from({ length: k }, (_, j) => jg(i + j)).filter(Boolean);

      // line (18), in full
      A.typeTerm(tl, $('#jd'), 0.1, { per: 0.02 });
      sfx('type', 0.1, 0.25);
      const th = at('three', 0, 1.52) - 0.05;
      tl.to(range(iT, nT).concat(range(iY, nY)), { y: -4, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.012, ease: 'sine.out' }, th);
      A.bob(tl, $('#jd'), 1.9, Math.max(2.8, cue.q - 2), 1.5);

      // one card per question, each lighting the part of the judgement it asks about
      const q = cue.q;
      const drop = (el, T) => { tl.from(el, { y: -30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, T); sfx('pop', T + 0.05, 0.35); };
      drop($('#q1'), q - 0.05);
      tl.from($('#hT'), { opacity: 0, duration: 0.3 }, q);
      const q2 = at('Does', q, 5.6) - 0.05;
      drop($('#q2'), q2);
      tl.to($('#hT'), { opacity: 0, duration: 0.3 }, q2);
      tl.from($('#hY'), { opacity: 0, duration: 0.3 }, q2 + 0.05);
      const q3 = at('And', q2, 7.36) - 0.05;
      drop($('#q3'), q3);
      // "any term": the term itself becomes an amber ? (is there one at all?)
      const an = at('any', q3, 8.48) - 0.05;
      tl.to(range(iT, nT), { opacity: 0.2, duration: 0.3 }, an);
      tl.from($('#hQ'), { opacity: 0, duration: 0.3 }, an);
      A.pop(tl, $('#qm'), an + 0.1, { from: 0.4 });
      sfx('blip', an + 0.1, 0.3);
      tl.to($('#hY'), { scale: 1.04, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, at('type', an, 9.44) - 0.05);

      // hold on to that last one: it turns amber, the other two step back
      const la = cue.last;
      tl.from($('#q3a'), { opacity: 0, duration: 0.35 }, la);
      tl.to($('#q3 text'), { opacity: 0, duration: 0.3 }, la);
      tl.to([$('#q1'), $('#q2')], { opacity: 0.4, duration: 0.4 }, la);
      tl.to($('#hY'), { opacity: 0.4, duration: 0.4 }, la);
      tl.to($('#q3a'), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.out' }, la + 0.1);
      sfx('ding', la + 0.05, 0.35);
      A.pulse(tl, $('#q3a rect'), la + 0.6, 1.6, { to: 0.5 });
      A.pulse(tl, $('#qm'), la + 0.6, 1.6, { to: 0.4 });

      // it turns into a different question: is this statement true?
      const tu = at('turn', la, 13.04) - 0.1;
      A.arrow(tl, $('#ar'), tu, 0.5);
      sfx('whoosh', tu, 0.3);
      const qu = at('question', tu, 14) - 0.05;
      tl.from($('#gb rect'), { drawSVG: 0, duration: 0.6, ease: 'power1.inOut' }, qu);
      tl.from($('#gb rect'), { attr: { 'fill-opacity': 0 }, duration: 0.4 }, qu + 0.4);
      // the judgement comes back whole; its type (the statement) lights again
      tl.to(range(iT, nT), { opacity: 1, duration: 0.4 }, qu);
      tl.to([$('#hQ'), $('#qm')], { opacity: 0, duration: 0.4 }, qu);
      tl.to($('#hY'), { opacity: 1, duration: 0.4 }, qu + 0.2);
      const tr = at('is', qu, 15.04) - 0.1;
      A.fadeUp(tl, $('#gt'), tr, { y: 8, d: 0.45 });
      sfx('chime', tr + 0.1, 0.45);
      tl.to($('#gc'), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, Math.min(dur - 0.5, at('true', tr, 15.92)));
      A.pulse(tl, $('#q3a rect'), la + 2.3, Math.max(1.6, dur - la - 2.4), { to: 0.55 });
    },
  };
})(window);
