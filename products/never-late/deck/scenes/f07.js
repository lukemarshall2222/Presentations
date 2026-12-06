/* F07 · Ravenscar (S2.3)
   The Ravenscar table fills row by row: each restriction slides in on its own words, the arrow draws,
   and the guarantee it buys lands in green a beat later. Then where it is used. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, arr, g } = D;
  const ROWS = [
    ['tasks declared once, never created at run time', 'a finite set to analyse, no allocation'],
    ['one fixed priority each', 'a fixed schedule'],
    ['one wait point per task', 'each run has one execution time'],
    ['shared data only under ceiling locks', 'bounded blocking, no deadlock'],
    ['no waiting inside a lock', 'the same'],
    ['delays to absolute instants', 'no drift'],
    ['queues of length one, no dynamic memory', 'memory known at build time'],
  ];
  G.SCENES.F07 = {
    title: 'Ravenscar',
    defaults: { duration: 40.08, cues: { r1: 14.32, r2: 20.24, r3: 23.2, r4: 28.16, use: 34.16 } },
    svg: () =>
      g(t(40, 70, 'Ravenscar, 1997', { s: 26, w: 800 }), { id: 'title' }) +
      g(t(260, 70, 'a subset of Ada\'s concurrency features', { s: 15, c: 'd' }), { id: 'sub' }) +
      g(t(60, 108, 'removes', { s: 13, c: 'd', w: 700 }), { id: 'hrem' }) + g(t(560, 108, 'buys', { s: 13, c: 'g', w: 700 }), { id: 'hbuy' }) +
      ROWS.map(([r, b], i) =>
        g(box(40, 118 + i * 50, 920, 42, 'k', { fo: 0.15 }) + t(60, 145 + i * 50, r, { s: 15, c: 'p' }), { id: 'row' + i, cls: 'row' }) +
        g(arr(470, 139 + i * 50, 530, 139 + i * 50, 'd', { h: 8 }), { id: 'ar' + i }) +
        g(t(560, 145 + i * 50, b, { s: 15, c: 'g', w: 600 }), { id: 'buy' + i, cls: 'buy' })).join('') +
      g(N.cap('satellites · avionics · railways', 'd', 490), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 40.08;

      // opening: the name and the year, what it is, then the two column heads on "removes" and "buys"
      A.fadeUp(tl, $('#title'), 0.05, { y: 12, d: 0.6 });
      sfx('whoosh', 0.05, 0.3);
      A.flash(tl, $('#title'), at('ravenscar', 1, 3.2), 1.06);
      A.fadeUp(tl, $('#sub'), at('subset', 3, 4.66) - 0.1, { y: 8 });
      A.fadeUp(tl, $('#hrem'), at('removes', 8, 9.88) - 0.1, { y: 8 });
      A.fadeUp(tl, $('#hbuy'), at('buys', 11, 12.56) - 0.1, { y: 8 });
      A.bob(tl, $('#sub'), 5.4, 8.6, 2);

      // each row: [the word it arrives on, search-after, fallback, the word its guarantee lands on, fallback]
      const plan = [
        ['tasks', cue.r1, 14.32, 'never', 16.08],
        ['each', 17.5, 18.0, 'priority', 19.2],
        ['each', cue.r2, 20.24, 'one', 21.76],
        ['shared', cue.r3, 23.2, 'locks', 25.48],
        ['nobody', 25.6, 26.08, 'inside', 26.88],
        ['delays', cue.r4, 28.16, 'absolute', 29.04],
        ['queues', 30, 30.48, 'dynamic', 32.72],
      ];
      plan.forEach(([w, after, fb, w2, fb2], i) => {
        const tin = Math.max(after, at(w, after, fb) - 0.1);
        const tb = Math.max(tin + 0.7, at(w2, tin, fb2));
        A.slideIn(tl, $('#row' + i), tin, { x: -40, d: 0.5 });
        sfx('whoosh', tin, 0.18);
        A.arrow(tl, $('#ar' + i + ' g'), tb - 0.35, 0.35);
        tl.from($('#buy' + i), { x: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, tb);
        sfx('flip', tb, 0.25);
      });
      // idle: the rows already filled breathe gently between arrivals
      A.pulse(tl, $$('#buy0, #buy1'), 20.0, 7.6, { to: 0.6 });

      // use: the whole table lights green once, then the places it flies, rides and runs, one by one
      tl.to($$('.row rect'), { attr: { stroke: D.P.g }, duration: 0.3, yoyo: true, repeat: 1, ease: 'power1.inOut', stagger: 0.06 }, cue.use);
      sfx('shimmer', cue.use, 0.3);
      A.flash(tl, $('#title'), at('standard', cue.use, 34.92), 1.06);
      const cap = $('#cap text');
      tl.set(cap, { clipPath: 'inset(0 100% 0 0)' }, 0);
      [['satellites', 37.6, 67], ['avionics', 38.4, 33], ['railways', 39.36, 0]].forEach(([w, fb, right]) =>
        tl.to(cap, { clipPath: `inset(0 ${right}% 0 0)`, duration: 0.4, ease: 'power1.out' }, at(w, cue.use, fb) - 0.1));
      A.pulse(tl, $$('.buy'), cue.use + 1.0, dur - cue.use - 1.2, { to: 0.6 });
    },
  };
})(window);
