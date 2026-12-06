/* F03 · The toolkit, part 2: writing it down (toolkit) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F03 = {
    title: "The toolkit, part 2: writing it down",
    defaults: { duration: 30.72, cues: { flags: 2.96, legal: 14.48, ind: 21.44 } },
    svg: () => G.SB.FRAMES[2].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, sfx, n } = ctx;
      A.fadeUp(tl, $('.world > text'), 0.1, { y: -10 });
      A.fadeIn(tl, $('.world > rect'), 0.3, 0.6);
      sfx('whoosh', 0.2, 0.3);
      const T = Object.values(cue);
      T.forEach((at, i) => {
        const g = $('.sf[data-f="' + (i + 1) + '"]');
        tl.from(g, { opacity: 0, x: -16, duration: 0.45, ease: 'power2.out' }, at);
        A.reveal(tl, ctx, g, at + 0.3);
        sfx('flip', at, 0.25);
      });
      // idle: the newest row's label breathes until the next one arrives
      const labs = $$('.sf > text:first-child'), ends = T.concat([n ? n.duration : 30]);
      labs.forEach((l, i) => A.pulse(tl, l, ends[i] + 0.8, Math.max(1.7, ends[i + 1] - ends[i] - 1.0), { to: 0.6 }));
    },
  };
})(window);
