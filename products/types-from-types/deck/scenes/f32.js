/* F32 · System Fω */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, card, grid } = D;
  // grid cells get step hooks so each one can be animated on its own
  const CELL = { tt: 10, ty: 11, yy: 12, yt: 13 };

  G.SCENES.F32 = {
    title: 'System Fω',
    defaults: { duration: 28, cues: { grid: 19.68 } },
    svg: () =>
      `<g id="card">${card(60, 60, 420, 170, '1972 · Jean-Yves Girard', ['System Fω, in his PhD thesis:', 'types depending on types,', 'added to polymorphism'], 'f', { sans: 1, bs: 16, lh: 26 })}</g>` +
      `<g id="l1">${t(60, 270, 'its functions on numbers: exactly those', { s: 15, c: 'd' })}</g>` +
      `<g id="l2">${t(60, 294, 'higher-order arithmetic proves total', { s: 15, c: 'd' })}</g>` +
      // the combination, before the grid: types on types + terms on types = System Fω
      `<g id="mix">` +
        `<g id="ma">${box(560, 110, 170, 66, 'f', { fo: 0.12 })}${t(645, 139, 'types on types', { a: 'middle', s: 16, c: 'f', w: 700 })}${t(645, 162, 'λω', { a: 'middle', s: 14, c: 'd' })}</g>` +
        `<g id="mp">${t(744, 152, '+', { a: 'middle', s: 26, c: 'd', w: 700 })}</g>` +
        `<g id="mb">${box(758, 110, 170, 66, 'v', { fo: 0.12 })}${t(843, 139, 'terms on types', { a: 'middle', s: 16, c: 'v', w: 700 })}${t(843, 162, 'polymorphism', { a: 'middle', s: 14, c: 'd' })}</g>` +
        D.arrG('marr', 744, 186, 744, 224, 'd') +
        `<g id="mr">${box(649, 228, 190, 46, 'f', { fo: 0.18 })}${t(744, 258, 'System Fω', { a: 'middle', s: 20, c: 'f', w: 800 })}</g>` +
      `</g>` +
      // the grid: a dark stand-in for terms-on-types sits under the lit cell until polymorphism is added
      `<g id="gw"><g id="tyd">${box(788, 100, 160, 70, 'k', { fo: 0.03 })}</g>` +
        `<g id="grid">${grid(540, 100, { lit: ['tt', 'yy', 'ty'], faint: ['yt'], cw: 160, ch: 70, tags: { ty: 'polymorphism', yy: 'λω' }, f: CELL })}</g></g>` +
      `<g id="cap">${t(744, 300, 'Fω: three cells lit', { a: 'middle', s: 16, c: 'f', w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 28;
      const cell = k => $(`#grid .sf[data-f="${CELL[k]}"]`);
      const crd = [...$('#card').children]; // rect, title, three body lines

      // "Types depending on types": the left half of the combination; the card frame
      tl.from($('#ma'), { opacity: 0, y: -16, duration: 0.5, ease: 'back.out(1.8)' }, 0.15);
      sfx('pop', 0.15, 0.35);
      tl.from(crd[0], { opacity: 0, scaleY: 0.4, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, 0.3);
      // Girard, his thesis, 1972
      const gi = at('Jean-Yves', 0, 2.56);
      A.fadeUp(tl, crd[1], gi - 0.15, { y: 8 });
      sfx('tick', gi, 0.3);
      A.fadeUp(tl, crd[2], at('thesis', gi, 3.6) - 0.15, { y: 8 });
      A.fadeUp(tl, crd[3], at('seventy-two,', gi, 4.64) - 0.1, { y: 8 });

      // "combined with polymorphism": the right half and the plus
      const co = at('combined', gi, 5.84), po = at('polymorphism,', co, 6.48);
      A.fadeUp(tl, crd[4], co - 0.1, { y: 8 });
      A.pop(tl, $('#mp'), co + 0.1, { d: 0.35 });
      tl.from($('#mb'), { opacity: 0, y: -16, duration: 0.5, ease: 'back.out(1.8)' }, po - 0.1);
      sfx('pop', po - 0.1, 0.35);
      // "where terms take types as inputs": its caption lights
      const tk = at('terms', po, 8.04);
      tl.to($$('#mb text')[1], { attr: { fill: '#b39dff' }, duration: 0.3, yoyo: true, repeat: 1 }, tk);
      tl.to($('#mb rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, tk);

      // "He called the result System F omega"
      const he = at('He', tk, 10.32), sy = at('System', he, 11.44);
      A.arrow(tl, $('#marr'), he + 0.2, 0.5);
      tl.from($('#mr'), { opacity: 0, scale: 0.7, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, sy - 0.2);
      sfx('chime', sy - 0.1, 0.4);
      tl.to(crd[2], { attr: { fill: '#3fd1c0' }, duration: 0.3, yoyo: true, repeat: 1 }, sy);

      // its functions on numbers, and higher-order arithmetic
      A.fadeUp(tl, $('#l1'), at('functions', sy, 13.76) - 0.2, { y: 8 });
      const ho = at('higher-order', sy, 16.8);
      A.fadeUp(tl, $('#l2'), ho - 0.2, { y: 8 });
      sfx('tick', ho, 0.3);
      tl.to($('#l2 text'), { attr: { fill: '#5fd99a' }, duration: 0.3, yoyo: true, repeat: 1 }, at('total.', ho, 18.76) - 0.1);

      // the grid: the combination clears, and the grid takes its place
      const c = cue.grid;
      tl.to($('#mix'), { opacity: 0, y: -10, duration: 0.35, ease: 'power1.in' }, c - 0.4);
      tl.from($('#gw'), { opacity: 0, y: 12, duration: 0.55, ease: 'power2.out' }, c - 0.05);
      sfx('whoosh', c - 0.1, 0.3);
      // "lambda omega is mostly a stepping stone": types-on-types glows alone
      const lo = at('lambda', c, 20.64);
      tl.to(cell('yy').querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, lo);
      sfx('tick', lo, 0.3);
      // "Put it together with polymorphism": terms-on-types lights
      const pp = at('polymorphism,', at('Put', c, 23.6), 24.4);
      tl.to($('#tyd'), { opacity: 0, duration: 0.3 }, pp - 0.1);
      tl.fromTo(cell('ty'), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, pp - 0.1);
      tl.to(cell('ty').querySelector('rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 1 }, pp + 0.35); // hidden (fromTo renders at 0) until polymorphism
      sfx('shimmer', pp, 0.4);
      // "three of the four cells light up"
      const th = at('three', pp, 25.84);
      A.fadeUp(tl, $('#cap'), th - 0.1, { y: 8 });
      ['tt', 'ty', 'yy'].forEach((k, i) => tl.to(cell(k).querySelector('rect'), { attr: { 'fill-opacity': 0.42 }, duration: 0.25, yoyo: true, repeat: 1 }, th + i * 0.22));
      sfx('ding', th + 0.1, 0.3);
      A.pulse(tl, cell('yt'), at('light', th, 27.2) - 0.8, 1.6, { to: 0.45 });

      // idle motion
      A.pulse(tl, $('#ma rect'), 1, 4.4, { to: 0.5 });
      A.bob(tl, $('#card'), 6.6, 11.6, 2);
      A.pulse(tl, $('#mr rect'), sy + 0.6, Math.max(1.6, c - sy - 1.2), { to: 0.5 });
      A.pulse(tl, cell('yy'), lo + 0.7, Math.max(1.6, pp - lo - 0.9), { to: 0.6 });
      A.bob(tl, $('#gw'), c + 0.7, dur - c - 1, 2);
    },
  };
})(window);
