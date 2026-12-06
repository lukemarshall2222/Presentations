/* F35 · Wiring it in (S10.5)
   The bin crate's three-line main.rs and its build.rs; five numbered edit markers pop, and each edit
   slides in as it is spoken; then the amber closing line. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, pill, rs, g } = D;
  const edits = ['add the four crates to members', 'register them in [workspace.metadata.rsk.crates]', 'a default qemu-mps2 feature on system and bin', 'an app-<name> feature in rsk-entry  (the one edit outside apps/)', 'the bin enables that feature'];

  G.SCENES.F35 = {
    title: 'Wiring it in',
    defaults: { duration: 29.84, cues: { five: 11.6, pattern: 25.28 } },
    svg: () =>
      g(rs(40, 70, ['#![no_std]', '#![no_main]', 'use rsk_entry as _;'], { s: 14, title: 'bin/src/main.rs' }), { id: 'main' }) +
      g(rs(40, 190, ['// build.rs', '// search ../gen, link with -Tlink.x and --nmagic'], { s: 13, title: 'bin/build.rs (copy apps/hil-stimulus/bin/build.rs)' }), { id: 'build' }) +
      edits.map((s, i) => g(pill(470, 70 + i * 50, String(i + 1), 'l', { s: 13, w: 30 }), { id: 'p' + i, cls: 'num' }) +
        g(t(512, 91 + i * 50, s, { s: 14, c: 'p' }), { id: 'e' + i })).join('') +
      g(N.cap('The existing apps show the pattern. Expect to adjust a name on the first build.', 'a', 400), { id: 'cap' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 29.84;

      // main.rs: no code of its own, just the entry crate
      const ml = $$('#main .rl');
      A.fadeIn(tl, $$('#main .rsbg, #main > text'), 0.05, 0.4);
      A.lines(tl, ml.slice(0, 2), 0.25, { per: 0.2 });
      A.lines(tl, ml.slice(2), at('use', 3, 3.12) - 0.1);
      sfx('type', 0.25, 0.3);
      A.flash(tl, ml[2], at('entry', 4, 4.16), 1.05);

      // build.rs: points the linker at the generated files; copy it from the smallest app
      const tB = at('build', 5, 5.28);
      A.fadeIn(tl, $$('#build .rsbg, #build > text'), tB - 0.1, 0.4);
      A.lines(tl, $$('#build .rl'), tB, { per: 0.9 });
      sfx('type', tB, 0.25);
      A.flash(tl, $$('#build .rl')[1], at('generated', 7, 7.2), 1.03);
      A.glow(tl, $('#build > text'), at('copy', 8.5, 8.96), { from: 0.4, repeat: 2, d: 0.35 });
      A.bob(tl, $$('#main, #build'), 0.9, cue.five - 1.1, 2);

      // five edits: the numbers pop on "five", each edit slides in as it is said
      const P = $$('.num');
      P.forEach((p, i) => A.pop(tl, p, cue.five + 0.1 + i * 0.14, { from: 0.3, d: 0.4 }));
      sfx('pop', cue.five + 0.1, 0.3);
      const te = [at('add', 15, 15.28), at('register', 16, 16.56), at('give', 17, 17.36), at('add', 19, 19.56), at('turn', 23, 23.8)];
      te.forEach((ti, i) => {
        A.slideIn(tl, $('#e' + i), ti - 0.1, { x: -14, d: 0.45 });
        A.flash(tl, $('#p' + i), ti - 0.1, 1.25);
        sfx('tick', ti, 0.25);
      });
      // the one edit outside apps/: it brightens on "kernel's entry crate"
      A.flash(tl, $('#e3'), at('kernels', 20, 20.56) + 0.2, 1.03);
      A.pulse(tl, $('#e3'), at('kernels', 20, 20.56) + 0.8, 2.4, { to: 0.6 });

      // the closing line; idle: the five markers breathe
      A.fadeUp(tl, $('#cap'), cue.pattern, { y: 10, d: 0.6 });
      sfx('shimmer', cue.pattern, 0.25);
      A.flash(tl, $('#cap'), at('adjust', 27.5, 27.92), 1.03);
      A.pulse(tl, P, te[4] + 0.6, dur - te[4] - 0.8, { to: 0.5 });
    },
  };
})(window);
