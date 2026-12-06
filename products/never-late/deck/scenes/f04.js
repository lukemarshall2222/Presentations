/* F04 · Two ways to fail, and why testing is not enough (S1.2, S1.3)
   Two failure cards; the hard real-time definition; a fan of interleavings draws on, one amber path
   hides the bug and a week of tests lights only a sliver elsewhere; then the standards and the closing line. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, line, g } = D;
  const ang = i => -0.55 + i * 1.1 / 40;
  const R = 340, CX = 560, CY = 300;
  const end = a => [CX + Math.cos(a) * R, CY + Math.sin(a) * R];
  G.SCENES.F04 = {
    title: 'Two ways to fail, and why testing is not enough',
    defaults: { duration: 31.6, cues: { hard: 7.04, fan: 12.88, std: 22.56 } },
    svg: () => {
      let fan = '';
      for (let i = 0; i <= 40; i++) if (i !== 22) fan += line(CX, CY, ...end(ang(i)), 'k', { sw: 1 });
      // the sliver a week of tests reaches: a thin wedge around lines 5–7
      const [x1, y1] = end(ang(4.5)), [x2, y2] = end(ang(7.5));
      const lit = `<path d="M${CX} ${CY} L${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${D.P.a}" fill-opacity=".28" stroke="${D.P.a}" stroke-width="1" stroke-opacity=".6"/>`;
      return g(box(40, 90, 220, 80, 'r'), { id: 'c1' }) + g(t(150, 136.5, 'wrong value', { a: 'middle', s: 18, c: 'r', w: 600 }), { id: 'c1l' }) +
        g(box(290, 90, 220, 80, 'a'), { id: 'c2' }) + g(t(400, 136.5, 'right value, too late', { a: 'middle', s: 18, c: 'a', w: 600 }), { id: 'c2l' }) +
        g(t(290, 205, 'hard real-time:', { s: 15, c: 'a', w: 700 }), { id: 'h1' }) +
        g(t(290, 228, 'every piece of work has a deadline,\nand missing it is a failure', { s: 15, c: 'p' }), { id: 'h2' }) +
        g(lit, { id: 'lit' }) + g(fan, { id: 'fan' }) +
        g(line(CX, CY, ...end(ang(22)), 'a', { sw: 3 }), { id: 'bug' }) +
        g(t(890, 186, 'a week of tests', { s: 13, c: 'a', w: 700 }), { id: 'week' }) +
        g(t(560, 290, 'possible interleavings', { a: 'end', s: 13, c: 'd' }), { id: 'poss' }) +
        g(box(40, 330, 200, 60, 's', { l: 'DO-178C · aircraft', ls: 15 }), { id: 's1' }) +
        g(box(40, 404, 200, 60, 's', { l: 'IEC 62304 · medical', ls: 15 }), { id: 's2' }) +
        g(t(40, 500, 'They ask for a written argument\nthat the worst case meets every deadline.', { s: 15, c: 'i', w: 600 }), { id: 'arg' });
    },
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 31.6;

      // opening: two empty cards, each filled as its failure is named
      A.pop(tl, $('#c1'), 0.2, { from: 0.8, d: 0.45 });
      A.pop(tl, $('#c2'), 0.45, { from: 0.8, d: 0.45 });
      const tWrong = at('wrong', 2, 3.4) - 0.1, tRight = at('right', tWrong, 5.04) - 0.1;
      A.fadeUp(tl, $('#c1l'), tWrong, { y: 8, d: 0.45 });
      sfx('blip', tWrong, 0.3);
      A.fadeUp(tl, $('#c2l'), tRight, { y: 8, d: 0.45 });
      A.shake(tl, $('#c2'), at('late', tRight, 6.08), 4);
      sfx('tick', at('late', tRight, 6.08), 0.3);
      A.pulse(tl, $('#c1 rect'), tWrong + 0.6, tRight - tWrong + 0.4, { to: 0.6 });

      // hard: the definition, the second card flashes as the one it names
      A.fadeUp(tl, $('#h1'), cue.hard, { y: 8 });
      A.flash(tl, $('#c2'), cue.hard + 0.15, 1.05);
      A.fadeUp(tl, $('#h2'), at('every', cue.hard, 8.48) - 0.15, { y: 8 });
      A.pulse(tl, $('#h1'), at('failure', cue.hard, 12) - 0.2, 0.8, { to: 0.5 });

      // fan: the interleavings spread out from one point
      A.fadeIn(tl, $('#poss'), cue.fan, 0.4);
      A.draw(tl, $$('#fan line'), cue.fan + 0.1, { d: 0.7, stagger: 0.035 });
      sfx('whoosh', cue.fan, 0.3);
      // "one interleaving out of billions": the bug's path draws in amber
      const tOne = at('one', cue.fan, 17) - 0.05;
      A.draw(tl, $('#bug line'), tOne, { d: 0.7, ease: 'power2.out' });
      sfx('zap', tOne + 0.3, 0.3);
      A.pulse(tl, $('#fan'), tOne + 0.8, 1.6, { to: 0.5 });
      // "a week of tests lights up only a sliver": a thin wedge lights, far from the bug
      const tWeek = at('week', tOne, 19.36) - 0.1;
      A.fadeIn(tl, $('#week'), tWeek, 0.4);
      tl.from($('#lit'), { opacity: 0, duration: 0.5, ease: 'power1.out' }, at('lights', tWeek, 20.32));
      sfx('shimmer', at('lights', tWeek, 20.32), 0.3);
      A.pulse(tl, $('#lit'), at('sliver', tWeek, 21.28), cue.std - at('sliver', tWeek, 21.28) + 1.6, { to: 0.45 });

      // std: the standards slide in as they are named, then the closing line; the worst case glows
      A.slideIn(tl, $('#s1'), cue.std, { x: -30 });
      sfx('whoosh', cue.std, 0.25);
      A.slideIn(tl, $('#s2'), at('medical', cue.std, 24.8) - 0.1, { x: -30 });
      A.pulse(tl, $('#fan'), at('testing', cue.std, 26.92) - 0.6, 1.6, { to: 0.35 });
      A.fadeUp(tl, $('#arg'), at('they', cue.std, 27.68), { y: 10, d: 0.6 });
      const tWorst = at('worst', cue.std, 29.28);
      tl.to($('#bug line'), { attr: { 'stroke-width': 6 }, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, tWorst);
      A.pulse(tl, $('#bug'), tWorst + 0.5, dur - tWorst - 0.6, { to: 0.45 });
      A.bob(tl, $$('#s1, #s2'), 26.0, tWorst - 26.2, 2);
    },
  };
})(window);
