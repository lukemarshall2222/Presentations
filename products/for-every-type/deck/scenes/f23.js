/* F23 · What carries over */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, shelf, checklist } = D;
  const ITEMS = [['Free Variables', 'ok'], ['Thinning', 'ok'], ['Condensing', 'ok'], ['Generation', 'ok'], ['Subterm', 'ok'], ['Uniqueness of Types', 'ok'],
    ['Substitution', 'ok'], ['Church–Rosser', 'ok'], ['Subject Reduction', 'ok'], ['Strong Normalisation', 'ok'], ['Permutation', 'warn', 'only if the result is still a λ2-context']];
  const RH = 16 * 2.05;

  G.SCENES.F23 = {
    title: 'What carries over',
    defaults: { duration: 24.8, cues: { more: 11.96, perm: 18.48 } },
    svg: () =>
      `<g id="cl">${checklist(110, 80, ITEMS, { s: 17, lh: 36, w: 330, f: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2] })}</g>` +
      `<g id="sh">${shelf(640, 150, 240, ['x : α → α', 'α : ∗'], { threads: true, title: 'shuffled' })}</g>` +
      `<g id="x">${t(895, 210, '✗', { s: 28, c: 'r', w: 800 })}</g>` +
      `<g id="foot">${t(110, 520, 'proofs not shown', { s: 13, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 24.8;
      const fitB = l => Math.floor(l / 2.8) * 2.8 + 0.01, fitP = l => Math.floor(l / 1.6) * 1.6 + 0.01;
      const items = $$('#cl > .sf'), name = i => items[i].children[0], mark = i => items[i].children[1];
      const tick = (i, when) => {
        A.pop(tl, mark(i), when, { d: 0.4, ease: 'back.out(3)' });
        tl.to(name(i), { attr: { fill: '#5fd99a' }, duration: 0.2, yoyo: true, repeat: 1 }, when);
      };

      // the first batch of names, then a tick for each as it is spoken
      tl.from([0, 1, 2, 3, 4].map(name), { x: -20, opacity: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' }, 0.3);
      A.fadeIn(tl, $('#foot'), 1.2);
      const T1 = [at('free', 4, 5.28), at('junk', 6, 7.12), at('matter,', 7, 8.72), at('shape', 9, 9.6), at('picks', 9, 10.48)];
      T1.forEach((w, i) => tick(i, w));
      sfx('blip', T1[0], 0.35); sfx('blip', T1[1], 0.3); sfx('blip', T1[3], 0.3);

      // the second batch: names slide in with the cue, ticks on the words
      const mo = cue.more;
      tl.from([5, 6, 7, 8, 9].map(name), { x: -20, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, mo - 0.1);
      const T2 = [at('unique,', mo, 12.4), at('substitution', mo, 13.32), at('computing', mo, 14.24), at('preserve', mo, 14.88), at('ends.', mo, 17.68) - 0.6];
      T2.forEach((w, i) => tick(5 + i, w));
      sfx('blip', T2[0], 0.3); sfx('blip', T2[2], 0.3); sfx('chime', T2[4], 0.35);

      // the casualty: Permutation, with an amber '!'
      const pm = cue.perm, P = items[10];
      tl.from(P.children[0], { x: -20, opacity: 0, duration: 0.4, ease: 'power2.out' }, pm);
      A.pop(tl, P.children[1], at('casualty', pm, 18.92), { d: 0.45, ease: 'back.out(3)' });
      A.shake(tl, P.children[1], at('casualty', pm, 18.92) + 0.45, 3);
      sfx('zap', at('casualty', pm, 18.92), 0.35);
      A.fadeUp(tl, P.children[2], at('shuffling', pm, 19.72), { y: 6 });

      // a shuffled shelf: the two tags swap, and the dependency thread snaps red
      const sh = $('#sh'), kids = [...sh.children];
      const shuf = at('shuffling', pm, 19.72), dep = at('depend', pm, 23.2);
      A.fadeIn(tl, sh, shuf - 0.2, 0.4);
      tl.from(kids.slice(2, 4), { y: RH, duration: 0.6, ease: 'power2.inOut' }, at('freely,', pm, 20.8) - 0.3);
      tl.from(kids.slice(4, 6), { y: -RH, duration: 0.6, ease: 'power2.inOut' }, at('freely,', pm, 20.8) - 0.3);
      tl.to(kids.slice(4, 6), { x: 120, duration: 0.3, ease: 'sine.out', yoyo: true, repeat: 1 }, at('freely,', pm, 20.8) - 0.3);
      sfx('flip', at('freely,', pm, 20.8) - 0.3, 0.35);
      tl.from(kids[6], { opacity: 0, duration: 0.4 }, at('declaration', pm, 22.36));
      tl.to(kids[6], { attr: { 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 3 }, dep - 0.1);
      tl.from(kids[7], { scale: 0, transformOrigin: '50% 50%', duration: 0.25 }, at('declaration', pm, 22.36) + 0.45);
      A.shake(tl, kids.slice(2, 4), dep, 4);
      A.pop(tl, $('#x'), dep, { d: 0.4, ease: 'back.out(3)' });
      sfx('snip', dep, 0.45);

      // idle: the '!' breathes, the ticks glow softly
      A.pulse(tl, P.children[1], at('casualty', pm, 18.92) + 0.8, fitP(dur - at('casualty', pm, 18.92) - 0.85), { to: 0.45 });
      A.bob(tl, $('#cl'), 1.2, fitB(pm - 1.4), 1.5);
    },
  };
})(window);
