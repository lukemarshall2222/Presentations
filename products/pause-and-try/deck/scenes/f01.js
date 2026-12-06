/* F01 · How this works */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, arr, frag } = D;
  G.SCENES.F01 = {
    title: 'How this works',
    defaults: { duration: 12.88, cues: { strip: 3.6, ring: 8.32 } },
    svg: () => (() => t(500, 140, 'Pause and Try', { a: 'middle', s: 54, w: 800 }) + t(500, 182, 'ten worked problems in the untyped lambda calculus', { a: 'middle', s: 18, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'v']].map(([l, c], i) =>
        box(70 + i * 230, 250, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 285, 294 + i * 230, 285, 'd') : '')).join('')) +
      frag(2, P.cring(500, 410, 4, { l: 'pause the video now' })))(),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const [ti, sub] = $$('.world > text');
      A.fadeUp(tl, ti, 0.1, { y: 18, d: 0.7 }); sfx('whoosh', 0.1, 0.35);
      A.fadeIn(tl, sub, 0.9, 0.6);
      // the four boxes of the strip, each as its part is spoken
      const g1 = $('.sf[data-f="1"]'), rects = [...g1.querySelectorAll('rect')], labs = [...g1.querySelectorAll('text')], lines = [...g1.querySelectorAll('line')], heads = [...g1.querySelectorAll('polygon')];
      const when = [at('question,', cue.strip, cue.strip + 1), at('four', cue.strip, cue.strip + 2.4), at('go', cue.ring, cue.ring + 2.6), at('together.', cue.ring, cue.ring + 3.6)];
      rects.forEach((r, i) => {
        tl.from([r, labs[i]], { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, when[i]);
        sfx('pop', when[i], 0.3);
        if (i) { tl.from(lines[i - 1], { drawSVG: 0, duration: 0.3 }, when[i] - 0.3); tl.from(heads[i - 1], { opacity: 0, duration: 0.15 }, when[i] - 0.05); }
      });
      // a quick demo count on the ring
      const ring = $('.cring');
      A.pop(tl, ring, cue.ring, { from: 0.4 });
      A.countdown(tl, ring, cue.ring + 0.5, 2.4, sfx);
      // then the ring refills to a full 4, ready for the first problem
      const arc = ring.querySelector('.arc'), num = ring.querySelector('.num'), C = +ring.dataset.c, rf = { p: 0 };
      tl.fromTo(rf, { p: 0 }, { p: 1, duration: 0.6, ease: 'power2.out', immediateRender: false, onUpdate: () => { arc.setAttribute('stroke-dashoffset', (C * (1 - rf.p)).toFixed(2)); if (rf.p > 0) num.textContent = '4'; } }, cue.ring + 3.1);
      tl.to(ring, { opacity: 1, duration: 0.3 }, cue.ring + 3.1);
      A.bob(tl, ti, 1.2, Math.max(2.8, n ? n.duration - 1.4 : 11), 2);
    },
  };
})(window);
