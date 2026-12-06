/* F31 · An application on disk, and two habits (S9.3, S9.4)
   The folder tree grows a line at a time as each crate is named (gen/ in lilac, never by hand);
   the smallest real example; then the two amber habit notes drop in. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, note, g } = D;
  const rows = [['apps/<name>/', '', 'i'], ['decl/', 'the rsk::app! block only', 'l'], ['system/', 'rsk_system!() + the safe-state fn', 'i'], ['part/', 'the manifest + the Task bodies', 'pa'], ['bin/', 'use rsk_entry as _;  + build.rs', 's'], ['gen/', 'written by the generator: never by hand', 'l']];

  G.SCENES.F31 = {
    title: 'An application on disk, and two habits',
    defaults: { duration: 36.48, cues: { crates: 6.72, gen: 16.88, small: 20.96, h1: 25.36, h2: 32.72 } },
    svg: () =>
      rows.map(([nm, s, c], i) => g(
        g(t(i ? 70 : 40, 90 + i * 40, (i ? '├─ ' : '') + nm, { s: 16, m: 1, c, w: 700 }), { cls: 'nm' }) +
        (s ? g(t(240, 90 + i * 40, s, { s: 14, c: 'p', m: /[!;]/.test(s) }), { cls: 'gl' }) : ''), { id: 'r' + i })).join('') +
      g(t(40, 330, 'the smallest real one:\napps/hil-stimulus/  (one Partition, one Task)', { s: 14, c: 'd', m: 1 }), { id: 'small' }) +
      g(note(600, 80, 360, 120, 'After any declaration change:\ncargo xtask gen, then read\ngen/summary.txt', 'a', { s: 15 }), { id: 'h1' }) +
      g(note(600, 230, 360, 120, 'Cheap checks before the\nforty-minute verification job:\ncheck · gen --check · tests · qemu', 'a', { s: 15 }), { id: 'h2' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 36.48;

      // the tree grows: each line as its crate is named, its note a beat later
      const tr = [0.3, at('declaration', 3, 3.92), cue.crates, at('one', 9, 9.36), at('binary', 12, 12.72), cue.gen];
      tr.forEach((ti, i) => {
        A.slideIn(tl, $('#r' + i + ' .nm'), ti, { x: -16, d: 0.45 });
        const gl = $('#r' + i + ' .gl');
        if (gl) A.fadeIn(tl, gl, ti + 0.35, 0.5);
      });
      sfx('pop', tr[0], 0.25);
      [2, 3, 4].forEach(i => sfx('tick', tr[i], 0.2));
      sfx('shimmer', cue.gen, 0.3);
      // "the app block" and "a short build script" light up on their words
      A.flash(tl, $('#r1 .gl'), at('block', 5, 5.92), 1.05);
      A.flash(tl, $('#r4 .gl'), at('build', 15, 15.68), 1.05);
      // gen/: "never edit by hand" — the row brightens, then breathes
      A.flash(tl, $('#r5'), at('never', 19, 19.28), 1.05);
      A.pulse(tl, $('#r5 .nm'), at('hand', 19.5, 20.16) + 0.2, cue.h1 - 20.4, { to: 0.45 });
      // idle while the crates are named: the tree's root breathes
      A.pulse(tl, $('#r0'), 1.0, cue.gen - 1.4, { to: 0.6 });

      // the smallest real example
      A.fadeUp(tl, $('#small'), cue.small, { y: 10 });

      // the two habits drop in
      [['#h1', cue.h1], ['#h2', cue.h2]].forEach(([id, ti]) => {
        tl.from($(id), { y: -40, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, ti);
        sfx('flip', ti, 0.35);
      });
      A.flash(tl, $('#h1'), at('regenerate', 29.5, 30.12), 1.03);
      A.bob(tl, $('#h1'), cue.h1 + 0.8, cue.h2 - cue.h1 - 1.0, 2);
      A.flash(tl, $('#h2'), at('forty-minute', 34, 34.64), 1.03);
      A.bob(tl, $$('#h1, #h2'), cue.h2 + 0.6, dur - cue.h2 - 0.7, 2);
    },
  };
})(window);
