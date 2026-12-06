/* F52 · Pause: when a Job needs more than its Budget (S11.4)
   The question card, the 4-second countdown through the recorded silence, then the two answer cards:
   the Kernel detects the overrun and responds; the theorem stops covering that Job, containment holds. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, ecard, g } = D;
  G.SCENES.F52 = {
    title: 'Pause: when a Job needs more than its Budget',
    defaults: { duration: 30.434, cues: { pause: 8.96, ans: 14.994 } },
    svg: () =>
      g(box(120, 80, 760, 160, 'a', { fo: 0.06 }), { id: 'qbox' }) +
      g(t(500, 134, 'The theorem supposes a Job needs no more than its Budget.', { a: 'middle', s: 20, w: 700 }), { id: 'q1' }) +
      g(t(500, 180, 'What happens on the real board when one doesn\'t?', { a: 'middle', s: 20, w: 700, c: 'a' }), { id: 'q2' }) +
      N.pause(1) +
      g(ecard(120, 280, 370, 'The Kernel detects the overrun and\napplies the Partition\'s response.', 'VL', { s: 14 }), { id: 'a1' }) +
      g(ecard(510, 280, 370, 'The theorem stops covering that Job;\ncontainment keeps it from spreading.', 'VL', { s: 14 }), { id: 'a2' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 30.434;

      // the question: the card opens, its two lines arrive on their words
      tl.from($('#qbox rect'), { scaleY: 0, svgOrigin: '500 160', opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.05);
      sfx('whoosh', 0.05, 0.25);
      A.fadeUp(tl, $('#q1'), at('theorem', 1, 1.6) - 0.1, { y: 10 });
      A.fadeUp(tl, $('#q2'), at('so', 5, 5.44), { y: 10 });
      A.flash(tl, $('#q2'), at('does?', 7.3, 7.68), 1.04);
      A.pulse(tl, $('#qbox rect'), 1.2, 7.6, { to: 0.6 });

      // pause: the ring counts 4 → 1 through the silence; only the question breathes
      const gap = A.pauseBeat(tl, ctx, cue.pause);
      A.pulse(tl, $('#q2'), cue.pause + 0.6, gap.at + gap.d - cue.pause - 0.6, { to: 0.5 });

      // the answer: the Kernel detects and responds (both proved earlier: the badges pop)
      const c1 = $('#a1 .ec'), c2 = $('#a2 .ec');
      tl.from(c1, { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, cue.ans);
      sfx('flip', cue.ans, 0.3);
      tl.to($('.cue'), { opacity: 0.35, duration: 0.4 }, cue.ans);
      tl.from($$('#a1 .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)', stagger: 0.15 }, at('proved', 19, 19.634) - 0.1);
      sfx('pop', at('proved', 19, 19.634), 0.3);

      // the theorem stops covering that Job; containment keeps it in
      const tTh = at('theorem', 20.5, 21.314);
      tl.from(c2, { x: 30, opacity: 0, duration: 0.5, ease: 'power2.out' }, tTh - 0.15);
      sfx('flip', tTh - 0.15, 0.3);
      tl.from($$('#a2 .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)', stagger: 0.15 }, at('containment', 23.5, 24.074));
      A.flash(tl, $('#a2'), at('inside', 25.5, 25.874), 1.03);

      // which is what the next test checks: the cards breathe to the end
      const tNx = at('next', 28.5, 29.074);
      A.flash(tl, $('#a1'), tNx - 0.4, 1.03);
      A.bob(tl, $('#a1'), 20.2, Math.min(7.6, dur - 20.4), 2);
      A.bob(tl, $('#a2'), 26.6, dur - 26.8, 2);
      A.pulse(tl, $('#qbox rect'), cue.ans + 0.8, dur - cue.ans - 1, { to: 0.6 });
    },
  };
})(window);
