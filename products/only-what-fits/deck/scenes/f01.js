/* F01 · A function that won't take a type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, badge, term, droste, stamp } = D;

  G.SCENES.F01 = {
    title: 'A function that won\'t take a type',
    defaults: { duration: 21.76, cues: { badge: 4.4, equal: 12.52, box: 17.44, crack: 20.4 } },
    svg: () =>
      `<g id="xx">${term(500, 150, 'xx', { s: 84, a: 'middle', wires: false })}</g>` +
      `<g id="bl"><line id="ll" x1="475" y1="165" x2="330" y2="215" stroke="#8b8f98" stroke-width="1.5"/>` +
        `<g id="bdl">${badge(300, 230, 'σ → τ', { s: 22 })}</g>${t(300, 272, 'the function', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="br"><line id="lr" x1="525" y1="165" x2="670" y2="215" stroke="#8b8f98" stroke-width="1.5"/>` +
        `<g id="bdr">${badge(700, 230, 'σ', { s: 22 })}</g>${t(700, 272, 'its input', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="eq">${term(500, 325, 'σ → τ  ≡  σ', { s: 34, a: 'middle', type: true })}</g>` +
      `<g id="eqc">${t(500, 352, 'the same x, so the same type', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="dro">${droste(270, 375, 460, 120, 3)}</g>` +
      `<g id="droc">${t(500, 525, 'it never closes', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<path id="crack" d="M542 282 l-9 10 l11 8 l-10 9 l11 8 l-9 10" fill="none" stroke="#ff6b6b" stroke-width="3.5" stroke-linejoin="round"/>` +
      `<g id="stamp">${stamp(830, 120, 'NO TYPE', 'r', { s: 24 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 21.76;
      // xx types itself, large
      A.typeTerm(tl, $('#xx'), 0.3, { per: 0.25 });
      sfx('type', 0.3, 0.3);
      A.bob(tl, $('#xx'), 1.2, 2.8, 2);

      // the first x: a function, σ → τ (the leader line draws, the badge pops on "function")
      const b1 = cue.badge;
      tl.to($$('#xx .gl[data-i="0"]'), { attr: { fill: '#b79cff' }, duration: 0.3, yoyo: true, repeat: 1 }, b1);
      A.draw(tl, $('#ll'), b1 + 0.2, { d: 0.4 });
      A.pop(tl, $('#bdl'), at('function,', b1, b1 + 1.3) - 0.1);
      A.fadeIn(tl, $$('#bl text:not(.gl)'), at('function,', b1, b1 + 1.3) + 0.3);
      sfx('pop', at('function,', b1, b1 + 1.3), 0.4);
      // the second x: its input, σ
      const inp = at('input,', b1, b1 + 5.8);
      tl.to($$('#xx .gl[data-i="1"]'), { attr: { fill: '#b79cff' }, duration: 0.3, yoyo: true, repeat: 1 }, inp - 0.6);
      A.draw(tl, $('#lr'), inp - 0.4, { d: 0.4 });
      A.pop(tl, $('#bdr'), inp);
      A.fadeIn(tl, $$('#br text:not(.gl)'), inp + 0.3);
      sfx('pop', inp, 0.4);
      A.bob(tl, $('#bl'), inp + 0.6, 1.4 * 3, 2);

      // the same x, so the two badges must be equal: the equation types itself
      const eq = cue.equal;
      tl.to($$('#bdl rect, #bdr rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.35, yoyo: true, repeat: 1 }, eq + 0.3);
      A.typeTerm(tl, $('#eq'), at('sigma-to-tau', eq, eq + 1.8), { per: 0.08 });
      sfx('type', at('sigma-to-tau', eq, eq + 1.8), 0.3);
      A.fadeUp(tl, $('#eqc'), at('equal', eq, eq + 3.7));
      tl.to($$('#eq .gl[data-i="7"]'), { attr: { fill: '#ffbf5e' }, duration: 0.4, yoyo: true, repeat: 3 }, at('equal', eq, eq + 3.7));

      // the σ opens into σ → τ, whose σ opens again: boxes grow outward-in
      const bx = cue.box;
      const rects = $$('#dro rect'), labs = $$('#dro text');
      tl.from(rects, { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.45, stagger: 0.4, ease: 'back.out(1.6)' }, bx);
      tl.from([...labs].reverse(), { opacity: 0, duration: 0.3, stagger: 0.3 }, bx + 0.3);
      sfx('whoosh', bx, 0.35);
      A.fadeIn(tl, $('#droc'), bx + 1.6);
      A.pulse(tl, labs[0], bx + 2, dur - bx - 2.2, { to: 0.4 });

      // the badge cracks red; stamp: no type
      const ck = cue.crack;
      A.draw(tl, $('#crack'), ck - 0.1, { d: 0.35, ease: 'power3.in' });
      A.shake(tl, $('#eq'), ck + 0.25, 4);
      tl.to($$('#eq .gl'), { attr: { fill: '#ff6b6b' }, duration: 0.3 }, ck + 0.25);
      sfx('snip', ck + 0.1, 0.4);
      tl.from($('#stamp'), { scale: 2.2, opacity: 0, svgOrigin: '830 120', duration: 0.35, ease: 'power4.in' }, at('such', ck, ck + 0.6));
      sfx('stamp', at('such', ck, ck + 0.6) + 0.3, 0.6);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
