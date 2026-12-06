/* F18 · Weakening */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, line, term, shelf, dial } = D;
  // the (weak) rule card, in separately animated parts (same geometry as D.rule at s 22)
  const X = 430, Y = 110, S = 22, GAP = 44, W = v => term.w(v, S);
  const PR = ['Γ ⊢ A : B', 'Γ ⊢ C : s'], CON = 'Γ, x : C ⊢ A : B';
  const PW = PR.reduce((a, p) => a + W(p), 0) + GAP, BW = Math.max(PW, W(CON)) + 24, NX = X + BW / 2 + 12;
  const PX = [X - PW / 2, X - PW / 2 + W(PR[0]) + GAP];
  const DX = NX + '(weak)'.length * 16 * 0.62 + 40, DY = Y - S * 1.5;

  G.SCENES.F18 = {
    title: 'Weakening',
    defaults: { duration: 26.64, cues: { keep: 16, thin: 21.76 } },
    svg: () =>
      `<g id="nm">${t(NX, Y - S * 1.1, '(weak)', { s: 16, c: 's', w: 800 })}</g>` +
      PR.map((p, i) => `<g id="p${i}">${term(PX[i], Y - S * 2.4, p, { s: S, wires: false })}</g>`).join('') +
      `<g id="bar">${line(X - BW / 2, Y - S * 1.35, X + BW / 2, Y - S * 1.35, 'i', { sw: 1.6 })}</g>` +
      `<g id="con">${term(X, Y, CON, { s: S, a: 'middle', wires: false })}</g>` +
      `<g id="side">${t(NX, Y + S * 0.6, 'if x is new', { s: 13, c: 'd' })}</g>` +
      `<g id="dl">${dial(DX, DY, 'both', { r: 13 })}</g>` +
      `<g id="sh">${shelf(120, 200, 260, ['…', ['x : C', { c: 'g', f: 1 }]], { title: 'context Γ, then x : C' })}</g>` +
      `<g id="chk">${O.yes(392, 290, 18)}${term(412, 290, 'C : s', { s: 14, wires: false })}${t(462, 290, 'first', { s: 13, c: 'g' })}</g>` +
      `<g id="ab"><g id="abb">${box(520, 230, 260, 60, 'g', { fo: 0.08 })}</g>${term(650, 268, 'A : B', { s: 24, a: 'middle', wires: false })}</g>` +
      `<g id="st">${t(650, 316, 'still true', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="w1">${t(500, 430, 'adding at the end: weakening', { a: 'middle', s: 17, w: 600 })}</g>` +
      `<g id="w2">${t(500, 460, 'inserting anywhere ("thinning") follows from it', { a: 'middle', s: 15, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.64;
      const fitB = l => Math.max(2.81, Math.floor(l / 2.8) * 2.8 + 0.01), fitP = l => Math.max(1.61, Math.floor(l / 1.6) * 1.6 + 0.01);

      // (weak): the name pops, then the rule writes itself as it is read
      A.pop(tl, $('#nm'), 0.15, { from: 0.5, d: 0.45 });
      sfx('pop', 0.15, 0.4);
      const wk = at('weakening', 0, 1.36);
      tl.to($('#nm'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, wk);
      const der = at('derived', wk, 2.88);
      A.typeTerm(tl, $('#p0'), der - 0.1, { per: 0.08 });
      const cW = at('c', der, 6.56);
      A.typeTerm(tl, $('#p1'), cW - 0.4, { per: 0.08 });
      // "a well-formed type or kind": the sort dial pops, pointing at both
      const tk = at('type', cW, 7.92);
      A.pop(tl, $('#dl'), tk - 0.15, { d: 0.45 });
      tl.from($('#dl line'), { rotation: -360, svgOrigin: `${DX} ${DY}`, duration: 0.7, ease: 'power2.out' }, tk - 0.15);
      sfx('flip', tk, 0.35);
      const p1g = $$('#p1 .gl');
      tl.to(p1g[p1g.length - 1], { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('kind', tk, 8.56) - 0.1);
      // "add x of type C to the end of the context": the bar draws, the conclusion types in
      const add = at('add', tk, 10.24);
      A.draw(tl, $('#bar line'), add - 0.3, { d: 0.4 });
      A.typeTerm(tl, $('#con'), add - 0.05, { per: 0.07 });
      A.fadeIn(tl, $('#side'), at('end', add, 12.16), 0.4);
      const cg = $$('#con .gl'); // Γ , x : C ⊢ A : B
      tl.to(cg.slice(2, 5), { attr: { fill: D.col('g') }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.6 }, at('end', add, 12.16) - 0.1);
      // "and A still has type B": the conclusion's A : B matches the first premiss
      const still = at('still', add, 14);
      const p0g = $$('#p0 .gl');
      tl.to([cg[6], cg[8], p0g[2], p0g[4]], { attr: { fill: D.col('g') }, duration: 0.3 }, still - 0.15);
      sfx('shimmer', still, 0.3);

      // keep: the shelf; A : B stays true; x : C waits above its slot until C : s is checked, then drops in
      const k = cue.keep;
      A.fadeUp(tl, $('#sh'), k, { y: 10, d: 0.45 });
      tl.to([cg[6], cg[8], p0g[2], p0g[4]], { attr: { fill: D.col('i') }, duration: 0.4 }, k);
      sfx('whoosh', k, 0.3);
      const know = at('know', k, 16.4);
      A.pop(tl, $('#ab'), know - 0.1, { from: 0.6, d: 0.45 });
      A.fadeUp(tl, $('#st'), at('true', know, 17.2) - 0.1, { y: 6, d: 0.35 });
      const tag = $('#sh .sf'), assume = at('assume', know, 18);
      tl.fromTo(tag, { x: 40, y: -60, opacity: 0 }, { x: 40, y: -30, opacity: 0.5, duration: 0.4, ease: 'power2.out' }, assume - 0.2);
      const newA = at('new', assume, 19.6);
      A.pop(tl, $('#chk'), newA - 0.1, { d: 0.4 });
      sfx('ding', newA, 0.35);
      // the tag hangs beside its slot, then settles in once C : s is checked
      tl.to(tag, { x: 0, y: 0, opacity: 1, duration: 0.4, ease: 'bounce.out' }, newA + 0.45);
      sfx('stamp', newA + 0.6, 0.35);
      tl.to($('#abb rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, newA + 0.7);

      // thin: adding at the end is weakening; inserting anywhere follows
      const th = cue.thin;
      A.fadeUp(tl, $('#w1'), th, { y: 8, d: 0.45 });
      sfx('pop', th, 0.3);
      A.fadeUp(tl, $('#w2'), at('inserting', th, 23.72) - 0.1, { y: 8, d: 0.45 });

      // idle
      A.pulse(tl, $('#dl'), tk + 1, fitP(k - tk - 1.2), { to: 0.55 });
      A.bob(tl, $('#ab'), newA + 1.4, fitB(dur - newA - 1.5), 2);
      A.pulse(tl, $('#chk'), th + 0.4, fitP(dur - th - 0.5), { to: 0.6 });
    },
  };
})(window);
