/* F09 · A Task is not a thread (S3.1)
   The Task card builds on its words; the thread card is struck through; then a one-lane Timeline plays:
   a Release, a Job growing from its first statement to its return, a second one; the one wait point. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, line, g } = D;
  const T = TL();
  function TL() { return D.TL({ x: 40, y: 300, w: 920, t0: 0, t1: 40, lanes: [['sensor', 'pa']], lh: 70, tick: 10, lw: 90 }); }
  G.SCENES.F09 = {
    title: 'A Task is not a thread',
    defaults: { duration: 23.84, cues: { job: 14.08, wait: 19.12 } },
    svg: () =>
      g(box(40, 80, 330, 160, 'pa', { fo: 0.08 }), { id: 'card' }) +
      g(t(60, 112, 'Task', { s: 15, c: 'd', w: 700 }), { id: 'kTask' }) +
      g(t(60, 144, 'sensor', { s: 24, w: 800, m: 1 }), { id: 'kName' }) +
      g(t(60, 176, 'priority 5', { s: 15, c: 'p' }), { id: 'kPrio' }) +
      g(t(60, 202, 'body: fn sensor(cx)', { s: 15, c: 'p', m: 1 }), { id: 'kBody' }) +
      g(box(430, 100, 180, 110, 'd', { fo: 0.04, dash: 1 }) + t(520, 150, 'thread', { a: 'middle', s: 18, c: 'd' }) +
        g(t(520, 176, 'own stack, own loop', { a: 'middle', s: 12, c: 'd' }), { id: 'thSub' }), { id: 'thread' }) +
      g(line(440, 205, 600, 105, 'r', { sw: 3 }), { id: 'strike' }) +
      g(T.axis(), { id: 'axis' }) +
      g(T.rel(0, 0), { id: 'rel0' }) + g(T.rel(0, 20), { id: 'rel20' }) +
      g(T.job(0, 0.5, 6, { l: 'Job' }), { id: 'job1' }) + g(T.job(0, 20.5, 26, { l: 'Job' }), { id: 'job2' }) +
      g(t(T.X(0.5), 296, 'first statement', { s: 12, c: 'd' }), { id: 'lFirst' }) +
      g(t(T.X(6), 296, '→ return', { s: 12, c: 'd' }), { id: 'lRet' }) +
      g(N.cap('one wait point: the return', 'a', 470), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 23.84;

      // the Task card: its frame, then name, priority and body on their words
      A.pop(tl, $('#card'), 0.05, { from: 0.85, d: 0.5 });
      A.fadeUp(tl, $('#kTask'), at('task', 0, 0.16), { y: 8 });
      sfx('whoosh', 0.05, 0.25);
      A.fadeUp(tl, $('#kName'), at('sensor', 2, 3.12), { y: 8 });
      A.flash(tl, $('#kName'), at('name', 5, 5.84), 1.1);
      A.fadeUp(tl, $('#kPrio'), at('priority', 6, 6.64), { y: 8 });
      A.fadeUp(tl, $('#kBody'), at('body', 7, 7.68), { y: 8 });

      // not a thread: the thread card arrives, the red line strikes it, its "own stack, own loop" dims
      const tThread = at('thread', 8.5, 9.68);
      A.fadeIn(tl, $('#thread'), at('not', 8.5, 9.28) - 0.1, 0.45);
      A.draw(tl, $('#strike line'), tThread + 0.25, { d: 0.45, ease: 'power2.in' });
      sfx('snip', tThread + 0.6, 0.35);
      A.shake(tl, $('#thread'), tThread + 0.7, 4);
      A.flash(tl, $('#thSub'), at('stack', 10, 10.72), 1.08);
      A.flash(tl, $('#thSub'), at('loop', 11.5, 12.4), 1.08);

      // the Task card breathes while the card is talked about
      A.bob(tl, $('#card'), 0.7, 8.4, 2);
      tl.to($('#thread'), { opacity: 0.6, duration: 0.6 }, cue.job - 0.3);

      // a one-lane Timeline: a Release, then the Job runs from its first statement to its return
      A.draw(tl, $$('#axis line'), cue.job, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), cue.job + 0.2, 0.4);
      const tRel = at('job', cue.job, cue.job + 0.56);
      A.rel(tl, $('#rel0 .rel'), tRel, sfx);
      const tFirst = at('first', 16, 17.04), tRet = at('return', 18, 18.48);
      const run = at('run', cue.job, 15.52);
      A.jobs(tl, $('#job1 .job'), run, { d: tRet - run });
      A.fadeUp(tl, $('#lFirst'), tFirst - 0.1, { y: 6, d: 0.4 });
      A.fadeUp(tl, $('#lRet'), tRet - 0.05, { y: 6, d: 0.4 });
      sfx('pop', tRet, 0.25);

      // the second Release: the next Job runs straight through, no pause in the middle
      A.rel(tl, $('#rel20 .rel'), cue.wait, sfx);
      A.jobs(tl, $('#job2 .job'), cue.wait + 0.25, { d: at('middle', 20, 20.96) - cue.wait - 0.2 });

      // one wait point: the return. The return label and the caption breathe until the end.
      const tWait = at('wait', 21, 22.16);
      A.fadeUp(tl, $('#cap'), at('only', 21, 21.92) - 0.2, { y: 10 });
      A.flash(tl, $('#lRet'), tWait, 1.15);
      sfx('chime', at('return', 23, 23.52), 0.25);
      A.pulse(tl, $$('#job1 rect, #job2 rect'), at('middle', 20, 20.96) + 0.1, dur - 21.2, { to: 0.6 });
    },
  };
})(window);
