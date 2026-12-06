/* F29 · Nine answers (outro) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F29 = {
    title: "Nine answers",
    defaults: { duration: 9.12, cues: { back: 1.68, title: 7.44 } },
    svg: () => G.SB.FRAMES[28].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, sfx, n } = ctx;
      const dur = n ? n.duration : 9;
      const rects = $$('.world > rect'), texts = $$('.world > text');
      rects.forEach((r, i) => {
        const lab = texts[i * 2], tick = texts[i * 2 + 1], T = 0.1 + i * 0.12;
        tl.from([r, lab], { opacity: 0, y: 12, duration: 0.4, ease: 'power2.out' }, T);
        tl.from(tick, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, 0.9 + i * 0.1);
      });
      sfx('ding', 0.9, 0.3); sfx('chime', 1.8, 0.3);
      A.fadeUp(tl, $('.sf[data-f="1"]'), cue.back, { y: 8 });
      const g2 = $('.sf[data-f="2"]');
      tl.from(g2, { opacity: 0, duration: 0.3 }, cue.title);
      A.pop(tl, g2.querySelector('.cring'), cue.title, { from: 0.3 });
      A.fadeUp(tl, g2.querySelector(':scope > text'), cue.title + 0.15, { y: 16, d: 0.6 });
      sfx('chime', cue.title + 0.1, 0.45);
      A.bob(tl, rects.concat(texts), 2.4, Math.max(2.8, cue.title - 2.6), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.5);
    },
  };
})(window);
