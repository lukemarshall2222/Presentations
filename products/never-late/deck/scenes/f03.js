/* F03 · The chip (S1.1)
   The chip pops, its six parts arrive on their words, the spec line writes itself phrase by phrase,
   then the five places these chips live slide in one by one as they are named. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, pill, chip, g } = D;
  const PARTS = [['core', 380, 150], ['flash', 620, 150], ['RAM', 680, 270], ['timers', 620, 390], ['serial ports', 380, 390], ['pins', 320, 270]];
  const APPS = ['pacemaker', 'insulin pump', 'brakes', 'aircraft actuator', 'railway signal'];
  const SPEC = 'tens of MHz · no cache · no operating system · a few hundred KB';
  G.SCENES.F03 = {
    title: 'The chip',
    defaults: { duration: 25.92, cues: { m4: 11.2, where: 19 } },
    svg: () =>
      g(chip(500, 270, 140, { l: 'Cortex-M4', ls: 16 }), { id: 'chip' }) +
      PARTS.map(([l, x, y], i) => g(pill(x - pill.width(l) / 2, y - 15, l, 's', { s: 14 }), { id: 'part' + i, cls: 'part' })).join('') +
      g(t(500, 462, SPEC, { a: 'middle', s: 16, c: 's' }), { id: 'spec' }) +
      APPS.map((l, i) => g(pill(70 + i * 178, 492, l, 'd', { s: 13, w: 160 }), { id: 'app' + i, cls: 'app' })).join(''),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 25.92;

      // opening: the chip pops on "microcontroller", then each part arrives as it is named
      const tChip = at('microcontroller', 0, 0.16);
      A.pop(tl, $('#chip'), tChip, { from: 0.5, d: 0.6 });
      A.draw(tl, $$('#chip .chip > line'), tChip + 0.3, { d: 0.5, stagger: 0.012 });
      sfx('whoosh', tChip, 0.3);
      const words = ['core', 'flash', 'ram', 'timers', 'serial', 'pins'];
      const fb = [4.32, 4.88, 6.48, 8.52, 9.28, 10.32];
      let after = 3.5;
      words.forEach((w, i) => {
        const when = at(w, after, fb[i]) - 0.05; after = when + 0.1;
        A.pop(tl, $('#part' + i), when, { from: 0.4, d: 0.45 });
        if (i % 2 === 0) sfx('pop', when, 0.28);
      });
      // "peripherals": the chip's pins flicker as the peripheral list begins
      tl.to($$('#chip .chip > line'), { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('peripherals', 6.5, 7.44));

      // m4: the chip label flashes, then the spec line writes itself one phrase per spoken phrase
      A.flash(tl, $('#chip text'), at('cortex-m4', cue.m4, cue.m4 + 0.2), 1.2);
      const spec = $('#spec text');
      // right-inset % still hidden after each phrase (character-count estimates, cut in the gaps before each ·)
      const stops = [[at('tens', cue.m4, 12.96), 81.5], [at('cache', cue.m4, 14.76) - 0.3, 63.5], [at('operating', cue.m4, 15.36), 29], [at('few', cue.m4, 16.88) - 0.1, 0]];
      tl.set(spec, { clipPath: 'inset(0 100% 0 0)' }, 0);
      stops.forEach(([when, right]) => tl.to(spec, { clipPath: `inset(0 ${right}% 0 0)`, duration: 0.45, ease: 'power1.out' }, when));
      sfx('type', stops[0][0], 0.25);

      // idle through the first two steps: the parts breathe in turn
      $$('.part').forEach((p, i) => A.pulse(tl, p, 11.0 + i * 0.27, 7.2 - i * 0.27, { to: 0.6 }));

      // where: the chip pulses once, then the five places slide in as they are named
      A.flash(tl, $('#chip'), cue.where, 1.06);
      sfx('whoosh', cue.where, 0.25);
      const appW = ['pacemakers', 'insulin', 'brakes', 'aircraft', 'railway'];
      const afb = [20.4, 21.36, 22.48, 23.32, 24.84];
      after = cue.where;
      appW.forEach((w, i) => {
        const when = at(w, after, afb[i]) - 0.1; after = when + 0.2;
        A.slideIn(tl, $('#app' + i), when, { x: -24, d: 0.45 });
        if (i === 0 || i === 4) sfx('pop', when, 0.25);
      });
      // idle: the chip bobs gently from the start to the end
      A.bob(tl, $('#chip'), tChip + 0.8, dur - tChip - 1.0, 2);
    },
  };
})(window);
