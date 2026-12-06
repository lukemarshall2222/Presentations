/* F24 · Sporadic arrivals cannot flood (S5.3)
   A storm of interrupt edges arrives on the Timeline, one every 3 ms. On {mask} a playhead replays it:
   the first edge is accepted (amber ↑), the MIT window shades in behind it and the edges inside bounce off (✗),
   then the next acceptance after the window. Then the Evidence Card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, line, cross, ecard, g, P } = D;
  const T = D.TL({ x: 40, y: 90, w: 900, t0: 0, t1: 60, lanes: [['pulse', 'pc']], lh: 70, tick: 15, lw: 70 });
  const edges = []; for (let v = 2; v < 60; v += 3) edges.push(v);
  const acc = [2, 17, 32, 47];
  const rej = edges.filter(v => !acc.includes(v));

  // a yoyo loop that ends exactly at `end`, back at the starting value
  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };

  G.SCENES.F24 = {
    title: 'Sporadic arrivals cannot flood',
    defaults: { duration: 28.32, cues: { mask: 8.24, card: 20.64 } },
    svg: () =>
      g(T.axis(), { id: 'axis' }) +
      g(acc.map(v => T.win(0, v, Math.min(60, v + 15), 's', 0.18)).join(''), { id: 'wins' }) +
      g(edges.map(v => `<g class="edge" data-v="${v}">` + line(T.X(v), T.Y(0) + 20, T.X(v), T.Y(0) + 58, 'd', { sw: 2 }) + '</g>').join(''), { id: 'edges' }) +
      g(t(T.X(30), 82, 'edges every 3 ms', { a: 'middle', s: 13, c: 'd' }), { id: 'lab' }) +
      g(acc.map(v => T.rel(0, v)).join(''), { id: 'rels' }) +
      g(rej.map(v => cross(T.X(v), T.Y(0) + 18, 'r', 11)).join(''), { id: 'xs' }) +
      g(T.span(2, 17, 'one MIT: 15 ms, line masked', 's'), { id: 'span' }) +
      g(line(T.X(0), T.Y(0) + 4, T.X(0), T.Y(0) + 64, 'a', { sw: 2.5 }), { id: 'ph' }) +
      g(ecard(100, 300, 800, 'A Release is accepted only when none is held and one MIT has passed;\nthe interrupt source is masked for one MIT; the number of intakes is bounded.', 'VL', { s: 15 }), { id: 'card' }) +
      g(N.path('intakes_linked (a clause of inv) · Sched/Intakes.lean · Sched/MaskFrame.lean', 100, 410), { id: 'cpath' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 28.32;
      const W = T.X(60) - T.X(0);
      const edgeEl = v => $(`#edges .edge[data-v="${v}"]`);

      // opening: the lane and its axis
      A.draw(tl, $$('#axis line'), 0.1, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 0.2, 0.4);

      // the storm: the playhead sweeps and an edge lands every 3 ms
      const s0 = 0.9, sRate = 60 / 6.0, when0 = v => s0 + v / sRate;
      tl.fromTo($('#ph'), { x: 0, opacity: 0 }, { x: W, opacity: 1, duration: 6.0, ease: 'none', immediateRender: false }, s0);
      tl.set($('#ph'), { opacity: 0 }, 0);
      edges.forEach(v => {
        const x = T.X(v);
        tl.from(edgeEl(v), { scaleY: 0, opacity: 0, svgOrigin: `${x} ${T.Y(0) + 58}`, duration: 0.18, ease: 'power2.out' }, when0(v));
      });
      sfx('patter', s0 + 0.2, 0.35);
      A.fadeUp(tl, $('#lab'), at('edge', 5, 5.84), { y: 8 });
      tl.to($('#ph'), { opacity: 0, duration: 0.3 }, s0 + 6.05);

      // {mask}: replay with the intake rule; the playhead restarts at 0
      const p0 = cue.mask + 0.1, pRate = 60 / 11.3, whenP = v => p0 + v / pRate;
      tl.set($('#ph'), { x: 0 }, cue.mask - 0.05);
      tl.to($('#ph'), { opacity: 1, duration: 0.2 }, cue.mask);
      tl.to($('#ph'), { x: W, duration: 60 / pRate, ease: 'none' }, p0);
      tl.to($('#ph'), { opacity: 0, duration: 0.35 }, whenP(60));
      const wins = $$('#wins .win'), rels = $$('#rels .rel'), xs = $$('#xs .x');
      acc.forEach((v, k) => {
        const a = whenP(v), b = Math.min(60, v + 15);
        A.rel(tl, rels[k], a, sfx, 0.35);
        tl.to(edgeEl(v).querySelector('line'), { stroke: P.a, duration: 0.15 }, a);
        tl.from(wins[k], { scaleX: 0, svgOrigin: `${T.X(v)} 0`, duration: (b - v) / pRate, ease: 'none' }, a);
      });
      rej.forEach((v, k) => {
        const a = whenP(v), e = edgeEl(v);
        tl.to(e, { y: -8, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, a);
        tl.to(e, { opacity: 0.4, duration: 0.25 }, a + 0.24);
        A.pop(tl, xs[k], a, { d: 0.3, ease: 'back.out(3)' });
        if (k < 2) sfx('blip', a, 0.22);
      });
      A.fadeUp(tl, $('#span'), Math.max(whenP(17) - 0.1, at('minimum', cue.mask, 11.84) - 0.3), { y: 8 });
      A.flash(tl, $('#span'), at('masks', cue.mask, 16.04), 1.06);
      tl.to(xs, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.03 }, at('bounce', cue.mask, 19.44));

      // {card}: the Evidence Card, its badges with their words
      A.fadeUp(tl, $('#card .ec'), cue.card, { y: 16, d: 0.6 });
      sfx('flip', cue.card, 0.3);
      const bd = $$('#card .bdg');
      A.pop(tl, bd[0], at('verus', cue.card, 24.96) - 0.1, { d: 0.45 });
      A.pop(tl, bd[1], at('theorem', cue.card, 26.0), { d: 0.45 });
      sfx('pop', at('verus', cue.card, 24.96) - 0.1, 0.3);
      sfx('pop', at('theorem', cue.card, 26.0), 0.3);
      A.fadeIn(tl, $('#cpath'), at('clause', cue.card, 23.28), 0.5);

      // idle: the masked windows breathe, the accepted releases bob
      idle(tl, wins, { opacity: 0.45 }, whenP(60) + 0.4, dur - 0.25, 0.8);
      idle(tl, rels, { y: -3 }, cue.card + 0.8, dur - 0.3, 1.4);
    },
  };
})(window);
