/* F01 · Is this answer correct? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, page, bubble, bot, stamp } = D, { Q, A: ANS } = G.PARK;

  G.SCENES.F01 = {
    title: 'Is this answer correct?',
    defaults: { duration: 20, cues: { ask: 2.0, answer: 9.5, judges: 12.5, stamp: 18.5 } },
    svg: () =>
      `<g id="win">${box(40, 30, 540, 500, 'k', { fo: 0.05 })}${t(60, 60, 'Park help', { s: 16, w: 700, c: 'd' })}${line(40, 74, 580, 74, 'k')}</g>` +
      `<g id="q">${bubble(170, 100, 390, Q, { side: 'u', s: 15 })}</g>` +
      `<g id="ans">${bubble(64, 200, 280, ANS, { s: 16 })}</g>` +
      `<g id="cb">${bot(100, 330, { k: 0.9, l: 'chatbot' })}</g>` +
      `<g id="pol">${page(640, 60, 300, 120, { title: 'park policy', hl: [1, 4] })}</g>` +
      `<g id="jA">${bot(700, 270, { l: 'judge A', hat: 'a' })}</g><g id="jB">${bot(880, 270, { l: 'judge B', hat: 'a' })}</g>` +
      `<g id="why">${bubble(620, 340, 340, 'Needs $35.75. $0.35 short.\nThe answer is correct.', { s: 14, c: 'd' })}</g>` +
      `<g id="ok">${stamp(790, 470, 'VALID', 'g', { s: 22 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#win'), 0, 0.6);
      A.pop(tl, $('#cb'), 0.5, { from: 0.6 });
      A.bob(tl, $('#cb'), 1.2, 20, 2);

      // the visitor's question types in
      A.pop(tl, $('#q'), cue.ask, { from: 0.85, d: 0.4 });
      sfx('pop', cue.ask, 0.5);
      const qt = $$('#q tspan');
      qt.forEach((s, i) => A.type(tl, s, cue.ask + 0.2 + i * 1.6, { cps: 26 }));
      sfx('type', cue.ask + 0.2, 0.35);

      // the bot's answer
      A.pop(tl, $('#ans'), cue.answer, { from: 0.85, d: 0.4 });
      sfx('blip', cue.answer, 0.5);
      tl.to($('#cb'), { rotation: -6, transformOrigin: '50% 100%', duration: 0.15, yoyo: true, repeat: 1 }, cue.answer);

      // judges read the policy; the highlighted lines flicker as they "read"
      A.fadeUp(tl, $('#pol'), cue.judges);
      A.pop(tl, $('#jA'), cue.judges + 0.5);
      A.pop(tl, $('#jB'), cue.judges + 0.7);
      sfx('whoosh', cue.judges, 0.4);
      tl.to($$('#pol rect[opacity="0.95"]'), { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 5 }, cue.judges + 1);
      A.bob(tl, $('#jA'), cue.judges + 1.2, 8, 2);
      A.bob(tl, $('#jB'), cue.judges + 1.5, 8, 2);
      const why = at('exactly', cue.judges, cue.judges + 3.5);
      A.pop(tl, $('#why'), why, { from: 0.85, d: 0.4 });
      $$('#why tspan').forEach((s, i) => A.type(tl, s, why + 0.2 + i * 1.1, { cps: 30 }));

      // the stamp slams
      tl.from($('#ok'), { scale: 2.4, opacity: 0, svgOrigin: '790 470', duration: 0.35, ease: 'power3.in' }, cue.stamp + 0.6);
      sfx('stamp', cue.stamp + 0.9, 0.7);
    },
  };
})(window);
