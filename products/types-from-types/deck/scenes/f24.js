/* F24 · Most of it is bookkeeping */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, dtree, pill } = D;
  // f = the node's level (10 root … 13 leaves), so the tree can grow upward a level at a time
  const one = () => ({ j: '∅ ⊢ ∗ : □', n: '(1)', f: 13 });
  const TREE = { j: 'α : ∗, β : ∗ ⊢ α → β : ∗', r: '(form)', n: '(8)', f: 10, c: [
    { j: 'α : ∗, β : ∗ ⊢ α : ∗', r: '(weak)', n: '(6)', f: 11, c: [{ j: 'α : ∗ ⊢ α : ∗', r: '(var)', n: '(2)', f: 12, c: [one()] }, { j: 'α : ∗ ⊢ ∗ : □', r: '(weak)', n: '(5)', f: 12, c: [one(), one()] }] },
    { j: 'α : ∗, β : ∗ ⊢ β : ∗', r: '(var)', n: '(7)', f: 11, c: [{ j: 'α : ∗ ⊢ ∗ : □', r: '(weak)', n: '(5)', f: 12, c: [one(), one()] }] }] };
  // the routine-step pills, laid out as rrow() would, but each in its own group
  const PL = [['(sort) (var) (weak)', 's'], ['(form)', 't'], ['the second premiss of (abst)', 'b']], PS = 15, PG = 16;
  const PW = PL.map(([n]) => pill.width(n, PS)), PX0 = 500 - (PW.reduce((a, b) => a + b, 0) + PG * (PL.length - 1)) / 2;
  const pills = () => { let x = PX0; return PL.map(([n, c], i) => { const s = `<g class="pl" data-i="${i}">${pill(x, 440, n, c, { s: PS, h: 30 })}</g>`; x += PW[i] + PG; return s; }).join(''); };

  G.SCENES.F24 = {
    title: 'Most of it is bookkeeping',
    defaults: { duration: 22.96, cues: { routine: 11.04 } },
    svg: () =>
      `<g id="tr">${dtree(500, 330, TREE, { s: 13, rh: 58, gap: 100 })}</g>` +
      `<g id="cap">${t(500, 370, 'one line about types, five other judgements behind it', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="rl">${t(500, 420, 'the routine steps:', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="pills">${pills()}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.96;
      const lv = k => $$(`#tr .sf[data-f="${10 + k}"]`);
      const body = n => [...n.children].filter(c => c.tagName !== 'line' && !(c.tagName === 'text' && /^\(\D/.test(c.textContent)));
      const bar = n => n.querySelector(':scope > line');
      const rname = n => [...n.children].find(c => c.tagName === 'text' && /^\(\D/.test(c.textContent));

      // the root: one line about types
      const root = lv(0)[0];
      tl.from(body(root), { y: 12, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.2);
      sfx('flip', 0.2, 0.3);
      const al = at('alpha', 3, 4.4);
      tl.to(root.querySelectorAll('.gl'), { scale: 1.25, transformOrigin: '50% 70%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.025 }, al - 0.1);

      // the tree grows upward: each level's bar draws, its rule name lands, and the premisses rise into place above
      const T = [at('full', al, 6.64), at('five', al, 7.52) - 0.15, at('judgements,', al, 8.24) - 0.25];
      T.forEach((w, k) => {
        lv(k).forEach(n => {
          tl.from(bar(n), { drawSVG: '50% 50%', opacity: 0, duration: 0.35, ease: 'power2.out' }, w - 0.15);
          tl.from(rname(n), { opacity: 0, x: -8, duration: 0.3 }, w + 0.15);
        });
        tl.from(lv(k + 1).map(body).flat(), { y: 22, opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.04 }, w);
        sfx('pop', w, 0.3 + k * 0.05);
      });
      A.fadeIn(tl, $('#cap'), T[1] + 0.2, 0.5);

      // "every one of them is obvious": all ten fade to grey, top down
      const ob = at('obvious.', T[2], 10.0) - 0.5;
      const rest = [3, 2, 1].map(lv).flat();
      tl.to(rest, { opacity: 0.38, duration: 0.5, stagger: 0.04, ease: 'power1.inOut' }, ob);
      sfx('shimmer', ob, 0.3);

      // the routine steps, named one by one; the matching parts of the tree light up as they are named
      const r = cue.routine;
      A.fadeUp(tl, $('#rl'), r, { y: 8, d: 0.4 });
      const P = $$('#pills .pl');
      const pop = (el, w) => { A.pop(tl, el, w, { from: 0.5 }); sfx('pop', w, 0.4); };
      const so = at('sort,', r, 13.76) - 0.1;
      pop(P[0], so);
      const routine = [...lv(3), ...lv(2), ...lv(1)];
      tl.to(routine, { opacity: 0.9, duration: 0.3, yoyo: true, repeat: 1, repeatDelay: 1.3, stagger: 0.03 }, at('variable', so, 14.68) - 0.1);
      const fo = at('formation', so, 16.76) - 0.1;
      pop(P[1], fo);
      tl.to(rname(root), { scale: 1.4, transformOrigin: '0% 50%', duration: 0.25, yoyo: true, repeat: 1 }, fo + 0.3);
      const se = at('second', fo, 18.0) - 0.2;
      pop(P[2], se);

      // "all they do is check that something is well formed": a check runs up the grey tree, leaves first
      const ck = at('check', se, 20.96) - 0.1;
      tl.to(routine, { opacity: 0.75, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.06 }, ck);
      sfx('patter', ck, 0.3);

      // idle: the root line breathes; the pills bob
      A.pulse(tl, rname(root), T[0] + 1, ob - T[0] - 0.8, { to: 0.5 });
      A.bob(tl, P, se + 0.6, dur - se - 0.7, 2);
      A.pulse(tl, $('#cap'), r + 0.5, so - r - 0.6, { to: 0.5 });
    },
  };
})(window);
