/* F65 · Checked Twice (S15, the last frame)
   All thirteen headlines in a compact two-column list under "Proved", with the gold footnote; the four ways of
   checking pop as they are named (Verus, Lean, the checkers, the rig); on {title} the title card fades in over the
   dimmed list and holds ~1.5 s after the narration. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, g, badge } = D;
  const H = ['The Kernel cannot crash.', 'The right Job runs.', 'Locks are safe.', 'Time is kept.', 'Sporadic work cannot flood.', 'Budgets are enforced.',
    'Faults stay where they start.', 'Memory is walled.', 'Context switches are exact.', 'Messages and protocols behave.', 'The binary is the declaration.',
    'Deadlines are met.', 'Applications meet their contracts.'];
  // the four ways of checking, as they are named
  const WAYS = [['V', 'verus', 5.92], ['L', 'lean', 8.2], ['X', 'checkers', 10.24], ['H', 'boards', 12.8]];
  const BS = 13, BG = 16, BW = WAYS.reduce((a, [k]) => a + badge.w(k, BS) + BG, -BG);

  G.SCENES.F65 = {
    title: 'Checked Twice',
    defaults: { duration: 15.84, cues: { title: 14.64 } },
    svg: () => {
      let bx = 500 - BW / 2;
      return g(t(500, 56, 'Proved', { a: 'middle', s: 26, w: 800, c: 'g' }), { id: 'proved' }) +
        H.map((h, k) => { const c = k < 7 ? 0 : 1, r = k < 7 ? k : k - 7;
          return g(t(80 + c * 450, 104 + r * 44, `${k + 1}`, { a: 'end', s: 15, w: 800, c: 'g' }), { cls: 'num' }) +
            g(t(94 + c * 450, 104 + r * 44, h, { s: 17, w: 700 }), { cls: 'hl' }); }).join('') +
        g(t(500, 432, 'of the source and the compiled code · under the assumptions shown · with times measured on the rig', { a: 'middle', s: 14, c: 'tr' }), { id: 'foot' }) +
        WAYS.map(([k], i) => { const s = g(badge(bx, 462, k, { s: BS, h: 24 }), { id: 'w' + i }); bx += badge.w(k, BS) + BG; return s; }).join('') +
        g(`<rect x="0" y="0" width="1000" height="562.5" fill="#111318" opacity=".97"/>`, { id: 'dim' }) +
        g(t(500, 270, 'Checked Twice', { a: 'middle', s: 56, w: 800 }), { id: 'title' }) +
        g(t(500, 310, 'What IronOxide proves, what it tests on real boards, and how', { a: 'middle', s: 17, c: 'd' }), { id: 'sub' });
    },
    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = n ? n.duration : 15.84;

      // opening: "Proved" and the thirteen headlines, column by column, as "thirteen guarantees" is said
      A.fadeUp(tl, $('#proved'), 0.05, { y: 10, d: 0.5 });
      const nums = $$('.num'), hls = $$('.hl');
      hls.forEach((el, k) => {
        const tt = 0.2 + k * 0.12;
        A.pop(tl, nums[k], tt, { from: 0.3, d: 0.35 });
        tl.from(el, { x: -12, opacity: 0, duration: 0.4, ease: 'power2.out' }, tt + 0.03);
      });
      sfx('patter', 0.2, 0.25);
      // each with its proof: the numbers glow down the list; each with its edges: the footnote
      const pr = at('proof', 1, 2.48);
      tl.to(nums, { scale: 1.3, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1, stagger: 0.06, ease: 'power1.out' }, pr - 0.2);
      sfx('shimmer', pr, 0.2);
      const ed = at('edges', pr, 4.08);
      A.fadeUp(tl, $('#foot'), ed - 0.15, { y: 8 });
      // the four ways of checking, each as it is named
      WAYS.forEach(([, w, fb], i) => {
        const tt = at(w, ed, fb) - 0.05;
        A.pop(tl, $('#w' + i), tt, { from: 0.2, d: 0.4 });
        sfx('pop', tt, 0.28);
      });
      const last = at('boards', ed, 12.8);
      A.pulse(tl, $('#foot'), ed + 0.8, cue.title - ed - 1.0, { to: 0.6 });
      A.flash(tl, WAYS.map((w, i) => $('#w' + i)), last + 0.8, 1.08);

      // title: the list dims behind the card; Checked Twice lands; hold ~1.5 s after the narration
      const ti = cue.title;
      tl.from($('#dim'), { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, ti - 0.4);
      tl.from($('#title'), { scale: 0.78, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, ti + 0.05);
      sfx('chime', ti + 0.05, 0.4);
      A.fadeUp(tl, $('#sub'), ti + 0.55, { y: 8 });
      const tw = at('twice', ti, 15.04);
      sfx('shimmer', tw + 0.3, 0.25);
      tl.to($('#title'), { scale: 1.04, transformOrigin: '50% 50%', duration: dur + 1.42 - tw - 0.75, ease: 'sine.inOut' }, tw + 0.75);
      tl.to({}, { duration: 0.01 }, dur + 1.47);
    },
  };
})(window);
