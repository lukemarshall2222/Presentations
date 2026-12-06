/* F17 · Ceilings (S5.3)
   The Resource card gets its Ceiling (7, flown from H's rung); on the bar cue the Ceiling Bar rises
   from the floor to 7 and the rungs under it grey out; then the one rule. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, ladder, g } = D;
  const TASKS = { 7: ['H', 'pa'], 5: ['M', 'pb'], 2: ['L', 'pc'] };
  const LX = 560, LY = 90, LH = 42;
  // the Ceiling Bar alone (from a ladder drawn with ceil), so the plain ladder can sit on top and grey out later
  const ceilOnly = () => (/<g class="ceil"[\s\S]*?<\/g>/.exec(ladder(LX, LY, { h: LH, w: 200, ceil: 7, tasks: TASKS })) || [''])[0];

  G.SCENES.F17 = {
    title: 'Ceilings',
    defaults: { duration: 28.16, cues: { bar: 13.88, rule: 21.28 } },
    svg: () =>
      g(box(40, 90, 330, 110, 'pa', { fo: 0.06 }) + t(56, 120, 'resource state', { s: 16, m: 1, w: 700 }), { id: 'card' }) +
      g(t(56, 148, 'users: H (7), L (2)', { s: 14, c: 'p' }), { id: 'users' }) +
      g(pill(56, 160, 'Ceiling 7', 'ru', { s: 14 }), { id: 'pill' }) +
      g(ceilOnly(), { id: 'ceil' }) +
      g(ladder(LX, LY, { h: LH, w: 200, tasks: TASKS }), { id: 'lad' }) +
      g(t(400, 430, 'L holds state:\nthe bar rises to 7', { s: 14, c: 'ru', w: 700 }), { id: 'holds' }) +
      g(box(40, 240, 330, 130, 'a', { fo: 0.08 }) + t(56, 272, 'the one rule', { s: 14, c: 'a', w: 700 }) +
        t(56, 302, 'A Job may start only if\nits priority is strictly above\nthe System Ceiling.', { s: 17, w: 700 }), { id: 'rule' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 28.16;
      const tk = L => $(`#lad .tk[data-l="${L}"]`);

      // opening: the Resource card, then the Priority Ladder (rails, rungs, Task pills)
      A.pop(tl, $('#card'), 0.15, { from: 0.85, d: 0.55 });
      sfx('pop', 0.15, 0.3);
      const tLad = at('stack', 0.5, 1.36);
      A.draw(tl, $$('#lad .ladder > line'), tLad, { d: 0.6 });
      A.fadeIn(tl, $$('#lad .rung'), tLad + 0.2, 0.3);
      tl.from($$('#lad .rung'), { x: -10, duration: 0.35, ease: 'power2.out', stagger: 0.06 }, tLad + 0.2);
      A.pop(tl, $$('#lad .tk'), tLad + 0.8, { from: 0.5, d: 0.4 });
      sfx('whoosh', tLad, 0.25);
      A.bob(tl, $$('#card, #users'), 1.0, 8.0, 2);

      // the users, H at 7 and L at 2, and the Ceiling: 7 flies from H's rung into the pill
      A.fadeUp(tl, $('#users'), at('uses', 8, 8.88), { y: 8, d: 0.5 });
      A.flash(tl, tk(7), at('h', 9.5, 9.92), 1.2);
      A.flash(tl, tk(2), at('l', 10.5, 11.2), 1.2);
      const tFly = at('ceiling', 12, 12.36) - 0.15;
      A.fly(tl, $('#fx'), '7', LX - 18, LY + LH + 5, 140, 181, tFly, { c: 'ru', s: 18, d: 0.6, lift: 60 });
      A.pop(tl, $('#pill'), tFly + 0.5, { from: 0.6, d: 0.45 });
      sfx('pop', tFly + 0.5, 0.3);

      // the bar cue: the Ceiling Bar rises to 7; rungs 1–7 and their pills grey out
      A.ceilUp(tl, $('#ceil .ceil'), cue.bar + 0.05, sfx, { d: 0.9 });
      tl.to($$('#lad .rung').filter(r => +r.dataset.l <= 7).map(r => r.querySelector('line')), { opacity: 0.45, duration: 0.4 }, cue.bar + 0.6);
      tl.to($$('#lad .tk'), { opacity: 0.5, duration: 0.4 }, cue.bar + 0.6);
      // "When L locks, the bar goes up to seven"
      const tL = at('l', 18, 18.48);
      A.fadeUp(tl, $('#holds'), tL, { y: 8, d: 0.5 });
      A.flash(tl, $('#card'), at('locks', 18.5, 18.8), 1.03);
      tl.to($('#ceil rect'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('bar', 19, 19.6));
      A.flash(tl, $('#ceil text'), at('seven', 20, 20.4), 1.15);

      // the one rule
      A.fadeUp(tl, $('#rule'), cue.rule, { y: 14, d: 0.6 });
      sfx('whoosh', cue.rule, 0.25);
      A.flash(tl, $('#rule text'), at('one', cue.rule, 22.32), 1.1);
      tl.to($('#ceil rect'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('above', 26, 26.68));
      A.bob(tl, $('#rule'), cue.rule + 0.8, dur - cue.rule - 1.0, 2);
      A.pulse(tl, $('#pill'), 15, 5.6, { to: 0.6 });
    },
  };
})(window);
