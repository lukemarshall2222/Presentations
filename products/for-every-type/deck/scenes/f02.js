/* F02 · The promise */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, grid, tcard } = D;
  const PILLS = [['unique types', 156], ['types survive computing', 340], ['every computation ends', 616]];
  const CARDS = [['Nat', 330], ['Bool', 500], ['List', 670]];

  G.SCENES.F02 = {
    title: 'The promise',
    defaults: { duration: 23.92, cues: { lights: 3.84, pills: 10.28, cards: 18.84 } },
    svg: () =>
      // every cell tagged with its own step id, so each can be lit on its own word
      `<g id="grid">${grid(286, 70, { lit: ['tt', 'ty'], faint: ['yy', 'yt'], f: { tt: 20, ty: 21, yy: 22, yt: 23 }, tags: { tt: 'simple types', ty: 'λ2' } })}</g>` +
      `<g id="new0">${t(745, 112, '+ one new kind of type', { s: 15, c: 'f', w: 600 })}</g>` +
      `<g id="new1">${t(745, 150, '+ three new rules', { s: 15, c: 'f', w: 600 })}</g>` +
      PILLS.map(([l, x], i) => `<g id="p${i}">${pill(x, 268, l + ' ✓', 'g', { s: 15 })}</g>`).join('') +
      CARDS.map(([ty, x], i) => `<g id="c${i}">${tcard(x, 370, ty, { s: 20 })}</g>`).join('') +
      `<g id="cap">${t(500, 425, 'numbers, booleans, lists: built from types alone', { a: 'middle', s: 15, c: 't', w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.92;
      const cell = k => $(`#grid .sf[data-f="${k}"]`);
      const heads = $$('#grid > text');

      // the grid: headers, then the blue cell "terms on terms" on "terms depend only on other terms"
      tl.from(heads, { opacity: 0, duration: 0.5, stagger: 0.08 }, 0.1);
      tl.from([cell(22), cell(23)], { opacity: 0, duration: 0.5 }, 0.4);
      tl.from(cell(21).querySelector('rect'), { opacity: 0, duration: 0.4 }, 0.4);
      const tt = at('terms', 0, 0.88);
      tl.from(cell(20), { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, tt);
      sfx('pop', tt, 0.35);
      tl.to(cell(20).querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, at('terms', 2, 2.72));

      // "Now terms can depend on types": the teal cell lights
      const L = cue.lights;
      const ty = cell(21), tyR = ty.querySelector('rect');
      tl.fromTo(tyR, { attr: { stroke: '#343a46', 'fill-opacity': 0.03 } }, { attr: { stroke: '#3fd1c0', 'fill-opacity': 0.16 }, duration: 0.45 }, L);
      tl.to(tyR, { attr: { 'fill-opacity': 0.5 }, duration: 0.25, yoyo: true, repeat: 1 }, L + 0.45);
      tl.from(ty.querySelectorAll('.gl'), { opacity: 0, duration: 0.01, stagger: 0.05 }, L + 0.15);
      A.fadeUp(tl, ty.querySelector(':scope > text'), at('types', L, 5.44), { y: 6 });
      sfx('shimmer', L, 0.4);
      // one new kind of type, three new rules
      A.fadeUp(tl, $('#new0'), at('one', L, 7.12) - 0.1, { y: 0 });
      tl.from($('#new0'), { x: -16, duration: 0.5, ease: 'power2.out' }, at('one', L, 7.12) - 0.1);
      A.fadeUp(tl, $('#new1'), at('three', L, 8.8) - 0.1, { y: 0 });
      tl.from($('#new1'), { x: -16, duration: 0.5, ease: 'power2.out' }, at('three', L, 8.8) - 0.1);
      sfx('tick', at('one', L, 7.12), 0.35);
      sfx('tick', at('three', L, 8.8), 0.35);

      // "keeps every guarantee": three pill outlines rise, then each lights on its own words
      const P = cue.pills;
      const lightAt = [at('unique', P, 13.4), at('preserved', P, 14.72) - 0.2, at('computations', P, 16.48)];
      PILLS.forEach((_, i) => {
        const g = $(`#p${i}`);
        tl.fromTo(g, { opacity: 0, y: 16 }, { opacity: 0.28, y: 0, duration: 0.45, ease: 'power2.out' }, P + i * 0.12);
        tl.to(g, { opacity: 1, duration: 0.25 }, lightAt[i]);
        tl.to(g, { scale: 1.1, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, lightAt[i]);
        sfx('ding', lightAt[i], 0.35);
      });
      // the "simple types" cell answers: these are its guarantees
      tl.to(cell(20).querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, at('simple', P, 12));

      // "build numbers, booleans and data structures out of nothing but types": three type cards drop in
      const C = cue.cards, drops = [C, at('booleans', C, 20.4) - 0.1, at('data', C, 21.32) - 0.1];
      CARDS.forEach((_, i) => {
        tl.from($(`#c${i}`), { y: -60, opacity: 0, duration: 0.5, ease: 'bounce.out' }, drops[i]);
        sfx('flip', drops[i], 0.4);
      });
      A.fadeUp(tl, $('#cap'), at('nothing', C, 22.56) - 0.2);
      tl.to(cell(21).querySelector('rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, yoyo: true, repeat: 1 }, at('types', 23, 23.2));
      sfx('chime', at('types', 23, 23.2), 0.3);

      // gentle life
      A.pulse(tl, $$('#new0, #new1'), 10.2, 8.2, { to: 0.6 });
      A.bob(tl, $$('#p0, #p1, #p2'), 17.2, 4.2, 2);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
