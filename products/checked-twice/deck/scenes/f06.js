/* F06 · Aeneas: from the compiled crate to Lean
   The pipeline draws stage by stage as each tool is named: crate.rs → rustc → MIR (ghost gone);
   Charon, Aeneas, Kernel.lean on {pipe}; Lean and its ✓ on {lean}; on {assist} a proof is written line by
   line, then Lean's small kernel checks each step (a highlight steps down, a ✓ per line). */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, arr, g, check, code } = D;
  const B = [['crate.rs', 've', 'source + ghost'], ['rustc', 's', 'compiler'], ['MIR', 'ln', 'ghost erased'], ['Charon', 'ln', 'extracts'], ['Aeneas', 'ln', 'translates'], ['Kernel.lean', 'ln', 'pure definitions'], ['Lean', 'ln', 'checks theorems']];
  const bx = i => 30 + i * 138;
  const PF = ['theorem …', '  intro h', '  simp [Kernel.periodic_release] at h', '  cases …', '  …'];

  G.SCENES.F06 = {
    title: 'Aeneas: from the compiled crate to Lean',
    defaults: { duration: 30.48, cues: { pipe: 8.56, lean: 14.72, assist: 17.92 } },
    svg: () =>
      B.map((b, i) => g(box(bx(i), 110, 116, 50, b[1], { l: b[0], ls: 14, lm: i === 0 || i === 5 }), { id: 'b' + i }) +
        g(t(bx(i) + 58, 182, b[2], { a: 'middle', s: 12, c: 'd' }), { id: 's' + i }) +
        (i ? g(arr(bx(i) - 20, 135, bx(i) - 2, 135, 'd', { h: 8 }), { id: 'a' + i }) : '')).join('') +
      g(check(bx(6) + 58, 232, 'g', 32), { id: 'ok' }) +
      g(code(250, 270, PF, 'ln', { s: 14, w: 330 }) + `<rect id="hl" x="256" y="${278 + 21}" width="318" height="21" rx="4" fill="${P.ln}" fill-opacity=".18"/>`, { id: 'pf' }) +
      g([0, 1, 2, 3].map(i => check(600, 316 + i * 21, 'g', 16)).join(''), { id: 'ticks' }) +
      g(t(640, 330, 'every step checked\nby Lean\'s small kernel', { s: 15, c: 'g', w: 700 }), { id: 'kern' }) +
      g(N.path('Charon 40ca4ab6c · Aeneas 472b3d5 · Lean v4.35.0', 250, 430), { id: 'ver' }) +
      '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 30.48;
      // one stage: its arrow draws, the box pops, its role fades in under it
      const stage = (i, when, o = {}) => {
        if (i) A.arrow(tl, $(`#a${i} g`), when - 0.35, 0.3);
        A.pop(tl, $('#b' + i), when, { from: 0.6, d: 0.45 });
        A.fadeUp(tl, $('#s' + i), when + 0.2, { y: 6, d: 0.4 });
        if (!o.quiet) sfx('pop', when, 0.3);
      };

      // the crate, compiled: crate.rs → rustc → MIR, the ghost code left behind
      stage(0, 0.3, { quiet: true });
      sfx('whoosh', 0.3, 0.25);
      stage(1, at('compiler', 0.5, 1.68));
      A.flash(tl, $('#b0'), at('crate', 2, 3.32), 1.08);
      const tg = at('ghost', 3, 4.56);
      A.glow(tl, $('#s0'), tg - 0.1, { from: 0.3, d: 0.2, repeat: 1 });
      A.fly(tl, $('#fx'), 'ghost', bx(0) + 58, 200, bx(1) + 40, 196, tg + 0.1, { c: 've', s: 12, d: 0.8, lift: 30, m: false });
      stage(2, at('gone,', tg, 5.6));
      A.flash(tl, $('#b2'), at('mid-level', tg, 7.16), 1.1);

      // {pipe}: Charon extracts it, Aeneas translates it into pure definitions in Lean
      stage(3, Math.max(cue.pipe + 0.3, at('charon', cue.pipe, 9.28)));
      stage(4, at('aeneas', cue.pipe, 11.0));
      stage(5, at('definitions', cue.pipe, 12.88));

      // {lean}: Lean checks theorems about those definitions
      stage(6, cue.lean);
      A.pass(tl, $('#ok'), at('theorems', cue.lean, 15.68), sfx);
      A.pulse(tl, $('#ok'), at('theorems', cue.lean, 15.68) + 0.6, cue.assist - at('theorems', cue.lean, 15.68) - 0.6, { to: 0.5 });

      // {assist}: a person writes the proof step by step; Lean's small kernel checks every step
      const rl = $$('#pf .rl'), hl = $('#hl'), ticks = $$('#ticks .ck');
      tl.from($('#pf .rsbg'), { opacity: 0, y: 10, duration: 0.45, ease: 'power2.out' }, cue.assist);
      A.typeRow(tl, rl[0], cue.assist + 0.2, { d: 0.5, steps: 9 });
      const tw = at('writes', cue.assist, 20.4) - 0.2;
      rl.slice(1).forEach((r, k) => A.typeRow(tl, r, tw + k * 0.42, { d: k === 1 ? 0.5 : 0.3, steps: k === 1 ? 24 : 8 }));
      sfx('type', tw, 0.25);
      const tc = at('checks', tw, 23.84) - 0.35;
      tl.from(hl, { opacity: 0, duration: 0.2 }, tc - 0.1);
      ticks.forEach((c, k) => {
        if (k) A.hlTo(tl, hl, tc + k * 0.3 - 0.12, k * 21, 0.15);
        A.pop(tl, c, tc + k * 0.3, { d: 0.3 });
      });
      sfx('ding', tc + 0.9, 0.35);
      tl.to(hl, { opacity: 0, duration: 0.3 }, tc + 1.4);
      A.fadeUp(tl, $('#kern'), tc + 1.0, { y: 8 });
      A.fadeIn(tl, $('#ver'), tc + 1.5, 0.4);

      // about the code as compiled, not the text Verus read: a pulse runs MIR → Lean; crate.rs steps back
      const tcomp = at('compiled,', tc, 27.44);
      [2, 3, 4, 5, 6].forEach((i, k) => tl.to($(`#b${i} rect`), { attr: { 'fill-opacity': 0.45 }, duration: 0.2, yoyo: true, repeat: 1 }, tcomp - 0.3 + k * 0.14));
      sfx('shimmer', tcomp - 0.3, 0.25);
      tl.to([$('#b0'), $('#s0')], { opacity: 0.5, duration: 0.5 }, at('verus', tcomp, 29.52) - 0.3);
      A.pulse(tl, ticks, tc + 2.0, tcomp - tc - 2.4, { to: 0.5 });
    },
  };
})(window);
