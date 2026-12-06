/* F28 · The Gauntlet (S8.2, S8.3)
   A column of gates, cheapest at the top, dim until each catches its bug: a bug token runs in from the left, its arrow
   hits the gate, the gate lights and says what it caught. Cheap gates first (green), the expensive ones (amber) on 'exp',
   the HIL gate last; the verify / hil brackets draw; then the honest-limits caption. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.NL;
  const { t, box, arr, pill, g } = D;
  const GATES = [['compile error', 'undeclared state, keeping a lock\'s &mut, async bodies', 'g'], ['Profile Lint', 'static mut, unbounded loop, unsafe   → [PR-xx]', 'g'],
    ['Link Checker', 'recursion, an allocator, FP without fpu', 'g'], ['Config Checker', 'Ceilings, capacities, memory map ≠ declaration', 'g'],
    ['boot checks', 'the wrong chip', 'a'], ['Verus · Kani', 'Kernel scheduling, locking, timing; its unsafe layer', 'a'], ['Analyzer', 'a missed deadline', 'a'], ['Creusot', 'a body that can panic', 'a'], ['HIL rig', 'real latencies and WCETs', 'r']];
  const GY = i => 62 + i * 46;

  G.SCENES.F28 = {
    title: 'The Gauntlet',
    defaults: { duration: 45.12, cues: { exp: 17.04, cmd: 29.28, types: 34.16 } },
    svg: () =>
      GATES.map(([nm, s, c], i) => {
        const y = GY(i);
        return g(box(160, y, 180, 38, c, { fo: 0.12, l: nm, ls: 14 }), { cls: 'gate', op: 0.3 }) +
          g(t(356, y + 25, s, { s: 13, c: 'p' }), { cls: 'gd' }) +
          g(pill(40, y + 4, 'bug', 'r', { s: 11, h: 26, w: 60, fo: 0.25 }), { cls: 'bug' }) +
          g(arr(102, y + 17, 154, y + 17, 'r', { h: 7, sw: 2 }), { cls: 'barr' });
      }).join('') +
      g(t(28, 50, 'cheap', { s: 11, c: 'g' }), { id: 'cheap' }) + g(t(28, 490, 'costly', { s: 11, c: 'r' }), { id: 'costly' }) +
      g(`<path d="M880 62 h12 V422 h-12" fill="none" stroke="${D.P.a}" stroke-width="2"/>`, { id: 'bv' }) + g(t(900, 246, 'verify', { s: 13, c: 'a', m: 1, w: 700 }), { id: 'bvl' }) +
      g(`<path d="M880 430 h12 V462 h-12" fill="none" stroke="${D.P.r}" stroke-width="2"/>`, { id: 'bh' }) + g(t(900, 450, 'hil', { s: 13, c: 'r', m: 1, w: 700 }), { id: 'bhl' }) +
      g(N.cap('Types give the first gate. Deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis.', 'i', 530), { id: 'cap' }),
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 45.12;
      const gates = $$('.gate'), gd = $$('.gd'), bugs = $$('.bug'), barr = $$('.barr');

      // opening: the column of dim gates, cheap at the top, costly at the bottom
      tl.from(gates, { opacity: 0, x: -12, duration: 0.4, ease: 'power2.out', stagger: 0.09 }, 0.3);
      A.fadeIn(tl, $('#cheap'), 0.3, 0.4);
      A.fadeIn(tl, $('#costly'), 1.1, 0.4);
      sfx('whoosh', 0.3, 0.25);

      // each gate catches its bug on its words: the bug runs in, its arrow hits the gate, the gate lights
      const catchAt = (i, w) => {
        tl.from(bugs[i], { x: -70, opacity: 0, duration: 0.4, ease: 'power2.out' }, w - 0.55);
        A.arrow(tl, barr[i], w - 0.2, 0.25);
        tl.to(gates[i], { opacity: 1, duration: 0.25 }, w);
        tl.fromTo(gates[i].querySelector('rect'), { attr: { 'fill-opacity': 0.5 } }, { attr: { 'fill-opacity': 0.12 }, duration: 0.9, ease: 'power1.out', immediateRender: false }, w);
        A.flash(tl, gates[i], w, 1.06);
        A.shake(tl, bugs[i], w + 0.05, 3);
        A.fadeIn(tl, gd[i], w + 0.1, 0.4);
        sfx('chomp', w, 0.3);
      };
      [at('compile', 3, 3.84), at('lint', 6, 7.28), at('link', 10, 10.88), at('config', 12, 13.32)].forEach((w, i) => catchAt(i, w));
      const e = cue.exp;
      [at('boot-time', e, 19.28), at('verus', e, 21.6), at('analyzer', e, 22.96), at('creusot', e, 24.0), at('measurements', e, 27.04)].forEach((w, i) => catchAt(4 + i, w));

      // cmd: the verify bracket draws over the gates it runs, then the hil bracket on the last
      const vf = at('verify', cue.cmd, 29.44), hw = at('hardware', vf, 32.0);
      A.draw(tl, $('#bv path'), vf, { d: 0.7 });
      A.fadeIn(tl, $('#bvl'), vf + 0.4, 0.4);
      gates.slice(0, 8).forEach((gt, k) => A.flash(tl, gt, vf + 0.1 + k * 0.07, 1.04));
      sfx('whoosh', vf, 0.2);
      A.draw(tl, $('#bh path'), hw, { d: 0.4 });
      A.fadeIn(tl, $('#bhl'), hw + 0.25, 0.4);
      A.flash(tl, gates[8], hw + 0.2, 1.06);
      A.bob(tl, [$('#bvl'), $('#bhl')], hw + 0.8, cue.types - hw - 0.9, 2);

      // types: the caption; the first gate is the type system's, the proof and analysis gates light together
      const ty = cue.types;
      A.fadeUp(tl, $('#cap'), ty, { y: 10 });
      A.flash(tl, gates[0], at('first', ty, 35.52), 1.08);
      const pr = at('proof', ty + 4, 41.16);
      gates.slice(5, 8).forEach((gt, k) => A.flash(tl, gt, pr + k * 0.12, 1.06));
      sfx('shimmer', pr, 0.25);
      A.pulse(tl, $$('.bug rect'), ty + 0.6, dur - ty - 0.8, { to: 0.5 });
    },
  };
})(window);
