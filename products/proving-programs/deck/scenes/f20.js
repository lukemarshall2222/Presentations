/* F20 · Meet Verus: describe, don't explore */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, rail, idcard, nl } = D;
  const VERUS = { name: 'Verus', fam: 'Deductive verifier', fc: 'dv', rows: [
    ['Checks', 'Rust with specs inside verus!{ }'],
    ['Origin', 'CMU, Microsoft Research and others, ~2022\nDafny lineage'],
    ['Does', 'Proves contracts for all inputs via Z3;\nfeedback in seconds'],
    ['Famous for', 'Verified systems code: OS components,\nstorage, distributed protocols']] };
  const LX = 470, LY = 330, LW = 480;

  G.SCENES.F20 = {
    title: 'Meet Verus: describe, don\'t explore',
    defaults: { duration: 33, cues: { card: 3.6, contract: 8.2, line: 16.7, search: 18.3, n: 23.3, brace: 25.3, caption: 29.2 } },
    svg: () =>
      `<g id="rail" opacity=".45">${rail(G.RAIL[5])}</g>` +
      `<g id="card">${idcard(30, 66, 0.85, VERUS)}</g>` +
      `<g id="eng">${pill(30, 418, 'engine: the Z3 SMT solver', 'g', { s: 14 })}</g>` +
      // a contract in miniature: requires · fn · ensures
      `<g id="ct"><g id="req">${pill(486, 80, 'requires n ≤ 92681', 'a', { s: 13 })}</g>` +
      `<g id="fn">${box(668, 80, 104, 32, 'b', { l: 'fn sum_to', ls: 13, lm: 1, rx: 8 })}</g>` +
      `<g id="ens">${pill(784, 80, 'ensures s = tri(n)', 'a', { s: 13 })}</g>` +
      `<g id="all">${t(710, 140, '✓ every input · no bound', { a: 'middle', s: 15, c: 'g', w: 700 })}</g></g>` +
      `<g id="nl">${nl(LX, LY, LW, { ticks: 16 })}</g>` +
      `<g id="nl0">${t(LX, LY + 32, '0', { s: 13, c: 'd' })}</g><g id="nl1">${t(LX + LW, LY + 32, '4,294,967,295', { a: 'end', s: 13, c: 'd' })}</g>` +
      // the model checker's searchlight: a cone onto a lit stretch of the line
      `<g id="beam"><polygon points="${LX + 40},236 ${LX + 10},${LY - 4} ${LX + 70},${LY - 4}" fill="#ff9f6b" opacity=".16"/>` +
      `<rect x="${LX + 10}" y="${LY - 20}" width="60" height="40" rx="4" fill="#ff9f6b" opacity=".3"/>` +
      `<circle cx="${LX + 40}" cy="232" r="9" fill="#ff9f6b"/></g>` +
      `<g id="bLbl">${t(LX + 40, 220, 'searchlight', { a: 'middle', s: 13, c: 'mc', w: 600 })}</g>` +
      `<rect id="lit" x="${LX}" y="${LY - 22}" width="${LW}" height="44" rx="4" fill="#ffbf5e" opacity="0"/>` +
      `<g id="n">${t(710, 248, 'n', { a: 'middle', s: 76, c: 'a', it: 1, w: 700 })}</g>` +
      `<path id="brace" d="M${LX} 300 Q${LX} 282 ${LX + 20} 282 L690 282 Q710 282 710 264 Q710 282 730 282 L${LX + LW - 20} 282 Q${LX + LW} 282 ${LX + LW} 300" fill="none" stroke="#ffbf5e" stroke-width="3"/>` +
      `<g id="every">${t(710, 404, 'for every n at once', { a: 'middle', s: 19, c: 'a', w: 700 })}</g>` +
      `<g id="cap">${t(710, 468, 'Instead of exploring executions, describe them.', { a: 'middle', s: 19, w: 700 })}</g>`,

    build(tl, { $, $$, cue, sfx, at }) {
      A.fadeIn(tl, $('#rail'), 0, 0.5);
      const card = $('#card');
      tl.from(card, { scaleX: 0, opacity: 0, svgOrigin: '225 234', duration: 0.7, ease: 'back.out(1.6)' }, 0.3);
      sfx('flip', 0.35);
      A.bob(tl, card, 1.2, 30, 2.5);
      tl.from($('#eng'), { y: -40, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, cue.card + 2.4);
      sfx('pop', cue.card + 2.4, 0.5);

      // the contract: requires and ensures clamp onto the function
      const c = cue.contract;
      A.pop(tl, $('#fn'), c, { from: 0.5 });
      tl.from($('#req'), { x: -60, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, at('requires', c, c + 0.6));
      tl.from($('#ens'), { x: 60, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, at('ensures', c, c + 1.6));
      sfx('pop', at('requires', c, c + 0.6), 0.5);
      sfx('pop', at('ensures', c, c + 1.6), 0.5);
      const ev = at('every', c, c + 4);
      A.fadeUp(tl, $('#all'), ev);
      sfx('ding', ev, 0.5);

      // the familiar number line, swept region by region
      const l = cue.line;
      tl.from($('#nl'), { scaleX: 0, svgOrigin: `${LX} ${LY}`, duration: 0.8, ease: 'power2.out' }, l);
      A.fadeIn(tl, [$('#nl0'), $('#nl1')], l + 0.5, 0.4);
      sfx('whoosh', l, 0.4);
      const s = cue.search;
      tl.from([$('#beam'), $('#bLbl')], { opacity: 0, duration: 0.4 }, s);
      tl.to([$('#beam'), $('#bLbl')], { x: 140, duration: 0.9, ease: 'power2.inOut' }, s + 0.6)
        .to([$('#beam'), $('#bLbl')], { x: 270, duration: 0.9, ease: 'power2.inOut' }, s + 1.9)
        .to([$('#beam'), $('#bLbl')], { x: 390, duration: 0.9, ease: 'power2.inOut' }, s + 3.2);
      sfx('whoosh', s + 0.6, 0.3); sfx('whoosh', s + 1.9, 0.3);

      // one symbol for every point: the beam dissolves and the whole line lights
      const n = cue.n;
      tl.to([$('#beam'), $('#bLbl')], { opacity: 0, duration: 0.5 }, n);
      tl.to($('#ct'), { opacity: 0.3, duration: 0.5 }, n);
      tl.from($('#n'), { y: -60, scale: 1.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(1.8)' }, n + 0.4);
      sfx('pop', n + 0.4, 0.7);
      const b = cue.brace;
      A.draw(tl, $('#brace'), b, { d: 0.9 });
      tl.to($('#lit'), { opacity: 0.2, duration: 0.6 }, b + 0.4);
      tl.from($('#lit'), { attr: { width: 0, x: 710 }, duration: 0.8, ease: 'power2.out' }, b + 0.4);
      A.fadeUp(tl, $('#every'), b + 0.9);
      sfx('shimmer', b + 0.3, 0.7);
      A.bob(tl, $('#n'), b + 1.4, 6, 3);

      A.fadeUp(tl, $('#cap'), cue.caption);
    },
  };
})(window);
