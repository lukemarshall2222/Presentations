/* F30 · The toolchain and the first run (S9.1, S9.2)
   Left: the setup checklist ticks in, the proof tools greyed. Right: the terminal runs the checks and qemu;
   a three-box strip shows what qemu does; then the output prints row by row, coloured by Partition. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, arr, check, tty, letters, g } = D;
  const items = ['Rust 1.95.0, pinned by rust-toolchain.toml', 'every dependency vendored: builds run --frozen', 'rustup target add thumbv7em-none-eabihf', 'qemu-system-arm on PATH (xPack 9.2 or Homebrew)'];
  const flow = [['build the demo,', 'release'], ['qemu-system-arm', '-M mps2-an386', '-cpu cortex-m4', '+ semihosting'], ['an Arm eval', 'board model;', 'no cycle counter']];
  const out = [letters('AFCGABDAEABFDACAEBFDAABDFAECA'), letters('BDAFGAEBDACABDFAEDABFADCAEBFAA'), 'RSK-SAFE-STATE', 'control=20', 'sensor=9', '…', [['RSK-OK', 'g']]];

  G.SCENES.F30 = {
    title: 'The toolchain and the first run',
    defaults: { duration: 37.84, cues: { proof: 13.12, check: 16.72, emu: 21.44, out: 30 } },
    svg: () =>
      g(items.map((s, i) => g(g(check(54, 104 + i * 36, 'g', 18), { cls: 'tick' }) + g(t(72, 104 + i * 36, s, { s: 14, m: i === 2 }), { cls: 'it' }), { id: 'c' + i })).join(''), { id: 'list' }) +
      g(t(72, 250, 'Verus · Kani · Creusot: only for the full verification job', { s: 13, c: 'd', it: 1 }), { id: 'proof' }) +
      g(tty(500, 70, 460, 140, ['$ cargo xtask check', [['  static checks … ok', 'g']], '$ cargo xtask qemu'], { title: 'terminal' }), { id: 'tty1' }) +
      g(`<rect x="671" y="143" width="8" height="15" fill="${D.P.p}"/>`, { id: 'cursor' }) +
      flow.map((L, i) => g(box(40 + i * 155, 290, 145, 100, 's', { fo: 0.06 }) +
        L.map((s, k) => g(t(50 + i * 155, 314 + k * 13.75, s, { s: 11, c: i === 2 && k === 2 ? 'i' : 'p', w: i === 2 && k === 2 ? 700 : 500, m: i === 1 }), { cls: 'fl' })).join(''), { id: 'b' + i })).join('') +
      [0, 1].map(i => g(arr(186 + i * 155, 335, 194 + i * 155, 335, 's', { h: 6 }), { id: 'a' + i })).join('') +
      g(tty(500, 230, 460, 220, out), { id: 'tty2' }) +
      g(t(730, 476, 'one letter per Job · decoded in the last section', { a: 'middle', s: 12, c: 'd' }), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.84;

      // the checklist: each ✓ ticks in as its item is named
      const tc = [at('rust', 2, 2.64), at('every', 4.5, 5.04), at('add', 8.5, 8.96), at('qemu', 10.5, 11.28)];
      tc.forEach((ti, i) => {
        A.slideIn(tl, $('#c' + i + ' .it'), ti - 0.1, { x: -12, d: 0.45 });
        A.pop(tl, $('#c' + i + ' .tick'), ti + 0.15, { d: 0.4 });
        sfx('ding', ti + 0.2, 0.25);
      });
      A.bob(tl, $('#list'), tc[3] + 0.6, cue.check - tc[3] - 0.8, 2);

      // the proof tools: greyed, only for the full job
      A.fadeUp(tl, $('#proof'), cue.proof, { y: 8 });
      A.glow(tl, $('#proof'), at('verification', cue.proof, 15.2), { from: 0.45, repeat: 2, d: 0.4 });

      // the terminal: the checks, ok, then qemu
      A.pop(tl, $('#tty1 .ttybg'), cue.check - 0.05, { from: 0.9, d: 0.4 });
      A.fadeIn(tl, $$('#tty1 > circle, #tty1 > text'), cue.check, 0.3);
      sfx('whoosh', cue.check, 0.25);
      const r1 = $$('#tty1 .tr');
      A.typeRow(tl, r1[0], cue.check + 0.2, { d: 0.7, steps: 19 });
      A.typeRow(tl, r1[1], at('minute', 17.5, 18.8) - 0.2, { d: 0.6, steps: 20 });
      A.typeRow(tl, r1[2], at('then', 19, 19.52), { d: 0.7, steps: 18 });
      sfx('type', cue.check + 0.2, 0.3);
      sfx('type', at('then', 19, 19.52), 0.3);
      // the cursor waits after the last command
      const tCur = at('then', 19, 19.52) + 0.75;
      tl.from($('#cursor'), { opacity: 0, duration: 0.01 }, tCur);
      tl.to($('#cursor'), { opacity: 0, duration: 0.01, yoyo: true, repeat: 15, repeatDelay: 0.45, ease: 'none' }, tCur + 0.45);

      // what qemu does: three boxes, left to right, on the words
      const tb = [cue.emu + 0.1, at('runs', 23, 23.6), at('arm', 24.5, 24.88)];
      tb.forEach((ti, i) => {
        A.fadeUp(tl, $('#b' + i), ti, { y: 10, d: 0.5 });
        if (i) A.arrow(tl, $('#a' + (i - 1)), ti - 0.25, 0.3);
        sfx('pop', ti, 0.25);
      });
      // "+ semihosting" and "no cycle counter" light up on their words
      const semi = $$('#b1 .fl')[3], nocc = $$('#b2 .fl')[2];
      A.flash(tl, semi, at('semihosting', 25, 25.92), 1.1);
      A.flash(tl, nocc, at('cycle', 28, 28.8), 1.12);
      A.bob(tl, $$('#b0, #b1, #b2'), tb[2] + 0.8, cue.out - tb[2] - 1.0, 1.5);

      // the output: a second terminal prints row by row
      A.pop(tl, $('#tty2 .ttybg'), cue.out, { from: 0.9, d: 0.4 });
      A.fadeIn(tl, $$('#tty2 > circle'), cue.out, 0.3);
      sfx('whoosh', cue.out, 0.2);
      const r2 = $$('#tty2 .tr');
      const tr = [at('letter', 30.5, 31.04) - 0.2, at('job', 31, 31.6), at('safe', 32, 32.72), at('report', 33, 33.28) - 0.1, at('report', 33, 33.28) + 0.3, at('ending', 33.5, 34), at('r-s-k', 34, 34.64)];
      tr.forEach((ti, i) => A.typeRow(tl, r2[i], ti, { d: i < 2 ? 0.75 : 0.35, steps: i < 2 ? 30 : 12 }));
      sfx('type', tr[0], 0.3);
      sfx('type', tr[2], 0.25);
      sfx('ding', tr[6] + 0.3, 0.25);
      A.fadeUp(tl, $('#cap'), at('decode', 36, 36.76) - 0.3, { y: 8, d: 0.5 });
      // idle: the letters breathe until the end
      A.pulse(tl, r2.slice(0, 2), tr[1] + 1, dur - tr[1] - 1.2, { to: 0.6 });
    },
  };
})(window);
