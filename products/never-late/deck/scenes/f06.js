/* F06 · Four questions with no answer (S2.1, S2.2)
   Three tangled threads with two locks; the four questions arrive two by two, each "?" shaking as it is
   asked; the Mars Pathfinder card; then the answer: a smaller language, written out as it is spoken. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, g } = D;
  const th = [130, 190, 250].map((y, i) => `<path d="M40 ${y} C 140 ${y - 40}, 200 ${y + 50}, 330 ${y - 10}" fill="none" stroke="${D.col(['pa', 'pb', 'pc'][i])}" stroke-width="3"/>`).join('');
  const lock = (x, y) => box(x - 12, y - 6, 24, 20, 's', { rx: 3, fo: 0.3 }) + `<path d="M${x - 7} ${y - 6} V${y - 13} a7 7 0 0 1 14 0 V${y - 6}" fill="none" stroke="${D.P.s}" stroke-width="2.5"/>`;
  const q = (k, x, y, s) => g(box(x, y, 270, 58, 'r', { fo: 0.06 }) + t(x + 14, y + 35, s, { s: 15 }) +
    g(t(x + 252, y + 37, '?', { a: 'middle', s: 24, c: 'r', w: 800 }), { cls: 'qm' }), { id: 'q' + k, cls: 'qc' });
  const CAP = 'Restrict programs until they have a mathematical model. Then prove things about the model.';
  G.SCENES.F06 = {
    title: 'Four questions with no answer',
    defaults: { duration: 33.12, cues: { q1: 5.6, q2: 10.64, mars: 14.56, ans: 21.88 } },
    svg: () =>
      g(th, { id: 'threads' }) + g(lock(180, 170), { id: 'lock0', cls: 'lock' }) + g(lock(250, 215), { id: 'lock1', cls: 'lock' }) +
      g(t(40, 300, 'threads · mutexes · queues · timers', { s: 14, c: 'd' }), { id: 'tlab' }) +
      q(0, 390, 90, 'How long can it wait for a lock') + q(1, 690, 90, 'Can two threads deadlock') +
      q(2, 390, 162, 'How big will the queue get') + q(3, 690, 162, 'How many threads will exist') +
      g(box(390, 250, 570, 70, 's', { fo: 0.08 }) + t(406, 278, 'Mars Pathfinder, 1997', { s: 16, w: 700 }) +
        t(406, 302, 'priority inversion stalled the lander until a watchdog reset it', { s: 14, c: 'p' }), { id: 'mars' }) +
      g(N.cap(CAP, 'a', 400), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 33.12;

      // opening: the threads draw on, the locks clamp onto them, the label names the toolkit
      A.draw(tl, $$('#threads path'), at('threads', 0, 0.64) - 0.4, { d: 0.9, stagger: 0.18 });
      sfx('whoosh', 0.3, 0.25);
      const tMut = at('mutexes', 0, 1.12);
      A.pop(tl, $('#lock0'), tMut, { from: 0.3, d: 0.4 });
      A.pop(tl, $('#lock1'), tMut + 0.2, { from: 0.3, d: 0.4 });
      sfx('snip', tMut, 0.3);
      A.fadeUp(tl, $('#tlab'), at('convenient', tMut, 2.04) - 0.2, { y: 8 });
      // "almost impossible to analyse": the locks rattle
      A.shake(tl, $$('.lock'), at('impossible', tMut, 3.64), 3);

      // the four questions, two by two; each "?" shakes as its question ends
      const ask = [['how', cue.q1, 'lock'], ['can', cue.q1 + 2, 'deadlock'], ['how', cue.q2, 'get'], ['how', cue.q2 + 1.5, 'be']];
      ask.forEach(([w, after, end], k) => {
        const tin = k % 2 ? at(w, after, after) - 0.1 : after;
        A.slideIn(tl, $('#q' + k), tin, { x: 30, d: 0.5 });
        const tq = at(end, tin, tin + 1.6) + 0.1;
        A.pop(tl, $('#q' + k + ' .qm'), tq - 0.15, { from: 1.8, d: 0.3, ease: 'power2.out' });
        A.shake(tl, $('#q' + k + ' .qm'), tq + 0.15, 4);
        sfx('blip', tq, 0.3);
      });

      // mars: the card rises; "the first question" lights card one; the watchdog resets it
      A.fadeUp(tl, $('#mars'), cue.mars, { y: 14, d: 0.6 });
      sfx('whoosh', cue.mars, 0.25);
      const tFirst = at('first', cue.mars, 17.8);
      A.flash(tl, $('#q0'), tFirst, 1.05);
      A.shake(tl, $('#q0 .qm'), tFirst + 0.45, 4);
      tl.to($('#mars rect'), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, at('stalled', tFirst, 18.56));
      A.flash(tl, $('#mars'), at('reset', tFirst, 20.84), 1.03);
      sfx('tick', at('reset', tFirst, 20.84), 0.3);
      A.pulse(tl, $$('#threads path'), 4.6, cue.ans - 4.8, { to: 0.55 });

      // ans: the questions step back; the answer is written out as it is spoken
      tl.to($$('.qc'), { opacity: 0.4, duration: 0.5, ease: 'power1.inOut' }, cue.ans);
      tl.to($('#mars'), { opacity: 0.6, duration: 0.5, ease: 'power1.inOut' }, cue.ans);
      tl.to($('#threads'), { opacity: 0.5, duration: 0.5, ease: 'power1.inOut' }, cue.ans);
      const cap = $('#cap text'), tR = at('restrict', cue.ans, 27.76), tThen = at('then', tR, 30.96);
      tl.set(cap, { clipPath: 'inset(0 100% 0 0)' }, 0);
      tl.to(cap, { clipPath: 'inset(0 39% 0 0)', duration: at('model', tR, 30.16) + 0.3 - tR, ease: 'none' }, tR - 0.1);
      tl.to(cap, { clipPath: 'inset(0 0% 0 0)', duration: Math.min(1.6, dur - tThen - 0.2), ease: 'none' }, tThen - 0.1);
      sfx('type', tR, 0.25);
      A.bob(tl, $$('.lock'), cue.ans + 0.4, tR - cue.ans - 0.5, 2);
      A.pulse(tl, $$('.qm'), tR, dur - tR - 0.1, { to: 0.4 });
    },
  };
})(window);
