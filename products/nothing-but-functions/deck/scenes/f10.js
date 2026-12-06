/* F10 · The grammar */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card, stamp, term } = D;
  const GR = 'Λ = V | (ΛΛ) | (λV. Λ)', GS = 40, gx = i => term.at(500, GR, i, GS, 'middle');
  const EXV = [['x', 60], ['y', 110], ['z', 160]];
  const EXA = [['(xx)', 380, 26], ['(x(xz))', 440, 26], ['((λx. x)(λx. x))', 500, 22]];
  const EXL = [['(λx. (xz))', 380, 26], ['(λy. (λz. x))', 440, 26], ['(λx. (λx. (xx)))', 500, 22]];

  G.SCENES.F10 = {
    title: 'The grammar',
    defaults: { duration: 23.12, cues: { cards: 4.64, stamp: 12.48, grammar: 14.48, examples: 17.2 } },
    svg: () =>
      `<g id="c1">${card(30, 30, 300, 120, '1 · Variable', [], 'd')}${t(46, 90, 'if u is a variable,', { s: 15, c: 'd' })}<g id="r1">${t(46, 118, 'u is a term', { s: 18, c: 'i', w: 600 })}</g></g>` +
      `<g id="c2">${card(350, 30, 300, 120, '2 · Application', [], 'a')}${t(366, 90, 'if M and N are terms,', { s: 15, c: 'd' })}<g id="r2">${t(366, 118, '(MN) is a term', { s: 18, c: 'i', w: 600, m: 1 })}</g></g>` +
      `<g id="c3">${card(670, 30, 300, 120, '3 · Abstraction', [], 'b')}${t(686, 90, 'if u is a variable and M a term,', { s: 15, c: 'd' })}<g id="r3">${t(686, 118, '(λu. M) is a term', { s: 18, c: 'i', w: 600, m: 1 })}</g></g>` +
      `<g id="stp">${stamp(500, 190, 'AND NOTHING ELSE', 'a', { s: 16, r: -4 })}</g>` +
      `<g id="gram">${term(500, 268, GR, { s: GS, a: 'middle', wires: false, w: 700 })}</g>` +
      `<g id="exV"><g class="hd">${t(60, 330, 'variable', { s: 15, c: 'd', w: 700 })}</g>${EXV.map(([s, x]) => `<g class="ex">${term(x, 380, s, { s: 26 })}</g>`).join('')}</g>` +
      `<g id="exA"><g class="hd">${t(300, 330, 'application last', { s: 15, c: 'a', w: 700 })}</g>${EXA.map(([s, y, z]) => `<g class="ex">${term(300, y, s, { s: z })}</g>`).join('')}</g>` +
      `<g id="exL"><g class="hd">${t(650, 330, 'abstraction last', { s: 15, c: 'b', w: 700 })}</g>${EXL.map(([s, y, z]) => `<g class="ex">${term(650, y, s, { s: z })}</g>`).join('')}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.12;
      // card 1: a variable is a term
      A.fadeUp(tl, $('#c1'), 0.3, { y: 16 });
      sfx('flip', 0.3, 0.35);
      A.type(tl, $('#r1 text'), at('variable', 1.5, 2.48), { cps: 20 });

      // cards 2 and 3: application, then abstraction
      const c = cue.cards;
      A.fadeUp(tl, $('#c2'), c, { y: 16 });
      sfx('flip', c, 0.35);
      A.type(tl, $('#r2 text'), at('side', c, 5.4), { cps: 20 });
      const lm = at('lambda,', c, 7.92) - 0.2;
      A.fadeUp(tl, $('#c3'), lm, { y: 16 });
      sfx('flip', lm, 0.35);
      A.type(tl, $('#r3 text'), at('term,', lm, 10.4) - 0.2, { cps: 22 });

      // and nothing else
      const s = cue.stamp;
      tl.from($('#stp'), { scale: 2.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'power4.in' }, s);
      sfx('stamp', s + 0.3, 0.6);
      tl.to($$('#c1, #c2, #c3'), { y: 3, duration: 0.06, yoyo: true, repeat: 1 }, s + 0.35);

      // the three rules fly down into one line
      const g = cue.grammar;
      A.fly(tl, $('#fx'), 'u', 51, 118, gx(4), 262, g, { s: 18, c: '#8b919c', lift: 40, d: 0.8 });
      A.fly(tl, $('#fx'), '(MN)', 388, 118, gx(9.5), 262, g + 0.2, { s: 18, c: '#ffbf5e', lift: 40, d: 0.8 });
      A.fly(tl, $('#fx'), '(λu. M)', 724, 118, gx(18), 262, g + 0.4, { s: 18, c: '#6aa9ff', lift: 40, d: 0.8 });
      sfx('whoosh', g, 0.4);
      tl.from($$('#gram .gl'), { opacity: 0, scale: 0.4, transformOrigin: '50% 60%', duration: 0.35, stagger: 0.03, ease: 'back.out(2)' }, g + 0.9);
      sfx('chime', at('line.', g, 16.24) - 0.2, 0.35);
      tl.to($$('#gram .gl'), { attr: { fill: '#ffbf5e' }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.03 }, at('one', g, 16) - 0.1);

      // examples, grouped by their last construction step
      const e = cue.examples;
      tl.from($$('#exV .hd, #exV .ex'), { opacity: 0, y: 10, duration: 0.4, stagger: 0.12 }, e);
      $$('#exV .ex').forEach((x, i) => A.wires(tl, x, e + 0.3 + i * 0.1));
      [['#exA', at('built', e, 18) - 0.2], ['#exL', at('one', e, 18.48) + 0.1]].forEach(([id, time]) => {
        tl.from($$(`${id} .hd, ${id} .ex`), { opacity: 0, y: 10, duration: 0.4, stagger: 0.18 }, time);
        $$(`${id} .ex`).forEach((x, i) => A.wires(tl, x, time + 0.4 + i * 0.18, { d: 0.4 }));
        sfx('pop', time, 0.35);
      });
      // "the last step tells you what kind": the outermost piece of each example lights up
      const ls = at('last', e, 20.4);
      const outerA = $$('#exA .ex').map(x => { const gs = x.querySelectorAll('.gl'); return [gs[0], gs[gs.length - 1]]; }).flat();
      const outerL = $$('#exL .ex').map(x => x.querySelector('.gl[data-i="1"]'));
      tl.to([...$$('#exA .hd text'), ...outerA], { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, ls);
      tl.to(outerA, { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, ls);
      tl.to([...$$('#exL .hd text'), ...outerL], { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, ls + 0.6);
      tl.to($$('#exV .gl'), { scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, ls + 1.2);
      A.bob(tl, $('#stp'), s + 1, dur - s - 1.2, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
