/* F05 · Two ways to build, one way to compute */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card, gear, term } = D;
  const EX = [
    { id: 'e1', y: 280, src: '(λy. 5)(3)  →β  5', mark: { 12: 'g', 13: 'g' }, arr: [12, 13], lab: 'a constant function' },
    { id: 'e2', y: 345, src: '(λx. x)(λy. y)  →β  λy. y', mark: { 16: 'g', 17: 'g' }, arr: [16, 17], lab: 'a function as the input' },
  ];

  G.SCENES.F05 = {
    title: 'Two ways to build, one way to compute',
    defaults: { duration: 26.72, cues: { app: 7.2, beta: 10.8, examples: 19.8 } },
    svg: () =>
      `<g id="cA">${card(30, 30, 300, 170, 'Abstraction', [], 'b')}<g id="cAs">${t(46, 90, 'from M and x, build', { s: 15, c: 'd' })}</g>` +
        `<g id="tA">${term(180, 160, 'λx. M', { s: 38, a: 'middle', wires: false, hues: 1 })}</g></g>` +
      `<g id="cB">${card(350, 30, 300, 170, 'Application', [], 'a')}${t(366, 90, 'from M and N, build', { s: 15, c: 'd' })}` +
        `<g id="tB">${term(500, 160, 'M N', { s: 38, a: 'middle' })}</g></g>` +
      `<g id="cC">${card(670, 30, 300, 170, 'β-reduction', [], 'g')}<g id="gr">${gear(930, 62, 22, 'g')}</g>` +
        `<g id="tC1">${term(820, 120, '(λx. M)N', { s: 26, a: 'middle', wires: false, hues: 1 })}</g>` +
        `<g id="dn">${t(820, 146, '↓', { a: 'middle', s: 20, c: 'g' })}</g>` +
        `<g id="tC2">${term(820, 180, 'M[x := N]', { s: 26, a: 'middle', wires: false })}</g></g>` +
      EX.map(e => `<g id="${e.id}"><g class="tm">${term(80, e.y, e.src, { s: 22, mark: e.mark })}</g>${t(940, e.y, e.lab, { a: 'end', s: 15, c: 'd' })}</g>`).join('') +
      `<g id="e3"><g class="tm">${term(80, 410, '(λx. sin x − cos x)(3 + 5)', { s: 22 })}</g>` +
        `<g id="e3b">${term(140, 470, '→β  sin(3 + 5) − cos(3 + 5)', { s: 22, mark: { 0: 'g', 1: 'g' } })}</g>` +
        `${t(940, 470, 'ordinary maths still works', { a: 'end', s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.72;
      const tick = (time, deg = 60) => tl.to($('#gr polygon'), { rotation: `+=${deg}`, svgOrigin: '930 62', duration: 0.5, ease: 'back.out(2)' }, time);

      // Abstraction
      A.fadeUp(tl, $('#cA'), 0.2, { y: 16 });
      const ab = at('Abstraction:', 1, 2.72);
      tl.to($('#cA rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, ab);
      A.fadeIn(tl, $('#cAs'), at('from', ab, 3.92) - 0.2, 0.4);
      A.typeTerm(tl, $('#tA'), at('variable,', ab, 5.04) - 0.3, { per: 0.08 });
      sfx('type', at('variable,', ab, 5.04) - 0.3, 0.3);
      tl.to($$('#tA .gl[data-i="0"]'), { scale: 1.4, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('function.', ab, 6.16));

      // Application: the function and its argument slide next to each other
      const ap = cue.app;
      A.fadeUp(tl, $('#cB'), ap, { y: 16 });
      sfx('pop', ap, 0.4);
      const nx = at('next', ap, 9.2);
      tl.from($$('#tB .gl[data-i="0"]'), { x: -50, duration: 0.5, ease: 'back.out(2)' }, nx - 0.3);
      tl.from($$('#tB .gl[data-i="2"]'), { x: 50, duration: 0.5, ease: 'back.out(2)' }, nx - 0.3);

      // β-reduction: the one way to compute
      const be = cue.beta;
      A.fadeUp(tl, $('#cC'), be, { y: 16 });
      sfx('pop', be, 0.4);
      tick(at('compute,', be, 11.76), 120);
      sfx('tick', at('compute,', be, 11.76), 0.4);
      A.typeTerm(tl, $('#tC1'), at('beta-reduction:', be, 12.72), { per: 0.06 });
      tl.to($$('#tC1 .gl[data-i="7"]'), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, at('argument', be, 15.36) - 0.1);
      const bc = at('becomes', be, 15.92);
      A.fadeUp(tl, $('#dn'), bc, { y: -8 });
      tick(bc);
      A.fadeUp(tl, $('#tC2'), at('body,', bc, 16.64) - 0.2, { y: -8 });
      const pl = at('place', bc, 18.28);
      tl.to($$('#tC2 .gl[data-i="7"]'), { attr: { fill: '#ffbf5e' }, scale: 1.35, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, pl - 0.3);
      tl.to($$('#tC2 .gl[data-i="2"]'), { scale: 1.35, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, pl + 0.3);

      // examples stream in; each →β pulses amber as the gear ticks
      const ex = cue.examples;
      const lines = [['#e1', ex, [12, 13]], ['#e2', at('take', ex, 22.24) - 0.3, [16, 17]], ['#e3', at('ordinary', ex, 24.6) - 0.5, null]];
      lines.forEach(([id, time, arr]) => {
        tl.from($(id), { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, time);
        if (arr) {
          A.wires(tl, $(id + ' .tm'), time + 0.3, { d: 0.4 });
          tl.to($$(arr.map(i => `${id} .tm .gl[data-i="${i}"]`).join(', ')), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, time + 0.7);
          tick(time + 0.7);
          sfx('blip', time + 0.7, 0.35);
        }
      });
      const e3 = lines[2][1];
      A.wires(tl, $('#e3 .tm'), e3 + 0.3, { d: 0.4 });
      tl.from($('#e3b'), { x: -20, opacity: 0, duration: 0.5 }, e3 + 0.7);
      tl.to($$('#e3b .gl[data-i="0"], #e3b .gl[data-i="1"]'), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, e3 + 1.1);
      tick(e3 + 1.1);
      sfx('blip', e3 + 1.1, 0.35);
      A.bob(tl, $('#tC2'), 17.5, 2.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
