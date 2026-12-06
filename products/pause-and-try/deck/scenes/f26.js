/* F26 · Ten answers */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, frag } = D;
  G.SCENES.F26 = {
    title: 'Ten answers',
    defaults: { duration: 8.96, cues: { back: 1.52, title: 7.28 } },
    svg: () => (() => [...Array(10)].map((_, i) => { const x = 85 + (i % 5) * 170, y = 120 + Math.floor(i / 5) * 84;
      return box(x, y, 150, 60, 'g', { fo: 0.1 }) + t(x + 60, y + 37, `Problem ${i + 1}`, { a: 'middle', s: 15 }) + t(x + 128, y + 38, '✓', { a: 'middle', s: 20, c: 'g', w: 800 }); }).join('') +
      frag(1, t(500, 340, 'Tripped up? Go back to its four seconds and try again.', { a: 'middle', s: 19, c: 'd' })) +
      frag(2, P.cring(290, 436, 4, { r: 24 }) + t(510, 452, 'Pause and Try', { a: 'middle', s: 46, w: 800 })))(),
    build(tl, { $, $$, cue, sfx, n }) {
      const dur = n ? n.duration : 9;
      // the ten boxes pop in, then tick one by one
      const rects = $$('.world > rect'), texts = $$('.world > text');
      rects.forEach((r, i) => {
        const lab = texts[i * 2], tick = texts[i * 2 + 1], T = 0.1 + i * 0.12;
        tl.from([r, lab], { opacity: 0, y: 12, duration: 0.4, ease: 'power2.out' }, T);
        tl.from(tick, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, 0.9 + i * 0.1);
      });
      sfx('ding', 0.9, 0.3); sfx('chime', 1.9, 0.3);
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
