/* F47 · A second Partition, and a stray write (S13.4)
   The part2 card; the Memory Map, each Partition in its own room; the level-B write to 0x4000_2000 types in; a red
   arrow draws from the code into part1's window and sparks; MemManage (kind 2) is charged to part2; part1's count
   ticks on, green: 9 … 10 … 11 ✓. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, rs, spark, memmap, g } = D;
  const ROOMS = [{ l: 'part0 RAM', h: 50, c: 'pa' }, { l: 'part1 RAM', h: 50, c: 'pc' }, { l: 'part2 RAM', h: 50, c: 'pb' }, { gap: 24 }, { l: 'part1 window 0x40002000', h: 40, c: 'pc' }];
  const ys = memmap.ys(90, ROOMS);
  const CNT = 'part1: count=9 … 10 … 11 ✓';

  G.SCENES.F47 = {
    title: 'A second Partition, and a stray write',
    defaults: { duration: 24, cues: { write: 11.52, fault: 16.32 } },
    svg: () =>
      g(memmap(560, 90, ROOMS, { w: 260 }), { id: 'mm' }) +
      g(g(box(40, 100, 300, 100, 'pb', { fo: 0.06 }) + t(56, 130, 'part2 · level B', { s: 16, w: 700, c: 'pb' }), { id: 'p2h' }) +
        g(t(56, 156, 'own crate, own manifest,\nown disjoint rooms', { s: 13, c: 'p' }), { id: 'p2t' }), { id: 'p2' }) +
      g(rs(40, 240, ['rsk::mmio::write(0x4000_2000, 0);'], { s: 14 }), { id: 'code' }) +
      D.arrG('ar', 380, 255, 552, ys[4] + 20, 'r') +
      g(spark(560, ys[4] + 20, 'r', 16), { id: 'spk' }) +
      g(pill(40, 320, 'kind 2 · MemManage · charged to part2', 'r', { s: 13 }), { id: 'k2' }) +
      g(t(560, 360, CNT, { s: 14, c: 'g', m: 1 }), { id: 'cnt' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 24;

      // opening: the part2 card; its own crate, manifest and memory; the Memory Map, every Partition in its own room
      A.pop(tl, $('#p2h'), 0.1, { from: 0.6, d: 0.5 });
      sfx('pop', 0.15, 0.3);
      A.fadeUp(tl, $('#p2t'), at('crate', 2, 3.6) - 0.2, { y: 6 });
      const rooms = $$('#mm .room'), me = at('memory', 4, 5.84);
      rooms[3].querySelector('text').setAttribute('x', 588); // keep the window's label clear of the spark on its wall
      tl.from(rooms, { y: -20, opacity: 0, duration: 0.45, ease: 'power2.out', stagger: 0.15 }, me - 0.6);
      A.fadeIn(tl, $('#mm > text'), me, 0.4);
      sfx('whoosh', me - 0.6, 0.25);
      A.glow(tl, rooms[2], me + 0.3, { from: 0.4, repeat: 2 });
      // partitions share nothing: each room's wall flashes in turn
      const sh = at('share', me, 7.52);
      rooms.forEach((r, k) => tl.to(r.querySelector('rect'), { attr: { 'stroke-width': 4 }, duration: 0.2, yoyo: true, repeat: 1 }, sh + k * 0.18));
      A.bob(tl, $('#p2'), at('endpoint', sh, 10.32) - 1.2, cue.write - at('endpoint', sh, 10.32) + 0.9, 2);

      // write: a level-B Task writes to part1's timer window
      const w = cue.write;
      A.fadeIn(tl, $('#code .rsbg'), w, 0.3);
      A.typeRow(tl, $('#code .rl'), w + 0.15, { d: 1.2, steps: 33 });
      sfx('type', w + 0.15, 0.3);
      A.glow(tl, rooms[3], at('timer', w, 14.4) - 0.1, { from: 0.4, repeat: 2 });

      // fault: the arrow draws into the window and sparks; MemManage, charged to the writer; part1 carries on
      const hit = at('hits', cue.fault - 0.5, 16.52);
      A.arrow(tl, $('#ar'), hit - 0.7, 0.6);
      A.pop(tl, $('#spk'), hit, { d: 0.3, ease: 'back.out(3)' });
      sfx('zap', hit, 0.45);
      A.shake(tl, rooms[3], hit + 0.05, 4);
      const fl = at('fault', hit, 17.84);
      A.fail(tl, $('#k2'), fl - 0.05, sfx);
      A.flash(tl, $('#k2'), at('writer', fl, 18.96) - 0.1, 1.06);
      A.shake(tl, $('#p2'), at('response', fl, 20), 3);
      A.pulse(tl, $('#spk'), hit + 0.5, dur - hit - 0.8, { to: 0.4 });

      // part1's count keeps ticking: 9 … 10 … 11 ✓ (revealed piece by piece, measured)
      const tx = $('#cnt text');
      let L = 0, f = [14 / 26, 19 / 26, 1];
      try {
        L = tx.getComputedTextLength();
        if (L > 0) f = [CNT.indexOf(' …'), CNT.lastIndexOf(' …'), CNT.length].map((k, i) => (i < 2 ? tx.getSubStringLength(0, k) / L : 1));
      } catch (e) { /* keep the estimates */ }
      const inset = p => `inset(0 ${(100 * (1 - p)).toFixed(1)}% 0 0)`;
      const c0 = at('carries', fl, 22) - 0.6;
      tl.set(tx, { clipPath: inset(0) }, 0);
      tl.set(tx, { clipPath: inset(f[0]) }, c0);
      tl.set(tx, { clipPath: inset(f[1]) }, c0 + 0.6);
      tl.set(tx, { clipPath: inset(1.02) }, c0 + 1.2);
      sfx('tick', c0, 0.25);
      sfx('tick', c0 + 0.6, 0.25);
      sfx('ding', c0 + 1.25, 0.35);
      A.glow(tl, rooms[1], c0, { from: 0.5, repeat: 2 });
      A.flash(tl, $('#cnt'), c0 + 1.2, 1.06);
    },
  };
})(window);
