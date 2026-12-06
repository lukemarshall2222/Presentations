/* F07 · One argument at a time */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term } = D;
  const OLD = 'λ(x, y). x² + y', NEW = 'λx. (λy. x² + y)', S = 34;
  // where each glyph of the curried term comes from in the pair-taking one
  const FROM = { 0: 0, 1: 2, 2: 7, 4: 1, 5: 0, 6: 5, 7: 7, 9: 9, 10: 10, 12: 12, 14: 14, 15: 6 };
  const ax = (src, i) => term.at(500, src, i, S, 'middle');

  G.SCENES.F07 = {
    title: 'One argument at a time',
    defaults: { duration: 27.2, cues: { curry: 4.16, both: 11.12, one: 17.28 } },
    svg: () =>
      `<g id="old">${term(500, 70, OLD, { s: S, a: 'middle', wires: false })}</g>` +
      `<g id="oldc">${t(500, 105, 'takes a pair', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="new">${term(500, 185, NEW, { s: S, a: 'middle' })}</g>` +
      `<g id="newc">${t(500, 220, 'a function that returns a function', { a: 'middle', s: 15, c: 'b' })}</g>` +
      `<g id="bL">${box(30, 250, 450, 270, 'k', { fo: 0.04 })}${t(50, 280, 'give it 3, then 5', { s: 15, c: 'd', w: 700 })}</g>` +
      `<g id="L1">${term(50, 330, '(λx. λy. x² + y)(3)(5)', { s: 21 })}</g>` +
      `<g id="L2">${term(50, 400, '→β (λy. 3² + y)(5)', { s: 21 })}</g>` +
      `<g id="L3">${term(50, 470, '→β 3² + 5', { s: 21, mark: { 3: 'g', 4: 'g', 6: 'g', 8: 'g' } })}</g>` +
      `<g id="bR">${box(520, 250, 450, 270, 'b', { fo: 0.04 })}${t(540, 280, 'give it only 3, and stop', { s: 15, c: 'd', w: 700 })}</g>` +
      `<g id="R1">${term(540, 330, '(λx. λy. x² + y)(3)', { s: 21 })}</g>` +
      `<g id="R2">${term(540, 400, '→β λy. 3² + y', { s: 21 })}</g>` +
      `<g id="Rc">${t(540, 455, 'still a function, waiting for y', { s: 15, c: 'b' })}</g>` +
      `<g id="Cu">${t(540, 500, 'Curry; already in Schönfinkel (1924)', { s: 13, c: 'd', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.2;
      const gl = (root, i) => $$(`${root} .gl[data-i="${i}"]`);
      const flash = (els, time, c = '#ffbf5e') => tl.to(els, { attr: { fill: c }, scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, time);

      // a function that takes a pair
      A.typeTerm(tl, $('#old'), 0.2, { per: 0.06 });
      sfx('type', 0.2, 0.3);
      const pr = at('pair?', 2, 3.12);
      A.fadeUp(tl, $('#oldc'), pr - 0.3, { y: 6 });
      flash($$('#old .gl').filter(g => +g.dataset.i >= 1 && +g.dataset.i <= 6), pr);

      // the pair splits into two λs: each glyph flies down from where it was
      const c = cue.curry;
      $$('#new .gl').forEach(g => {
        const i = +g.dataset.i, o = FROM[i];
        tl.from(g, { x: ax(OLD, o) - ax(NEW, i), y: 70 - 185, opacity: 0, duration: 0.9, ease: 'power3.inOut' }, c + 0.3 + (i === 5 || i === 4 ? 0.25 : 0));
      });
      sfx('whoosh', c + 0.3, 0.4);
      A.wires(tl, $('#new'), c + 1.4, { d: 0.6 });
      const tk = at('takes', c + 1, 7.52);
      flash([...gl('#new', 0), ...gl('#new', 1)], tk, '#6aa9ff');
      const rt = at('returns', tk, 8.64);
      A.fadeUp(tl, $('#newc'), rt, { y: 6 });
      flash([...gl('#new', 5), ...gl('#new', 6)], at('y.', rt, 10.16) - 0.3, '#6aa9ff');

      // feed 3, then 5: two β steps
      const b = cue.both;
      A.fadeUp(tl, $('#bL'), b, { y: 12 });
      A.typeTerm(tl, $('#L1'), b + 0.2, { per: 0.03 });
      A.wires(tl, $('#L1'), b + 0.9, { d: 0.4 });
      flash(gl('#L1', 17), at('three,', b, 11.44) + 0.2);
      flash(gl('#L1', 20), at('five,', b, 12.48));
      const r1 = at('two', b + 1.5, 13.44);
      A.fadeUp(tl, $('#L2'), r1, { y: -10 });
      A.wires(tl, $('#L2'), r1 + 0.4, { d: 0.4 });
      sfx('blip', r1, 0.35);
      const r2 = at('you', r1, 14.72);
      A.fadeUp(tl, $('#L3'), r2, { y: -10 });
      sfx('ding', r2 + 0.3, 0.35);
      flash($$('#L3 .gl[data-i="3"], #L3 .gl[data-i="4"], #L3 .gl[data-i="6"], #L3 .gl[data-i="8"]'), at('five.', r2, 16.24), '#8ff0bd');

      // feed only 3, and stop: still a function
      const o = cue.one;
      A.fadeUp(tl, $('#bR'), o, { y: 12 });
      A.typeTerm(tl, $('#R1'), o + 0.2, { per: 0.03 });
      A.wires(tl, $('#R1'), o + 0.8, { d: 0.4 });
      flash(gl('#R1', 17), at('three,', o, 17.84));
      const g2 = at('get', o + 1, 18.8);
      A.fadeUp(tl, $('#R2'), g2 - 0.2, { y: -10 });
      A.wires(tl, $('#R2'), g2 + 0.2, { d: 0.4 });
      sfx('blip', g2 - 0.2, 0.35);
      const wt = at('waiting', g2, 19.84);
      A.fadeUp(tl, $('#Rc'), wt - 0.2, { y: 6 });
      // the λy keeps waiting: its binder breathes
      tl.to($$('#R2 .gl[data-i="3"], #R2 .gl[data-i="4"]'), { scale: 1.25, transformOrigin: '50% 60%', duration: 0.6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, wt + 0.4);
      A.fadeUp(tl, $('#Cu'), at('currying,', wt, 22.48) - 0.2, { y: 6 });
      tl.to($('#Cu text'), { attr: { fill: '#ebe7e0' }, duration: 0.4, yoyo: true, repeat: 1 }, at('Schönfinkel', wt, 25.2));
      A.pulse(tl, $$('#R2 .wire'), wt + 4.4, dur - wt - 4.6, { to: 0.35 });
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
