/* F18 · The right Job runs (S4.2)
   The Priority Ladder (H 6, M 4, L 2) and a three-lane Timeline that plays in time order:
   L is released and runs, locks (the Ceiling Bar rises); H is released and blocked once (amber span)
   until L unlocks (the bar falls); then H, M, and L resumes last (a LIFO arc). Then five scheduler
   function pills get a Verus ✓ and a Lean ✓, and three Evidence Cards land. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, pill, line, g, check, TL, ladder, ecard } = D;
  const T = TL({ x: 380, y: 66, w: 590, t0: 0, t1: 12, lanes: [['H 6', 'pa'], ['M 4', 'pb'], ['L 2', 'pc']], lh: 44, tick: 2, lw: 56 });
  const lx = 90, ly = 76, lh = 24;
  const Ly = L => ladder.y(ly, L, lh);
  const FNS = ['select', 'start', 'lock', 'unlock', 'finish_top'];
  // the Ceiling Bar over rungs 1..6, as a .ceil group (rect, line, label) so it can rise and fall
  const ceil = () => `<g class="ceil" data-l="6"><rect x="${lx - 6}" y="${Ly(6) - lh * 0.42}" width="202" height="${Ly(1) - Ly(6) + lh * 0.84}" rx="6" fill="${P.ru}" fill-opacity=".14" stroke="${P.ru}" stroke-width="2"/>` +
    line(lx - 14, Ly(6) - lh * 0.42, lx + 204, Ly(6) - lh * 0.42, 'ru', { sw: 4 }) + t(lx + 210, Ly(6) - lh * 0.42 + 5, 'ceiling', { s: 12, c: 'ru', w: 700 }) + '</g>';
  // L's preemption, resumed last: a dashed arc on L's lane from where it stopped (3) to where it resumes (9)
  const lifo = () => {
    const x1 = T.X(3) + 4, x2 = T.X(9) - 4, y = T.by(2) - 3, cx = x2 - 40, cy = y - 18;
    const a = Math.atan2(y - cy, x2 - cx), h = 9;
    const pts = [[x2, y], [x2 - h * Math.cos(a - 0.45), y - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y - h * Math.sin(a + 0.45)]];
    return `<path d="M${x1} ${y} C${x1 + 40} ${cy}, ${cx} ${cy}, ${x2 - 4} ${y - 2}" fill="none" stroke="${P.pc}" stroke-width="2"/>` +
      `<polygon points="${pts.map(q => q.map(D.n1).join(',')).join(' ')}" fill="${P.pc}"/>`;
  };

  G.SCENES.F18 = {
    title: 'The right Job runs',
    defaults: { duration: 35.76, cues: { lock: 7.92, h: 13.2, order: 19.52, fns: 26.8, cards: 33.56 } },
    svg: () =>
      g(ceil(), { id: 'ceil' }) +
      g(ladder(lx, ly, { h: lh, w: 190, tasks: { 6: ['H', 'pa'], 4: ['M', 'pb'], 2: ['L', 'pc'] } }), { id: 'lad' }) +
      g(T.axis(), { id: 'axis' }) +
      g(T.rel(2, 0), { id: 'relL' }) + g(T.job(2, 0, 3, { cs: [1.5, 3] }), { id: 'jobL1' }) +
      g(t(T.X(2.25), T.Y(2) + 8, 'section', { a: 'middle', s: 11, c: 'ru' }), { id: 'sec' }) +
      g(T.rel(0, 2), { id: 'relH' }) + g(T.brk(0, 2, 3, 'a').replace('stroke-width="1.5"', 'stroke-width="2"'), { id: 'brk' }) +
      g(t(T.X(2.5), T.Y(0) + 1, 'blocked once', { a: 'middle', s: 11, c: 'a', w: 700 }), { id: 'blk' }) +
      g(T.job(0, 3, 6), { id: 'jobH' }) + g(T.rel(1, 4), { id: 'relM' }) + g(T.job(1, 6, 9), { id: 'jobM' }) + g(T.job(2, 9, 11), { id: 'jobL2' }) +
      g(lifo(), { id: 'lifo' }) +
      g(t(T.X(9), 254, 'preempted Jobs resume last in, first out', { a: 'middle', s: 13, c: 'p' }), { id: 'lifoT' }) +
      g(FNS.map((f, i) => `<g class="fp">` + pill(60 + i * 182, 282, f, 'ru', { s: 13, m: 1, w: 120 }) + '</g>' +
        `<g class="cv">${check(196 + i * 182, 303, 've', 18)}</g><g class="cl">${check(214 + i * 182, 303, 'ln', 18)}</g>`).join(''), { id: 'fns' }) +
      g(ecard(30, 336, 300, 'The Task dispatched is the one\nselect returns, and it is eligible.', 'VL'), { id: 'c1' }) +
      g(ecard(350, 336, 300, 'A preempted Job resumes\nlast in, first out.', 'VL'), { id: 'c2' }) +
      g(ecard(670, 336, 300, 'Mutual exclusion; the ceiling protocol;\nat most one lower section blocks.', 'VL'), { id: 'c3' }) +
      g(N.path('Sched/Select.lean · Sched/Blocking.lean', 30, 470), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 35.76;
      const tk = L => $(`#lad .tk[data-l="${L}"]`);

      // opening: the ladder (rails, rungs, Task pills) and the empty Timeline
      A.draw(tl, $$('#lad .ladder > line'), 0.2, { d: 0.6 });
      A.fadeIn(tl, $$('#lad .rung'), 0.4, 0.3);
      tl.from($$('#lad .rung'), { x: -10, duration: 0.35, ease: 'power2.out', stagger: 0.04 }, 0.4);
      A.pop(tl, $$('#lad .tk'), 0.9, { from: 0.5, d: 0.4 });
      A.draw(tl, $$('#axis line'), 1.0, { d: 0.6, stagger: 0.02 });
      A.fadeIn(tl, $$('#axis text'), 1.3, 0.4);
      sfx('whoosh', 0.2, 0.25);
      // "the task dispatched … the one the selection function returns, and it's eligible"
      A.flash(tl, $$('#lad .tk'), at('dispatched', 1, 2.68), 1.15);
      tl.to($$('#lad .tk rect'), { attr: { 'fill-opacity': 0.5 }, duration: 0.3, yoyo: true, repeat: 1 }, at('eligible', 4, 6.6));
      A.bob(tl, $('#axis'), 3.0, cue.lock - 3.2, 2);

      // L released (Timeline 0), runs to 1.5, locks: the section outline starts, the ceiling rises
      const tRel = at('released', cue.lock, 9.12), tLock = at('locks', cue.lock, 10.4), tRise = at('ceiling', cue.lock, 11.84);
      const tHrel = at('released', cue.h, 13.8), tUnl = at('never', cue.h, 18.4) + 0.5;
      A.rel(tl, $('#relL .rel'), tRel - 0.1, sfx);
      A.flash(tl, tk(2), tRel - 0.1, 1.2);
      const L1 = $('#jobL1 rect'), cs = $('#jobL1 .cs');
      const x0 = T.X(0), xc = T.X(1.5);
      tl.fromTo(L1, { scaleX: 0 }, { scaleX: 1.5 / 3, svgOrigin: `${x0} 0`, duration: tLock - tRel, ease: 'none', immediateRender: true }, tRel);
      tl.to(L1, { scaleX: 2 / 3, svgOrigin: `${x0} 0`, duration: tHrel - tLock, ease: 'none' }, tLock);
      tl.to(L1, { scaleX: 1, svgOrigin: `${x0} 0`, duration: tUnl - tHrel, ease: 'none' }, tHrel);
      tl.fromTo(cs, { scaleX: 0, opacity: 0 }, { scaleX: 1 / 3, opacity: 1, svgOrigin: `${xc} 0`, duration: tHrel - tLock, ease: 'none', immediateRender: true }, tLock);
      tl.to(cs, { scaleX: 1, svgOrigin: `${xc} 0`, duration: tUnl - tHrel, ease: 'none' }, tHrel);
      A.fadeUp(tl, $('#sec'), tLock, { y: 6, d: 0.4 });
      sfx('snip', tLock, 0.3);
      A.ceilUp(tl, $('#ceil .ceil'), tRise - 0.1, sfx, { d: 0.8 });
      tl.to($('#ceil rect'), { opacity: 0.5, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tRise + 0.9);

      // H released: it waits, blocked once by L's section; the amber span grows until L unlocks
      A.rel(tl, $('#relH .rel'), tHrel, sfx, 0.35);
      A.flash(tl, tk(6), tHrel, 1.2);
      tl.fromTo($('#brk .brk'), { scaleX: 0 }, { scaleX: 1, svgOrigin: T.X(2) + ' 0', duration: tUnl - tHrel - 0.1, ease: 'none', immediateRender: true }, tHrel + 0.1);
      A.fadeUp(tl, $('#blk'), at('blocked', cue.h, 15.6), { y: 6, d: 0.4 });
      A.pulse(tl, tk(6), tHrel + 0.6, Math.min(3.3, tUnl - tHrel - 0.7), { to: 0.45 });
      // L unlocks: the ceiling falls
      A.ceilDown(tl, $('#ceil .ceil'), tUnl, sfx, { d: 0.5 });

      // order: H runs, M (released meanwhile at 4) runs, L resumes last
      const tH = at('h', cue.order, 19.92), tM = at('m', cue.order, 20.88), tL = at('l', cue.order, 21.84);
      const rH = 3 / Math.max(0.6, tM - tH - 0.1);
      A.jobs(tl, $('#jobH .job'), tH - 0.1, { rate: rH });
      A.rel(tl, $('#relM .rel'), tH - 0.1 + 1 / rH, sfx);
      A.jobs(tl, $('#jobM .job'), tM - 0.1, { rate: 3 / Math.max(0.6, tL - tM - 0.1) });
      A.jobs(tl, $('#jobL2 .job'), tL - 0.05, { rate: 2 / 0.7 });
      // last in, first out: L's arc, the line
      const tLifo = at('preempted', cue.order, 23.44);
      A.draw(tl, $('#lifo path'), tLifo - 0.1, { d: 0.6 });
      A.pop(tl, $('#lifo polygon'), tLifo + 0.45, { d: 0.25 });
      A.fadeUp(tl, $('#lifoT'), tLifo, { y: 8, d: 0.5 });
      sfx('whoosh', tLifo, 0.2);
      A.flash(tl, $('#jobL2 .job'), at('last', tLifo, 24.72), 1.08);
      A.bob(tl, $('#lifoT'), tLifo + 0.8, cue.fns - tLifo - 0.9, 2);

      // fns: five pills, then a teal ✓ each on "Verus" and a periwinkle ✓ each on "Lean"
      $$('#fns .fp').forEach((p, k) => A.pop(tl, p, cue.fns + k * 0.15, { from: 0.5, d: 0.4 }));
      sfx('pop', cue.fns, 0.3);
      const tV = at('verus', cue.fns, 29.68), tLn = at('lean', cue.fns, 32.64);
      $$('#fns .cv').forEach((c, k) => A.pop(tl, c, tV + k * 0.1, { d: 0.35 }));
      sfx('ding', tV + 0.1, 0.35);
      $$('#fns .cl').forEach((c, k) => A.pop(tl, c, tLn - 0.15 + k * 0.1, { d: 0.35 }));
      sfx('ding', tLn, 0.35);
      A.bob(tl, $$('#fns .fp'), cue.fns + 1.0, dur - cue.fns - 1.1, 1.5);

      // cards: three Evidence Cards slide up, badges pop
      ['#c1', '#c2', '#c3'].forEach((id, k) => {
        const tc = cue.cards + k * 0.15;
        tl.from($(id + ' .ec'), { y: 30, opacity: 0, duration: 0.5, ease: 'power3.out' }, tc);
        $$(id + ' .bdg').forEach((b, j) => A.pop(tl, b, tc + 0.4 + j * 0.15, { from: 0, d: 0.3 }));
      });
      sfx('whoosh', cue.cards, 0.3);
      A.fadeIn(tl, $('#path'), cue.cards + 0.5, 0.4);
      // "two provers each": the badges flash
      A.flash(tl, $$('.ec .bdg'), at('two', cue.cards, 34.56) + 0.15, 1.15);
      A.pulse(tl, $$('#lad .tk'), cue.fns, Math.min(6.4, cue.cards - cue.fns - 0.2), { to: 0.6 });
    },
  };
})(window);
