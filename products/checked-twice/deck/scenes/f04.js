/* F04 · Ghost code, and one invariant for the whole Kernel
   What Verus reads (with its teal ghost contract); on {erase} a copy slides right, its ghost lines are
   struck and fade, and the card closes up into what runs. On {inv} Kernel::inv lands as a band and the
   six Kernel functions connect to it (requires in, ensures out). On {clause} a new clause flies into the
   band, and every function pill flashes: each must now prove it. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { P, t, box, pill, arr, line, g, rs } = D;
  const LV = ['pub fn plan_frame(floor: u32, …) -> (frame: Option<u32>)', 've|    ensures frame.is_some() ==> frame.unwrap() % 8 == 0,', 've|            …', '{ … }'];
  const LR = ['pub fn plan_frame(floor: u32, …) -> Option<u32>', '{ … }'];
  const FS = 12, LH = 18, SV = rs.size(LV, FS), SR = rs.size(LR, FS);
  const FN = ['select', 'dispatch', 'lock', 'unlock', 'timer_event', 'fault'];

  G.SCENES.F04 = {
    title: 'Ghost code, and one invariant for the whole Kernel',
    defaults: { duration: 26.48, cues: { erase: 3.8, inv: 10.24, clause: 18.32 } },
    svg: () =>
      g(t(42, 72, 'what Verus reads', { s: 13, c: 've' }), { id: 'tv' }) +
      g(rs(40, 80, LV, { s: FS }), { id: 'vcard' }) +
      g(arr(500, 128, 545, 128, 'd'), { id: 'a1' }) +
      g(t(557, 72, 'what runs: ghost parts erased', { s: 13, c: 'd' }), { id: 'tr' }) +
      g(rs(555, 80, LR, { s: FS }), { id: 'rcard' }) +
      g(rs(555, 80, LV, { s: FS }) + [1, 2].map(i => `<line class="strike" x1="565" y1="${80 + 9 + FS + i * LH - 4}" x2="${i === 1 ? 555 + SV.w - 20 : 680}" y2="${80 + 9 + FS + i * LH - 4}" stroke="${P.i}" stroke-width="1.6"/>`).join(''), { id: 'ghost' }) +
      g(FN.map((f, i) => `<g class="fn">${pill(80 + i * 145, 250, f, 'ru', { s: 13, m: 1, w: 120 })}</g>`).join(''), { id: 'fns' }) +
      g(FN.map((f, i) => `<g class="rq">${arr(110 + i * 145, 352, 110 + i * 145, 284, 've', { sw: 2, h: 8 })}</g>`).join('') + t(101, 312, 'requires', { s: 11, c: 've', a: 'end' }), { id: 'rqs' }) +
      g(FN.map((f, i) => `<g class="en">${arr(170 + i * 145, 284, 170 + i * 145, 352, 've', { sw: 2, h: 8 })}</g>`).join('') + t(905, 312, 'ensures', { s: 11, c: 've' }), { id: 'ens' }) +
      g(box(60, 356, 880, 56, 've', { fo: 0.12 }) + t(500, 391, 'Kernel::inv', { a: 'middle', s: 20, m: 1, c: 've', w: 700 }), { id: 'band' }) +
      g(rs(220, 440, ['// in Kernel::inv_unrecorded', 've|&&& (self.safe_state ==> self.no_release())'], { s: 14 }), { id: 'clause' }) +
      g(t(780, 486, 'proved of every\nKernel state between calls', { s: 13, c: 'g' }), { id: 'proved' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 26.48;
      const vl = $$('#vcard .rl'), gl = $$('#ghost .rl');

      // what Verus reads: the signature, then the teal ghost contract
      A.fadeIn(tl, $('#tv'), 0.2);
      tl.from($('#vcard .rsbg'), { opacity: 0, duration: 0.4 }, 0.2);
      A.typeRow(tl, vl[0], 0.4, { d: 0.6, steps: 20 });
      tl.from(vl[3], { opacity: 0, duration: 0.3 }, 0.9);
      const tg = at('ghost', 0, 0.96);
      A.lines(tl, vl.slice(1, 3), tg, { per: 0.2 });
      sfx('type', 0.4, 0.2);
      A.glow(tl, vl.slice(1, 3), at('proof,', tg, 3.12) - 0.6, { from: 0.4, d: 0.2, repeat: 1 });

      // {erase}: a copy slides across; its ghost lines are struck through and fade; the card closes up
      const te = cue.erase;
      A.arrow(tl, $('#a1 g'), te);
      tl.from($('#ghost'), { x: -515, opacity: 0, duration: 0.7, ease: 'power2.inOut' }, te);
      sfx('whoosh', te, 0.25);
      const ts = at('erased', te, 4.16) + 0.15;
      $$('#ghost .strike').forEach((s, k) => A.draw(tl, s, ts + k * 0.15, { d: 0.35 }));
      sfx('snip', ts + 0.1, 0.3);
      tl.to([gl[1], gl[2], ...$$('#ghost .strike')], { opacity: 0, duration: 0.4 }, ts + 0.7);
      tl.to(gl[3], { y: -2 * LH, duration: 0.45, ease: 'power2.inOut' }, ts + 1.1);
      tl.to($('#ghost .rsbg'), { attr: { height: SR.h, width: SR.w }, duration: 0.45, ease: 'power2.inOut' }, ts + 1.1);
      const tw = ts + 1.6;
      tl.from($('#rcard'), { opacity: 0, duration: 0.35 }, tw);
      tl.to($('#ghost'), { opacity: 0, duration: 0.35 }, tw);
      A.fadeUp(tl, $('#tr'), Math.max(tw + 0.2, at('what', te, 6.48)), { y: 6 });
      A.glow(tl, vl.slice(1, 3), at('ghost', tw, 8.88), { from: 0.35, d: 0.25, repeat: 1 });

      // {inv}: one invariant for the whole Kernel; every function needs it on entry and restores it on exit
      A.fadeUp(tl, $('#band'), cue.inv, { y: 16 });
      sfx('whoosh', cue.inv, 0.25);
      A.glow(tl, $('#band text'), at('invariant:', cue.inv, 12.32), { from: 0.4, d: 0.25, repeat: 1 });
      const tf = at('every', cue.inv, 14.08) - 0.2;
      tl.from($$('#fns .fn'), { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(2)', stagger: 0.1 }, tf);
      sfx('pop', tf, 0.3);
      const tn = at('needs', tf, 15.2);
      $$('#rqs .rq g').forEach((a, k) => A.arrow(tl, a, tn + k * 0.07, 0.35));
      A.fadeIn(tl, $('#rqs > text'), tn + 0.2, 0.4);
      const tx = at('restore', tn, 16.84);
      $$('#ens .en g').forEach((a, k) => A.arrow(tl, a, tx + k * 0.07, 0.35));
      A.fadeIn(tl, $('#ens > text'), tx + 0.2, 0.4);

      // {clause}: the new clause flies into the band; every function pill flashes: each must prove it now
      A.fadeUp(tl, $('#clause'), cue.clause, { y: 14 });
      const tc = cue.clause + 0.7;
      A.fly(tl, $('#fx'), '&&& safe_state ==> no_release', 420, 486, 500, 404, tc, { c: 've', s: 13, d: 0.7, lift: 30 });
      sfx('whoosh', tc, 0.25);
      tl.to($('#band rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.25, yoyo: true, repeat: 1 }, tc + 0.65);
      const tp = at('proves', cue.clause, 19.6);
      $$('#fns .fn').forEach((f, k) => A.flash(tl, f, tp + k * 0.12, 1.12));
      tl.to($$('#fns .fn rect'), { attr: { 'fill-opacity': 0.45 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, tp);
      sfx('shimmer', tp, 0.3);
      A.fadeUp(tl, $('#proved'), at('every', tp, 20.64), { y: 8 });
      // "in the safe state, nothing is released": the clause lights while it is read
      const tsafe = at('safe', cue.clause + 3, 24.08);
      A.glow(tl, $$('#clause .rl')[1], tsafe - 0.3, { from: 0.4, d: 0.25, repeat: 2 });
      A.pulse(tl, $$('#rqs .rq, #ens .en'), tp + 1.4, dur - tp - 1.6, { to: 0.45 });
      A.pulse(tl, $('#band rect'), tsafe + 0.6, dur - tsafe - 0.7, { to: 0.6 });
    },
  };
})(window);
