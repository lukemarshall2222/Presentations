/* F03 · Terms, types, judgements */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, brace, term } = D;
  const TYS = [['α', 260], ['α → β', 500], ['(α → β) → α', 740]];
  const CARDS = [['variable', 'x', 'd'], ['application', 'M N', 'a'], ['function', 'λx : A. M', 'b']];
  const J = 'x : α → β, y : α ⊢ x y : β', S = 28, a = i => O.at(500, J, i, S);
  const TURN = O.idx(J, '⊢');
  // the ": A" of λx : A. M on the third card (centred at 730, size 22)
  const ax = i => O.at(730, 'λx : A. M', i, 22);

  G.SCENES.F03 = {
    title: 'Terms, types, judgements',
    defaults: { duration: 25.52, cues: { terms: 10.88, judgement: 17.52 } },
    svg: () =>
      TYS.map(([v, x], i) => `<g id="ty${i}">${O.ty(x, 80, v, { s: 30, a: 'middle' })}</g>`).join('') +
      `<g id="tycap">${t(500, 118, 'types: type variables and one arrow', { a: 'middle', s: 15, c: 'd' })}</g>` +
      CARDS.map(([nm, ex, c], i) => `<g id="c${i}">` + box(170 + i * 230, 150, 200, 86, c, { fo: 0.1 }) +
        t(270 + i * 230, 176, nm, { a: 'middle', s: 14, c, w: 700 }) + term(270 + i * 230, 218, ex, { s: 22, a: 'middle', wires: false }) + '</g>').join('') +
      `<rect id="ann" x="${ax(3) - 7}" y="197" width="${ax(5) - ax(3) + 14}" height="29" rx="6" fill="${D.col('t')}" fill-opacity=".16" stroke="${D.col('t')}" stroke-width="1.6"/>` +
      `<rect id="band" x="${a(0) - 14}" y="300" width="${a(TURN) - a(0) - 8}" height="46" rx="8" fill="#232833"/>` +
      `<g id="J">${term(500, 332, J, { s: S, a: 'middle' })}</g>` +
      `<g id="br0">${brace(a(0) - 8, a(TURN - 2) + 8, 364, 'context', 's')}</g>` +
      `<g id="br1">${brace(a(TURN + 2) - 8, a(O.idx(J, 'y', 15)) + 8, 364, 'term', 'i')}</g>` +
      `<g id="br2">${brace(a(O.len(J) - 1) - 12, a(O.len(J) - 1) + 12, 364, 'type', 't')}</g>` +
      `<g id="quote">${t(500, 440, '"in this context, this term has this type"', { a: 'middle', s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 25.52;

      // the types: a caption first, then each type as it is described
      A.fadeIn(tl, $('#tycap'), 0.2, 0.5);
      const tT = [at('types', 2.5, 3.2), at('arrow', 3, 5.84), at('functions', 6, 8.56)];
      TYS.forEach((_, i) => {
        A.typeTerm(tl, $(`#ty${i}`), tT[i] - 0.15, { per: 0.05 });
        tl.from($(`#ty${i}`), { y: 10, duration: 0.4, ease: 'power2.out' }, tT[i] - 0.15);
        sfx('type', tT[i] - 0.15, 0.3);
      });
      // "alpha to beta is the type of functions from alpha to beta": the arrow in α → β glows
      const ab = at('alpha', 6, 6.88);
      tl.to($('#ty1 .gl[data-i="2"]'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3 }, ab);

      // three ways to build a term: one card per word
      const Tm = cue.terms;
      const tC = [Tm, at('applications,', Tm, 12.8) - 0.1, at('functions,', Tm, 13.44)];
      CARDS.forEach((_, i) => {
        tl.from($(`#c${i}`), { y: 30, opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(1.8)' }, tC[i]);
        sfx('pop', tC[i], 0.3);
      });
      // every function says the type of its input
      const inp = at('type', tC[2], 15.96);
      tl.from($('#ann'), { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.35, ease: 'power2.out' }, inp - 0.3);
      tl.to($('#c2 .gl[data-i="5"]'), { scale: 1.45, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, inp);
      sfx('blip', inp, 0.3);

      // a judgement: types in on its slate band; the braces arrive as each part is named
      const Jt = cue.judgement;
      A.fadeIn(tl, $('#band'), Jt, 0.4);
      A.typeTerm(tl, $('#J'), Jt + 0.05, { per: 0.035 });
      A.wires(tl, $('#J'), Jt + 1.0);
      sfx('type', Jt, 0.3);
      const parts = [at('context,', Jt, 19.36), at('term', Jt, 20.4), at('type.', Jt, 21.36)];
      parts.forEach((p, i) => {
        tl.from($(`#br${i}`), { y: -8, opacity: 0, duration: 0.4, ease: 'power2.out' }, p - 0.25);
        sfx('tick', p - 0.2, 0.3);
      });
      A.fadeUp(tl, $('#quote'), parts[2] + 0.35, { y: 8, d: 0.45 });

      // "the context lists the types of the free variables": x and y light up on both sides of ⊢
      const lists = at('lists', Jt + 3, 23.12), free = at('free', Jt + 3, 24.32);
      tl.to($('#band'), { attr: { fill: '#2f3747' }, duration: 0.35, yoyo: true, repeat: 1 }, lists);
      tl.to([0, 11, 19, 21].map(i => $(`#J .gl[data-i="${i}"]`)), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.28, yoyo: true, repeat: 1, ease: 'power2.out' }, free - 0.1);
      sfx('blip', free - 0.1, 0.3);

      // idle: the types breathe, then the cards, then the judgement's braces
      A.pulse(tl, $$('#tycap'), tT[2] + 0.6, Tm - tT[2] - 0.7, { to: 0.6 });
      A.bob(tl, $$('[id^=c]').filter(e => /^c\d$/.test(e.id)), inp + 0.8, Jt - inp - 0.8, 2);
      A.pulse(tl, $$('#br0, #br1, #br2'), parts[2] + 1.0, dur - parts[2] - 1.1, { to: 0.6 });
    },
  };
})(window);
