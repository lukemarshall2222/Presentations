/* F24 · Term finding */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, flags, box, check } = D;
  const S = 17, CW = S * 0.6;
  // a goal still owed: "? : type" at a line's slot, with the ? amber and the rest free to slide
  const goal = (id, x, y, ty, n) => `<g id="${id}"><g class="q">${term(x, y, '?', { s: S, wires: false, mark: { 0: 'a' } })}</g>` +
    `<g class="rest">${term(x + CW, y, ' : ' + ty, { s: S, wires: false })}</g>${t(236, y, n, { s: 13, c: 'd', a: 'end', m: 1 })}</g>`;
  const scheme = (x, c1, c2, title, tc, top, mid1, mid2, bot) =>
    `<g id="${top}0">${box(x, 360, 400, 170, 'k', { fo: 0.04 })}${t(x + 200, 386, title, { a: 'middle', s: 15, c: tc, w: 700 })}</g>` +
    `<g id="${top}a">${t(x + 120, 510, mid1[0], { a: 'middle', s: 15, m: 1, c: mid1[2] })}${D.arrG(top + 'A', x + 120, 492, x + 120, 420, c1)}${t(x + 120, 412, mid1[1], { a: 'middle', s: 14, c: 'd' })}</g>` +
    `<g id="${top}b">${D.arrG(top + 'B', x + 270, 420, x + 270, 492, c2)}${t(x + 270, 412, mid2, { a: 'middle', s: 14, c: c2 })}${t(x + 270, 510, bot, { a: 'middle', s: 15, c: c2, m: 1 })}</g>`;

  G.SCENES.F24 = {
    title: 'Term finding',
    defaults: { duration: 34.24, cues: { x: 4.4, y: 12.88, found: 18.08, build: 20, compare: 27.92 } },
    svg: () =>
      `<g id="top">${term(500, 52, '⊢ ? : A → B → A', { s: 28, a: 'middle', wires: false, mark: { 2: 'a' } })}</g>` +
      `<g id="topc">${t(500, 84, 'find a term of this type, in the empty context', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="topk">${check(664, 54, 'g', 28)}</g>` +
      `<g id="fl">${flags(250, 140, [{ flag: 'x : A', n: '(a)', f: 1 }, { flag: 'y : B', n: '(b)', f: 2 }, { line: 'x : A', n: '(1)', why: 'x is right there: (var) on (a)', f: 3 }, { close: 1 },
        { line: 'λy : B. x : B → A', n: '(2)', why: '(abst) on (1)', whyc: 'b', f: 4 }, { close: 1 }, { line: 'λx : A. λy : B. x : A → B → A', n: '(3)', why: '(abst) on (2)', whyc: 'b', f: 5, c: 'g' }], { s: S, lh: 44 })}</g>` +
      goal('p3', 262, 316, 'A → B → A', '(3)') + goal('p2', 288, 272, 'B → A', '(2)') + goal('p1', 314, 228, 'A', '(1)') +
      '<g id="fx"></g>' +
      scheme(60, 'a', 't', 'checking: start from a term', 'a', 'L', ['term', 'simpler terms', 'i'], 'types', 'its type') +
      scheme(540, 't', 'g', 'finding: start from a type', 't', 'R', ['type', 'simpler types', 't'], 'terms', 'a term of it'),

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 34.24, sfa = k => $$(`#fl .sf[data-f="${k}"]`), one = k => $(`#fl .sf[data-f="${k}"]`);
      // the question: a type, and a ? where the term should be; the search starts at the bottom line
      A.typeTerm(tl, $('#top'), 0.1, { per: 0.05 });
      sfx('type', 0.1, 0.3);
      A.fadeUp(tl, $('#topc'), at('Is', 0, 2.72));
      A.fadeUp(tl, $('#p3'), at('it?', 0, 3.6) - 0.2);
      tl.to($$('#top .gl[data-i="2"]'), { scale: 1.4, svgOrigin: `${D.term.at(500, '⊢ ? : A → B → A', 2, 28, 'middle')} 42`, duration: 0.3, yoyo: true, repeat: 1 }, 3.2);

      // a rising goal: slides up from the line below it
      const rise = (id, at0) => { tl.from($(id), { y: 44, opacity: 0, duration: 0.55, ease: 'power2.out' }, at0); sfx('whoosh', at0, 0.25); };
      // the arrow of a goal type glows
      const glowArrow = (sel, i, tm) => tl.to($$(`${sel} .gl[data-i="${i}"]`), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 3 }, tm);

      // x: an arrow type, so (abst): flag x : A goes up, and the goal B → A rises
      const cx = cue.x, ar = at('arrow', cx, 4.8);
      glowArrow('#top', 6, ar);
      glowArrow('#p3 .rest', 5, ar);
      A.fadeUp(tl, sfa(1), at('x', cx, 8.56) - 0.2, { y: 20 });
      sfx('flip', at('x', cx, 8.56) - 0.2, 0.35);
      rise('#p2', at('something', cx, 10.4));

      // y: another arrow, flag y : B, goal A
      const cy = cue.y;
      glowArrow('#p2 .rest', 5, at('arrow:', cy, 13.28));
      A.fadeUp(tl, sfa(2), at('y', cy, 14.8) - 0.2, { y: 20 });
      sfx('flip', at('y', cy, 14.8) - 0.2, 0.35);
      rise('#p1', at('need', cy, 16.88));
      [['#p3', 4], ['#p2', 13.4], ['#p1', 17.6]].forEach(([id, s0]) => {
        tl.to($$(`${id} .q .gl`), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, s0 + 0.6);
      });

      // found: x is right there; it flies down into the ? slot
      const fd = cue.found, xw = at('x', fd, 18.4);
      tl.to(one(1).querySelector('rect'), { attr: { stroke: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1 }, xw - 0.1);
      A.fly(tl, $('#fx'), 'x', 267, 146, 319, 234, xw, { s: 17, c: '#ebe7e0', lift: 30, d: 0.6 });
      tl.to($('#p1'), { opacity: 0, duration: 0.3 }, xw + 0.5);
      tl.from(one(3), { opacity: 0, duration: 0.3 }, xw + 0.5);
      sfx('ding', xw + 0.55, 0.45);

      // build back down: each owed goal's ? gives way, its type slides right, the term appears
      const build = (id, f, shift, tm) => {
        tl.to($$(`${id} .q`), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.25 }, tm);
        tl.to($$(`${id} .rest`), { x: shift, duration: 0.5, ease: 'power2.inOut' }, tm + 0.1);
        tl.to($(id), { opacity: 0, duration: 0.25 }, tm + 0.6);
        tl.from(sfa(f), { opacity: 0, duration: 0.3 }, tm + 0.55);
        const gl = [...one(f).querySelectorAll('.gl')].filter(g => +g.dataset.i < shift / CW + 1);
        tl.from(gl, { y: -12, duration: 0.35, stagger: 0.03, ease: 'back.out(2)' }, tm + 0.55);
        sfx('snip', tm + 0.55, 0.35);
      };
      const bd = cue.build;
      build('#p2', 4, 8 * CW, at('lambda', bd, 21.76) - 0.1);
      build('#p3', 5, 16 * CW, at('lambda', bd + 3, 24.32) - 0.1);
      const done = at('x.', bd + 4, 26.48);
      tl.to($$('#top .gl[data-i="2"]'), { attr: { fill: '#5fd99a' }, duration: 0.3 }, done - 0.3);
      tl.from($('#topk'), { scale: 0, opacity: 0, svgOrigin: '664 46', duration: 0.45, ease: 'back.out(3)' }, done);
      sfx('chime', done, 0.45);
      A.bob(tl, $('#top'), 5, 12, 2);

      // two construction schemes
      const cp = cue.compare;
      A.fadeUp(tl, $('#L0'), cp);
      A.fadeIn(tl, $$('#La text'), at('term', cp, 29.12) - 0.3);
      A.arrow(tl, $('#LA'), at('term', cp, 29.12) - 0.2);
      A.fadeIn(tl, $$('#Lb text'), at('types;', cp, 30.32) - 0.3);
      A.arrow(tl, $('#LB'), at('types;', cp, 30.32) - 0.2);
      const fi = at('finding', cp, 31.44);
      A.fadeUp(tl, $('#R0'), fi);
      A.fadeIn(tl, $$('#Ra text'), at('type', fi, 32.48) - 0.3);
      A.arrow(tl, $('#RA'), at('type', fi, 32.48) - 0.2);
      A.fadeIn(tl, $$('#Rb text'), at('terms.', fi, 33.92) - 0.5);
      A.arrow(tl, $('#RB'), at('terms.', fi, 33.92) - 0.4);
      sfx('whoosh', cp, 0.3);
      sfx('whoosh', fi, 0.3);
      A.pulse(tl, $('#topk'), done + 0.6, dur - done - 0.6, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 1.1);
    },
  };
})(window);
