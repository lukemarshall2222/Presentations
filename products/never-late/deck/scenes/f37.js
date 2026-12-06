/* F37 · What the manifest gives you, and what a body can use (S11.1, S11.2)
   Six generated-module drawers slide in as they are named (the Job wrappers dim: not for you);
   the API shelf pops pill by pill; then the empty slot: sleep · wait · timers · wall clock, struck through. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, pill, line, g } = D;
  const M = [['rsk_ctx', 'one context per Task'], ['rsk_state', 'read-only state, for the safe state'], ['rsk_resources', 'read-only Resource handles'], ['rsk_roles', 'typestate per Endpoint role'], ['rsk_target', 'clocks, memory map'], ['rsk_jobs', 'Job wrappers: not for you']];
  const API = ['PerTask<T>: get · set · with', 'rsk::now()', 'rsk_target::ms(n)', 'rsk::debug(&[u8])', 'rsk::mmio::read / write'];

  function reveal(tl, el, pts) {
    const n = el.textContent.length;
    let W = 0;
    try { W = el.getComputedTextLength(); } catch (e) { W = 0; }
    const frac = k => (k >= n ? 1 : W > 0 ? el.getSubStringLength(0, k) / W : k / n);
    const ins = k => `inset(-30% ${(100 - frac(k) * 100 - (k >= n ? 3 : 0)).toFixed(2)}% -30% -3%)`;
    pts.forEach(([k, at, d], i) => i
      ? tl.to(el, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at)
      : tl.fromTo(el, { clipPath: ins(0) }, { clipPath: ins(k), duration: d || 0.3, ease: 'power1.out' }, at));
  }

  G.SCENES.F37 = {
    title: 'What the manifest gives you',
    defaults: { duration: 38.16, cues: { mods: 6.56, api: 20.08, none: 29.68 } },
    svg: () =>
      g(t(40, 70, 'gen/partition_main.rs  ·  ~70 lines', { s: 14, c: 'l', m: 1 }), { id: 'file' }) +
      g(M.map(([n, s], i) => g(box(40 + (i % 3) * 310, 90 + Math.floor(i / 3) * 80, 296, 66, 'l', { fo: i === 5 ? 0.03 : 0.08, op: i === 5 ? 0.6 : 1 }) +
        t(56 + (i % 3) * 310, 118 + Math.floor(i / 3) * 80, n, { s: 15, m: 1, c: 'l', w: 700 }) + t(56 + (i % 3) * 310, 140 + Math.floor(i / 3) * 80, s, { s: 12, c: 'p' }), { id: 'dr' + i })).join(''), { id: 'drawers' }) +
      g(API.map((s, i) => g(pill([40, 293.6, 418, 592.4, 766.8][i], 280, s, 'i', { s: 12, m: 1 }), { id: 'api' + i })).join(''), { id: 'shelf' }) +
      g(t(40, 340, 'ticks: 25 MHz on QEMU, 16 MHz on the nRF52840: always convert with rsk_target::ms', { s: 13, c: 'd' }), { id: 'ticks' }) +
      g(box(40, 380, 920, 60, 'd', { fo: 0.03, dash: 1 }), { id: 'slot' }) +
      g(t(500, 417, 'sleep · wait · timers · wall clock', { a: 'middle', s: 18, c: 'd' }), { id: 'slotw' }) +
      g(line(320, 410, 680, 410, 'r', { sw: 3 }), { id: 'strike' }) +
      g(N.cap('Periodic behaviour comes from declaring a periodic Task, and nothing else.', 'a', 480), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 38.16;

      // the file name types in; "about seventy lines" flashes it
      reveal(tl, $('#file text'), [[21, 0.2, 0.6], [36, at('seventy', 2, 3.44), 0.35]]);
      sfx('type', 0.2, 0.3);
      A.flash(tl, $('#file'), at('lines', 3, 3.84), 1.06);

      // the six drawers slide out as they are named
      const words = [['context', 7.28], ['read-only', 9.32], ['resource', 11.36], ['type-state', 12.56], ["board's", 14.8], ['job', 16.08]];
      const tD = words.map(([w, fb]) => at(w, cue.mods, fb) - 0.15);
      tD.forEach((tt, i) => {
        A.slideIn(tl, $('#dr' + i), tt, { x: -28, d: 0.45 });
        if (i % 2 === 0) sfx('flip', tt, 0.25);
      });
      // "those last ones aren't for you": the Job wrappers dim
      const tNot = at('those', cue.mods, 18.16);
      tl.to('#dr5', { opacity: 0.5, duration: 0.5 }, tNot + 0.2);
      A.shake(tl, $('#dr5'), tNot + 0.2, 3);

      // the API shelf: each pill pops as it is named
      const pw = [['per-task', 21.6], ['time', 22.96], ['millisecond', 24.0], ['debug', 25.52], ['memory-mapped', 26.8]];
      pw.forEach(([w, fb], i) => {
        const tt = at(w, cue.api, fb) - 0.1;
        A.pop(tl, $('#api' + i), tt, { from: 0.5, d: 0.4 });
        sfx('pop', tt, 0.25);
      });
      A.fadeUp(tl, $('#ticks'), cue.api + 0.1, { y: 8, d: 0.5 });
      A.flash(tl, $('#api2'), at('converter', cue.api, 24.56) + 0.2, 1.1);

      // nothing to wait with: the dashed slot, the words one by one, the red strike
      A.fadeIn(tl, $('#slot'), cue.none, 0.4);
      const sw = $('#slotw text');
      reveal(tl, sw, [[7, at('sleep', cue.none, 30.08), 0.3], [14, at('wait', cue.none, 30.88), 0.3], [23, at('timer', cue.none, 31.68), 0.3], [34, at('wall', cue.none, 32.72), 0.45]]);
      const tS = at('clock', cue.none, 32.96) + 0.25;
      A.draw(tl, $('#strike line'), tS, { d: 0.4 });
      sfx('snip', tS + 0.1, 0.4);
      A.shake(tl, $('#slot'), tS + 0.45, 3);
      A.fadeUp(tl, $('#cap'), at('periodic', cue.none, 33.76), { y: 10, d: 0.6 });

      // idle: the file name breathes before the drawers, the shelf bobs, the strike pulses at the end
      A.pulse(tl, $('#file'), 0.9, 1.6 * 3, { to: 0.6 });
      A.bob(tl, $('#drawers'), tNot + 0.8, cue.api - tNot - 0.6, 2);
      A.bob(tl, $('#shelf'), at('memory-mapped', cue.api, 26.8) + 0.5, 2.8, 2);
      A.pulse(tl, $('#strike'), tS + 0.8, dur - tS - 1.0, { to: 0.45 });
    },
  };
})(window);
