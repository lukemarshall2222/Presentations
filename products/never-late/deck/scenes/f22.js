/* F22 · The MPU's walls (S6.4)
   The Partition card, the Memory Map built room by room; on 'view' part0's rooms light one by one (≤ 8 regions);
   the three things unprivileged code can't do; a stray pointer sparks on part1's RAM wall. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, g, memmap, spark } = D;
  const rooms0 = [{ l: 'Kernel code', h: 40, c: 'ru' }, { l: 'core + rsk (shared, read-only)', h: 40, c: 's' }, { l: 'part0 code', h: 40, c: 'pa' }, { l: 'part1 code', h: 40, c: 'pc' }, { l: 'part2 code', h: 40, c: 'pb' },
    { gap: 20 }, { l: 'Kernel RAM', h: 36, c: 'ru' }, { l: 'part0 RAM', h: 52, c: 'pa', stack: 1 }, { l: 'part1 RAM', h: 52, c: 'pc', stack: 1 }, { l: 'part2 RAM', h: 52, c: 'pb', stack: 1 }, { gap: 16 }, { l: 'part0 window: timer', h: 30, c: 'pa' }];
  const LIT = [1, 2, 7, 11];
  const ys = memmap.ys(60, rooms0);
  const CARD = ['level A · crate p1_demo_part0', 'code 32 KiB · RAM 32 KiB · stack 4 KiB', 'peripherals: up to five windows', 'fault / overrun / deadline-miss responses'];
  const NOPE = ['change the MPU', 'mask interrupts', 'reach the Kernel or another Partition'];

  G.SCENES.F22 = {
    title: "The MPU's walls",
    defaults: { duration: 39.12, cues: { view: 14.72, unpriv: 27.04, stray: 34.48 } },
    svg: () => {
      const on = rooms0.map((r, i) => r.gap ? r : { ...r, lit: LIT.includes(i), dim: !LIT.includes(i) });
      return g(
        g(box(40, 80, 380, 150, 'pa', { fo: 0.06 }), { id: 'cardbg' }) +
        g(t(56, 108, 'Partition part0', { s: 17, w: 800 }), { id: 'ctitle' }) +
        CARD.map(s => g(t(56, 134 + CARD.indexOf(s) * 18.2, s, { s: 13, c: 'p' }), { cls: 'cl' })).join('') +
        g(box(40, 80, 380, 150, 'r', { fo: 0, sw: 2.5 }), { id: 'cardred' }), { id: 'pcard' }) +
        g(memmap(640, 60, rooms0, { w: 230 }), { id: 'mm' }) +
        g(memmap(640, 60, on, { w: 230 }), { id: 'lit' }) +
        g(t(640, 52, "a part0 Job's view:", { s: 12, c: 'pa', w: 700 }), { id: 'vlab' }) +
        g(t(772, 52, '≤ 8 regions', { s: 12, c: 'pa', w: 800 }), { id: 'v8' }) +
        g(t(40, 270, 'unprivileged Thread mode:', { s: 15, c: 'ru', w: 700 }), { id: 'uhead' }) +
        NOPE.map((s, i) => g(t(40, 296 + i * 20.3, '✗', { s: 14, c: 'r', w: 800 }) + t(58, 296 + i * 20.3, s, { s: 14, c: 'p' }), { cls: 'nope' })).join('') +
        g(arr(560, ys[7] + 26, 628, ys[8] + 35, 'r'), { id: 'stray' }) +
        g(t(560, ys[7] + 18, 'stray pointer', { a: 'end', s: 12, c: 'r' }), { id: 'slab' }) +
        g(spark(640, ys[8] + 35, 'r', 12), { id: 'spk' }) +
        g(t(40, 430, 'MemManage fault, charged to part0', { s: 16, c: 'r', w: 700 }), { id: 'mf1' }) +
        g(t(40, 452, "part0's fault response applies; the others carry on", { s: 13, c: 'p' }), { id: 'mf2' });
    },
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 39.12;
      const base = $$('#mm .room'), room = i => base.find(r => +r.dataset.i === i);
      // the lit overlay keeps only part0's view
      const lit = {};
      $$('#lit .room').forEach(r => { const i = +r.dataset.i; if (LIT.includes(i)) lit[i] = r; else r.remove(); });

      // opening: the Partition card, its lines synced to the words; the Memory Map builds room by room
      A.fadeUp(tl, $('#cardbg'), 0.1, { y: 10 });
      A.fadeUp(tl, $('#ctitle'), 0.35, { y: 8 });
      sfx('whoosh', 0.1, 0.3);
      const cl = $$('#pcard .cl');
      [at('criticality', 2, 3.68), at('code', 5, 6.24), at('five', 7, 7.96), at('fault', 9, 10.08)].forEach((w, i) => A.slideIn(tl, cl[i], w, { x: -12, d: 0.45 }));
      base.forEach((r, k) => tl.from(r, { opacity: 0, x: 24, duration: 0.4, ease: 'power2.out' }, 1.0 + k * 0.38));
      A.fadeIn(tl, $$('#mm > text'), 2.6, 0.4);
      // "Resources never cross partitions": the three Partition RAM rooms flash in turn
      const rnc = at('resources', 11, 11.6);
      [7, 8, 9].forEach((i, k) => A.flash(tl, room(i), rnc + k * 0.3, 1.04));
      A.pulse(tl, $$('#mm .room rect:nth-of-type(2)'), 5.4, Math.min(8.8, cue.view - 5.6), { to: 0.15 });

      // view: a Job starts, the card flashes; the rest of the map dims and part0's rooms light one by one
      const v = cue.view;
      A.flash(tl, $('#pcard'), v, 1.03);
      sfx('shimmer', v, 0.3);
      const dimAt = at('loads', v, 16.64);
      tl.to(base.filter(r => !LIT.includes(+r.dataset.i)), { opacity: 0.35, duration: 0.6, ease: 'power1.inOut' }, dimAt);
      A.fadeIn(tl, $('#vlab'), dimAt, 0.4);
      const lw = [at('shared', v, 20.24), at('code', 21.5, 22.08), at('ram', 22, 23.12), at('windows', 23, 24.08)];
      LIT.forEach((i, k) => {
        tl.from(lit[i], { opacity: 0, x: -10, duration: 0.35, ease: 'power2.out' }, lw[k]);
        A.glow(tl, lit[i].querySelector('rect'), lw[k] + 0.35, { from: 0.55, repeat: 1 });
      });
      const eight = at('eight', 24, 25.6);
      A.pop(tl, $('#v8'), eight, { from: 0.4 });
      sfx('pop', eight, 0.3);
      A.pulse(tl, LIT.map(i => lit[i].querySelector('rect')), eight + 0.6, cue.unpriv - eight - 0.4, { to: 0.6 });

      // unpriv: three things it can't do, each ✗ on its word
      A.fadeUp(tl, $('#uhead'), cue.unpriv, { y: 8 });
      const nope = $$('.nope');
      [at('change', cue.unpriv, 29.68), at('mask', cue.unpriv, 30.72), at('reach', cue.unpriv, 32.0)].forEach((w, i) => {
        A.slideIn(tl, nope[i], w, { x: -14, d: 0.4 });
        sfx('snip', w, 0.25);
      });

      // stray: the pointer draws into part1's RAM wall and sparks; the fault lands on part0
      const s0 = at('stray', cue.stray, 34.64), hit = at('hits', s0, 35.48);
      A.fadeIn(tl, $('#slab'), s0, 0.3);
      A.arrow(tl, $('#stray g'), s0 + 0.1, hit - s0 - 0.25);
      A.pop(tl, $('#spk'), hit, { d: 0.3, ease: 'back.out(3)' });
      sfx('zap', hit, 0.45);
      A.shake(tl, room(8), hit + 0.1, 4);
      const ft = at('fault', hit, 36.64), ch = at('charged', ft, 37.12);
      A.fadeUp(tl, $('#mf1'), ft, { y: 8 });
      sfx('blip', ft, 0.35);
      A.fadeIn(tl, $('#cardred'), ch, 0.35);
      A.fadeUp(tl, $('#mf2'), ch + 0.2, { y: 8 });
      A.pulse(tl, $('#cardred'), ch + 0.4, dur - ch - 0.5, { to: 0.35 });
      A.pulse(tl, $('#spk'), hit + 0.5, dur - hit - 0.6, { to: 0.4 });
    },
  };
})(window);
