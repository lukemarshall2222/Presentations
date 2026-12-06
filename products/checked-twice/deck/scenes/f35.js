/* F35 · Entry cores over a hardware model (S8.1)
   The entry-cores box on its dashed hardware model; each way in is named and its path draws into the box;
   489 counts up; the four "what each core leaves set" dials turn and settle; the card; the stack-room card. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, line, g, ecard } = D;
  const PATHS = ['supervisor call', 'interrupt', 'time base', 'unwind', 'fault', 'start · boot'];
  const DIALS = [['BASEPRI', '= what the state calls for'], ['pended vector', '= the selected Task\'s'], ['MPU view', '= the dispatched Partition\'s'], ['per-level records', '= the preemption stack']];

  G.SCENES.F35 = {
    title: 'Entry cores over a hardware model',
    defaults: { duration: 37.36, cues: { left: 17.12, card: 29.04, stack: 31.68 } },
    svg: () =>
      g(box(270, 214, 290, 46, 's', { fo: 0.06, dash: 1 }) + t(415, 243, 'hardware model', { a: 'middle', s: 14, c: 's', w: 700 }), { id: 'hw' }) +
      g(box(290, 100, 250, 100, 'ru', { fo: 0.12 }) + t(415, 142, 'entry cores', { a: 'middle', s: 18, w: 700, c: 'ru' }), { id: 'core' }) +
      g(t(415, 168, '489 verified', { a: 'middle', s: 14, c: 've' }), { id: 'n489' }) +
      PATHS.map((p, i) => g(pill(40, 70 + i * 36, p, 'ru', { s: 13, w: 150 }), { id: 'p' + i }) + g(arr(194, 85 + i * 36, 286, 150, 'd', { sw: 1.5, h: 7 }), { id: 'a' + i })).join('') +
      g(arr(544, 150, 588, 150, 'd'), { id: 'aout' }) +
      DIALS.map(([nm, v], i) => g(`<circle cx="610" cy="${86 + i * 46}" r="15" fill="none" stroke="${P.s}" stroke-width="2.5"/>` +
        g(line(610, 86 + i * 46, 620, 76 + i * 46, 'i', { sw: 2.5 }), { cls: 'ndl' }), { id: 'd' + i }) +
        g(t(636, 82 + i * 46, nm, { s: 14, w: 700, c: 'i' }) + t(636, 100 + i * 46, v, { s: 12.5, c: 'p' }), { id: 'dl' + i })).join('') +
      g(ecard(40, 290, 920, 'Every entry core: no overflow, no panic; the per-level records agree with the preemption stack; BASEPRI is the value\nthe Kernel\'s state calls for; the one vector pended is the selected Task\'s; the view loaded is the dispatched Job\'s Partition\'s.', 'VLK', { s: 13.5 }), { id: 'card' }) +
      g(N.path('rsk-kernel · Sched/CoreTotal.lean · arch_records_match_the_stack_over_kernel_entries', 40, 386), { id: 'path' }) +
      g(ecard(40, 410, 600, 'A dispatch into a Partition with no stack room\nis that Partition\'s fault, not the Kernel\'s.', 'VT', { s: 14 }), { id: 'stk' }) +
      g(t(660, 440, 'a host test runs the real cores through it:\nno rig configuration produces that order of Jobs', { s: 13, c: 'd' }), { id: 'host' }),

    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.36;

      // the entry cores, sitting on the dashed hardware model ("where Rust meets the hardware")
      A.pop(tl, $('#core'), 0.2, { from: 0.7, d: 0.5 });
      sfx('whoosh', 0.2, 0.3);
      const hwT = at('hardware', 1, 1.84);
      A.fadeUp(tl, $('#hw'), hwT - 0.2, { y: 12, d: 0.6 });

      // every way in, named one by one: its pill, then its path drawing into the box
      const pt = [at('supervisor', 4, 4.88), at('interrupt', 5, 6.16), at('time', 6.5, 7.04), null, at('fault', 7.5, 8.0), at('boot', 8, 8.72)];
      pt[3] = (pt[2] + pt[4]) / 2 + 0.1;
      pt.forEach((tt, i) => {
        A.slideIn(tl, $('#p' + i), tt - 0.1, { x: -14, d: 0.35 });
        A.arrow(tl, $('#a' + i + ' g'), tt + 0.1, 0.4);
      });
      sfx('tick', pt[0], 0.25); sfx('tick', pt[2], 0.2); sfx('tick', pt[5], 0.25);
      // "has an entry core": the box answers
      A.flash(tl, $('#core'), at('core', 9, 10.16) - 0.1, 1.06);
      tl.to($('#core rect'), { attr: { 'fill-opacity': 0.24 }, duration: 0.4 }, at('core', 9, 10.16));
      // "proved in Verus over a model of the hardware": the model glows; 489 counts up to "items"
      const vt = at('verus', 11, 12.08);
      A.glow(tl, $('#hw'), at('model', vt, 13.04), { from: 0.4, repeat: 2 });
      const n0 = $('#n489 text'), st = { v: 0 }, cEnd = at('items', vt, 16.0);
      A.fadeIn(tl, $('#n489'), vt, 0.3);
      tl.fromTo(st, { v: 0 }, { v: 489, duration: cEnd - vt, ease: 'power1.inOut', onUpdate: () => { n0.textContent = Math.round(st.v) + ' verified'; } }, vt);
      sfx('patter', vt, 0.2);
      A.flash(tl, $('#n489'), cEnd, 1.15);
      sfx('ding', cEnd, 0.3);
      // the paths pulse while they wait
      A.pulse(tl, $$('#a0 > g, #a1 > g, #a2 > g, #a3 > g, #a4 > g, #a5 > g'), 10.6, 6.4, { to: 0.5 });

      // {left}: what each core leaves set; each dial turns and settles as it is named
      const lf = cue.left;
      A.arrow(tl, $('#aout g'), lf);
      tl.from($$('[id^="d"] > circle'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.1 }, lf + 0.2);
      tl.from($$('[id^="d"] .ndl line'), { opacity: 0, duration: 0.4, stagger: 0.1 }, lf + 0.2);
      const dt = [at('priority', lf, 18.8), at('vector', lf, 22.48), at('memory', lf, 25.36), at('partitions', lf, 27.96) + 0.1];
      dt.forEach((tt, i) => {
        const cy = 86 + i * 46;
        tl.fromTo($('#d' + i + ' .ndl'), { rotation: -40 }, { rotation: 40, svgOrigin: `610 ${cy}`, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, lf + 0.6 + i * 0.15);
        tl.fromTo($('#d' + i + ' .ndl'), { rotation: -320 }, { rotation: 0, svgOrigin: `610 ${cy}`, duration: 0.9, ease: 'back.out(2.2)', immediateRender: false }, tt);
        tl.to($('#d' + i + ' circle'), { stroke: P.g, duration: 0.3 }, tt + 0.7);
        A.fadeUp(tl, $('#dl' + i), tt + 0.05, { y: 6, d: 0.4 });
        sfx('tick', tt + 0.75, 0.3);
      });

      // {card}: the card; Verus, then Lean and Kani on their names
      const c = cue.card;
      A.fadeUp(tl, $('#card .ec > rect'), c, { y: 16, d: 0.5 });
      A.fadeIn(tl, $('#card .ec > text'), c + 0.15, 0.4);
      const bd = $$('#card .bdg');
      A.pop(tl, bd[0], c + 0.2, { d: 0.35 });
      A.pop(tl, bd[1], at('lean', c - 0.1, 29.04) + 0.25, { d: 0.35 });
      A.pop(tl, bd[2], at('kani', c, 29.52) + 0.1, { d: 0.35 });
      sfx('whoosh', c, 0.25); sfx('pop', at('kani', c, 29.52) + 0.1, 0.25);
      A.fadeIn(tl, $('#path'), c + 0.8, 0.5);

      // {stack}: a Partition out of stack room at dispatch: its fault, not the Kernel's
      const s = cue.stack;
      A.slideIn(tl, $('#stk'), s, { x: -20, d: 0.5 });
      sfx('whoosh', s, 0.2);
      A.fadeIn(tl, $('#host'), at('dispatch', s, 33.96), 0.6);
      A.flash(tl, $('#stk'), at('fault', s, 35.76), 1.03);
      A.pulse(tl, $$('[id^="d"] > circle'), dt[3] + 1.0, Math.min(dur - dt[3] - 1.2, 8.0), { to: 0.5 });
    },
  };
})(window);
