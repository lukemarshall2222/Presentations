/* F10 · Who writes the types? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, line, badge } = D;

  G.SCENES.F10 = {
    title: 'Who writes the types?',
    defaults: { duration: 12.56, cues: { curry: 7.36 } },
    svg: () =>
      `<g id="div">${line(500, 40, 500, 520, 'k')}</g>` +
      `<g id="ch">${t(250, 90, 'Church-style', { a: 'middle', s: 24, c: 'b', w: 800 })}</g>` +
      `<g id="che">${t(250, 120, 'explicit', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="ct">${term(250, 250, 'λx : σ. M', { s: 44, a: 'middle', wires: false })}</g>` +
      `<g id="cc">${t(250, 320, 'every binder carries its type', { a: 'middle', s: 16 })}</g>` +
      `<g id="cu">${t(750, 90, 'Curry-style', { a: 'middle', s: 24, c: '#5fd3e0', w: 800 })}</g>` +
      `<g id="cue">${t(750, 120, 'implicit', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="kt">${term(750, 250, 'λx. M', { s: 44, a: 'middle', wires: false })}</g>` +
      `<g id="q">${badge(750, 300, '  ?  ', { s: 18, dash: 1 })}</g>` +
      `<g id="kc">${t(750, 350, 'no types written: find some that fit', { a: 'middle', s: 16 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 12.56;
      // the divider, then Church's side
      A.draw(tl, $('#div line'), 0.2, { d: 0.8 });
      const ch = at("church's", 1.5, 2.24);
      A.fadeUp(tl, $('#ch'), ch - 0.1, { y: 8 });
      A.fadeIn(tl, $('#che'), ch + 0.3);
      sfx('pop', ch, 0.3);
      const bd = at('bound', ch, 3.76);
      A.typeTerm(tl, $('#ct'), bd - 0.2, { per: 0.07 });
      sfx('type', bd - 0.2, 0.3);
      // the type sits right on the binder: ": σ" glows
      const ty = at('type', bd, 5.04);
      const ann = $$('#ct .gl').filter(g => [3, 5].includes(+g.dataset.i));
      tl.to(ann, { scale: 1.35, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, ty);
      A.fadeUp(tl, $('#cc'), at('introduced.', ty, 6.16) - 0.4, { y: 6 });
      tl.to($$('#ct .gl[data-i="5"]'), { opacity: 0.55, duration: 0.8, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 6.8);

      // Curry's side slides in
      const cu = cue.curry;
      tl.from($$('#cu, #cue'), { x: 120, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1 }, cu);
      sfx('whoosh', cu, 0.35);
      const nw = at('write', cu, 8.84);
      A.typeTerm(tl, $('#kt'), nw, { per: 0.08 });
      // the empty, dashed slot where a type would go
      const wo = at('work', nw, 10.52);
      A.pop(tl, $('#q'), wo - 0.2, { from: 0.3 });
      sfx('blip', wo - 0.1, 0.4);
      A.fadeUp(tl, $('#kc'), at('some', wo, 11.2) - 0.2, { y: 6 });
      tl.to($('#q rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, wo + 0.4);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
