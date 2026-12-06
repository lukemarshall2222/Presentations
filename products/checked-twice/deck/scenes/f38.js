/* F38 · The assembly stubs, proved from the binary (S8.4)
   A context switch (registers saved and given back), then the stub halfwords of app.elf decoded into
   Thumb instructions with a path cursor reaching the stub model's state, the card with its padlock,
   and the stubs command with a mini Ladder whose crack gets a periwinkle patch. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { t, box, pill, arr, check, code, ecard, g, P } = D;
  const regs = ['R4–R11', 'S16–S31', 'SP', 'PSP', 'CONTROL'];
  const HEX = 'b672  f3ef 8811  e92d 0ff0  ed2d 8a10';
  const toks = []; HEX.replace(/\S+/g, (m, off) => { toks.push([m, off]); return m; });
  G.SCENES.F38 = {
    title: 'The assembly stubs, proved from the binary',
    defaults: { duration: 41.36, cues: { bin: 9.76, card: 26.48, cmp: 38.36 } },
    svg: () =>
      g(regs.map((r, i) => g(pill(40, 64 + i * 30, r, 'pa', { s: 12, h: 24, m: 1, w: 100 }), { cls: 'rg' })).join(''), { id: 'regL' }) +
      g(arr(146, 136, 196, 136, 'd'), { id: 'a1' }) +
      g(box(200, 96, 100, 80, 'ru', { fo: 0.12, l: 'saved', ls: 14 }), { id: 'saved' }) +
      g(arr(304, 136, 344, 136, 'd'), { id: 'a2' }) +
      g(regs.map((r, i) => g(pill(348, 64 + i * 30, r, 'pa', { s: 12, h: 24, m: 1, w: 100 }), { cls: 'rg' })).join(''), { id: 'regR' }) +
      g(check(470, 142, 'g', 22), { id: 'ck1' }) +
      // the binary, decoded
      g(box(520, 56, 440, 170, 'ln', { fo: 0.04 }), { id: 'binbox' }) +
      g(t(536, 80, 'app.elf · stub halfwords', { s: 12, c: 'd' }), { id: 'bintitle' }) +
      g(toks.map(([s, off]) => g(t(536 + off * 7.8, 104, s, { s: 13, m: 1, c: 's' }), { cls: 'hx' })).join(''), { id: 'hex' }) +
      g(arr(740, 112, 740, 132, 'ln'), { id: 'dec' }) +
      g(code(536, 136, ['cpsid i', 'mrs r1, basepri', 'push {r4-r11}', 'vpush {s16-s31}'], 'ln', { s: 12, w: 200 }), { id: 'code' }) +
      `<rect id="cur" x="542" y="144" width="188" height="18" rx="4" fill="${P.ln}" fill-opacity=".22" stroke="${P.ln}" stroke-width="1"/>` +
      g(arr(760, 180, 830, 180, 'ln'), { id: 'a3' }) +
      g(t(840, 176, 'every path →\nstub model state', { s: 12, c: 'ln' }), { id: 'every' }) +
      g(check(930, 210, 'g', 20), { id: 'ck2' }) +
      // the card
      g(ecard(40, 250, 920, 'A resumed Job gets back R4–R11, S16–S31, its stack pointer, PSP and CONTROL; no configurable-priority exception\nis taken between two instructions of a stub; the Kernel is not re-entered from a Kernel section.', 'VL', { s: 13.5, as: 'the hand-written Armv7-M semantics is the processor\'s (cross-run against two emulators)' }), { id: 'card' }) +
      g(N.path('Sched/StubCode.lean · StubRefine.lean · StubPaths.lean · NoReentry.lean', 40, 368), { id: 'cpath' }) +
      // compare any binary
      g(pill(40, 400, 'cargo xtask stubs <binary>', 'l', { s: 13, m: 1 }), { id: 'cmd' }) +
      g(t(40, 450, 'compares any binary\nwith the proved file', { s: 13, c: 'p' }), { id: 'cmdt' }) +
      g(N.mini(560, 392, { w: 170, h: 30, crack: 1, br: [[2, 2, 'ln', 'Lean'], [3, 3, 'ln', 'stubs: from the binary']] }), { id: 'mini' }) +
      g(`<rect x="598" y="476" width="96" height="12" rx="3" fill="${P.ln}" fill-opacity=".85" stroke="${P.i}" stroke-width="1"/>` +
        [612, 630, 648, 666, 684].map(x => `<line x1="${x}" y1="478" x2="${x - 4}" y2="486" stroke="#111318" stroke-width="1.4"/>`).join(''), { id: 'patch' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 41.36;

      // ---- a context switch: registers go into "saved", another Job runs, they come back exactly
      const L = $$('#regL .rg'), R = $$('#regR .rg');
      A.slideIn(tl, L, 0.1, { x: -20, stagger: 0.08 });
      A.pop(tl, $('#saved'), 0.5, { from: 0.6 });
      sfx('whoosh', 0.1, 0.3);
      const tOut = at('switch', 0, 1.12), tBack = at('resumed', 3, 3.64);
      A.arrow(tl, $('#a1 g'), tOut - 0.05, 0.35);
      R.forEach((r, i) => {
        const dy = 136 - (76 + i * 30);
        tl.fromTo(r, { x: -308, y: 0, scale: 1, opacity: 0 }, { opacity: 1, duration: 0.1 }, tOut + 0.15 + i * 0.08);
        tl.to(r, { x: -148, y: dy, scale: 0.3, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'power2.in' }, tOut + 0.25 + i * 0.08);
        tl.to(r, { x: 0, y: 0, scale: 1, opacity: 1, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.out' }, tBack + 0.2 + i * 0.08);
      });
      sfx('whoosh', tOut + 0.2, 0.3);
      tl.to(L, { opacity: 0.35, duration: 0.4 }, tOut + 0.6);
      A.glow(tl, $('#saved'), tOut + 1.0, { from: 0.55, d: 0.35, repeat: 4 });
      A.arrow(tl, $('#a2 g'), tBack, 0.35);
      sfx('whoosh', tBack + 0.2, 0.3);
      // what comes back: the registers, the stack pointers, the control state
      const tReg = at('registers', 5, 6.08), tSp = at('stack', 6.5, 7.2), tCtl = at('control', 7.5, 8.4);
      [[0, 1, tReg], [2, 3, tSp], [4, 4, tCtl]].forEach(([a, b, w]) => A.flash(tl, R.slice(a, b + 1), w, 1.1));
      const tState = at('state', 8, 8.8);
      A.pass(tl, $('#ck1'), tState, sfx);
      tl.to(L, { opacity: 1, duration: 0.5 }, tState);

      // ---- {bin}: the halfwords of app.elf, decoded; every path reaches the stub model's state
      A.fadeIn(tl, $('#binbox'), cue.bin, 0.5);
      A.typeRow(tl, $('#bintitle'), cue.bin + 0.2, { d: 0.6 });
      sfx('whoosh', cue.bin, 0.25);
      const hx = $$('#hex .hx');
      hx.forEach((h, k) => tl.from(h, { opacity: 0, y: 6, duration: 0.3, ease: 'power2.out' }, cue.bin + 0.8 + k * 0.45));
      sfx('type', cue.bin + 0.8, 0.25);
      const tHalf = at('halfwords', 15, 16.72);
      tl.to(hx, { fill: P.ln, duration: 0.25, stagger: 0.06 }, tHalf);
      const tDec = at('decoded', 17, 18.76);
      A.arrow(tl, $('#dec g'), tDec - 0.1, 0.3);
      A.fadeIn(tl, $('#code .rsbg'), tDec + 0.15, 0.3);
      A.lines(tl, $$('#code .rl'), tDec + 0.3, { per: 0.3 });
      sfx('type', tDec + 0.3, 0.3);
      const tEvery = at('every', 21, 21.92);
      A.arrow(tl, $('#a3 g'), tEvery, 0.4);
      A.fadeIn(tl, $('#every'), tEvery + 0.3, 0.4);
      // the path cursor runs through the stub, again and again
      const cur = $('#cur');
      tl.from(cur, { opacity: 0, duration: 0.2 }, tEvery + 0.2);
      for (let s = tEvery + 0.2, k = 0; s < dur - 0.3; s += 0.6, k++) tl.set(cur, { y: (k % 4) * 18 }, s);
      const tReach = at('reach', 23, 24.36);
      A.pass(tl, $('#ck2'), tReach + 0.2, sfx);

      // ---- {card}: the Evidence Card; the padlock drops onto its assumption
      A.fadeUp(tl, $('#card'), cue.card, { y: 14, d: 0.6 });
      sfx('flip', cue.card, 0.35);
      $$('#card .bdg').forEach((b, k) => A.pop(tl, b, cue.card + 0.5 + k * 0.2, { d: 0.35 }));
      A.fadeIn(tl, $('#cpath'), cue.card + 0.9, 0.5);
      const tAs = at('assumed', 31, 32.36);
      const asTxt = $$('#card .ec > text');
      tl.from($('#card .trust'), { y: '-=26', opacity: 0, duration: 0.45, ease: 'bounce.out' }, tAs);
      A.fadeIn(tl, asTxt[asTxt.length - 1], tAs + 0.2, 0.4);
      sfx('pop', tAs + 0.3, 0.35);
      A.glow(tl, asTxt[asTxt.length - 1], at('emulators', 36, 37.2), { from: 0.5, d: 0.25, repeat: 2 });

      // ---- {cmp}: compare any binary with the proved file; on the Ladder, a patch over the crack
      A.fadeUp(tl, $('#cmd'), cue.cmp, { y: 10, d: 0.4 });
      sfx('type', cue.cmp, 0.3);
      A.fadeIn(tl, $('#cmdt'), cue.cmp + 0.35, 0.4);
      A.fadeUp(tl, $$('#mini .shelf'), cue.cmp + 0.3, { y: 8, d: 0.35, stagger: 0.08 });
      A.fadeIn(tl, $('#mini .crack'), cue.cmp + 0.7, 0.2);
      $$('#mini .brkt').forEach((b, k) => tl.from(b, { x: 30, opacity: 0, duration: 0.4, ease: 'power2.out' }, cue.cmp + 1.0 + k * 0.35));
      const tPatch = at('proved', 39, cue.cmp + 2.3);
      tl.from($('#patch'), { scaleX: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, tPatch);
      sfx('ding', tPatch + 0.1, 0.35);

      // idle: the saved box breathes while the binary is decoded
      A.pulse(tl, $("#saved"), tState + 0.6, 4.8, { to: 0.6 });
    },
  };
})(window);
