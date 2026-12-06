/* F14 · Pause and try: R for C (S4.4)
   The question (C's row glows), the 4-second countdown through the recorded silence, then the reveal:
   R_C iterates 5 → 9 → 9 term by term while C's window grows on the Timeline; ✓ and slack 31; the variations. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, g, box, check } = D;
  const T = D.TL({ x: 400, y: 120, w: 560, t0: 0, t1: 40, lanes: [['A', 'pa'], ['B', 'pc'], ['C', 'pb']], lh: 52, tick: 10, lw: 40 });
  const RC = 'R_C: 5 → 5 + 1 + 3 = 9 → 9';
  const V1 = 'C = 12:  12 → 12 + 2 + 3 = 17 → 17  ✓';

  // reveal a one-line <text> left to right in chunks: cuts = [[chars shown, time], …]
  function typer(tl, el, cuts, d = 0.3) {
    const L = el.textContent.length;
    let bx = null;
    try { bx = el.getBBox(); } catch (e) { /* no layout */ }
    const right = k => {
      if (k >= L) return 0;
      try {
        const x = el.getStartPositionOfChar(k).x;
        if (bx && bx.width > 0) return Math.max(0, Math.min(100, 100 - (x - bx.x) / bx.width * 100));
      } catch (e) { /* fall through */ }
      return 100 - k / L * 100;
    };
    tl.set(el, { clipPath: 'inset(0% 100% 0% 0%)' }, 0);
    cuts.forEach(([k, at]) => tl.to(el, { clipPath: `inset(0% ${right(k).toFixed(2)}% 0% 0%)`, duration: d, ease: 'power1.out' }, at));
  }

  G.SCENES.F14 = {
    title: 'Pause and try: R for C',
    defaults: { duration: 41.246, cues: { pause: 10.24, rev: 15.726, var: 32.766 } },
    svg: () =>
      g(box(36, 180, 304, 30, 'a', { fo: 0.08, op: 0.8 }), { id: 'hi' }) +
      g(N.tbl(40, 120, [{ w: 60 }, { w: 60, a: 'middle' }, { w: 60, a: 'middle' }, { w: 60, a: 'middle' }, { w: 60, a: 'middle' }],
        [['Task', 'P', 'T', 'C', 'D'], ['pa|A', '7', '10', '1', '10'], ['pc|B', '5', '20', '3', '20'], ['pb|C', '2', '40', '5', '40']], { s: 15 }), { id: 'tbl' }) +
      g(t(40, 250, 'R_C = ?', { s: 22, c: 'pb', m: 1, w: 700 }), { id: 'q' }) +
      N.pause(1, 'C has work 5, period 40. Its worst-case response time?') +
      g(T.axis(), { id: 'axis' }) +
      g(T.win(2, 0, 9), { id: 'win' }) +
      g(T.rel(2, 0), { id: 'relC' }) + g(T.rel(0, 0), { id: 'relA' }) + g(T.rel(1, 0), { id: 'relB' }) +
      g(T.rel(0, 10) + T.rel(0, 20) + T.rel(0, 30) + T.rel(1, 20), { id: 'relMore' }) +
      g(T.job(0, 0, 1), { id: 'jA' }) + g(T.job(1, 1, 4), { id: 'jB' }) + g(T.job(2, 4, 9), { id: 'jC' }) + g(T.job(0, 10, 11), { id: 'jA2' }) +
      g(T.dl(2, 40), { id: 'dl' }) +
      g(t(40, 300, RC, { s: 16, c: 'pb', m: 1, w: 700 }), { id: 'rc' }) +
      g(check(330, 302), { id: 'ck' }) +
      g(t(40, 326, 'slack 31 · all three schedulable', { s: 14, c: 'g' }), { id: 'slack' }) +
      g(t(40, 380, V1, { s: 14, m: 1, c: 'p' }), { id: 'v1' }) +
      g(t(40, 404, 'B = 9:   R_B = 10; C: 5 → 15 → 16 → 16  ✓', { s: 14, m: 1, c: 'p' }), { id: 'v2' }) +
      g(t(40, 440, 'three Tasks or thirty: the same few lines', { s: 14, c: 'd' }), { id: 'v3' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 41.246;

      // the question: the table, C's row glows, A and B above it, R_C = ?
      const rows = $$('#tbl .trow');
      A.fadeIn(tl, $('#tbl > line'), 0.1, 0.4);
      rows.forEach((r, k) => tl.from(r, { opacity: 0, x: -10, duration: 0.35, ease: 'power2.out' }, 0.15 + k * 0.15));
      sfx('flip', 0.15, 0.3);
      const tC = at('c', 1, 1.36);
      A.fadeIn(tl, $('#hi'), tC, 0.4);
      A.flash(tl, rows[3], at('five', 1.5, 2), 1.06);
      A.flash(tl, rows[1], at('a', 5.5, 5.68), 1.08);
      A.flash(tl, rows[2], at('b', 6, 6.32), 1.08);
      A.pulse(tl, $('#hi'), tC + 0.5, 6.4, { to: 0.45 });
      A.pop(tl, $('#q'), at('what\'s', 7, 7.68), { from: 0.5, d: 0.45 });
      sfx('pop', at('what\'s', 7, 7.68), 0.3);

      // pause: the ring counts 4 → 1 through the recorded silence; only R_C = ? breathes
      const gap = A.pauseBeat(tl, ctx, cue.pause);
      A.pulse(tl, $('#q'), cue.pause + 0.6, gap.at + gap.d - cue.pause - 0.6, { to: 0.5 });

      // the reveal: start at five, C's window opens
      tl.to($('#q'), { opacity: 0.35, duration: 0.4 }, cue.rev + 0.05);
      A.draw(tl, $$('#axis line'), cue.rev, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), cue.rev + 0.15, 0.4);
      sfx('whoosh', cue.rev, 0.25);
      const t5 = at('five', 16, 16.526);
      A.rel(tl, $('#relC .rel'), at('start', 15.5, 15.726) + 0.25);
      const win = $('#win rect'), wo = `${T.X(0)} 0`;
      tl.fromTo(win, { scaleX: 0, svgOrigin: wo }, { scaleX: 5 / 9, svgOrigin: wo, duration: 0.6, ease: 'power2.out' }, t5);
      // in five, one A and one B can land
      const tA = at('a', 19, 19.246), tB = at('b', 19.5, 20.126);
      A.rel(tl, $('#relA .rel'), tA - 0.15, sfx);
      A.jobs(tl, $('#jA .job'), tA, { d: 0.4 });
      A.rel(tl, $('#relB .rel'), tB - 0.15, sfx);
      A.jobs(tl, $('#jB .job'), tB, { d: 0.6 });
      // five plus one plus three is nine: the window widens, C's own Job runs to 9
      const tP1 = at('one', 22.2, 22.366), tP3 = at('three', 22.9, 23.006), t9 = at('nine', 23.5, 23.726);
      tl.to(win, { scaleX: 1, svgOrigin: wo, duration: 0.6, ease: 'power2.out' }, t9);
      A.jobs(tl, $('#jC .job'), t9 - 0.1, { d: 0.9 });
      sfx('pop', t9, 0.3);
      // in nine, still one of each: the next Releases all fall outside the window
      const tStill = at('still', 25, 25.646);
      $$('#relMore .rel').forEach((r, k) => A.rel(tl, r, at('nine', 24.7, 24.846) + 0.1 + k * 0.15));
      A.jobs(tl, $('#jA2 .job'), at('nine', 24.7, 24.846) + 0.25, { d: 0.3 });
      tl.to(win, { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('each', 26, 26.126));
      typer(tl, $('#rc text'), [[6, t5], [10, at('five', 21, 21.566)], [14, tP1], [18, tP3], [22, t9], [26, tStill]]);

      // so nine, thirty-one to spare, all three schedulable
      A.pass(tl, $('#ck'), at('so', 27, 27.166), sfx);
      tl.from($('#dl'), { y: -20, opacity: 0, duration: 0.4, ease: 'bounce.out' }, at('thirty-one', 27.8, 28.086) - 0.1);
      A.fadeUp(tl, $('#slack'), at('thirty-one', 27.8, 28.086), { y: 8 });
      const tAll = at('all', 30, 30.286);
      rows.slice(1).forEach((r, k) => A.flash(tl, r, tAll + k * 0.15, 1.06));
      A.flash(tl, $('#slack'), at('schedulable', 31, 31.526), 1.05);

      // the variations: C = 12 types in on its words; then B = 9; then the same few lines
      const v1 = $('#v1 text');
      typer(tl, v1, [[9, at('give', 32.5, 32.766)], [V1.indexOf('='), at('answer', 35, 35.246)], [V1.length, at('seventeen', 35.5, 35.806)]]);
      sfx('type', at('give', 32.5, 32.766), 0.25);
      A.fadeUp(tl, $('#v2'), at('seventeen', 35.5, 35.806) + 0.7, { y: 8 });
      A.fadeUp(tl, $('#v3'), at('three', 37, 37.086), { y: 8 });
      A.pulse(tl, $('#v3'), at('same', 39, 39.406) - 0.3, dur - 39.2, { to: 0.55 });
      A.bob(tl, $('#ck'), 28.0, 4.2, 2);
    },
  };
})(window);
