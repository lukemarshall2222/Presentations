/* F60 · And the rest of the bookkeeping (S13)
   Three tiles, one per cue: two solver pairs and two provers pairing up; on {reg} a padlock dropping into the register;
   on {cov} the coverage records printing PASS, with the earlier-binary ribbon. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, box, pill, arr, g, check, trust } = D;
  const tile = (x, c, title) => box(x, 70, 296, 300, c, { fo: 0.05 }) + t(x + 16, 98, title, { s: 16, w: 700, c });
  const ROWS = ['coverage', 'isolation', 'measure', 'response', 'stress short', 'timing short'];

  G.SCENES.F60 = {
    title: 'And the rest of the bookkeeping',
    defaults: { duration: 21.92, cues: { reg: 9.28, cov: 14.56 } },
    svg: () =>
      // tile 1: twice, independently
      g(tile(30, 'ln', 'twice, independently'), { id: 't1' }) +
      g(pill(46, 130, 'Alt-Ergo or Z3', 'cr', { s: 13 }), { id: 'p1' }) + g(pill(46, 170, 'CVC5 or CVC4', 'cr', { s: 13 }), { id: 'p2' }) +
      g(t(46, 226, 'every Creusot goal', { s: 13, c: 'p' }), { id: 'l1' }) +
      g(pill(46, 250, 'Verus · source', 've', { s: 13 }), { id: 'p3' }) + g(pill(46, 290, 'Lean · compiled', 'ln', { s: 13 }), { id: 'p4' }) +
      g(t(46, 346, 'every Kernel function', { s: 13, c: 'p' }), { id: 'l2' }) +
      g(check(290, 174, 'g', 24), { id: 'ck1' }) + g(check(290, 294, 'g', 24), { id: 'ck2' }) +
      // tile 2: every assumption registered
      g(tile(352, 'tr', 'every assumption registered'), { id: 't2' }) +
      g(trust(500, 170, { s: 3 }), { id: 'lock' }) +
      g(arr(500, 210, 500, 250, 'tr'), { id: 'arr' }) +
      g(trust(500, 222, { s: 1.4 }), { id: 'drop' }) +
      g(box(420, 256, 160, 50, 'tr', { fo: 0.08, l: 'the register', ls: 14 }), { id: 'reg' }) +
      g(t(368, 340, 'cargo xtask check fails on\nan unregistered external_body', { s: 13, c: 'p' }), { id: 'fails' }) +
      // tile 3: coverage on the rig
      g(tile(674, 'g', 'coverage on the rig'), { id: 't3' }) +
      g(t(690, 140, 'the same runs, instrumented;\ncounters read back and merged\ninto a source-coverage report', { s: 13, c: 'p' }), { id: 'cvt' }) +
      ROWS.map((nm, i) => g(t(690, 222 + i * 22, nm, { s: 13, m: 1, c: 'p' }), { cls: 'crow' }) +
        g(t(930, 222 + i * 22, 'PASS', { a: 'end', s: 12, c: 'g', w: 700 }), { cls: 'cpass' })).join('') +
      g(D.ribbon(970, 400, 'coverage 2026-12-04'), { id: 'rib' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 21.92;

      // opening: tile 1; the two solver pairs pair up on "Creusot goal", the two provers on "two provers"
      A.fadeUp(tl, $('#t1'), 0.1, { y: 12 });
      sfx('whoosh', 0.1, 0.25);
      const sv = at('creusot', 0, 2.24) - 0.1;
      tl.from($('#p1'), { x: -40, opacity: 0, duration: 0.45, ease: 'power2.out' }, sv);
      tl.from($('#p2'), { x: 60, opacity: 0, duration: 0.45, ease: 'power2.out' }, sv + 0.25);
      A.fadeIn(tl, $('#l1'), sv + 0.5, 0.4);
      const dj = at('disjoint', sv, 4.24);
      A.pass(tl, $('#ck1'), dj + 0.3, sfx);
      const kf = at('kernel', dj, 6.76) - 0.15;
      tl.from($('#p3'), { x: -40, opacity: 0, duration: 0.45, ease: 'power2.out' }, kf);
      tl.from($('#p4'), { x: 60, opacity: 0, duration: 0.45, ease: 'power2.out' }, kf + 0.25);
      A.fadeIn(tl, $('#l2'), kf + 0.5, 0.4);
      const tp = at('provers', kf, 8.08);
      A.pass(tl, $('#ck2'), tp, sfx);
      A.pulse(tl, $$('#ck1, #ck2'), tp + 0.6, dur - tp - 1, { to: 0.5 });

      // reg: tile 2; the padlock drops in, the arrow draws, a padlock falls into the register; the check that fails
      const r = cue.reg;
      A.fadeUp(tl, $('#t2'), r, { y: 12 });
      tl.from($('#lock'), { y: -70, opacity: 0, duration: 0.55, ease: 'bounce.out' }, r + 0.15);
      sfx('door', r + 0.5, 0.25);
      A.pop(tl, $('#reg'), r + 0.5, { from: 0.85, d: 0.4 });
      const wr = at('written', r, 10.64);
      A.arrow(tl, $('#arr g'), wr);
      const rg = at('register', wr, 11.56);
      tl.fromTo($('#drop'), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.2, immediateRender: false }, rg - 0.35);
      tl.to($('#drop'), { y: 52, duration: 0.35, ease: 'power2.in' }, rg - 0.15);
      tl.to($('#drop'), { opacity: 0, duration: 0.15 }, rg + 0.15);
      tl.set($('#drop'), { opacity: 0 }, 0);
      A.flash(tl, $('#reg'), rg + 0.2, 1.08);
      sfx('chomp', rg + 0.2, 0.3);
      A.fadeUp(tl, $('#fails'), at('check', rg, 12.48) - 0.1, { y: 8 });
      A.bob(tl, $('#lock'), r + 1, cue.cov - r - 1.1, 3);

      // cov: tile 3; the run, then the six records print PASS one after another; the ribbon slides in
      const c = cue.cov;
      A.fadeUp(tl, $('#t3'), c, { y: 12 });
      A.fadeIn(tl, $('#cvt'), c + 0.3, 0.5);
      const ib = at('instrumented', c, 16.8);
      const rows = $$('.crow'), pass = $$('.cpass');
      rows.forEach((el, i) => {
        tl.from(el, { opacity: 0, x: -6, duration: 0.25, ease: 'power1.out' }, ib + i * 0.32);
        A.pop(tl, pass[i], ib + i * 0.32 + 0.15, { from: 1.6, d: 0.3, ease: 'power3.out' });
      });
      sfx('type', ib, 0.3);
      const done = ib + 5 * 0.32 + 0.5;
      sfx('ding', done - 0.3, 0.3);
      tl.from($('#rib'), { x: 40, opacity: 0, duration: 0.45, ease: 'power2.out' }, done);
      sfx('flip', done, 0.2);
      A.pulse(tl, $$('.cpass'), done + 0.6, dur - done - 0.9, { to: 0.55 });
    },
  };
})(window);
