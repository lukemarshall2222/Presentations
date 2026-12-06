/* F33 · The cost: inference */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, card, box, badge } = D;

  G.SCENES.F33 = {
    title: 'The cost: inference',
    defaults: { duration: 20.88, cues: { full: 5.68, ml: 10.8 } },
    svg: () =>
      `<g id="L">${card(60, 50, 400, 210, 'simple types', [], 'b', { sans: 1 })}</g>` +
      `<g id="Lt">${term(170, 150, 'λx. x', { s: 26, a: 'middle', wires: false })}</g>` +
      D.arrG('La', 225, 143, 290, 143, 'd') + `<g id="Li">${t(258, 130, 'infer', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="Lb">${badge(360, 143, 'α → α', { s: 20 })}</g>` +
      `<g id="Lc">${t(260, 220, 'a compiler can find the types ✓', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="R">${card(540, 50, 400, 210, 'full λ2', [], 'f', { sans: 1 })}</g>` +
      `<g id="Rt">${term(650, 150, 'λx. x', { s: 26, a: 'middle', wires: false })}</g>` +
      D.arrG('Ra', 705, 143, 770, 143, 'd') + `<g id="Ri">${t(738, 130, 'infer', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="Rq">${t(840, 155, '?', { a: 'middle', s: 34, c: 'r', w: 800 })}</g>` +
      `<g id="Rc">${t(740, 220, 'undecidable (Wells, 1994)', { a: 'middle', s: 15, c: 'r' })}</g>` +
      `<g id="B">${box(150, 320, 700, 140, 'a', { fo: 0.06 })}</g>` +
      `<g id="B1">${t(500, 365, 'real languages stop just short', { a: 'middle', s: 18, w: 700 })}</g>` +
      `<g id="B2">${t(500, 398, 'a weaker polymorphism keeps inference automatic', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="B3">${t(500, 430, 'Milner (1978) · Damas & Milner (1982) · ML, Haskell', { a: 'middle', s: 14, c: 'a' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.88;
      // simple types: the compiler infers α → α
      A.fadeUp(tl, $('#L'), 0.15, { y: 12 });
      sfx('flip', 0.15, 0.3);
      A.typeTerm(tl, $('#Lt'), at('simple', 0, 2) - 0.2, { per: 0.06 });
      const cp = at('compiler', 0, 3.12);
      A.arrow(tl, $('#La'), cp, 0.4);
      A.fadeIn(tl, $('#Li'), cp, 0.3);
      const wo = at('work', cp, 3.84);
      A.pop(tl, $('#Lb'), wo, { d: 0.45 });
      sfx('pop', wo, 0.4);
      A.fadeUp(tl, $('#Lc'), at('you.', wo, 4.96) - 0.3, { y: 8 });
      sfx('ding', at('you.', wo, 4.96), 0.3);

      // full λ2: the same question, and a red ? that never resolves
      const c1 = cue.full;
      tl.from($('#R'), { x: 60, opacity: 0, duration: 0.5, ease: 'power3.out' }, c1 - 0.1);
      sfx('whoosh', c1 - 0.1, 0.3);
      A.typeTerm(tl, $('#Rt'), c1 + 0.3, { per: 0.06 });
      const ct = at("can't:", c1, 7.36);
      A.arrow(tl, $('#Ra'), ct - 0.3, 0.4);
      A.fadeIn(tl, $('#Ri'), ct - 0.3, 0.3);
      A.pop(tl, $('#Rq'), ct + 0.1, { d: 0.45 });
      A.shake(tl, $('#Rq'), ct + 0.6, 4);
      sfx('zap', ct + 0.1, 0.35);
      const ud = at('undecidable.', ct, 9.4);
      A.fadeUp(tl, $('#Rc'), ud - 0.3, { y: 8 });
      // the ? keeps spinning its wheels
      tl.to($('#Rq text'), { rotation: 14, svgOrigin: '840 143', duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 5 }, ud + 0.3);

      // real languages stop just short
      const c2 = cue.ml;
      A.fadeUp(tl, $('#B'), c2, { y: 16 });
      A.fadeUp(tl, $('#B1'), c2 + 0.15, { y: 8 });
      sfx('flip', c2, 0.3);
      const sh = at('short.', c2, 12.72);
      tl.to($('#R rect'), { attr: { 'fill-opacity': 0.04 }, duration: 0.4 }, sh - 0.2);
      tl.to($$('#Rt, #Ra, #Ri, #Rq, #Rc'), { opacity: 0.6, duration: 0.4 }, sh - 0.2);
      A.fadeUp(tl, $('#B2'), at('weaker', sh, 14.12) - 0.3, { y: 8 });
      const au = at('automatic:', sh, 16.32);
      tl.to($('#Lb rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, au);
      sfx('tick', au, 0.3);
      const ml = at('polymorphism', au, 17.68);
      A.fadeUp(tl, $('#B3'), ml - 0.2, { y: 8 });
      sfx('chime', at('ML', ml, 19.44), 0.3);
      tl.to($$('#Rt, #Ra, #Ri, #Rq, #Rc'), { opacity: 1, duration: 0.5 }, at('ML', ml, 19.44));
      tl.to($('#R rect'), { attr: { 'fill-opacity': 0.11 }, duration: 0.5 }, at('ML', ml, 19.44));

      // idle motion
      A.bob(tl, $('#Lb'), wo + 0.6, 2.8, 2);
      A.bob(tl, $('#B1'), c2 + 0.9, Math.max(1.4, dur - c2 - 0.9 - 1.4), 2);
    },
  };
})(window);
