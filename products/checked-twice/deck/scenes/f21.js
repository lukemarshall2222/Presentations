/* F21 · Boot validation, and the smoke test (S4.5)
   Two smaller results as Evidence Cards (validate ⟹ well formed; slots, Endpoint index state and the
   event log behave as a map or a sequence), then the first Rig Report: the self-test prints row by row
   on its spoken words, its "run on an earlier binary" ribbon slides in and the PASS stamp slams. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { g, ecard, rreport } = D;

  G.SCENES.F21 = {
    title: 'Boot validation, and the smoke test',
    defaults: { duration: 23.68, cues: { maps: 6, smoke: 13.92 } },
    svg: () =>
      g(ecard(40, 70, 440, 'A configuration validate accepts\nis well formed.', 'VL', { s: 15 }), { id: 'c1' }) +
      g(N.path('ok ==> self.wf() · Sched/Boot.lean', 40, 168), { id: 'p1' }) +
      g(ecard(520, 70, 440, 'Slots, Endpoint index state and the event\nlog each behave as a map or a sequence.', 'V', { s: 15 }), { id: 'c2' }) +
      g(N.path('a view() for each, and postconditions against it', 520, 168), { id: 'p2' }) +
      g(rreport(160, 220, 680, 'cargo xtask hil · self-test', 'PASS', ['boards found by serial ......... 3, and the analyzer', 'flash read back ................ = Build_Manifest hash',
        'target prints ................. RSK-OK after 9.4 s', 'pulse Releases counted ......... 11'], { s: 14, date: '2026-11-16' }), { id: 'rep' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx } = ctx;

      // card 1: validate accepts ⟹ well formed
      const t1 = at('configuration', 1, 2.28) - 0.4;
      tl.from($('#c1 .ec'), { x: -40, opacity: 0, duration: 0.55, ease: 'power3.out' }, t1);
      sfx('whoosh', t1, 0.25);
      const tWf = at('well', t1, 4.76);
      $$('#c1 .bdg').forEach((b, k) => A.pop(tl, b, tWf - 0.2 + k * 0.18, { from: 0, d: 0.35 }));
      sfx('ding', tWf, 0.3);
      A.fadeIn(tl, $('#p1'), tWf + 0.2, 0.4);
      A.bob(tl, $('#c1'), tWf + 0.6, cue.smoke - tWf - 0.8, 1.5);

      // card 2 (maps): the three structures named, then "exactly like an abstract map or sequence"
      tl.from($('#c2 .ec'), { x: 40, opacity: 0, duration: 0.55, ease: 'power3.out' }, cue.maps);
      sfx('whoosh', cue.maps, 0.25);
      const claim = $('#c2 .ec > text');
      [['slot', 6.72], ['channel', 7.84], ['event', 8.8]].forEach(([w, fb]) =>
        tl.fromTo(claim, { opacity: 0.55 }, { opacity: 1, duration: 0.35, ease: 'power1.out', immediateRender: false }, at(w, cue.maps, fb)));
      const tEx = at('exactly', cue.maps, 10.56);
      $$('#c2 .bdg').forEach(b => A.pop(tl, b, tEx, { from: 0, d: 0.4 }));
      sfx('ding', tEx + 0.05, 0.3);
      A.flash(tl, $('#c2 .ec'), at('map', tEx, 12.0), 1.03);
      A.fadeIn(tl, $('#p2'), tEx + 0.3, 0.4);
      A.bob(tl, $('#c2'), tEx + 0.8, cue.smoke - tEx - 0.9, 1.5);

      // smoke: the Rig Report opens, its ribbon slides in, rows print on their words, PASS slams
      tl.from([$('#rep .ttybg'), ...$$('#rep > circle')], { opacity: 0, y: 16, duration: 0.5, ease: 'power2.out' }, cue.smoke);
      tl.from($('#rep > text'), { opacity: 0, duration: 0.4 }, cue.smoke + 0.3);
      sfx('whoosh', cue.smoke, 0.3);
      tl.from($('#rep .rib'), { x: 60, opacity: 0, duration: 0.5, ease: 'power2.out' }, at('self-test', cue.smoke, 16.24));
      const rows = $$('#rep .pr');
      [['finds', 17.68], ['flash', 19.2], ['kernel', 21.76], ['count', 22.56]].forEach(([w, fb], k) => {
        const tw = at(w, cue.smoke, fb) - 0.15;
        tl.from(rows[k], { opacity: 0, duration: 0.05 }, tw);
        A.typeRow(tl, rows[k], tw, { d: k === 3 ? 0.4 : 0.6, steps: 24 });
        sfx('type', tw, 0.3);
      });
      A.stamp(tl, $('#rep .stamp'), at('pulses', cue.smoke, 22.88) + 0.05, sfx);
      A.pulse(tl, $('#rep .rib'), at('self-test', cue.smoke, 16.24) + 0.8, 5.0, { to: 0.6 });
    },
  };
})(window);
