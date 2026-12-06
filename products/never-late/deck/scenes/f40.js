/* F40 · Two Tasks collide (S11.6)
   Offset 5: the Timeline plays, slow runs 5–8 and no tick lands inside. Offset 8: slow starts at 8, tick's Release at 10
   lands inside; slow pauses, tick runs, slow resumes (the block splits) while the Terminal prints s, T, S.
   Then the swap note, the by-hand response times term by term with a ✓, and the budget note. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, tty, TL, check, g, P } = D;
  const TA = TL({ x: 40, y: 70, w: 600, t0: 0, t1: 30, lanes: [['tick', 'pa'], ['slow', 'pc']], lh: 44, tick: 5, lw: 60 });
  const TB = TL({ x: 40, y: 230, w: 600, t0: 0, t1: 30, lanes: [['tick', 'pa'], ['slow', 'pc']], lh: 44, tick: 5, lw: 60 });

  function reveal(tl, el, pts) {
    const n = el.textContent.length;
    let W = 0;
    try { W = el.getComputedTextLength(); } catch (e) { W = 0; }
    const frac = k => (k >= n ? 1 : W > 0 ? el.getSubStringLength(0, k) / W : k / n);
    const ins = k => `inset(-30% ${(100 - frac(k) * 100 - (k >= n ? 3 : 0)).toFixed(2)}% -30% -3%)`;
    pts.forEach(([k, at, d], i) => i
      ? tl.to(el, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at)
      : tl.fromTo(el, { clipPath: ins(0) }, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at));
  }
  const ul = (id, x) => `<rect id="${id}" x="${x}" y="288" width="13" height="3" rx="1" fill="${P.a}"/>`;

  G.SCENES.F40 = {
    title: 'Two Tasks collide',
    defaults: { duration: 49.04, cues: { eight: 13.52, swap: 25.2, hand: 32.4, bud: 40.16 } },
    svg: () =>
      g(t(40, 62, 'offset 5', { s: 13, c: 'a', w: 700 }), { id: 'labA' }) + g(TA.axis(), { id: 'axA' }) +
      [0, 10, 20].map(v => g(TA.rel(0, v), { id: 'aR' + v }) + g(TA.job(0, v, v + 1), { id: 'aT' + v })).join('') +
      g(TA.rel(1, 5), { id: 'aRs' }) + g(TA.job(1, 5, 8), { id: 'aS' }) +
      g(t(40, 222, 'offset 8', { s: 13, c: 'a', w: 700 }), { id: 'labB' }) + g(TB.axis(), { id: 'axB' }) +
      [0, 10, 20].map(v => g(TB.rel(0, v), { id: 'bR' + v }) + g(TB.job(0, v, v + 1), { id: 'bT' + v })).join('') +
      g(TB.rel(1, 8), { id: 'bRs' }) + g(TB.job(1, 8, 10), { id: 'bS1' }) + g(TB.job(1, 11, 12), { id: 'bS2' }) + g(TB.brk(1, 8, 12), { id: 'brk' }) +
      g(tty(680, 230, 280, 80, [[['s', 'pc'], [' T ', 'pa'], ['S', 'pc']]], { s: 22 }) + ul('uls', 694) + ul('ulT', 720.4) + ul('ulS', 746.8), { id: 'term' }) +
      g(t(680, 350, 'priorities swapped:', { s: 14, c: 'a', w: 700 }), { id: 'sw1' }) +
      g(t(680, 374, 's S T  · tick 1 ms late (10 → 11)', { s: 14, m: 1, c: 'p' }), { id: 'sw2' }) +
      g(t(680, 70, 'by hand, with the 3 ms of work', { s: 13, c: 'd', it: 1 }), { id: 'h0' }) +
      g(t(680, 98, 'R_tick = 1', { s: 16, m: 1, c: 'pa' }), { id: 'h1' }) +
      g(t(680, 124, 'R_slow = 3 → 4 → 4', { s: 16, m: 1, c: 'pc' }), { id: 'h2' }) +
      g(check(900, 124), { id: 'hck' }) +
      g(t(40, 430, 'budget 2 ms, loop still 3 ms:  QEMU → clean  ·  board → END_JOB, S never prints', { s: 14, c: 'p' }), { id: 'bud' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 49.04;
      const job = (id, t0, d) => A.jobs(tl, $('#' + id + ' .job'), t0, { d, ease: 'none' });
      const rel = (id, t0, s) => A.rel(tl, $('#' + id + ' .rel'), t0, s ? sfx : null);

      // ---- offset 5: the empty Timeline, the lanes named, then it plays
      const axA = $('#axA'), axAt = axA.querySelectorAll('text');
      A.draw(tl, axA.querySelectorAll('line'), 0.15, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, [...axAt].slice(2), 0.4, 0.4);
      A.fadeIn(tl, axAt[0], 0.3, 0.4);
      A.pop(tl, axAt[1], at('slow', 1, 1.68) - 0.1, { from: 0.5, d: 0.4 });
      A.flash(tl, axAt[1], at('work', 4, 5.76), 1.15);
      A.flash(tl, axAt[0], at('tick', 6, 6.8), 1.15);
      A.pop(tl, $('#labA'), at('offset', 7, 8.12) - 0.1, { from: 0.5, d: 0.4 });
      sfx('whoosh', 0.15, 0.25);
      const rate = 5, t5 = at('five', 9.5, 10.32) - 0.1, wA = v => t5 + (v - 5) / rate;
      [0, 10, 20].forEach(v => { rel('aR' + v, wA(v), v === 0); job('aT' + v, wA(v), 1 / rate); });
      rel('aRs', wA(5), true);
      job('aS', wA(5), 3 / rate);
      A.flash(tl, $('#aS'), at('inside', 11, 12.52), 1.08);

      // ---- offset 8: the second Timeline; slow starts, tick's Release at 10 lands inside, tick preempts
      const axB = $('#axB');
      A.pop(tl, $('#labB'), cue.eight, { from: 0.5, d: 0.4 });
      A.draw(tl, axB.querySelectorAll('line'), cue.eight + 0.05, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, axB.querySelectorAll('text'), cue.eight + 0.15, 0.4);
      sfx('whoosh', cue.eight, 0.25);
      A.fadeUp(tl, $('#term'), cue.eight + 0.3, { y: 10, d: 0.4 });
      rel('bR0', cue.eight + 0.35, false);
      job('bT0', cue.eight + 0.4, 0.25);
      const tS = at('eight', cue.eight, 14.0) + 0.3;
      rel('bRs', tS, true);
      job('bS1', tS + 0.1, 1.0);
      const termTxt = $('#term .tr text');
      sfx('type', tS + 0.1, 0.3);
      const t10 = at('ten', tS, 15.52);
      rel('bR10', t10, true);
      A.flash(tl, $('#bS1'), at('middle', t10, 16.48), 1.12);
      const tPre = at('higher', t10, 18.92);
      job('bT10', tPre, 0.6);
      const tResume = tPre + 0.75;
      job('bS2', tResume, 0.5);
      A.fadeIn(tl, $('#brk'), at('preempts', tPre, 20.32), 0.4);
      rel('bR20', tResume + 1.0, false);
      job('bT20', tResume + 1.05, 0.25);
      // the Terminal prints T while tick runs, then S as slow finishes
      reveal(tl, termTxt, [[1, tS + 0.1, 0.05], [3, tPre + 0.35, 0.05], [5, tResume + 0.5, 0.05]]);
      sfx('type', tPre + 0.35, 0.3);
      sfx('type', tResume + 0.5, 0.3);
      // the T between slow's start and end markers
      const tT = at('t', tResume, 22.24);
      const pop = (id, tt) => tl.from('#' + id, { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.3, ease: 'back.out(2)' }, tt);
      pop('ulT', tT - 0.05);
      A.flash(tl, $('#term .tr'), tT - 0.05, 1.06);
      pop('uls', at('start', tT, 23.44) - 0.05);
      pop('ulS', at('end', tT, 24.0) - 0.05);

      // ---- swap the priorities: the T moves after the S, 1 ms late
      A.fadeUp(tl, $('#sw1'), cue.swap, { y: 8, d: 0.45 });
      reveal(tl, $('#sw2 text'), [[5, at('moves', cue.swap, 27.04) - 0.1, 0.45], [33, at('one', cue.swap, 28.8) - 0.1, 0.9]]);
      sfx('type', at('moves', cue.swap, 27.04), 0.25);

      // ---- by hand: R_tick = 1; R_slow = 3 → 4 → 4 ✓
      A.fadeUp(tl, $('#h0'), cue.hand, { y: 8, d: 0.45 });
      const h1 = $('#h1 text'), h2 = $('#h2 text');
      reveal(tl, h1, [[8, at("tick's", cue.hand, 33.32) - 0.1, 0.35], [10, at('one', cue.hand, 34.64) - 0.05, 0.2]]);
      const tFour2 = at('four', at('stays', cue.hand, 38.88), 39.36);
      reveal(tl, h2, [[8, at("slow's", cue.hand, 35.44) - 0.1, 0.35], [10, at('three', cue.hand, 36.4) - 0.05, 0.2],
        [14, at('four', cue.hand, 37.44) - 0.05, 0.3], [18, tFour2 - 0.05, 0.3]]);
      A.pass(tl, $('#hck'), tFour2 + 0.35, sfx);

      // ---- budget 2 ms: clean on QEMU, cut on the board (the closing S never prints)
      const bud = $('#bud text');
      reveal(tl, bud, [[30, cue.bud + 0.1, 0.6], [44, at('qemu', cue.bud, 42.48) - 0.1, 0.5], [bud.textContent.length, at('board', cue.bud, 45.12) - 0.1, 1.0]]);
      const tNever = at('s', at('closing', cue.bud, 47.12), 47.6);
      tl.to('#ulS', { fill: P.r, duration: 0.25 }, tNever);
      A.shake(tl, $('#term .tr'), tNever, 3);
      sfx('blip', tNever, 0.35);

      // idle: the T underline breathes through the swap, the ✓ bobs, the bud line pulses to the end
      A.pulse(tl, $('#ulT'), at('end', tT, 24.0) + 0.5, cue.hand - at('end', tT, 24.0) - 0.6, { to: 0.35 });
      A.bob(tl, $('#hck'), tFour2 + 0.9, dur - tFour2 - 1.2, 2);
    },
  };
})(window);
