/* F15 · What the rig is for, and the caveat (S2.3)
   The rig's slate bracket slides onto the Chip shelf; two arrows to its two jobs; then the caveat: a report
   with its red "run on an earlier binary" ribbon (kept, gently pulsing) and the four Kernel changes. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, ladder5, bracket, rreport, g } = D;
  const CH = ['a refused receive', 'the safe state', 'the EasyDMA write service', 'deadline and Budget events in the safe state'];
  G.SCENES.F15 = {
    title: 'What the rig is for, and the caveat',
    defaults: { duration: 31.76, cues: { jobs: 2.72, cav: 14.16 } },
    svg: () =>
      g(ladder5(40, 70, { w: 190, h: 40, ls: 11 }), { id: 'mini' }) +
      g(bracket(240, 70, 4, 4, 's', 'rig', { h: 40, ls: 11, bw: 9 }), { id: 'brk' }) +
      D.arrG('a1', 320, 250, 400, 120, 's') + D.arrG('a2', 320, 250, 400, 220, 'a') +
      g(box(410, 84, 540, 64, 's', { fo: 0.06 }) + t(428, 112, 'the hardware model is the chip', { s: 16, w: 700 }), { id: 'j1' }) +
      g(t(428, 134, '→ tested rule by rule, on the silicon', { s: 13, c: 'p' }), { id: 'j1s' }) +
      g(box(410, 186, 540, 64, 'a', { fo: 0.06 }) + t(428, 214, 'every time figure', { s: 16, w: 700, c: 'a' }), { id: 'j2' }) +
      g(t(428, 236, '→ measured; the deadline theorem takes them as given', { s: 13, c: 'p' }), { id: 'j2s' }) +
      g(rreport(40, 320, 400, 'hil · any run', 'PASS', ['…', '…'], { s: 13 }), { id: 'rep' }) +
      g(t(480, 328, 'the Kernel changed after the last records:', { s: 14, c: 'r', w: 700 }), { id: 'chg' }) +
      CH.map((s, i) => g(t(496, 356 + i * 24, '· ' + s, { s: 14, c: 'p' }), { id: 'ch' + i })).join('') +
      g(t(480, 470, 'none of these runs has been repeated on the present binary', { s: 13, c: 'd' }), { id: 'none' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 31.76;

      // opening: the small Ladder; the rig bracket slides onto the bottom shelf, Chip
      A.fadeUp(tl, $$('#mini .shelf'), 0.05, { y: 8, d: 0.35, stagger: 0.08 });
      const tB = at('bottom', 0.5, 1.52) - 0.1;
      tl.from($('#brk'), { x: 90, opacity: 0, duration: 0.55, ease: 'power3.out' }, tB);
      sfx('whoosh', tB, 0.3);
      const chip = $('#mini .shelf[data-i="4"] rect');
      tl.fromTo(chip, { attr: { 'fill-opacity': 0.22 } }, { attr: { 'fill-opacity': 0.5 }, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, tB + 0.45);

      // jobs: two arrows, then each job's card as it is named
      A.arrow(tl, $('#a1'), cue.jobs + 0.05, 0.4);
      A.arrow(tl, $('#a2'), cue.jobs + 0.25, 0.4);
      const tT = at('test,', cue.jobs, 4.48);
      A.slideIn(tl, $('#j1'), tT - 0.2, { x: -24 });
      A.fadeUp(tl, $('#j1s'), at('rule', tT, 5.04), { y: 6 });
      sfx('pop', tT - 0.2, 0.3);
      A.flash(tl, $('#j1'), at('hardware', tT, 7.52), 1.03);
      const tM = at('measure', tT, 10.48);
      A.slideIn(tl, $('#j2'), tM - 0.2, { x: -24 });
      A.fadeUp(tl, $('#j2s'), at('deadline', tM, 11.68), { y: 6 });
      sfx('pop', tM - 0.2, 0.3);
      A.bob(tl, $('#brk'), 5.6, 2.9, 2);

      // cav: a report, its ribbon slides in and stays; the four changes; nothing repeated since
      const rep = $('#rep');
      A.fadeUp(tl, [rep.querySelector('.ttybg'), ...rep.querySelectorAll(':scope > circle'), rep.querySelector(':scope > text')], cue.cav, { y: 10, d: 0.45 });
      A.lines(tl, $$('#rep .pr'), cue.cav + 0.35, { per: 0.2 });
      A.stamp(tl, $('#rep .stamp'), cue.cav + 0.6, sfx);
      const tRib = at('said', cue.cav, 15.28) - 0.1;
      tl.from($('#rep .rib'), { x: 60, opacity: 0, duration: 0.5, ease: 'power3.out' }, tRib);
      sfx('whoosh', tRib, 0.3);
      A.flash(tl, $('#rep .rib'), at('kept', tRib, 16.36), 1.15);
      A.fadeUp(tl, $('#chg'), at('changed', cue.cav, 18.88) - 0.6, { y: 6 });
      const W = [at('refused', 19, 21.16), at('safe', 21.5, 22.48), at('D-M-A', 22.5, 23.6), at('deadline', 24, 25.44)];
      W.forEach((w, i) => A.slideIn(tl, $('#ch' + i), w - 0.15, { x: -14, d: 0.4 }));
      sfx('tick', W[0], 0.25);
      A.fadeUp(tl, $('#none'), at('Every', 27.5, 28.12), { y: 6 });
      // the ribbon breathes from the moment it lands to the end
      A.pulse(tl, $('#rep .rib'), tRib + 1.6, dur - tRib - 1.7, { to: 0.55 });
      A.flash(tl, $('#rep .rib'), at('before', 29, 30.4), 1.12);
    },
  };
})(window);
