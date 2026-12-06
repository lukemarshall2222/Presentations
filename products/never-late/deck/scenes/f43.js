/* F43 · The ceiling at work (S12.3)
   Two Timelines on one clock, mutex above and SRP below. The releases land as they are named; the mutex world plays
   (alpha blocks ✗, mid barges in, alpha done at ~18); then the SRP world plays beside a small ladder: the Ceiling Bar
   is up while beta holds the state, alpha's and mid's pending dots pulse, beta unlocks at 12 (the bar drops), alpha
   runs 12–13, mid 13–18. Then the 2 ms blocking span, the in_cs note, the invariant. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, cross, TL, ladder, g } = D;
  const L = [['alpha 7', 'pa'], ['mid 6', 'pb'], ['beta 5', 'pc']];
  const TA = TL({ x: 40, y: 70, w: 600, t0: 8, t1: 20, lanes: L, lh: 38, tick: 2, lw: 80 });
  const TB = TL({ x: 40, y: 290, w: 600, t0: 8, t1: 20, lanes: L, lh: 38, tick: 2, lw: 80 });
  const rels = (T, k) => g(T.rel(2, 9), { cls: `r9 r${k}` }) + g(T.rel(0, 10), { cls: `r10 r${k}` }) + g(T.rel(1, 11), { cls: `r11 r${k}` });

  G.SCENES.F43 = {
    title: 'The ceiling at work',
    defaults: { duration: 41.68, cues: { mutex: 11.36, srp: 19.44, block: 30.72, inv: 37.56 } },
    svg: () =>
      g(t(40, 62, 'with a mutex', { s: 14, c: 'r', w: 700 }), { id: 'labA' }) + g(TA.axis(), { id: 'axA' }) + rels(TA, 'A') +
      g(t(40, 282, 'with SRP', { s: 14, c: 'g', w: 700 }), { id: 'labB' }) + g(TB.axis(), { id: 'axB' }) + rels(TB, 'B') +
      // the mutex world
      g(TA.job(2, 9, 10, { cs: [9, 10] }), { id: 'mb1' }) + g(TA.job(0, 10, 10.3), { id: 'ma1' }) +
      g(cross(TA.X(10.3) + 10, TA.by(0) + 15, 'r', 15), { id: 'mx' }) +
      g(TA.job(2, 10.3, 11, { cs: [10.3, 11] }), { id: 'mb2' }) + g(TA.job(1, 11, 16), { id: 'mm' }) +
      g(TA.job(2, 16, 17.3, { cs: [16, 17.3] }), { id: 'mb3' }) + g(TA.job(0, 17.3, 18.3), { id: 'ma2' }) +
      g(t(TA.X(18.3) + 8, TA.by(0) + 15, 'done at ~18', { s: 12, c: 'r', w: 700 }), { id: 'mdone' }) +
      // the SRP world
      g(TB.job(2, 9, 12, { cs: [9, 12] }), { id: 'sb' }) + g(TB.job(0, 12, 13), { id: 'sa' }) + g(TB.job(1, 13, 18), { id: 'sm' }) +
      g(t(TB.X(13) + 8, TB.by(0) + 15, 'done at 13', { s: 12, c: 'g', w: 700 }), { id: 'sdone' }) +
      g(ladder(790, 290, { h: 26, w: 120, ceil: 7, cl: 'Ceiling', tasks: { 7: ['alpha', 'pa'], 6: ['mid', 'pb'], 5: ['beta', 'pc'] }, pend: [7, 6] }).replace(/font-size="1[23]"/g, 'font-size="11"'), { id: 'lad' }) +
      g(TB.span(10, 12, 'blocking 2 ms', 'ru'), { id: 'span' }) +
      g(t(680, 110, 'in_cs flag: beta sets it during\nits section; alpha reads it.\nThe demo reports the count\nas blocked_releases.', { s: 13, c: 'p' }), { id: 'note' }) +
      g(t(680, 220, 'resource in_cs: u32 = 0', { s: 12, m: 1 }), { cls: 'inv' }) +
      g(t(680, 238, '    invariant |v: u32| v@ <= 1;', { s: 12, m: 1, c: 'l' }), { cls: 'inv' }) +
      g(t(680, 258, 'optional: for the prover, later', { s: 12, c: 'd' }), { cls: 'inv' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 41.68;
      // grow a job from a to b in video time (the Timeline plays in time order on its own clock)
      const run = (el, a, b) => tl.from(el.querySelectorAll('rect'), { scaleX: 0, svgOrigin: `${el.querySelector('.job').dataset.x} 0`, duration: b - a, ease: 'none' }, a);

      // opening: both Timelines, then the three releases as they are named
      A.draw(tl, $$('#axA line, #axB line'), 0.1, { d: 0.6, stagger: 0.01 });
      A.fadeIn(tl, $$('#axA text, #axB text'), 0.4, 0.5);
      A.fadeUp(tl, $('#labA'), at('mutex', 1, 3.2) - 0.1, { y: 6 });
      A.fadeUp(tl, $('#labB'), at('ceiling', 0, 0.72), { y: 6 });
      sfx('whoosh', 0.1, 0.25);
      const lanes = i => [$$('#axA text')[i], $$('#axB text')[i]];
      const r9 = at('nine', 4, 5.84), r10 = at('ten', r9, 7.84), r11 = at('eleven', r10, 10.4);
      A.flash(tl, lanes(2), at('beta', 3.5, 4.16), 1.15);
      A.rel(tl, $$('.r9'), r9, sfx);
      A.flash(tl, lanes(0), at('alpha', r9, 6.84), 1.15);
      A.rel(tl, $$('.r10'), r10, sfx);
      A.flash(tl, lanes(1), at('mid', r10, 9.76), 1.15);
      A.rel(tl, $$('.r11'), r11, sfx);

      // mutex: beta locks; alpha preempts, blocks on the lock ✗; beta goes on; mid barges in; beta, then alpha, finish
      const m = cue.mutex, bl = at('blocks', m, 12.8), mid = at('mid', bl, 14.08), e18 = at('eighteen', mid, 18.36);
      run($('#mb1'), m + 0.15, bl - 0.55);
      run($('#ma1'), bl - 0.55, bl - 0.1);
      A.fail(tl, $('#mx'), bl, sfx);
      run($('#mb2'), bl + 0.1, mid - 0.15);
      run($('#mm'), mid, mid + 2.2);
      sfx('whoosh', mid, 0.2);
      run($('#mb3'), mid + 2.25, mid + 2.95);
      run($('#ma2'), mid + 3.0, e18 - 0.3);
      A.fadeUp(tl, $('#mdone'), e18 - 0.1, { y: 6, d: 0.4 });
      A.pulse(tl, $('#mx'), bl + 0.8, cue.srp - bl - 1, { to: 0.4 });

      // srp: the ladder; beta takes the state and the Ceiling Bar rises; alpha and mid stay pending
      const s = cue.srp, lad = $('#lad');
      A.fadeIn(tl, lad.querySelectorAll('.ladder > line, .rung'), s, 0.5);
      A.fadeIn(tl, lad.querySelectorAll('.tk'), s + 0.2, 0.5);
      A.ceilUp(tl, lad.querySelector('.ceil'), s + 0.3, sfx);
      const unl = at('unlocks', s, 24.88);
      run($('#sb'), s + 0.3, unl);
      const tkB = lad.querySelector('.tk[data-l="5"]'), tkA = lad.querySelector('.tk[data-l="7"]'), tkM = lad.querySelector('.tk[data-l="6"]');
      A.glow(tl, tkB, s + 0.8, { repeat: 2 });
      const pA = lad.querySelector('.pend[data-l="7"]'), pM = lad.querySelector('.pend[data-l="6"]');
      const na = at('alpha', s, 21), nm = at('mid', na, 21.52);
      A.pop(tl, pA, na, { d: 0.35 });
      A.pop(tl, pM, nm, { d: 0.35 });
      sfx('pop', na, 0.25);
      A.pulse(tl, [pA, pM], nm + 0.4, unl - nm - 0.4, { to: 0.3 });
      // beta unlocks at 12: the bar drops, the rungs brighten; alpha runs at once and is done at 13
      A.ceilDown(tl, lad.querySelector('.ceil'), unl, sfx);
      tl.to(lad.querySelectorAll('.rung line, .tk rect, .tk text'), { opacity: 1, duration: 0.4 }, unl + 0.2);
      const aRun = unl + 0.45, th = at('thirteen', unl, 28.24);
      A.fadeOut(tl, pA, aRun, 0.3);
      A.glow(tl, tkA, aRun, { repeat: 2 });
      run($('#sa'), aRun, th - 0.35);
      A.pass(tl, $('#sdone'), th - 0.05, sfx);
      const mr = at('then', th, 29.2);
      A.fadeOut(tl, pM, mr, 0.3);
      A.glow(tl, tkM, mr, { repeat: 2 });
      run($('#sm'), mr, mr + 1.4);

      // block: alpha's blocking is 2 ms, whatever mid does; the demo counts it via the in_cs flag
      const b = cue.block;
      A.draw(tl, $('#span path'), b, { d: 0.5 });
      A.fadeIn(tl, $('#span text'), b + 0.3, 0.4);
      sfx('snip', b, 0.25);
      A.flash(tl, $('#span text'), at('two', b, 31.76), 1.15);
      A.glow(tl, $('#sm rect'), at('whatever', b, 32.96), { from: 0.6, repeat: 2 });
      A.fadeUp(tl, $('#note'), at('demo', b, 34.56) - 0.1, { y: 8 });
      A.bob(tl, $('#span'), b + 1.2, cue.inv - b - 1.4, 2);

      // inv: a Resource can carry an invariant, for the prover, later
      const inv = $$('.inv');
      A.slideIn(tl, inv[0], cue.inv, { x: -12 });
      sfx('type', cue.inv, 0.25);
      A.slideIn(tl, inv[1], at('invariant', cue.inv, 39.12) - 0.1, { x: -12 });
      A.fadeUp(tl, inv[2], at('prover', cue.inv, 40.24) - 0.1, { y: 6 });
      A.pulse(tl, $('#sdone'), th + 1, dur - th - 1.3, { to: 0.5 });
    },
  };
})(window);
