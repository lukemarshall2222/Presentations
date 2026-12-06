/* F28 · Containment (S6.1)
   Three Partitions, their Jobs, flags, Budget and timer slots lighting with their words. {fault}: a spark zaps part1.
   {rec}: the event flies to the Health Monitor's log, which writes it first (✓). {resp}: only part1 changes
   (its Jobs end, its flag resets, it dims); part0 and part2 get a green outline, each part is checked with
   its word, and they get "unchanged ✓". {card}: the Evidence Card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, pill, check, ecard, g, P } = D;

  const idle = (tl, el, vars, start, end, leg = 0.8) => {
    const n = Math.max(2, 2 * Math.round((end - start) / (2 * leg)));
    tl.to(el, Object.assign({ duration: (end - start) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, vars), start);
  };
  const col = (x, c, name, id) => g(
    `<g class="cbox">${box(x, 64, 250, 230, c, { fo: 0.05 })}</g>` + t(x + 16, 90, name, { s: 16, m: 1, c, w: 700 }) +
    `<g class="cj">` + [0, 1].map(k => `<g class="jb" data-x="${x + 16}">${box(x + 16, 104 + k * 34, 140, 24, c, { fo: 0.5, rx: 4 })}</g>`).join('') + t(x + 170, 121, 'Jobs', { s: 12, c: 'd' }) + '</g>' +
    `<g class="cf">` + [0, 1, 2].map(k => `<rect class="fl" data-k="${k}" x="${x + 16 + k * 26}" y="182" width="18" height="18" rx="3" fill="${P[c]}" fill-opacity="${k === 1 ? 0.8 : 0.2}" stroke="${P[c]}"/>`).join('') + t(x + 100, 196, 'flags', { s: 12, c: 'd' }) + '</g>' +
    `<g class="cb">` + D.meter(x + 16, 214, 0.6, { w: 50, h: 16 }) + t(x + 80, 227, 'Budget', { s: 12, c: 'd' }) + '</g>' +
    `<g class="ct">` + [0, 1, 2, 3].map(k => `<circle cx="${x + 26 + k * 24}" cy="262" r="8" fill="none" stroke="${P.a}" stroke-width="2"/>`).join('') + t(x + 130, 266, 'timer slots', { s: 12, c: 'd' }) + '</g>', { id });
  const same = (x, id) => g(`<rect class="gout" x="${x - 4}" y="60" width="258" height="238" rx="12" fill="none" stroke="${P.g}" stroke-width="3"/>` +
    `<g class="unch">` + t(x + 208, 92, 'unchanged', { a: 'end', s: 13, c: 'g', w: 700 }) + check(x + 226, 95, 'g', 20) + '</g>', { id });

  G.SCENES.F28 = {
    title: 'Containment',
    defaults: { duration: 32.64, cues: { fault: 7.68, rec: 10.32, resp: 12.8, card: 27.2 } },
    svg: () =>
      col(40, 'pa', 'part0', 'p0') + col(330, 'pb', 'part2', 'p2') + col(620, 'pc', 'part1', 'p1') +
      g(D.spark(740, 116, 'r', 26), { id: 'spark' }) + g(t(800, 96, 'fault', { s: 15, c: 'r', w: 700 }), { id: 'flab' }) +
      g(box(160, 316, 680, 40, 'ru', { fo: 0.1 }) + t(176, 341, 'Health Monitor · log:', { s: 14, c: 'ru', w: 700 }), { id: 'hm' }) +
      g(pill(350, 321, 'EV_MEMMANAGE · part1', 'ru', { s: 12, h: 30, m: 1 }), { id: 'ev' }) +
      g(check(560, 344, 'g', 20), { id: 'evck' }) + g(t(582, 342, 'recorded first', { s: 14, c: 'g' }), { id: 'evlab' }) +
      g(`<rect x="620" y="64" width="250" height="230" rx="10" fill="#111318" opacity=".55"/>`, { id: 'dim' }) +
      g(t(745, 284, 'Jobs ended · flags reset', { a: 'middle', s: 13, c: 'pc', w: 700 }), { id: 'p1lab' }) +
      same(40, 's0') + same(330, 's2') +
      g(ecard(60, 380, 880, 'The event is recorded first; a response other than the safe state changes only its own Partition\'s Tasks.\nOther Partitions\' Jobs, flags, Budget accounts and timer slots are as they were.', 'VL', { s: 14 }), { id: 'card' }) +
      g(N.path('response_applied · violation_applied · Sched/Contain*.lean (every state a run reaches)', 60, 490), { id: 'cpath' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 32.64;
      const cols = ['#p0', '#p2', '#p1'];

      // opening: three Partitions; their parts light up as they are named
      const t3 = at('three', 0, 1.52);
      cols.forEach((c, k) => {
        A.fadeUp(tl, [$(c + ' .cbox'), $(c + ' > text')], t3 + k * 0.25, { y: 12 });
      });
      sfx('whoosh', t3, 0.3);
      const tj = at('jobs', 2, 3.6), tf = at('flags', 3, 4.32), tb = at('budget', 4, 5.12), tt = at('timer', 5, 6.16);
      cols.forEach((c, k) => {
        $$(c + ' .jb').forEach((j, i) => tl.from(j, { scaleX: 0, svgOrigin: `${j.dataset.x} 0`, duration: 0.5, ease: 'power2.out' }, tj + k * 0.08 + i * 0.1));
        A.fadeIn(tl, $(c + ' .cj text'), tj + 0.3, 0.3);
        tl.from($$(c + ' .fl'), { scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)', stagger: 0.06 }, tf + k * 0.08);
        A.fadeIn(tl, $(c + ' .cf text'), tf + 0.2, 0.3);
        A.fadeUp(tl, $(c + ' .cb'), tb + k * 0.08, { y: 6, d: 0.4 });
        tl.from($$(c + ' .ct circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)', stagger: 0.05 }, tt + k * 0.08);
        A.fadeIn(tl, $(c + ' .ct text'), tt + 0.2, 0.3);
      });
      sfx('pop', tj, 0.25); sfx('pop', tt, 0.25);

      // {fault}: a spark hits part1
      A.fail(tl, $('#spark'), cue.fault, null);
      sfx('zap', cue.fault, 0.5);
      A.fadeIn(tl, $('#flab'), cue.fault + 0.2, 0.3);
      tl.to($('#p1 .cbox rect'), { stroke: P.r, duration: 0.15, yoyo: true, repeat: 3 }, cue.fault);
      tl.to($('#spark .spark'), { rotation: 90, svgOrigin: '740 116', duration: cue.rec - cue.fault - 0.4, ease: 'none' }, cue.fault + 0.4);

      // {rec}: the Health Monitor writes the event first
      A.fadeUp(tl, $('#hm'), cue.rec, { y: 10, d: 0.5 });
      A.fly(tl, $('#fx'), 'EV_MEMMANAGE · part1', 745, 150, 440, 341, cue.rec + 0.3, { s: 12, c: 'ru', d: 0.65, lift: 30 });
      A.pop(tl, $('#ev'), cue.rec + 0.9, { from: 0.7, d: 0.35 });
      sfx('type', cue.rec + 0.9, 0.3);
      A.pass(tl, $('#evck'), at('first', cue.rec, 12.08) - 0.1, sfx);
      A.fadeIn(tl, $('#evlab'), at('first', cue.rec, 12.08), 0.35);

      // {resp}: only part1 changes — its Jobs end, its active flag resets, it dims
      const ap = at('applies', cue.resp, 13.28);
      $$('#p1 .jb').forEach((j, i) => tl.to(j, { scaleX: 0, svgOrigin: `${j.dataset.x} 0`, duration: 0.45, ease: 'power2.in' }, ap + i * 0.12));
      tl.to($('#p1 .fl[data-k="1"]'), { attr: { 'fill-opacity': 0.2 }, duration: 0.3 }, ap + 0.4);
      sfx('snip', ap + 0.1, 0.3);
      A.fadeIn(tl, $('#dim'), ap + 0.6, 0.5);
      A.fadeUp(tl, $('#p1lab'), ap + 0.7, { y: 6 });
      tl.to($('#spark'), { opacity: 0.35, duration: 0.5 }, ap + 0.6);

      // the others: a green outline on "only", each part checked as it is named, then "unchanged ✓"
      const on = at('only', 17, 18.4);
      A.draw(tl, $$('#s0 .gout, #s2 .gout'), on, { d: 0.8 });
      const others = ['#p0', '#p2'];
      [['.cj', at('jobs', 21, 22.16)], ['.cf', at('flags', 22, 22.96)], ['.cb', at('budget', 23, 23.52)], ['.ct', at('timer', 24, 24.32)]].forEach(([cls, tm]) =>
        others.forEach(c => tl.to($(c + ' ' + cls), { opacity: 0.4, duration: 0.15, yoyo: true, repeat: 1 }, tm)));
      const ex = at('exactly', 24, 25.36);
      A.pop(tl, $('#s0 .unch'), ex, { d: 0.4 });
      A.pop(tl, $('#s2 .unch'), ex + 0.15, { d: 0.4 });
      sfx('ding', ex + 0.05, 0.4);

      // {card}
      A.fadeUp(tl, $('#card .ec'), cue.card, { y: 16, d: 0.6 });
      sfx('flip', cue.card, 0.3);
      const bd = $$('#card .bdg');
      A.pop(tl, bd[0], at('verus', cue.card, 28.0) - 0.1, { d: 0.4 });
      A.pop(tl, bd[1], at('lean', cue.card, 30.0) - 0.1, { d: 0.4 });
      A.fadeIn(tl, $('#cpath'), at('functions', cue.card, 28.64), 0.5);

      // idle: the untouched Partitions' outlines breathe
      idle(tl, $$('#s0 .gout, #s2 .gout'), { opacity: 0.45 }, ex + 0.6, dur - 0.3, 0.8);
    },
  };
})(window);
