/* F25 · Propositions as types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, flags } = D;
  const PROOF = 'λx : A. λy : B. x';
  // each derivation line: [y, x where it ends, caption]
  const ROWS = [[80, 172, 'assume x proves A'], [128, 198, 'assume y proves B'], [176, 212, 'x still proves A'],
    [224, 301, 'λy : B. x turns proofs of B into proofs of A'], [272, 390, 'so λx : A. λy : B. x proves A → B → A']];

  G.SCENES.F25 = {
    title: 'Propositions as types',
    defaults: { duration: 35.12, cues: { gold: 2.64, pat: 23.52, term: 27.36, slogan: 32.08 } },
    svg: () =>
      `<g id="fl">${flags(100, 80, [{ flag: 'x : A', n: '(a)', f: 1 }, { flag: 'y : B', n: '(b)', f: 2 }, { line: 'x : A', n: '(1)', f: 3 }, { close: 1 },
        { line: 'λy : B. x : B → A', n: '(2)', f: 4 }, { close: 1 }, { line: PROOF + ' : A → B → A', n: '(3)', f: 5 }], { s: 16, lh: 48 })}</g>` +
      ROWS.map(([y, x0, s], i) => `<line id="k${i}" x1="${x0 + 14}" y1="${y - 5}" x2="518" y2="${y - 5}" stroke="#e8c35a" stroke-width="1.2" opacity=".4"/>` +
        `<g id="c${i}">${t(530, y, s, { s: 15, c: 'l', w: 600 })}</g>`).join('') +
      `<g id="pat">${t(500, 345, 'PAT: propositions as types · proofs as terms', { a: 'middle', s: 22, c: 'l', w: 800 })}</g>` +
      `<g id="big">${term(500, 420, PROOF, { s: 32, a: 'middle', wires: false })}</g>` +
      `<g id="bigc">${t(500, 455, 'the term is the whole proof: the derivation can be rebuilt from it,', { a: 'middle', s: 14, c: 'd' })}` +
        `${t(500, 475, 'and its type is the proposition it proves', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="slo">${t(500, 528, '"find a term of a type, and you\'ve proved a theorem"', { a: 'middle', s: 17, c: 'l', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 35.12, sf = k => $$(`#fl .sf[data-f="${k}"]`);
      // the derivation from before, unchanged
      A.fadeIn(tl, $('#fl'), 0.1, 0.6);
      A.bob(tl, $('#fl'), 0.6, 1.4, 1.5);

      // gold captions, one per line, as each is spoken
      const g = cue.gold;
      const starts = [g, at('Assume', g + 1, 5.2), at('Then', g, 7.92), at('So', g, 10.96), at('And', g + 10, 19.12)];
      const ends = [at('A.', g, 4.4), at('B.', g, 7.04), at('A.', g + 5, 10.08), at('A:', g + 8, 15.68), at('A.', g + 17, 22.56)];
      starts.forEach((s0, i) => {
        tl.to(sf(i + 1)[0].querySelectorAll('.gl'), { attr: { fill: '#e8c35a' }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.02 }, s0);
        A.draw(tl, $(`#k${i}`), s0, { d: 0.4 });
        A.type(tl, $(`#c${i} text`), s0 + 0.2, { d: Math.max(0.8, Math.min(ends[i] - s0, 4)) });
      });
      sfx('shimmer', g, 0.35);
      sfx('shimmer', starts[4], 0.35);
      // the types themselves read as propositions: B → A, then A → B → A
      const ba = at('B', g + 14, 17.36), aba = at('A', g + 17, 20.56);
      tl.to([...sf(4)[0].querySelectorAll('.gl')].filter(e => +e.dataset.i >= 12), { attr: { fill: '#e8c35a' }, scale: 1.15, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 1 }, ba);
      tl.to([...sf(5)[0].querySelectorAll('.gl')].filter(e => +e.dataset.i >= 20), { attr: { fill: '#e8c35a' }, scale: 1.15, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 1, stagger: 0.06 }, aba);

      // PAT
      const pt = cue.pat;
      A.pop(tl, $('#pat'), pt, { from: 0.7 });
      sfx('chime', pt, 0.45);
      tl.to($('#pat text'), { attr: { fill: '#fff3c4' }, duration: 0.3, yoyo: true, repeat: 1 }, at('proofs', pt, 25.52));

      // the lone term: lifted out of line (3), it is the whole proof
      const tm = cue.term, x0 = 500 - D.term.w(PROOF, 32) / 2;
      tl.from($('#big'), { scale: 0.5, x: 112 - x0, y: 272 - 420, svgOrigin: `${x0} 420`, opacity: 0.2, duration: 0.9, ease: 'power2.inOut' }, tm);
      sfx('whoosh', tm, 0.35);
      const dv = at('derivation', tm, 29.68);
      tl.to($$('#fl .gl'), { attr: { fill: '#e8c35a' }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.012 }, dv - 0.3);
      A.fadeUp(tl, $('#bigc'), dv - 0.3);
      A.bob(tl, $('#big'), tm + 1.2, dur - tm - 1.4, 2);

      // the slogan
      const sl = cue.slogan;
      A.type(tl, $('#slo text'), sl, { d: 2.2 });
      A.pulse(tl, $('#pat'), sl, dur - sl, { to: 0.7 });
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
