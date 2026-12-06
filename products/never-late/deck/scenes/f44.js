/* F44 · Signals (S12.4)
   alpha's Job runs and calls raise: gamma's lilac release drops out of alpha's Job into gamma's lane and gamma runs
   after the raiser ends; the more/less-urgent rule; a raise inside gamma's MIT comes back false (a red release that
   doesn't take, a kind 9 chip, the deferral line); then the demo and the small example. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, TL, g } = D;
  const T = TL({ x: 40, y: 80, w: 920, t0: 0, t1: 40, lanes: [['alpha 7', 'pa'], ['gamma 3', 'pb']], lh: 56, tick: 5, lw: 80 });

  G.SCENES.F44 = {
    title: 'Signals',
    defaults: { duration: 44.32, cues: { when: 7.44, defer: 14.96, demo: 27.76 } },
    svg: () =>
      g(T.axis(), { id: 'ax' }) +
      g(T.win(1, 1, 16, 'a', 0.08), { id: 'mit' }) + g(t(T.X(16) - 6, T.Y(1) + 44, 'MIT 15 ms', { a: 'end', s: 11, c: 'a', w: 700 }), { id: 'mitl' }) +
      [0, 10, 20, 30].map(v => g(T.rel(0, v), { cls: 'arel' }) + g(T.job(0, v, v + 1), { cls: 'ajob' })).join('') +
      g(t(T.X(0.6), T.Y(0) + 10, 'raise', { a: 'middle', s: 11, c: 'l', w: 700 }), { id: 'r1' }) +
      g(T.rel(1, 1, 'l'), { id: 'grel' }) + g(T.job(1, 1, 2), { id: 'gjob' }) +
      g(t(40, 240, 'more urgent than the raiser → at once', { s: 14, c: 'p' }), { id: 'w1' }) +
      g(t(40, 240, '·  less urgent → after the raising Job ends', { s: 14, c: 'p' }), { id: 'w2' }) +
      g(t(T.X(10.6), T.Y(0) + 10, 'raise → false', { a: 'middle', s: 11, c: 'r', w: 700 }), { id: 'r2' }) +
      g(T.rel(1, 11, 'r'), { id: 'xrel' }) + g(pill(T.X(11) + 8, T.Y(1) + 8, 'kind 9', 'r', { s: 11, h: 22 }), { id: 'k9' }) +
      g(t(40, 268, 'inside the MIT: deferred; raise returns false; too many in a row → the fault response', { s: 14, c: 'r' }), { id: 'dline' }) +
      g(g(box(40, 300, 440, 120, 'pa', { fo: 0.05 }) + t(56, 328, 'demo', { s: 14, c: 'pa', w: 700 }), { id: 'bx1' }) +
        g(t(56, 354, 'control raises tick every 30 ms', { s: 14, c: 'p' }), { id: 'b1a' }) +
        g(t(56, 371.5, 'echo\'s MIT: 20 ms → every raise accepted', { s: 14, c: 'p' }), { id: 'b1b' }), { id: 'card1' }) +
      g(box(520, 300, 440, 120, 'pb', { fo: 0.05 }) + t(536, 328, 'small example', { s: 14, c: 'pb', w: 700 }), { id: 'bx2' }) +
      g(t(536, 354, 'alpha raises every 10 ms; MIT 5 ms → all accepted', { s: 14, c: 'p' }), { id: 'b2a' }) +
      g(t(536, 371.5, 'MIT 15 ms → some raises deferred', { s: 14, c: 'p' }), { id: 'b2b' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 44.32;
      // the second half of the urgency line sits right after the first (measured)
      try { const w = $('#w1 text').getComputedTextLength(); if (w > 0) $('#w2 text').setAttribute('x', (40 + w + 8).toFixed(1)); } catch (e) { $('#w2 text').setAttribute('x', 300); }

      // opening: the Timeline; alpha's Release; its Job runs and raises tick; gamma's release drops into its lane
      A.draw(tl, $$('#ax line'), 0.1, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#ax text'), 0.4, 0.5);
      sfx('whoosh', 0.1, 0.25);
      const arel = $$('.arel'), ajob = $$('.ajob');
      A.rel(tl, arel[0], at('release', 1, 2.0), sfx);
      const aj = at('alpha', 3, 4.16) - 0.25, rz = at('raise', aj, 4.8);
      tl.from(ajob[0].querySelectorAll('rect'), { scaleX: 0, svgOrigin: `${T.X(0)} 0`, duration: 1.4, ease: 'none' }, aj);
      A.pop(tl, $('#r1'), rz - 0.05, { from: 0.4, d: 0.4 });
      sfx('pop', rz, 0.3);
      const gr = at('gamma', rz, 5.76);
      tl.from($('#grel'), { y: -T.bh - 34, opacity: 0, duration: 0.45, ease: 'power2.in' }, gr - 0.1);
      sfx('tick', gr + 0.3, 0.3);
      const gj = Math.max(aj + 1.45, at('released', gr, 6.32));
      tl.from($('#gjob rect'), { scaleX: 0, svgOrigin: `${T.X(1)} 0`, duration: 0.6, ease: 'none' }, gj);
      // the rest of alpha's periodic Jobs play on
      [1, 2, 3].forEach(k => {
        const tt = gj + 0.5 + k * 0.3;
        A.rel(tl, arel[k], tt, k === 1 ? sfx : null, 0.2);
        tl.from(ajob[k].querySelectorAll('rect'), { scaleX: 0, svgOrigin: `${T.X(k * 10)} 0`, duration: 0.25, ease: 'none' }, tt + 0.1);
      });

      // when: more urgent → at once; less urgent → after the raising Job ends
      A.fadeUp(tl, $('#w1'), cue.when, { y: 8 });
      const less = at('less', cue.when, 11.48);
      A.fadeUp(tl, $('#w2'), less - 0.1, { y: 8 });
      A.glow(tl, ajob[0], at('ends', less, 13.92) - 0.3, { from: 0.4, repeat: 2 });
      A.glow(tl, $('#gjob'), at('ends', less, 13.92) + 0.3, { from: 0.4, repeat: 2 });
      A.bob(tl, $('#r1'), cue.when + 0.5, cue.defer - cue.when - 0.8, 2);

      // defer: gamma's MIT; the raise inside it comes back false; the release doesn't take; kind 9 in the log
      const d = cue.defer;
      tl.from($('#mit rect'), { scaleX: 0, svgOrigin: `${T.X(1)} 0`, duration: 0.8, ease: 'power2.out' }, d);
      sfx('whoosh', d, 0.2);
      A.fadeIn(tl, $('#mitl'), at('m-i-t', d, 16.32), 0.4);
      A.pop(tl, $('#r2'), d + 0.4, { from: 0.4, d: 0.4 });
      const df = at('deferred', d, 18.2);
      tl.from($('#xrel'), { y: -T.bh - 34, opacity: 0, duration: 0.4, ease: 'power2.in' }, df - 0.4);
      A.shake(tl, $('#xrel'), df, 4);
      sfx('blip', df, 0.4);
      A.flash(tl, $('#r2'), at('false', df, 20.08) - 0.1, 1.25);
      const lg = at('log', df, 22.24);
      A.fail(tl, $('#k9'), lg, sfx);
      A.fadeUp(tl, $('#dline'), at('too', lg, 23.68) - 0.1, { y: 8 });
      A.shake(tl, $('#dline'), at('fires', lg, 26.72), 3);
      A.pulse(tl, $('#k9'), lg + 1, cue.demo - lg - 1.2, { to: 0.5 });

      // demo: control every 30 ms vs echo's 20 ms MIT; the small example, 5 ms fine, 15 ms deferred
      const m = cue.demo;
      A.slideIn(tl, $('#bx1'), m, { x: -24 });
      sfx('whoosh', m, 0.25);
      A.fadeUp(tl, $('#b1a'), at('control', m, 28.64) - 0.1, { y: 6 });
      A.fadeUp(tl, $('#b1b'), at('against', m, 31.28) - 0.1, { y: 6 });
      A.flash(tl, $('#b1b'), at('accepted', m, 35.2) - 0.1, 1.05);
      const r2 = at('raising', m, 36.32);
      A.slideIn(tl, $('#bx2'), r2 - 0.1, { x: 24 });
      A.fadeUp(tl, $('#b2a'), r2 + 0.3, { y: 6 });
      const f15 = at('fifteen', r2, 41.68);
      A.fadeUp(tl, $('#b2b'), f15 - 0.2, { y: 6 });
      A.shake(tl, $('#b2b'), at('deferred', f15, 43.68), 3);
      A.bob(tl, $('#card1'), m + 1, dur - m - 1.3, 2);
    },
  };
})(window);
