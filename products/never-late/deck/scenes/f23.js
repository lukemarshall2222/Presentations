/* F23 · Three details that shape declarations (S6.5)
   The stack sinks to the floor of the RAM room and an overflow sparks on the wall; power-of-two rooms placed largest first
   (a layout that doesn't fit is rejected); the Kernel checks the DMA buffer; an upward message passes a validation gate,
   and a rejected one bounces back as the sender's fault. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, g, spark, chip, check, cross } = D;
  const PAL = D.P;
  const tok = (id, c) => g(`<rect x="266" y="366" width="30" height="18" rx="4" fill="${PAL[c]}" fill-opacity=".85" stroke="${PAL[c]}" stroke-width="1.5"/>`, { id });

  G.SCENES.F23 = {
    title: 'Three details that shape declarations',
    defaults: { duration: 37.12, cues: { pow: 9.6, dma: 19.28, val: 28.08 } },
    svg: () =>
      // the RAM room, its stack on the floor, an overflow hitting the wall
      g(box(40, 80, 210, 170, 'pa', { fo: 0.05, rx: 4 }) + t(56, 104, 'part0 RAM', { s: 13, c: 'pa', w: 700 }), { id: 'room' }) +
      g(`<rect x="46" y="218" width="198" height="26" fill="${PAL.pa}" opacity=".4"/>` + t(56, 236, 'stack', { s: 12, c: 'i' }), { id: 'stack' }) +
      g(arr(145, 218, 145, 266, 'r'), { id: 'ovf' }) + g(spark(145, 252, 'r', 12), { id: 'spk' }) +
      g(t(145, 290, 'overflow hits the wall', { a: 'middle', s: 12, c: 'r' }), { id: 'ovl' }) +
      // power-of-two rooms, largest first; a layout that doesn't fit is rejected
      [64, 32, 32, 16].map((k, i) => g(box(300 + [0, 0, 100, 0][i], 80 + [0, 110, 110, 165][i], [190, 90, 90, 90][i], [100, 50, 50, 26][i], 'l', { fo: 0.08, rx: 3, l: `${k} KiB`, ls: 12 }), { cls: 'pw' })).join('') +
      g(box(400, 245, 116, 26, 'r', { fo: 0.08, rx: 3, dash: 1, l: '40 KiB', ls: 12 }) + cross(532, 265, 'r', 18), { id: 'bad' }) +
      g(t(395, 290, 'powers of two, largest first', { a: 'middle', s: 12, c: 'l' }), { id: 'pwl' }) +
      // DMA: the Kernel checks the buffer lies in the Partition's own RAM
      g(chip(600, 150, 50, { l: 'DMA' }), { id: 'dma' }) + g(arr(632, 150, 720, 150, 'ru'), { id: 'darr' }) +
      g(box(730, 120, 110, 60, 'pb', { l: 'own RAM?', ls: 13 }), { id: 'own' }) + g(check(868, 158), { id: 'dck' }) +
      g(t(600, 290, 'the Kernel checks every DMA buffer', { s: 12, c: 'ru' }), { id: 'dl' }) +
      // validation: level C → level A passes a gate
      g(box(40, 340, 220, 70, 'pc', { l: 'level C sender', ls: 14 }), { id: 'snd' }) + g(arr(262, 375, 410, 375, 'pc'), { id: 'varr' }) +
      g(`<rect x="420" y="345" width="16" height="60" rx="4" fill="${PAL.g}"/>`, { id: 'gate' }) +
      g(box(450, 340, 220, 70, 'pa', { l: 'level A receiver', ls: 14 }), { id: 'rcv' }) +
      g(t(428, 430, 'validate = crate::f', { a: 'middle', s: 13, c: 'g', m: 1 }), { id: 'vf' }) +
      g(t(700, 370, "rejected → a fault of\nthe sender's Partition", { s: 14, c: 'r' }), { id: 'rej' }) +
      tok('tok1', 'pc') + tok('tok2', 'pc'),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 37.12;

      // opening: the room; the stack sinks to its floor; the overflow hits the wall
      A.fadeUp(tl, $('#room'), 0.1, { y: 10 });
      sfx('whoosh', 0.1, 0.25);
      const st = at('stack', 3, 3.8), fl = at('floor', st, 4.64);
      tl.from($('#stack'), { y: -100, opacity: 0, duration: fl - st + 0.25, ease: 'bounce.out' }, st);
      const ov = at('overflow', fl, 6.24), hit = at('wall', ov, 7.12);
      A.arrow(tl, $('#ovf g'), ov, hit - ov - 0.1);
      A.pop(tl, $('#spk'), hit, { d: 0.3, ease: 'back.out(3)' });
      sfx('zap', hit, 0.4);
      A.shake(tl, $('#room'), hit + 0.05, 3);
      A.fadeUp(tl, $('#ovl'), hit + 0.15, { y: 6 });
      A.pulse(tl, $('#spk'), hit + 0.6, cue.pow - hit - 0.6, { to: 0.4 });

      // pow: 64 KiB, then it splits down to 32 + 32, then 16; a layout that doesn't fit is rejected
      const pws = $$('.pw');
      A.pop(tl, pws[0], cue.pow, { from: 0.7 });
      sfx('pop', cue.pow, 0.3);
      const two = at('two', cue.pow, 11.04);
      tl.from([pws[1], pws[2]], { y: -50, opacity: 0, duration: 0.5, ease: 'power2.out', stagger: 0.12 }, two - 0.3);
      const lf = at('largest', two, 12.08);
      tl.from(pws[3], { y: -30, opacity: 0, duration: 0.45, ease: 'power2.out' }, lf);
      A.fadeUp(tl, $('#pwl'), lf + 0.3, { y: 6 });
      const nf = at('fit', lf, 14.56), rj = at('rejected', nf, 15.32);
      tl.from($$('#bad > rect, #bad > text'), { x: 40, opacity: 0, duration: 0.4, ease: 'power2.out' }, nf - 0.5);
      A.fail(tl, $('#bad .x'), rj, sfx);
      A.fadeOut(tl, $('#bad'), at('links', rj, 18.32) - 0.2, 0.5);
      A.bob(tl, pws[0], lf + 1, cue.dma - lf - 1.2, 2);

      // dma: the chip; it could write past the walls; the Kernel checks the buffer; ✓
      A.pop(tl, $('#dma'), cue.dma, { from: 0.5 });
      sfx('pop', cue.dma, 0.25);
      A.shake(tl, $('#dma'), at('past', cue.dma, 22.12), 3);
      const kc = at('kernel', cue.dma, 23.52);
      A.arrow(tl, $('#darr g'), kc, 0.5);
      A.fadeUp(tl, $('#dl'), at('checks', kc, 23.92), { y: 6 });
      A.pop(tl, $('#own'), at('buffer', kc, 25.36) - 0.2, { from: 0.6 });
      const ok = at('own', 26.5, 27.16);
      A.pass(tl, $('#dck'), ok, sfx);
      A.pulse(tl, $('#dck'), ok + 0.5, dur - ok - 0.6, { to: 0.45 });

      // val: sender → validation gate → receiver; a rejected message bounces back on the sender
      const v = cue.val;
      A.fadeUp(tl, $('#snd'), v, { y: 10 });
      A.arrow(tl, $('#varr g'), at('crosses', v, 28.92), 0.6);
      A.fadeUp(tl, $('#rcv'), at('more', v, 31.04), { y: 10 });
      const va = at('validate', v, 33.44);
      tl.from($('#gate'), { scaleY: 0, svgOrigin: '428 405', duration: 0.35, ease: 'back.out(2)' }, va - 0.5);
      A.fadeUp(tl, $('#vf'), va - 0.3, { y: 6 });
      const t1 = $('#tok1'), t2 = $('#tok2');
      tl.set([t1, t2], { opacity: 0 }, 0);
      tl.set(t1, { opacity: 1 }, va);
      tl.to(t1, { x: 120, duration: 0.45, ease: 'power1.in' }, va);
      tl.to($('#gate'), { opacity: 0.5, duration: 0.12, yoyo: true, repeat: 1 }, va + 0.45);
      tl.to(t1, { x: 200, opacity: 0, duration: 0.4, ease: 'power1.out' }, va + 0.5);
      sfx('ding', va + 0.5, 0.3);
      const rj2 = at('rejected', va, 34.64);
      tl.set(t2, { opacity: 1 }, rj2);
      tl.to(t2, { x: 118, duration: 0.4, ease: 'power1.in' }, rj2);
      tl.to(t2.querySelector('rect'), { fill: PAL.r, stroke: PAL.r, duration: 0.1 }, rj2 + 0.4);
      tl.to(t2, { x: 0, duration: 0.45, ease: 'power2.out' }, rj2 + 0.45);
      tl.to(t2, { opacity: 0, duration: 0.2 }, rj2 + 0.9);
      sfx('blip', rj2 + 0.4, 0.4);
      A.shake(tl, $('#snd'), rj2 + 0.9, 4);
      A.fadeUp(tl, $('#rej'), rj2 + 0.1, { y: 8 });
    },
  };
})(window);
