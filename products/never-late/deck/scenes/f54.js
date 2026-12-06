/* F54 · On the hardware (S14.4)
   The board-variant card; the rig (two boards and a logic analyzer) pops in; the five hil mode pills slide in as each
   mode is named; the records line; the isolation Memory Map, where red arrows try every forbidden access and spark. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, arr, g, spark, memmap, devboard } = D;
  const PAL = D.P;
  const rooms = [{ l: 'Kernel', h: 30, c: 'ru' }, { l: 'part0', h: 30, c: 'pa' }, { l: 'part1', h: 30, c: 'pc' }, { l: 'part2', h: 30, c: 'pb' }];
  const HITS = [[0, 1], [1, 2], [2, 3], [3, 1], [1, 0]];
  const MODES = ['--spike-only', '--release-timing', '--response', '--isolation', '--cycles'];
  const DESC = ['flash, run, read the report · ', 'latency vs the stimulus board · ', 'fault injection · ', 'the MPU access matrix · ', 'Kernel entry costs'];

  G.SCENES.F54 = {
    title: 'On the hardware',
    defaults: { duration: 36, cues: { rig: 7.2, modes: 11.6, rec: 20.92 } },
    svg: () =>
      g(box(40, 60, 420, 70, 'l', { fo: 0.06 }), { id: 'card' }) +
      g(t(56, 88, 'decl/src/nrf52840.rs  (feature nrf52840)', { s: 13, m: 1, c: 'l' }), { id: 'c1' }) +
      g(t(56, 112, '→ gen-nrf52840/ · bin/build.rs picks it', { s: 13, m: 1, c: 'p' }), { id: 'c2' }) +
      // the rig
      g(devboard(520, 60, 'nRF52840-DK'), { id: 'b1' }) + g(devboard(660, 60, 'stimulus'), { id: 'b2' }) +
      g(box(810, 62, 130, 66, 's', { fo: 0.06, l: 'logic analyzer', ls: 12 }), { id: 'la' }) +
      g(t(700, 170, 'hil-rig.toml', { a: 'middle', s: 12, c: 'd', m: 1 }), { id: 'toml' }) +
      // the five modes, and what each one does
      MODES.map((m, i) => g(pill(40 + i * 186, 200, 'hil ' + m, 's', { s: 12, m: 1, w: 176 }), { cls: 'mode' })).join('') +
      `<text x="40" y="262" font-size="12" fill="${PAL.p}" text-anchor="start" font-weight="500">` +
        DESC.map(s => `<tspan class="dsc" fill-opacity="1">${D.e(s)}</tspan>`).join('') + '</text>' +
      // records, and the isolation suite
      g(t(40, 310, 'records → docs/hil/ → the Analyzer', { s: 14, c: 'a', m: 1 }), { id: 'rec' }) +
      g(memmap(600, 300, rooms, { w: 200 }), { id: 'mm' }) +
      HITS.map(([a, b]) => g(arr(560, 315 + a * 30, 596, 315 + b * 30, 'r', { h: 6, sw: 1.5 }), { cls: 'hit' })).join('') +
      [0, 1, 2, 3].map(i => g(spark(588, 315 + i * 30, 'r', 7), { cls: 'spk' })).join('') +
      g(t(830, 360, 'every forbidden\naccess: a fault ✓', { s: 13, c: 'g' }), { id: 'ok' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 36;

      // opening: the board-variant card; its generated folder slides in on "generated"
      A.fadeUp(tl, $('#card'), 0.1, { y: 10 });
      A.fadeIn(tl, $('#c1'), 0.4, 0.5);
      sfx('whoosh', 0.1, 0.25);
      const gen = at('generated', 3, 4.96);
      A.slideIn(tl, $('#c2'), gen, { x: -20 });
      A.flash(tl, $('#c1'), at('n-r-f', 1, 2.64), 1.04);
      A.pulse(tl, $('#c2'), gen + 0.6, cue.rig - gen - 0.7, { to: 0.6 });

      // rig: the development kits and the logic analyzer pop in
      const r = cue.rig;
      A.pop(tl, $('#b1'), at('rig', r, r + 0.2), { from: 0.6 });
      A.pop(tl, $('#b2'), at('three', r, r + 0.9), { from: 0.6 });
      sfx('pop', r + 0.2, 0.3);
      const la = at('logic', r, 9.6);
      A.pop(tl, $('#la'), la, { from: 0.6 });
      sfx('pop', la, 0.25);
      A.fadeUp(tl, $('#toml'), at('drives', la, 10.56) - 0.1, { y: 6 });
      // the boards' chips blink gently from here on
      const chips = [$('#b1 rect:nth-of-type(2)'), $('#b2 rect:nth-of-type(2)')];
      A.pulse(tl, chips, la + 0.6, dur - la - 0.8, { to: 0.35 });

      // modes: each pill slides in as its mode is named, its description lights with it
      const md = cue.modes;
      const words = [['flash', md, 12.12], ['measure', md, 13.28], ['inject', md, 16.2], ['check', md, 17.32], ['measure', 18.2, 18.64]];
      const pills = $$('.mode'), dsc = $$('.dsc');
      words.forEach(([w, after, fb], i) => {
        const tt = Math.max(md, at(w, after, fb) - 0.15);
        A.slideIn(tl, pills[i], tt, { x: -24, d: 0.45 });
        tl.from(dsc[i], { attr: { 'fill-opacity': 0 }, duration: 0.4, ease: 'power1.out' }, tt + 0.15);
        if (i % 2 === 0) sfx('flip', tt, 0.25);
      });

      // rec: the records line, then the isolation Memory Map
      A.slideIn(tl, $('#rec'), cue.rec, { x: -20 });
      sfx('whoosh', cue.rec, 0.2);
      A.flash(tl, $('#rec'), at('analyzer', cue.rec, 22.92), 1.04);
      const iso = at('isolation', cue.rec, 24.48);
      A.fadeUp(tl, $$('#mm .room'), iso, { y: 8, stagger: 0.12 });
      sfx('pop', iso, 0.25);
      A.pulse(tl, $('#rec'), iso + 0.4, at('every', iso, 28.48) - iso - 0.6, { to: 0.6 });

      // every forbidden access, one after another: the arrow draws to the wall and sparks
      const ev = at('every', iso, 28.48), kern = at('kernel', ev, 33.36);
      const hits = $$('.hit'), spk = $$('.spk'), step = (kern - 0.2 - ev) / 4;
      const seen = new Set();
      HITS.forEach(([a, b], k) => {
        const tt = k < 4 ? ev + k * step : kern - 0.2;
        A.arrow(tl, hits[k].querySelector('g'), tt, 0.35);
        const hitT = tt + 0.35;
        if (!seen.has(b)) { A.pop(tl, spk[b], hitT, { d: 0.3, ease: 'back.out(3)' }); seen.add(b); }
        else A.flash(tl, spk[b], hitT, 1.35);
        A.shake(tl, $$('#mm .room')[b], hitT, 2);
        sfx('zap', hitT, 0.25);
      });
      const okT = at('each', kern, 34.4);
      A.fadeUp(tl, $('#ok'), okT, { y: 8 });
      sfx('ding', at('fault', okT, 35.52), 0.35);
      A.flash(tl, $('#ok'), at('fault', okT, 35.52) - 0.05, 1.06);
      A.pulse(tl, spk, kern + 0.5, dur - kern - 0.6, { to: 0.45 });
    },
  };
})(window);
