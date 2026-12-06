/* F19 · The four puzzles, solved */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, term, dtree } = D;
  // panels in reading order: (?1), (?4) on top, (?2), (?3) below
  const T = [
    ['(?1)', { j: 'α : ∗, x : α ⊢ α : ∗', r: '(weak)', n: '(4)', c: [{ j: 'α : ∗ ⊢ α : ∗', n: '(2)' }, { j: 'α : ∗ ⊢ α : ∗', n: '(2)' }] }],
    ['(?4)', { j: 'α : ∗ ⊢ ∗ : □', r: '(weak)', n: '(5)', c: [{ j: '∅ ⊢ ∗ : □', n: '(1)' }, { j: '∅ ⊢ ∗ : □', n: '(1)' }] }],
    ['(?2)', { j: 'α : ∗, β : ∗ ⊢ α : ∗', r: '(weak)', n: '(6)', c: [{ j: 'α : ∗ ⊢ α : ∗', n: '(2)' }, { j: 'α : ∗ ⊢ ∗ : □', n: '(5)' }] }],
    ['(?3)', { j: 'α : ∗, β : ∗ ⊢ β : ∗', r: '(var)', n: '(7)', c: [{ j: 'α : ∗ ⊢ ∗ : □', n: '(5)' }] }]];
  const PX = i => (i % 2 ? 735 : 265), PY = i => (i < 2 ? 175 : 345);
  // tag each node with a step id: panel i -> root 10i+1, children 10i+2, 10i+3
  T.forEach(([, nd], i) => { nd.f = 10 * i + 1; nd.c.forEach((c, k) => { c.f = 10 * i + 2 + k; }); });
  const GAP = 74, S = 14;

  G.SCENES.F19 = {
    title: 'The four puzzles, solved',
    defaults: { duration: 36.64, cues: { p1: 3.12, p4: 14.4, p2: 20.48, p3: 24.64, seven: 30.04 } },
    svg: () => T.map(([q, nd], i) => {
      const x = PX(i), y = PY(i);
      return `<g id="pb${i}">${box(x - 230, y - 105, 460, 150, 'k', { fo: 0.03 })}</g>` +
        `<g id="lab${i}">${t(x - 215, y - 80, q, { s: 14, c: 'r', w: 700, m: 1 })}</g>` +
        `<g id="tr${i}">${dtree(x, y, nd, { s: S, rh: 54, gap: GAP })}</g>` +
        `<g id="ok${i}">${O.yes(x + 200, y - 76, 18)}</g>`;
    }).join('') + '<g id="fx"></g>' +
      `<g id="bot">${t(500, 500, 'in full trees, line (1) gets written out seven times', { a: 'middle', s: 16, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 36.64;
      const fitP = l => Math.max(1.61, Math.floor(l / 1.6) * 1.6 + 0.01);
      const nd = (i, k) => $(`#tr${i} .sf[data-f="${10 * i + k}"]`);
      // the root's parts: [wires, glyphs, bar, rule name, number]
      const root = i => [...nd(i, 1).children];

      // four panels, each with its red puzzle label
      [0, 1, 2, 3].forEach(i => {
        tl.from($(`#pb${i}`), { scale: 0.92, opacity: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.out' }, 0.1 + i * 0.15);
        A.pop(tl, $(`#lab${i}`), 0.25 + i * 0.15, { d: 0.35 });
        // the trees start hidden; their nodes arrive on cue
        [1, 2, 3].forEach(k => { const el = nd(i, k); if (el) tl.set(el, { opacity: 0 }, 0); });
      });
      sfx('pop', 0.1, 0.35);

      const showRoot = (i, tt) => {
        tl.to(nd(i, 1), { opacity: 1, duration: 0.35 }, tt);
        tl.from(root(i)[1], { y: 10, duration: 0.4, ease: 'power2.out' }, tt);
        // the bar, rule name and line number stay hidden until the rule fires
        tl.set(root(i)[2], { drawSVG: 0 }, 0);
        tl.set([root(i)[3], root(i)[4]], { opacity: 0 }, 0);
        tl.to($(`#pb${i} rect`), { attr: { stroke: D.col('r') }, duration: 0.3 }, tt);
        sfx('flip', tt, 0.3);
      };
      const fire = (i, tt) => {
        const [, , bar, name, num] = root(i);
        tl.fromTo(bar, { drawSVG: 0 }, { drawSVG: '100%', duration: 0.4, ease: 'power1.inOut', immediateRender: false }, tt);
        tl.fromTo([name, num], { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, immediateRender: false }, tt + 0.2);
        sfx('blip', tt, 0.3);
      };
      const child = (i, k, tt) => {
        tl.to(nd(i, k), { opacity: 1, duration: 0.35 }, tt);
        tl.from(nd(i, k), { y: -10, duration: 0.4, ease: 'power2.out' }, tt);
      };
      // a second copy of the same judgement splits off the first and slides over
      const split = (i, tt) => {
        const dx = term.w(T[i][1].c[0].j, S) + GAP;
        tl.set(nd(i, 3), { x: -dx }, 0);
        tl.to(nd(i, 3), { opacity: 1, duration: 0.05 }, tt);
        tl.to(nd(i, 3), { x: 0, duration: 0.6, ease: 'power2.inOut' }, tt + 0.05);
        sfx('snip', tt, 0.35);
      };
      // (5), derived in the (?4) panel, flies down into a later tree
      const reuse = (i, k, tt) => {
        const ch = T[i][1].c, n = ch.length, w = ch.map(c => Math.max(term.w(c.j, S))), span = w.reduce((a, b) => a + b, 0) + GAP * (n - 1);
        const cx = PX(i) - span / 2 + w.slice(0, k - 2).reduce((a, b) => a + b + GAP, 0) + w[k - 2] / 2, cy = PY(i) - 54;
        tl.to(nd(1, 1), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tt - 0.3);
        tl.to(nd(i, k), { opacity: 1, duration: 0.2 }, tt);
        tl.fromTo(nd(i, k), { x: PX(1) - cx, y: PY(1) - cy }, { x: 0, y: 0, duration: 0.7, ease: 'power2.inOut' }, tt);
        sfx('whoosh', tt, 0.3);
      };
      const solve = (i, tt) => {
        A.pop(tl, $(`#ok${i}`), tt, { d: 0.4 });
        tl.to($(`#lab${i} text`), { attr: { fill: D.col('g') }, duration: 0.3 }, tt);
        tl.to($(`#pb${i} rect`), { attr: { stroke: D.col('g') }, duration: 0.3 }, tt);
        sfx('ding', tt, 0.35);
      };

      // (?1): weaken (2) by (2) itself
      const p1 = cue.p1;
      showRoot(0, p1);
      const wk1 = at('weaken', p1, 6.72);
      fire(0, wk1);
      child(0, 2, at('line', wk1, 7.2));
      split(0, at('itself', wk1, 8.68));
      const know = at('know', wk1, 10.8), chk = at('check', know, 12);
      tl.to(nd(0, 2), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, know - 0.3);
      tl.to(nd(0, 3), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, chk - 0.1);
      solve(0, at('formed', chk, 13.28));

      // (?4): weaken the sort axiom by itself
      const p4 = cue.p4;
      showRoot(1, p4);
      const wk4 = at('weaken', p4, 17.92);
      fire(1, wk4);
      child(1, 2, at('sort', wk4, 18.4));
      const it4 = at('itself', wk4, 19.36);
      split(1, it4);
      solve(1, it4 + 0.55);

      // (?2): weaken (2) by the new (5)
      const p2 = cue.p2;
      showRoot(2, p2);
      const that = at('alpha', p2, 21.48);
      fire(2, that - 0.2);
      child(2, 2, that);
      reuse(2, 3, that + 0.6);
      solve(2, at('beta', that, 23.96));

      // (?3): (var) finally has its premiss (5)
      const p3 = cue.p3;
      showRoot(3, p3);
      const vr = at('variable', p3, 27.04);
      fire(3, vr - 0.1);
      reuse(3, 2, vr + 0.1);
      solve(3, at('premiss', vr, 28.88));

      // everything is derivable; line (1) gets written out seven times
      const sv = cue.seven;
      tl.to([0, 1, 2, 3].map(i => $(`#ok${i}`)), { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, sv);
      sfx('chime', sv, 0.4);
      const look = at('look', sv, 32);
      A.fadeUp(tl, $('#bot'), look - 0.1, { y: 8, d: 0.45 });
      const first = at('first', look, 33.92);
      tl.to([nd(1, 2), nd(1, 3)], { scale: 1.15, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.15 }, first - 0.1);
      const seven = at('seven', first, 35.52);
      tl.to($('#bot text'), { attr: { fill: D.col('i') }, duration: 0.3 }, seven - 0.1);
      tl.to($('#bot'), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, seven - 0.1);

      // idle: the open puzzles breathe until they are solved
      A.pulse(tl, $('#lab3'), 1, fitP(cue.p3 - 1.2), { to: 0.5 });
      A.pulse(tl, $('#lab2'), 1, fitP(cue.p2 - 1.2), { to: 0.5 });
      A.pulse(tl, $('#ok0'), 14, fitP(sv - 14.2), { to: 0.6 });
    },
  };
})(window);
