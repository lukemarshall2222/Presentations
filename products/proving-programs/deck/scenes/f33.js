/* F33 · Curry–Howard in forty seconds */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail } = D;
  const STMT = '∀ n, 2 * sumTo n = n * (n+1)';
  // [y, value, value colour, type, type colour, note]
  const ROWS = [
    [232, 'sumTo', 'b', 'Nat → Nat', 'b', 'a program has a type'],
    [318, STMT, 'a', 'Prop', 'a', 'a statement is a type'],
    [404, 'sumTo_eq', 'v', STMT, 'a', 'a proof is a value of that type'],
  ];

  G.SCENES.F33 = {
    title: 'Curry–Howard in forty seconds',
    defaults: { duration: 27, cues: { arrow: 0.2, morph: 5.5, prog: 9.7, stmt: 14, proof: 18.2, wall: 22, name: 24.8 } },
    svg: () =>
      `<g id="rail" opacity=".55">${rail(G.RAIL[7])}</g>` +
      `<g id="fn">${t(300, 122, 'A → B', { a: 'middle', s: 42, w: 800, c: 'b', m: 1 })}${t(300, 154, 'function type', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="imp">${t(700, 122, 'A ⟹ B', { a: 'middle', s: 42, w: 800, c: 'a', m: 1 })}${t(700, 154, 'implication', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="same"><g id="sameL">${D.arr(500, 110, 600, 110, 'd', { sw: 2 })}${D.arr(500, 110, 400, 110, 'd', { sw: 2 })}</g>${t(500, 96, 'same kind of thing', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="hdr">${t(470, 194, 'value', { a: 'end', s: 13, c: 'd', w: 700 })}${t(530, 194, 'type', { s: 13, c: 'd', w: 700 })}</g>` +
      ROWS.map(([y, v, vc, ty, tc, note], i) =>
        `<g class="row" id="r${i}">` +
        `<g class="v">${t(470, y, v, { a: 'end', s: 19, m: 1, c: vc, w: 700 })}</g>` +
        `<g class="col">${t(500, y, ':', { a: 'middle', s: 24, w: 800 })}</g>` +
        `<g class="ty">${t(530, y, ty, { s: 19, m: 1, c: tc, w: 700 })}</g>` +
        `<g class="note">${t(500, y + 28, note, { a: 'middle', s: 14, c: 'd' })}</g></g>`).join('') +
      `<g id="cap">${t(500, 492, 'No wall between code and claims.', { a: 'middle', s: 24, w: 700 })}</g>` +
      `<g id="name">${t(500, 524, 'the Curry–Howard correspondence', { a: 'middle', s: 15, c: 'pa', w: 600 })}</g>`,

    build(tl, { $, $$, cue, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // A → B sits centre stage; then a copy peels off and becomes A ⟹ B
      const fn = $('#fn'), imp = $('#imp');
      tl.fromTo(fn, { x: 200, opacity: 0, scale: 0.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, Math.max(0.2, cue.arrow));
      sfx('pop', Math.max(0.2, cue.arrow), 0.7);
      A.bob(tl, fn, 1.2, Math.max(1.5, cue.morph - 1.6), 3);
      const m = cue.morph;
      tl.to(fn, { x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, m);
      tl.fromTo(imp, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: 'power3.inOut' }, m);
      sfx('whoosh', m, 0.7);
      tl.from($('#sameL'), { scaleX: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, m + 0.8);
      A.fadeIn(tl, $('#same text'), m + 1.1, 0.4);
      sfx('shimmer', m + 0.9, 0.6);

      // three rows: value slides in from the left, type from the right, the colon drops in last
      A.fadeIn(tl, $('#hdr'), cue.prog - 0.3, 0.4);
      const row = (i, at0) => {
        const r = $(`#r${i}`);
        tl.from(r.querySelector('.v'), { x: -80, opacity: 0, duration: 0.6, ease: 'power3.out' }, at0);
        if (i < 2) tl.from(r.querySelector('.ty'), { x: 80, opacity: 0, duration: 0.6, ease: 'power3.out' }, at0 + 0.25);
        tl.from(r.querySelector('.col'), { y: -40, opacity: 0, duration: 0.45, ease: 'bounce.out' }, at0 + 0.8);
        A.fadeUp(tl, r.querySelector('.note'), at0 + 1.1);
        sfx('pop', at0 + 0.8, 0.5);
      };
      row(0, cue.prog);
      row(1, cue.stmt);

      // the proof row: the statement itself travels down and becomes the type
      const p = cue.proof;
      tl.from($('#r2 .v'), { x: -80, opacity: 0, duration: 0.6, ease: 'power3.out' }, p);
      // r1's value is right-aligned at 470; r2's type starts at 530 → move from there
      const w = STMT.length * 19 * 0.6;
      tl.from($('#r2 .ty'), { x: 470 - w - 530, y: -86, duration: 1.1, ease: 'power3.inOut' }, p + 0.5);
      tl.from($('#r2 .ty'), { opacity: 0, duration: 0.2 }, p + 0.5);
      sfx('whoosh', p + 0.5, 0.6);
      tl.from($('#r2 .col'), { y: -40, opacity: 0, duration: 0.45, ease: 'bounce.out' }, p + 1.7);
      sfx('pop', p + 1.7, 0.6);
      A.fadeUp(tl, $('#r2 .note'), p + 2);

      // no wall: all three colons pulse together
      A.fadeUp(tl, $('#cap'), cue.wall);
      tl.to($$('.col'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, cue.wall + 0.6);
      sfx('chime', cue.wall + 0.6, 0.6);
      A.fadeUp(tl, $('#name'), cue.name);
    },
  };
})(window);
