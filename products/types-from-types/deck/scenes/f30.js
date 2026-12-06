/* F30 · The Rule Wall, complete */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, rule, pill } = D;
  const S = 15;
  // [x, y, name, premisses, conclusion, colour, dial, side condition, the word that names it]
  const R7 = [
    [250, 90, '(sort)', [], '∅ ⊢ ∗ : □', 'q', null, null, 'sort'],
    [250, 200, '(var)', ['Γ ⊢ A : s'], 'Γ, x : A ⊢ x : A', 'd', 'both', null, 'variable'],
    [250, 310, '(weak)', ['Γ ⊢ A : B', 'Γ ⊢ C : s'], 'Γ, x : C ⊢ A : B', 's', 'both', null, 'weakening'],
    [250, 420, '(form)', ['Γ ⊢ A : s', 'Γ ⊢ B : s'], 'Γ ⊢ A → B : s', 't', 'both', null, 'formation'],
    [680, 90, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ MN : B', 'a', null, null, 'application'],
    [680, 200, '(abst)', ['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], 'Γ ⊢ λx : A. M : A → B', 'b', 'both', null, 'abstraction'],
    [680, 310, '(conv)', ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], 'Γ ⊢ A : B′', 'f', 'both', 'if B =β B′', 'conversion'],
  ];
  // where each card's name sits (rule() arithmetic), and its dial centre
  const geo = ([x, y, name, prems, concl]) => {
    const bw = rule.w(prems, concl, S), nx = x + bw / 2 + 12, ny = y - (prems.length ? S * 1.1 : 0);
    return { nx, ny, dx: nx + name.length * 16 * 0.62 + 40, dy: y - (prems.length ? S * 1.5 : S * 0.4) };
  };
  // the row of seven name pills along the bottom, before they fly to their cards
  const PW = R7.map(r => pill.width(r[2], S)), GAP = 12, TOT = PW.reduce((a, b) => a + b, 0) + GAP * 6;
  const PX = PW.map((w, i) => 500 - TOT / 2 + PW.slice(0, i).reduce((a, b) => a + b, 0) + GAP * i);
  const PY = 500;

  G.SCENES.F30 = {
    title: 'The Rule Wall, complete',
    defaults: { duration: 23.2, cues: { sorts: 15.84 } },
    svg: () =>
      R7.map(([x, y, name, prems, concl, c, dial, side], i) =>
        `<g id="r${i}">${rule(x, y, name, prems, concl, c, { s: S, dial: dial || undefined, side: side || undefined })}</g>`).join('') +
      `<g id="pills">${R7.map((r, i) => `<g class="pl">${pill(PX[i], PY, r[2], r[5], { s: S, h: 30 })}</g>`).join('')}</g>` +
      `<g id="cap1">${t(690, 430, 'five carry a sort s: they work on two floors', { a: 'middle', s: 16, c: 'q', w: 700 })}</g>` +
      `<g id="cap2">${t(690, 458, '(appl) works on both without one', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 23.2;
      const pills = $$('#pills .pl');

      // seven rules: seven name pills line up along the bottom
      const sev = at('seven', 0, 2.08);
      tl.from(pills, { y: 30, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'back.out(1.8)' }, sev - 0.2);
      sfx('patter', sev - 0.1, 0.35);

      // each card pins up as it is named: its pill flies to the name slot, the card drops in with a little swing
      let after = 3, times = [];
      R7.forEach((r, i) => {
        const T = at(r[8], after, 3.76 + i * 1.6);
        after = T; times.push(T);
        const g = geo(r), card = $(`#r${i}`);
        const pcx = PX[i] + PW[i] / 2, pcy = PY + 15;
        tl.to(pills[i], { x: g.nx + 29 - pcx, y: g.ny - 5 - pcy, scale: 0.75, transformOrigin: '50% 50%', duration: 0.4, ease: 'power2.in' }, T - 0.35);
        tl.to(pills[i], { opacity: 0, duration: 0.12 }, T + 0.03);
        tl.from(card, { y: -22, rotation: i % 2 ? 3 : -3, svgOrigin: `${r[0]} ${r[1]}`, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' }, T - 0.05);
        sfx('pop', T, 0.3);
      });

      // the sorts: the five Sort Dials click ∗ → □ → both, one after another, and their s glyphs flash
      const s = cue.sorts, dialed = R7.map((r, i) => i).filter(i => R7[i][6]);
      dialed.forEach((i, k) => {
        const g = geo(R7[i]), nd = $(`#r${i} line[stroke-width="2.6"]`), t0 = s + k * 0.22, o = `${g.dx} ${g.dy}`;
        tl.to(nd, { rotation: -59, svgOrigin: o, duration: 0.12, ease: 'back.out(3)' }, t0);
        tl.to(nd, { rotation: 58, svgOrigin: o, duration: 0.16, ease: 'back.out(3)' }, t0 + 0.35);
        tl.to(nd, { rotation: 0, svgOrigin: o, duration: 0.25, ease: 'power2.inOut' }, t0 + 0.8);
        const sg = $$(`#r${i} .gl`).filter(e => e.textContent === 's');
        tl.to(sg, { scale: 1.6, transformOrigin: '50% 60%', duration: 0.2, yoyo: true, repeat: 1 }, t0 + 0.1);
      });
      sfx('tick', s, 0.4); sfx('tick', s + 0.45, 0.35); sfx('tick', s + 0.9, 0.3);
      const work = at('work', s, 18);
      A.fadeUp(tl, $('#cap1'), work - 0.3, { y: 8, d: 0.45 });

      // (appl) works on both floors without one: it glows amber
      const ap = at('application', work, 20.16);
      tl.to($('#r4'), { scale: 1.06, svgOrigin: '680 90', duration: 0.3, yoyo: true, repeat: 1 }, ap);
      A.fadeUp(tl, $('#cap2'), ap - 0.1, { y: 6, d: 0.4 });
      sfx('flip', ap, 0.3);

      // idle: the dials tremble while cards are still arriving; later the captions breathe
      dialed.forEach((i, k) => {
        const g = geo(R7[i]), nd = $(`#r${i} line[stroke-width="2.6"]`), t0 = times[i] + 0.6;
        if (s - t0 > 1.2) tl.to(nd, { rotation: 8, svgOrigin: `${g.dx} ${g.dy}`, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, t0);
      });
      A.pulse(tl, pills.slice(1), 2.9, 1.6, { to: 0.6 });
      A.pulse(tl, $('#cap1'), work + 0.5, ap - work - 0.5, { to: 0.6 });
      tl.to($$('#r4 text'), { opacity: 0.6, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, ap + 0.8);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
