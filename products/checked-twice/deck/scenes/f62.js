/* F62 · What the rig does not show (S14)
   Five slate bullet lines, one after another as the narration lists the rig's edges; on {worst} the amber
   "a worst case" box lands big. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { P, t, box, g } = D;
  const L = ['anything about the present binaries, until the runs are repeated', 'the chain case of a stack exhaustion (no declared configuration produces it; run on the host)',
    'the lockup reset after a main-stack overflow, with a probe attached', 'that an ENABLE write of 0 moves no byte; the EasyDMA write service\'s new refusal',
    'a late ventricular report in the pacemaker: it needs a pace Job hundreds of ms late'];

  G.SCENES.F62 = {
    title: 'What the rig does not show',
    defaults: { duration: 24.32, cues: { worst: 11.4 } },
    svg: () =>
      L.map((s, i) => g(`<circle cx="56" cy="${92 + i * 46}" r="6" fill="${P.s}"/>`, { id: 'dot' + i }) + g(t(76, 98 + i * 46, s, { s: 15, c: 'p' }), { id: 'l' + i })).join('') +
      g(box(40, 340, 920, 110, 'a', { fo: 0.07, sw: 2.5 }), { id: 'wbox' }) +
      g(t(500, 386, 'a worst case', { a: 'middle', s: 28, w: 800, c: 'a' }), { id: 'wt' }) +
      g(t(500, 422, 'every timing figure is the largest seen in a run, not a bound', { a: 'middle', s: 16, c: 'p' }), { id: 'ws' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 24.32;

      // opening: the five slate dots; then each line slides in as the narration reaches it
      tl.from(L.map((s, i) => $('#dot' + i)), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2.5)', stagger: 0.15 }, 0.15);
      sfx('patter', 0.15, 0.2);
      const T = [at('nothing', 0, 2.4) - 0.1, at('cases', 2, 7.12) - 0.15, at('produces', 7, 8.76) - 0.3, at('or', 8, 9.64) - 0.1, at('probe', 9, 10.08) + 0.35];
      T.forEach((tt, i) => {
        tl.from($('#l' + i), { x: -16, opacity: 0, duration: 0.45, ease: 'power2.out' }, tt);
        A.flash(tl, $('#dot' + i), tt, 1.5);
        sfx('tick', tt, 0.25);
      });
      A.pulse(tl, $('#l0'), T[0] + 0.8, T[1] - T[0] - 0.9, { to: 0.6 });

      // worst: the amber box lands big; the title, then what it means
      const w = cue.worst;
      tl.from($('#wbox'), { scale: 1.35, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'power3.out' }, w);
      tl.from($('#wt'), { scale: 1.8, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(1.6)' }, w + 0.1);
      sfx('whoosh', w, 0.3);
      sfx('stamp', w + 0.5, 0.35);
      const wc = at('worst', w, 13.6);
      A.flash(tl, $('#wt'), wc, 1.1);
      A.fadeUp(tl, $('#ws'), at('every', wc, 14.8) - 0.1, { y: 8 });
      A.flash(tl, $('#ws'), at('bound', wc, 18.52) - 0.1, 1.04);
      tl.to(L.map((s, i) => $('#l' + i)), { opacity: 0.6, duration: 0.5 }, w + 0.3);
      A.pulse(tl, $('#wbox rect'), wc + 0.8, dur - wc - 1.1, { to: 0.5 });
    },
  };
})(window);
