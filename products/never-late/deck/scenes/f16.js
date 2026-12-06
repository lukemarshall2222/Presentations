/* F16 · The mutex, and what goes wrong (S5.1, S5.2)
   The Resource card, then the mutex story on a three-lane Timeline that plays in time order:
   L locks, H is released and blocks, M runs on while H waits, L finishes, H finally runs. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, cross, TL, g } = D;
  const T = TL({ x: 40, y: 190, w: 920, t0: 0, t1: 20, lanes: [['H  7', 'pa'], ['M  5', 'pb'], ['L  2', 'pc']], lh: 56, tick: 2, lw: 70 });

  // a Timeline clock: v (ms) follows piecewise-linear keys [[time, v], …]; every item's rect width tracks X(v)
  function clock(tl, keys, items) {
    const st = { v: keys[0][1] };
    const render = () => items.forEach(it => it.el.setAttribute('width', Math.max(0, Math.min(it.w, T.X(st.v) - it.x)).toFixed(1)));
    render();
    tl.fromTo(st, { v: keys[0][1] }, { v: keys[0][1], duration: 0.01, immediateRender: false, onUpdate: render }, 0);
    for (let k = 0; k + 1 < keys.length; k++) {
      const [t0, v0] = keys[k], [t1, v1] = keys[k + 1];
      if (v1 > v0) tl.fromTo(st, { v: v0 }, { v: v1, duration: t1 - t0, ease: 'none', immediateRender: false, onUpdate: render }, t0);
    }
    return v => {
      for (let k = 0; k + 1 < keys.length; k++) {
        const [t0, v0] = keys[k], [t1, v1] = keys[k + 1];
        if (v1 > v0 && v >= v0 && v <= v1) return t0 + (v - v0) / (v1 - v0) * (t1 - t0);
      }
      return keys[keys.length - 1][0];
    };
  }
  const items = els => els.flatMap(j => [...j.querySelectorAll('rect')].map(r => ({ el: r, x: +r.getAttribute('x'), w: +r.getAttribute('width') })));

  G.SCENES.F16 = {
    title: 'The mutex, and what goes wrong',
    defaults: { duration: 33.6, cues: { lock: 11.28, mid: 18.08, unb: 25.76 } },
    svg: () =>
      g(box(40, 70, 440, 80, 'pa', { fo: 0.06 }) + t(56, 98, 'resource state: u32', { s: 16, m: 1, w: 700 }), { id: 'card' }) +
      g(t(56, 126, 'used by: H, L · touched only inside lock(|s| …)', { s: 14, c: 'p' }), { id: 'card2' }) +
      g(T.axis(), { id: 'axis' }) +
      g(`<rect x="${T.X(3)}" y="${T.Y(0) + 4.5}" width="${D.n1(T.X(16.5) - T.X(3))}" height="3" fill="${D.P.r}"/>`, { id: 'wait' }) +
      g(T.brk(2, 0, 16.5), { id: 'brk' }) +
      g(T.rel(2, 0) + T.rel(0, 3) + T.rel(1, 4.5), { id: 'rels' }) +
      g(T.job(2, 0, 3, { cs: [1, 3] }) + T.job(0, 3, 3.6) + T.job(2, 3.6, 4.5, { cs: [3.6, 4.5] }) +
        T.job(1, 4.5, 15) + T.job(2, 15, 16.5, { cs: [15, 16.5] }) + T.job(0, 16.5, 18), { id: 'jobs' }) +
      g(cross(T.X(3.6) + 14, T.by(0) + 17, 'r', 18), { id: 'x' }) +
      g(t(T.X(3.6) + 26, T.by(0) + 15, 'blocks on the lock', { s: 12, c: 'r' }), { id: 'blk' }) +
      g(t(T.X(9.7), T.Y(0) + 2, 'H waits for M: unbounded', { a: 'middle', s: 14, c: 'r', w: 700 }), { id: 'waitlab' }) +
      g(N.cap('The response-time equation has no term for this.', 'r', 470), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 33.6;

      // opening: the Resource card, its users and the closure; the empty Timeline on "Here's what goes wrong"
      A.pop(tl, $('#card'), 0.15, { from: 0.85, d: 0.55 });
      sfx('pop', 0.15, 0.3);
      A.fadeUp(tl, $('#card2'), at('touch', 3, 4.0), { y: 8 });
      A.flash(tl, $('#card'), at('mutex', 7, 8.24), 1.03);
      A.bob(tl, $$('#card, #card2'), 1.0, at('here\'s', 8, 9.52) - 1.2, 2);
      const tAx = at('here\'s', 8, 9.52);
      A.draw(tl, $$('#axis line'), tAx, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), tAx + 0.3, 0.4);
      sfx('whoosh', tAx, 0.25);

      // the Timeline plays: L locks, H runs a sliver and blocks, L resumes, M runs on, L finishes, H runs
      const jobs = $$('#jobs .job');
      const tH = at('released', 14, 15.2), tTry = at('tries', 15, 15.92), tBlk = at('blocks', 16, 16.96);
      const tM = at('m', cue.mid, 18.48);
      const when = clock(tl, [[cue.lock, 0], [at('lock', cue.lock, 12.0), 1], [tH, 3], [tTry + 0.05, 3.6], [tBlk, 3.6],
        [tM - 0.2, 4.5], [at('m', 23, 24.96) - 1.6, 15], [cue.unb - 1.3, 16.5], [cue.unb - 0.1, 18]], items(jobs).concat(items([$('#wait')])));
      const rels = $$('#rels .rel');
      [0, 3, 4.5].forEach((v, k) => A.rel(tl, rels[k], when(v) - 0.05, sfx));

      // H tries the lock: ✗ and "blocks on the lock"
      A.fail(tl, $('#x'), at('lock', tTry, 16.24), sfx);
      A.fadeUp(tl, $('#blk'), tBlk, { y: 6, d: 0.4 });

      // H's wait shows from M's release and stretches with the clock until H runs; L's whole span bracketed
      A.fadeIn(tl, $('#wait'), when(4.5), 0.4);
      A.fadeIn(tl, $('#brk'), when(16.5) - 0.1, 0.5);

      // unbounded: the red label, then M flagged as "nothing to do with it", then the caption
      A.pop(tl, $('#waitlab'), cue.unb, { from: 0.7, d: 0.45 });
      sfx('blip', cue.unb, 0.35);
      A.flash(tl, $('#jobs .job:nth-child(4)'), at('nothing', 28, 29.2), 1.06);
      A.fadeUp(tl, $('#cap'), at('response-time', 30, 30.96) - 0.2, { y: 10, d: 0.6 });
      A.pulse(tl, $('#wait'), cue.unb + 0.6, dur - cue.unb - 0.8, { to: 0.4 });
    },
  };
})(window);
