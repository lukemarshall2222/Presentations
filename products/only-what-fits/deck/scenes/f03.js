/* F03 · Three ways to build, one way to compute */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, trio, gear } = D;
  const EX = '(λx. x² + 1)(3)  →β  3² + 1  =  10', ES = 24;
  const ex = i => D.term.at(500, EX, i, ES, 'middle');
  // the diamond, laid out exactly as D.diamond(500, 240, 460, 200, …, { terms: true, s: 20 }) does it
  const CX = 500, DY = 240, DW = 460, DH = 200, S = 20;
  const lab = (id, x, y, v, ink) => `<g id="${id}">${term(x, y, v, { s: S, a: 'middle', wires: false, ink })}</g>`;

  G.SCENES.F03 = {
    title: 'Three ways to build, one way to compute',
    defaults: { duration: 22, cues: { beta: 9.44, paths: 14.76, meet: 17.28 } },
    svg: () =>
      `<g id="trio">${trio(40, 28, { k: 0.78, f: [11, 12, 13] })}</g>` +
      `<g id="gear">${gear(530, 66, 34, 'g', 'β')}</g>` +
      `<g id="rule">${term(590, 74, '(λx. M)N →β M[x := N]', { s: 19, wires: false })}</g>` +
      `<g id="ex">${term(500, 175, EX, { s: ES, a: 'middle' })}</g>` +
      // diamond: top, two arrows, two middles; then the dashed green lower half and zv
      lab('dt', CX, DY, O.TWO) +
      D.arrG('al', CX - 30, DY + 12, CX - DW / 2 + 30, DY + DH / 2 - S, 'i') + D.arrG('ar', CX + 30, DY + 12, CX + DW / 2 - 30, DY + DH / 2 - S, 'i') +
      lab('dl', CX - DW / 2, DY + DH / 2 + S * 0.35, '(λy. yv)z') + lab('dr', CX + DW / 2, DY + DH / 2 + S * 0.35, '(λx. zx)v') +
      D.arrG('bl', CX - DW / 2 + 30, DY + DH / 2 + S, CX - 30, DY + DH - S - 2, 'g', { dash: 1 }) +
      D.arrG('br', CX + DW / 2 - 30, DY + DH / 2 + S, CX + 30, DY + DH - S - 2, 'g', { dash: 1 }) +
      lab('db', CX, DY + DH + S * 0.35, 'zv', 'g') +
      `<g id="cr">${t(500, 520, 'outcomes, when they exist, are unique (Church–Rosser)', { a: 'middle', s: 15, c: 'g', w: 600 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22;
      // the β gear turns the whole time (faster when the rule is named)
      tl.from($('#gear'), { scale: 0, opacity: 0, svgOrigin: '530 66', duration: 0.5, ease: 'back.out(2)' }, 0.3);
      tl.to($('#gear polygon'), { rotation: 300, svgOrigin: '530 66', duration: dur, ease: 'none' }, 0.3);
      // three cards, each as it is named
      const nm = [at('variable,', 3, 3.6), at('application,', 4, 4.56), at('abstraction,', 5, 5.84)];
      nm.forEach((tt, i) => { A.pop(tl, $(`#trio .sf[data-f="${11 + i}"]`), tt - 0.1, { from: 0.6 }); sfx('pop', tt, 0.35); });
      const fn = at('function', 6.5, 7.04);
      tl.to($$('#trio .sf[data-f="13"] .gl'), { scale: 1.25, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, fn + 0.3);

      // one rule to run it
      const b = cue.beta;
      A.typeTerm(tl, $('#rule'), b, { per: 0.03 });
      tl.to($('#gear polygon'), { rotation: '+=120', svgOrigin: '530 66', duration: 1.2, ease: 'power2.inOut' }, b);
      sfx('type', b, 0.3);
      // (λx. x² + 1)(3): the left half types, its wire draws
      const left = $$('#ex .gl').filter(g => +g.dataset.i <= 14);
      tl.from(left, { opacity: 0, duration: 0.01, stagger: 0.035 }, b + 0.6);
      A.wires(tl, $('#ex'), b + 1.1, { d: 0.4 });
      // "plug the input into every hole": the 3 flies into x's hole
      const pl = at('plug', b, 11.24);
      tl.to($$('#ex .gl[data-i="13"]'), { attr: { fill: '#ffbf5e' }, duration: 0.2 }, pl - 0.2);
      A.fly(tl, $('#fx'), '3', ex(13), 175, ex(5), 175, pl, { s: ES, lift: 32, d: 0.7 });
      sfx('whoosh', pl, 0.35);
      tl.to($$('#ex .gl[data-i="5"]'), { attr: { fill: '#ffbf5e' }, duration: 0.15, yoyo: true, repeat: 3 }, pl + 0.65);
      tl.to($$('#ex .gl[data-i="13"]'), { attr: { fill: '#c9ced6' }, duration: 0.3 }, pl + 0.8);
      // the body, with 3 in the hole, slides out to the right of →β
      const arrowGl = $$('#ex .gl').filter(g => [17, 18].includes(+g.dataset.i));
      tl.from(arrowGl, { opacity: 0, scale: 0.5, transformOrigin: '50% 60%', duration: 0.3 }, pl + 1.55);
      const body = $$('#ex .gl').filter(g => +g.dataset.i >= 21 && +g.dataset.i <= 26);
      tl.from(body, { x: ex(5) - ex(21), y: -26, opacity: 0, duration: 0.7, ease: 'power2.out' }, pl + 0.9);
      sfx('pop', pl + 1.4, 0.35);
      // = 10
      const ten = $$('#ex .gl').filter(g => +g.dataset.i >= 29);
      tl.from(ten, { opacity: 0, scale: 0.4, transformOrigin: '50% 60%', duration: 0.4, stagger: 0.1, ease: 'back.out(2)' }, at('left.', pl, 13.68));
      sfx('ding', at('left.', pl, 13.68) + 0.2, 0.35);

      // two redexes, two paths
      const p = cue.paths;
      A.typeTerm(tl, $('#dt'), p, { per: 0.03 });
      const gl = i => $$('#dt .gl').filter(g => i(+g.dataset.i));
      tl.to(gl(i => true), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, p + 0.6);
      A.arrow(tl, $('#al'), p + 0.7);
      tl.from($('#dl'), { x: 60, y: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, p + 1.0);
      tl.to(gl(i => i >= 5 && i <= 13), { attr: { fill: '#ffbf5e' }, duration: 0.25, yoyo: true, repeat: 1 }, p + 1.3);
      A.arrow(tl, $('#ar'), p + 1.4);
      tl.from($('#dr'), { x: -60, y: -40, opacity: 0, duration: 0.5, ease: 'power2.out' }, p + 1.7);
      sfx('whoosh', p + 0.7, 0.3);

      // the paths meet again at zv
      const m = cue.meet;
      // dashed lines: grow the end point (drawSVG would eat the dashes)
      ['#bl', '#br'].forEach(id => { const l = $(id + ' line'); tl.from(l, { opacity: 0, duration: 0.1 }, m); tl.from(l, { attr: { x2: +l.getAttribute('x1'), y2: +l.getAttribute('y1') }, duration: 0.6, ease: 'power1.inOut' }, m); });
      tl.from($$('#bl polygon, #br polygon'), { opacity: 0, duration: 0.2 }, m + 0.5);
      const mt = at('meet', m, 18.08);
      tl.from($('#db'), { scale: 0, opacity: 0, svgOrigin: `${CX} ${DY + DH}`, duration: 0.5, ease: 'back.out(2.5)' }, mt - 0.1);
      sfx('chime', mt, 0.45);
      A.fadeUp(tl, $('#cr'), at('answer,', m, 19.52) - 0.2, { y: 6 });
      tl.to($$('#db .gl'), { scale: 1.15, svgOrigin: `${CX} ${DY + DH}`, duration: 0.7, yoyo: true, repeat: 3, ease: 'sine.inOut' }, mt + 0.8);
      A.bob(tl, $('#ex'), 14.5, 6.8, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
