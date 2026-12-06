/* F03 · Three pieces, and a ledger */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, gear, ledger } = D;
  const PX = 160, PY = 50;
  // the pieces motif (D.pieces), one group per card so each can land on its own
  const CARDS = [['abstraction', 'λx. M', 'b'], ['application', 'M N', 'a'], ['variable', 'x', 'd']];
  const cards = CARDS.map(([name, ex, c], i) => `<g class="pc" id="pc${i}">` + box(PX + i * 180, PY, 160, 110, c, { fo: 0.12 }) +
    t(PX + 80 + i * 180, PY + 30, name, { a: 'middle', s: 15, c, w: 700 }) +
    t(PX + 80 + i * 180, PY + 78, ex, { a: 'middle', s: 30, c: c === 'd' ? 'i' : c, w: 700, m: 1 }) + '</g>').join('');
  const GX = PX + 610, GY = PY + 55;

  G.SCENES.F03 = {
    title: 'Three pieces, and a ledger',
    defaults: { duration: 22.24, cues: { pieces: 0, gear: 6.24, ledger: 13.92 } },
    svg: () =>
      cards +
      `<g id="gearB"><g id="gear">${gear(GX, GY, 48, 'g', 'β')}</g>${t(GX, PY + 136, 'computing', { a: 'middle', s: 14, c: 'g', w: 700 })}</g>` +
      `<g id="cap">${t(500, 240, 'fits on a card · computes anything computable', { a: 'middle', s: 18, c: 'd' })}</g>` +
      `<g id="led">${ledger(200, 290, 600, 230, [], [], {})}</g>` +
      `<g id="qg">${t(350, 420, '?', { a: 'middle', s: 64, c: 'g', w: 800 })}</g>` +
      `<g id="qr">${t(650, 420, '?', { a: 'middle', s: 64, c: 'r', w: 800 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.24;
      // three cards drop in
      $$('.pc').forEach((c, i) => tl.from(c, { y: -150, opacity: 0, duration: 0.7, ease: 'bounce.out' }, 0.2 + i * 0.35));
      sfx('flip', 0.3, 0.4);
      sfx('flip', 1.0, 0.35);
      // "one kind of thing, functions": all three glow together; "built two ways": the two builders lift
      const fn = at('functions,', 2, 3.76);
      tl.to($$('.pc rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, fn);
      const two = at('two', 4, 5.12);
      tl.to($$('#pc0, #pc1'), { y: -8, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.2 }, two);

      // the β gear arrives and turns
      const g = cue.gear;
      A.pop(tl, $('#gearB'), g, { d: 0.6 });
      sfx('pop', g + 0.1, 0.45);
      A.spin(tl, $('#gear polygon'), g + 0.5, GX, GY, { deg: 120, d: 1.2 });
      tl.to($('#gear polygon'), { rotation: '+=420', svgOrigin: `${GX} ${GY}`, duration: dur + 1.2 - g - 1.7, ease: 'none' }, g + 1.7);
      // the caption, as it is said
      const sm = at('small', g, 8.52);
      A.fadeUp(tl, $('#cap'), sm, { y: 10 });
      tl.to($('#cap text'), { attr: { fill: '#ebe7e0' }, duration: 0.4, yoyo: true, repeat: 1 }, at('compute', sm, 11.56));

      // the Ledger slides up, and a question mark lands in each column
      const l = cue.ledger;
      tl.from($('#led'), { y: 300, opacity: 0, duration: 0.8, ease: 'power3.out' }, l);
      sfx('whoosh', l, 0.4);
      const gu = at('guarantees,', l, 15.92), wr = at('wrong.', l, 17.84);
      A.pop(tl, $('#qg'), gu, { from: 0.3 });
      sfx('pop', gu, 0.4);
      A.pop(tl, $('#qr'), wr, { from: 0.3 });
      sfx('pop', wr, 0.4);
      // "what goes wrong is the reason types exist": the red ? throbs
      const ty = at('types', wr + 1, 21.04);
      tl.to($('#qr'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 1, ease: 'power2.out' }, at('Because', wr, 18.72));
      tl.to($('#qr'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 1, ease: 'power2.out' }, ty);
      A.bob(tl, $('#qg'), gu + 0.6, dur - gu - 0.8, 3);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
