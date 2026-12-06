/* F37 · Valid, with its work shown */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, bubble, stamp, strike, mach, pill } = D, { Q, A: ANS } = G.PARK;
  const NEW = 'Yes: if you buy 15 credits, your total\ncomes to $35.34, within your budget.';

  G.SCENES.F37 = {
    title: 'Valid, with its work shown',
    defaults: { duration: 24.32, cues: { yes: 4.4, valid: 9.68, merge: 10.64, title: 21.493 } },
    svg: () =>
      // F01's chat window, with the old answer now struck through
      `<g id="win">${box(40, 30, 540, 360, 'k', { fo: 0.05 })}${t(60, 60, 'Park help', { s: 16, w: 700, c: 'd' })}${line(40, 74, 580, 74, 'k')}</g>` +
      `<g id="q">${bubble(170, 90, 390, Q, { side: 'u', s: 14 })}</g>` +
      `<g id="old"><g id="oldV">${bubble(64, 170, 230, ANS, { s: 14 })}</g><g id="oldD" opacity="0">${bubble(64, 170, 230, ANS, { s: 14, c: 'd', tc: 'd' })}</g>` +
        `<g id="strk">${strike(76, 192, 270)}</g></g>` +
      `<g id="scn">${pill(660, 180, 'ARc scenarios', 'g', { s: 14 })}</g>` +
      `<g id="new">${bubble(64, 240, 490, NEW, { s: 15, c: 'g' })}</g>` +
      `<g id="ok">${stamp(430, 340, 'VALID', 'g', { s: 22 })}</g>` +
      // the two rails and the solver
      `<g id="rp">${D.railG('railP', G.RAIL.pmc, -1, 430)}</g><g id="ra">${D.railG('railA', G.RAIL.av, -1, 480)}</g>` +
      `<g id="tP">${t(800, 130, 'PMC: once, vetted', { a: 'middle', s: 15, c: 'b', w: 700 })}</g>` +
      `<g id="tA">${t(800, 160, 'AV: every answer, 3×', { a: 'middle', s: 15, c: 'a', w: 700 })}</g>` +
      `<g id="m">${mach(800, 260, { l: 'solver decides' })}</g>` +
      `<g id="ttl">${t(500, 548, 'Checking the Chatbot', { a: 'middle', s: 22, w: 800 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24.32;
      // back at the park: F01's window and its old answer
      A.fadeIn(tl, $('#win'), 0, 0.5);
      A.fadeIn(tl, $('#q'), 0.1, 0.5);
      A.fadeIn(tl, $('#oldV'), 0.2, 0.5);

      // the chatbot gets ARc's scenarios
      const sc = at('scenarios', 1, 2.24);
      A.pop(tl, $('#scn'), sc - 0.2, { from: 0.4 });
      sfx('pop', sc - 0.2, 0.45);
      tl.to($('#scn'), { x: -420, y: 10, scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.in' }, sc + 0.9);
      sfx('whoosh', sc + 0.9, 0.35);
      // ...and tries again: the old answer greys out and is struck through
      const tr = at('tries', sc, 3.28);
      tl.to($('#oldV'), { opacity: 0, duration: 0.4 }, tr);
      tl.to($('#oldD'), { opacity: 1, duration: 0.4 }, tr);
      A.draw(tl, $('#strk line'), tr + 0.2, { d: 0.4 });
      sfx('snip', tr + 0.3, 0.45);

      // the new answer types in
      const y = cue.yes;
      A.pop(tl, $('#new'), y - 0.1, { from: 0.85, d: 0.4 });
      sfx('blip', y - 0.1, 0.5);
      const nt = $$('#new tspan');
      A.type(tl, nt[0], y + 0.2, { d: 2.1 });
      A.type(tl, nt[1], y + 2.4, { d: 1.9 });
      sfx('type', y + 0.2, 0.3);

      // VALID stamps in green
      const v = cue.valid;
      tl.from($('#ok'), { scale: 2.4, opacity: 0, svgOrigin: '430 340', duration: 0.35, ease: 'power3.in' }, v - 0.3);
      sfx('stamp', v + 0.05, 0.7);
      tl.to($$('#new rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.25, yoyo: true, repeat: 1 }, v + 0.05);

      // "you can't make a language model certain": the struck answer gives a shrug
      const mg = cue.merge;
      tl.to($('#old'), { rotation: -3, svgOrigin: '64 190', duration: 0.15, yoyo: true, repeat: 3 }, at('certain', mg, 12.4) - 0.3);

      // write the rules down once: the PMC rail slides in from the left
      const wr = at('write', mg, 14.0);
      tl.from($$('#rp .st'), { x: -260, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(1.4)' }, wr - 0.2);
      A.fadeIn(tl, $('#rp line'), wr);
      sfx('whoosh', wr - 0.2, 0.4);
      A.fadeUp(tl, $('#tP'), wr + 0.3);
      A.type(tl, $('#tP text'), wr + 0.3, { d: 0.8 });
      // check them with people: 'vet' lights
      const ck = at('check', wr, 15.68);
      A.light(tl, $('#railP'), 4, ck);
      A.light(tl, $('#railP'), 4, ck + 1.2, false);
      // translate every answer three times: the AV rail slides in from the right
      const tt = at('translate', ck, 17.16);
      tl.from($$('#ra .st').reverse(), { x: 260, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(1.4)' }, tt - 0.2);
      A.fadeIn(tl, $('#ra line'), tt);
      sfx('whoosh', tt - 0.2, 0.4);
      A.fadeUp(tl, $('#tA'), tt + 0.3);
      A.type(tl, $('#tA text'), tt + 0.3, { d: 0.9 });
      A.light(tl, $('#railA'), 1, at('three', tt, 18.24));
      A.light(tl, $('#railA'), 1, at('three', tt, 18.24) + 1.0, false);
      // and let a solver decide
      const so = at('solver', tt, 20.0);
      A.pop(tl, $('#m'), so - 0.3, { from: 0.3 });
      sfx('pop', so - 0.3, 0.5);
      A.light(tl, $('#railA'), 3, so);
      A.light(tl, $('#railA'), 3, so + 1.4, false);
      const pupil = A.pupil($('#m'));
      tl.to(pupil, { x: -8, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, so + 0.4);

      // the title card
      const ti = cue.title;
      tl.from($('#ttl'), { opacity: 0, y: 12, duration: 0.9, ease: 'power2.out' }, ti);
      sfx('chime', ti, 0.5);
      tl.to($('#ok'), { scale: 1.08, svgOrigin: '430 340', duration: 0.3, yoyo: true, repeat: 1 }, at('shows', ti, 23.4) - 0.2);

      // idle
      A.bob(tl, $('#new'), y + 4.6, v - y - 4.8, 2);
      A.bob(tl, $('#m'), so + 0.6, dur - so - 2, 3);
      A.bob(tl, $('#q'), 1.0, mg - 1.5, 2);
    },
  };
})(window);
