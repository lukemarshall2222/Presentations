/* F64 · The guarantees: memory, the build, deadlines, applications (S15)
   "Proved" stays; guarantees 8–13 land one per sentence: number and headline, then the summary, then the tool badges pop
   left to right. The newest number breathes until the next line lands. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, g, badges } = D;
  const GUAR = [
    ['The Kernel cannot crash.', 'No Kernel function overflows, indexes out of range or panics; every entry returns and keeps the invariant.', 'VLK'],
    ['The right Job runs.', 'The dispatched Task is the most urgent eligible one; preempted Jobs resume last in, first out.', 'VL'],
    ['Locks are safe.', 'Mutual exclusion and the ceiling protocol; the ceiling restored at every unlock; no deadlock; one blocking section at most.', 'VL'],
    ['Time is kept.', 'Releases at offset + k·period with no drift; every armed, due slot served; the 64-bit clock exact across wraps.', 'VL'],
    ['Sporadic work cannot flood.', 'At most one intake per MIT, the line masked in between, the number of intakes bounded.', 'VL'],
    ['Budgets are enforced.', 'Time charged only to the executing Job; an overrun detected and reported once per Job.', 'VL'],
    ['Faults stay where they start.', 'Recorded first; a response changes only its own Partition; the safe state releases nothing; last resort reaches it.', 'VLKM'],
    ['Memory is walled.', 'No shared writable memory; no Partition reaches the Kernel; a stack overflow faults; DMA only to owned buffers.', 'VKXL'],
    ['Context switches are exact.', 'The stubs\' machine code restores every register; no exception splits a stub; no re-entry; reset masks first.', 'LVX'],
    ['Messages and protocols behave.', 'Whole messages, oldest first; refusals change nothing; both sides read each call alike; no protocol deadlock.', 'VLXR'],
    ['The binary is the declaration.', 'Nothing generated outside the rules; derived = declared; the image checked is the one run; no stack overflows its bound.', 'XVL'],
    ['Deadlines are met.', 'A Task reported schedulable with bound R finishes every Job within R, from reset, given the measured times.', 'LV'],
    ['Applications meet their contracts.', 'Invariants kept, loops end, no overflow; the pacemaker paces neither too fast (P1) nor too slow (P2).', 'C'],
  ];
  // one guarantee line, split into addressable parts: number, headline, summary, badges
  const gline = (k, y, i) => { const [h, s, keys] = GUAR[k];
    return g(t(40, y, String(k + 1), { a: 'end', s: 16, w: 800, c: 'g' }), { id: 'n' + i }) + g(t(54, y, h, { s: 16, w: 800 }), { id: 'h' + i }) +
      g(t(54, y + 21, s, { s: 12.5, c: 'p' }), { id: 's' + i }) + g(badges(960 - D.badges.w(keys, 11), y - 15, keys, { s: 11, h: 19 }), { id: 'b' + i }); };
  const LINES = [7, 8, 9, 10, 11, 12];

  G.SCENES.F64 = {
    title: 'The guarantees: memory, the build, deadlines, applications',
    defaults: { duration: 23.52, cues: { g9: 2.08, g10: 6, g11: 8.56, g12: 11.04, g13: 17.12 } },
    svg: () => g(t(30, 46, 'Proved', { s: 22, w: 800, c: 'g' }), { id: 'proved' }) + LINES.map((k, i) => gline(k, 92 + i * 72, i)).join(''),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 23.52;
      A.fadeIn(tl, $('#proved'), 0, 0.3);
      const T = [0.1, cue.g9, cue.g10, cue.g11, cue.g12, cue.g13];
      T.forEach((tt, i) => {
        A.pop(tl, $('#n' + i), tt, { from: 0.2, d: 0.4 });
        tl.from($('#h' + i), { x: -14, opacity: 0, duration: 0.45, ease: 'power2.out' }, tt + 0.05);
        sfx('tick', tt, 0.35);
        A.fadeIn(tl, $('#s' + i), tt + 0.35, 0.45);
        tl.from($$('#b' + i + ' .bdg'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2.5)', stagger: 0.12 }, tt + 0.55);
        sfx('pop', tt + 0.55, 0.22);
        const next = i < T.length - 1 ? T[i + 1] : dur;
        if (next - tt - 1.1 >= 1.6) A.pulse(tl, $('#n' + i), tt + 1, next - tt - 1.1, { to: 0.4 });
      });
      A.flash(tl, $('#s4'), at('schedulable', cue.g12, 14.64), 1.03);
      A.flash(tl, $('#s4'), at('measured', cue.g12, 15.76), 1.03);
      A.flash(tl, $('#s5'), at('fast', cue.g13, 21.84) - 0.1, 1.03);
      A.flash(tl, $('#b5'), at('slow.', cue.g13, 22.88) - 0.1, 1.15);
      sfx('ding', at('slow.', cue.g13, 22.88), 0.3);
    },
  };
})(window);
