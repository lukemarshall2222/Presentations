/* F27 · The Pipeline (S8.1)
   The rsk::app! declaration → rsk-gen → the gen/ files fan out as they are named; the four crates, one binary, QEMU or
   the board; why four; then the three numbered flow lines type in. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, arr, pill, g } = D;
  const FILES = ['task_model.json', 'link.x · memory.x', 'manifests', 'summary.txt', 'skeletons/'];
  const CRATES = [['decl/', 'the declaration'], ['part/', 'Task bodies (one per Partition)'], ['system/', 'the safe state'], ['bin/', 'no code: links the Kernel']];
  const FLOW = ['1  the macro checks every Profile rule, exports rsk_system! and rsk_partition_<name>!',
    '2  each Partition crate expands its manifest, then defines one fn per Task',
    '3  cargo xtask gen writes gen/ · cargo xtask verify runs every checker, proof and analysis'];

  G.SCENES.F27 = {
    title: 'The Pipeline',
    defaults: { duration: 45.12, cues: { gen: 4.32, crates: 15.04, why: 26.24, flow: 35.12 } },
    svg: () =>
      g(box(40, 90, 180, 70, 'l', { l: 'rsk::app! { … }', ls: 15, lm: 1 }), { id: 'decl' }) +
      g(arr(222, 125, 290, 125, 'l'), { id: 'a1' }) + g(box(296, 95, 140, 60, 'l', { fo: 0.2, l: 'rsk-gen', ls: 16 }), { id: 'gen' }) + g(arr(438, 125, 500, 125, 'l'), { id: 'a2' }) +
      FILES.map((f, i) => g(pill(506, 70 + i * 34, f, 'l', { s: 12, m: 1, w: 180, h: 28 }), { cls: 'file' })).join('') +
      g(t(596, 60, 'gen/  (never edited by hand)', { a: 'middle', s: 12, c: 'l' }), { id: 'genl' }) +
      CRATES.map(([nm, s], i) => g(box(40 + i * 180, 280, 168, 64, 'k', { fo: 0.2 }) + t(52 + i * 180, 304, nm, { s: 15, m: 1, w: 700 }) + t(52 + i * 180, 328, s, { s: 11, c: 'p' }), { cls: 'crate' })).join('') +
      g(arr(760, 312, 800, 312, 'd'), { id: 'a3' }) + g(box(806, 282, 150, 60, 's', { l: 'one binary', ls: 15 }), { id: 'bin' }) +
      g(t(881, 362, 'QEMU or the board', { a: 'middle', s: 12, c: 's' }), { id: 'qemu' }) +
      g(t(40, 400, 'four crates: the linker places each Partition crate in its own room;', { s: 14, c: 'p' }), { id: 'w1' }) +
      g(t(40, 417.5, 'exactly one application per Kernel binary', { s: 14, c: 'p' }), { id: 'w2' }) +
      FLOW.map((s, i) => g(t(40, 460 + i * 19.5, s, { s: 13, c: 'd', m: 1 }), { cls: 'flow' })).join(''),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 45.12;

      // opening: one declaration
      A.pop(tl, $('#decl'), 0.2, { from: 0.7 });
      sfx('whoosh', 0.2, 0.25);
      A.flash(tl, $('#decl'), at('declaration', 2, 3.12), 1.06);

      // gen: the generator, then each gen/ file fans out as it is named
      const gn = at('generator', cue.gen, 4.48);
      A.arrow(tl, $('#a1 g'), gn - 0.2, 0.35);
      A.pop(tl, $('#gen'), gn + 0.1, { from: 0.6 });
      A.arrow(tl, $('#a2 g'), gn + 0.6, 0.3);
      A.fadeIn(tl, $('#genl'), gn + 0.8, 0.4);
      const files = $$('.file');
      const fw = [at('task', gn, 6.0), at('linker', gn, 7.92), at('manifests', gn, 10.24), at('readable', gn, 12.48), at('skeleton', gn, 13.68)];
      files.forEach((f, i) => {
        tl.from(f, { x: -60, y: 125 - (84 + i * 34), opacity: 0, scale: 0.6, transformOrigin: '0% 50%', duration: 0.5, ease: 'power3.out' }, fw[i] - 0.15);
        A.flash(tl, $('#gen'), fw[i] - 0.2, 1.05);
      });
      sfx('flip', fw[0], 0.25); sfx('flip', fw[2], 0.25); sfx('flip', fw[4], 0.25);

      // crates: four crates, each on its words; then the binary and where it runs
      const cr = $$('.crate');
      const cw = [at('declaration', cue.crates, 17.36), at('one', cue.crates, 18.48), at('system', cue.crates, 21.6), at('binary', cue.crates, 23.92)];
      cr.forEach((c, i) => A.fadeUp(tl, c, cw[i] - 0.15, { y: 14, d: 0.5 }));
      A.flash(tl, $('#decl'), cw[0], 1.05);
      sfx('pop', cw[0], 0.2);
      const lk = at('links', cw[3], 24.88);
      A.arrow(tl, $('#a3 g'), lk - 0.1, 0.3);
      A.pop(tl, $('#bin'), lk + 0.15, { from: 0.6 });
      A.fadeUp(tl, $('#qemu'), lk + 0.5, { y: 6 });
      sfx('pop', lk + 0.15, 0.3);

      // why: the linker places each Partition crate in its own room; one application per Kernel binary
      A.fadeUp(tl, $('#w1'), cue.why, { y: 8 });
      A.flash(tl, cr[1], at('crate', cue.why, 28.96) - 0.1, 1.05);
      const ob = at('one', 31, 31.52);
      A.fadeUp(tl, $('#w2'), ob - 0.1, { y: 8 });
      A.flash(tl, $('#bin'), at('binary', ob, 32.16), 1.06);
      A.pulse(tl, $$('.file rect'), cue.gen + 10, cue.why - cue.gen - 10.2, { to: 0.5 });

      // flow: the three numbered lines type in on their words
      const fl = $$('.flow');
      const lw = [cue.flow, at('each', cue.flow, 38.64), at('the', 40.9, 41.08)];
      fl.forEach((l, i) => {
        A.typeRow(tl, l, lw[i], { d: 1.3, steps: 32 });
        sfx('type', lw[i], 0.25);
      });
      A.flash(tl, $('#decl'), lw[0] + 0.2, 1.05);
      A.flash(tl, cr[1], lw[1] + 0.2, 1.05);
      A.flash(tl, $('#gen'), lw[2] + 0.2, 1.05);
      A.bob(tl, $('#bin'), ob + 1.2, dur - ob - 1.4, 2);
    },
  };
})(window);
