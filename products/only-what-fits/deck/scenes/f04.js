/* F04 · Too liberal */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, snake, trouble, pill } = D;

  G.SCENES.F04 = {
    title: 'Too liberal',
    defaults: { duration: 18.32, cues: { omega: 8.56, fix: 11.2, card: 16 } },
    svg: () =>
      `<g id="xx">${term(150, 130, 'xx', { s: 46, a: 'middle', wires: false, ink: 'r' })}</g>` +
      `<g id="xxc">${t(150, 175, 'nothing stops it', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="om">${term(450, 115, O.OMEGA, { s: 26, a: 'middle' })}</g>` +
      `<g id="sn">${snake(450, 210, { r: 36 })}</g>` +
      `<g id="snl">${t(450, 210 + 36 + 26, 'reduces to itself, forever', { a: 'middle', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="fp">${term(800, 120, 'LM =β M', { s: 32, a: 'middle', wires: false })}</g>` +
      `<g id="fp1">${t(800, 160, 'for every L, some M', { a: 'middle', s: 15 })}</g>` +
      `<g id="fp2">${t(800, 186, 'even when L means "add one"', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="tc">${trouble(330, 320)}</g>` +
      `<g id="cure">${pill(500 - pill.width('one cure: types', 14) / 2, 482, 'one cure: types', 't', { s: 14 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 18.32;
      // xx, red: nothing stops it
      tl.from($$('#xx .gl'), { scale: 0.3, opacity: 0, transformOrigin: '50% 70%', duration: 0.5, stagger: 0.2, ease: 'back.out(2)' }, 0.3);
      sfx('pop', 0.35, 0.35);
      A.fadeUp(tl, $('#xxc'), 1.0, { y: 6 });
      A.bob(tl, $('#xx'), 1.2, 4.2, 2);
      A.shake(tl, $('#xx'), at('liberal.', 4, 5.52), 4);

      // the Trouble Card docks, empty; each line types on as it is named
      const tx = $$('#tc text'), lines = tx.slice(1);
      const lib = at('it', 6, 6.4);
      tl.from($('#tc'), { y: 50, opacity: 0, duration: 0.6, ease: 'power3.out' }, lib - 0.3);
      sfx('whoosh', lib - 0.3, 0.3);
      const named = [at('eat', lib, 7.36), at('run', 8.6, 9.84), at('fixed', 11.2, 12.96)];
      named.forEach((tt, i) => { A.type(tl, lines[i], tt - 0.1, { cps: 36 }); sfx('type', tt - 0.1, 0.25); });

      // "eat itself": the right x lunges into the left
      const eat = named[0];
      tl.to($$('#xx .gl[data-i="1"]'), { x: -14, duration: 0.16, yoyo: true, repeat: 3, ease: 'power2.inOut' }, eat - 0.1);
      tl.to($$('#xx .gl[data-i="0"]'), { x: -5, duration: 0.16, yoyo: true, repeat: 3, ease: 'power2.inOut' }, eat);
      sfx('chomp', eat, 0.45);

      // Ω reduces to itself: the snake eats its tail, looping continuously
      const om = cue.omega;
      A.typeTerm(tl, $('#om'), om, { per: 0.03 });
      A.wires(tl, $('#om'), om + 0.4, { d: 0.4 });
      A.draw(tl, $('#sn path'), om + 0.4, { d: 0.6 });
      tl.from($$('#sn ellipse, #sn circle'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, om + 0.9);
      A.fadeUp(tl, $('#snl'), at('forever.', om, 10.16), { y: 6 });
      tl.to($('#sn'), { rotation: 720, svgOrigin: '450 210', duration: dur + 1 - (om + 1.1), ease: 'none' }, om + 1.1);
      tl.to($$('#om .gl'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, at('forever.', om, 10.16));

      // every L has a fixed point, even "add one"
      const fx = cue.fix;
      A.pop(tl, $('#fp'), at('gives', fx, 11.64) - 0.1, { from: 0.5 });
      sfx('pop', at('gives', fx, 11.64), 0.35);
      A.fadeUp(tl, $('#fp1'), at('every', fx, 12) + 0.2, { y: 6 });
      A.fadeUp(tl, $('#fp2'), at('even', fx, 14.08), { y: 6 });
      tl.to($$('#fp .gl[data-i="1"], #fp .gl[data-i="6"]'), { attr: { fill: '#ffbf5e' }, duration: 0.35, yoyo: true, repeat: 3 }, at('point,', fx, 13.36));
      A.bob(tl, $('#fp'), 14.6, 3.4, 2);

      // three troubles: the card glows, line by line; then one cure
      const cd = cue.card;
      tl.to($('#tc rect'), { attr: { 'fill-opacity': 0.2 }, duration: 0.4, yoyo: true, repeat: 1 }, cd);
      lines.forEach((l, i) => tl.to(l, { attr: { fill: '#ff6b6b' }, duration: 0.2, yoyo: true, repeat: 1 }, cd + 0.1 + i * 0.25));
      sfx('blip', cd + 0.1, 0.3);
      const cu = at('cure.', cd, 17.6);
      A.pop(tl, $('#cure'), cu - 0.3);
      sfx('shimmer', cu - 0.2, 0.4);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
