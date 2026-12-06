/* F18 · Pause and try: who runs next? (S5.4)
   The ladder with the bar at 7, H and M pending; the question and the 4 s countdown through the recorded silence;
   then the reveal on a Timeline: L finishes its section, the bar drops, H runs, then M; H waited one Critical Section. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, TL, ladder, g } = D;
  const TASKS = { 7: ['H', 'pa'], 5: ['M', 'pb'], 2: ['L', 'pc'] };
  const LO = { h: 36, w: 180, tasks: TASKS };
  const T = TL({ x: 420, y: 250, w: 540, t0: 0, t1: 10, lanes: [['H  7', 'pa'], ['M  5', 'pb'], ['L  2', 'pc']], lh: 50, tick: 2, lw: 60 });
  const ceilOnly = () => (/<g class="ceil"[\s\S]*?<\/g>/.exec(ladder(90, 90, Object.assign({ ceil: 7 }, LO))) || [''])[0];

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

  G.SCENES.F18 = {
    title: 'Pause and try: who runs next?',
    defaults: { duration: 31.543, cues: { pause: 10.12, rev: 15.543, one: 26.103 } },
    svg: () =>
      g(ceilOnly(), { id: 'ceil' }) +
      g(ladder(90, 90, Object.assign({ pend: [7, 5] }, LO)), { id: 'lad' }) +
      g(t(420, 110, 'L holds the Resource (bar at 7).', { s: 17 }), { id: 't1' }) +
      g(t(420, 140, 'H is released, then M.', { s: 17 }), { id: 't2' }) +
      g(t(420, 180, 'Who runs next?', { s: 22, c: 'a', w: 800 }), { id: 'q' }) +
      N.pause(1, 'Who runs next, and why?') +
      g(T.axis(), { id: 'axis' }) +
      g(T.rel(2, 0) + T.rel(0, 2) + T.rel(1, 2.5), { id: 'rels' }) +
      g(T.job(2, 0, 4, { cs: [1, 4] }) + T.job(0, 4, 6) + T.job(1, 6, 9) + T.job(2, 9, 10), { id: 'jobs' }) +
      g(t(T.X(4), 238, 'unlock', { a: 'middle', s: 12, c: 'ru', w: 700 }), { id: 'unlock' }) +
      g(T.span(2, 4, 'H waited one Critical Section', 'ru'), { id: 'span' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 31.543;
      const tk = L => $(`#lad .tk[data-l="${L}"]`), pend = L => $(`#lad .pend[data-l="${L}"]`);
      const greyLines = $$('#lad .rung').filter(r => +r.dataset.l <= 7).map(r => r.querySelector('line'));

      // opening: the ladder builds; "L is holding the Resource" — the bar rises to 7 and the rungs grey out
      A.draw(tl, $$('#lad .ladder > line'), 0.1, { d: 0.5 });
      A.fadeIn(tl, $$('#lad .rung'), 0.2, 0.3);
      tl.from($$('#lad .rung'), { x: -10, duration: 0.35, ease: 'power2.out', stagger: 0.05 }, 0.2);
      A.pop(tl, $$('#lad .tk'), 0.6, { from: 0.5, d: 0.4 });
      A.fadeUp(tl, $('#t1'), at('l', 1, 1.28), { y: 8, d: 0.5 });
      const tUp = at('holding', 1, 1.68);
      A.ceilUp(tl, $('#ceil .ceil'), tUp, sfx, { d: 0.8 });
      tl.to(greyLines, { opacity: 0.45, duration: 0.4 }, tUp + 0.5);
      tl.to($$('#lad .tk'), { opacity: 0.5, duration: 0.4 }, tUp + 0.5);
      tl.to($('#ceil rect'), { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('bar', 4, 4.56));

      // H is released, then M: their pending dots light; the question
      A.fadeUp(tl, $('#t2'), at('h', 5.5, 6.16), { y: 8, d: 0.5 });
      const tPH = at('released', 6, 6.72), tPM = at('m', 7, 7.68);
      A.pop(tl, pend(7), tPH, { d: 0.4, ease: 'back.out(3)' });
      sfx('tick', tPH, 0.3);
      A.pop(tl, pend(5), tPM, { d: 0.4, ease: 'back.out(3)' });
      sfx('tick', tPM, 0.3);
      A.fadeUp(tl, $('#q'), at('who', 8, 8.48), { y: 10, d: 0.5 });
      A.pulse(tl, [pend(7), pend(5)], tPM + 0.6, cue.rev - tPM - 0.3, { to: 0.35 });

      // pause: ring + spoken cue, 4 s countdown through the recorded silence
      A.pauseBeat(tl, ctx, cue.pause);

      // reveal: the Timeline plays. L ran and locked; H (2) and M (2.5) are released but can't start;
      // L finishes its section, unlocks, the bar drops; H runs, then M, then L's tail
      A.draw(tl, $$('#axis line'), cue.rev, { d: 0.5, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), cue.rev + 0.2, 0.4);
      sfx('whoosh', cue.rev, 0.25);
      const tSeven = at('seven', 16.5, 16.9), tFive = at('five', 18, 18.98), tSec = at('section', 21, 21.86);
      const tDrop = at('bar', 22, 22.86) - 0.15, tH = at('h', 23, 23.86), tM = at('m', 24.5, 25.3) - 0.45;
      const when = clock(tl, [[cue.rev + 0.4, 0], [tSeven, 2], [tFive, 2.5], [tSec + 0.3, 4], [tH, 4], [tM, 6], [cue.one - 0.2, 9], [cue.one + 0.3, 10]], items($$('#jobs .job')));
      const rels = $$('#rels .rel');
      [0, 2, 2.5].forEach((v, k) => A.rel(tl, rels[k], when(v) - 0.05, sfx));
      // "Seven isn't above seven, and five isn't either": each pending Task is refused by the bar
      A.shake(tl, tk(7), tSeven + 0.3, 4);
      A.shake(tl, tk(5), tFive + 0.2, 4);
      // unlock: the bar drops and the rungs come back
      A.pop(tl, $('#unlock'), tSec + 0.35, { from: 0.6, d: 0.4 });
      A.ceilDown(tl, $('#ceil .ceil'), tDrop, sfx, { d: 0.55 });
      tl.to(greyLines, { opacity: 1, duration: 0.4 }, tDrop + 0.2);
      tl.to($$('#lad .tk'), { opacity: 1, duration: 0.4 }, tDrop + 0.2);
      // H runs, then M: each pending dot goes out as its Task starts
      A.fadeOut(tl, pend(7), tH, 0.3);
      A.flash(tl, tk(7), tH, 1.2);
      A.fadeOut(tl, pend(5), tM, 0.3);
      A.flash(tl, tk(5), tM, 1.2);

      // H waited exactly one Critical Section
      A.draw(tl, $('#span path'), cue.one, { d: 0.5 });
      A.fadeUp(tl, $('#span text'), cue.one + 0.2, { y: 6, d: 0.45 });
      sfx('pop', cue.one, 0.25);
      tl.to($('#jobs .cs'), { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at('one', 27, 27.54));
      A.flash(tl, $('#jobs .job:nth-child(3)'), at('m', 29, 29.46), 1.05);
      A.bob(tl, $('#span'), cue.one + 1.2, dur - cue.one - 1.4, 2);
    },
  };
})(window);
