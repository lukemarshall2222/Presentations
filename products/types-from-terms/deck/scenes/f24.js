/* F24 · Predicates */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, lamp, dict } = D;
  const ROWS = [['P a₁ : ∗', 'on'], ['P a₂ : ∗', 'off'], ['P a₃ : ∗', 'on']];
  const DROWS = O.DICT.slice(0, 4).concat([[...O.DICT[4].slice(0, 2), { ...O.DICT[4][2], f: 2 }]]);

  G.SCENES.F24 = {
    title: 'Predicates',
    defaults: { duration: 16.24, cues: { each: 4.08, row: 14.24 } },
    svg: () =>
      `<g id="pd">${term(220, 90, 'P : S → ∗', { s: 30, a: 'middle', wires: false })}</g>` +
      ROWS.map(([j], i) => `<g id="j${i}"><g id="jt${i}">${term(110, 180 + i * 60, j, { s: 22, wires: false })}</g>${lamp(300, 172 + i * 60, 'off', { r: 10 })}</g>`).join('') +
      ROWS.map(([, st], i) => st === 'on' ? `<g id="lo${i}">${lamp(300, 172 + i * 60, 'on', { r: 10 })}</g>` : '').join('') +
      `<g id="cap">${t(220, 380, 'P a holds exactly when P a is inhabited', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="dict">${dict(500, 60, DROWS, { s: 15, lh: 34 })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 16.24;

      // the predicate's type types in; the Dictionary so far sits on the right
      const d0 = A.typeTerm(tl, $('#pd'), 0.15, { per: 0.05 });
      sfx('type', 0.15, 0.3);
      tl.from($('#dict'), { x: 30, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.3);
      // "S" and "star" glow as they are named
      const g = i => $(`#pd .gl[data-i="${i}"]`);
      tl.to(g(4), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('S', 1, 2.56));
      tl.to(g(8), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('star', 2, 3.04));

      // for each a in S, a statement P a, each with a dark lamp
      const e = cue.each;
      ROWS.forEach((_, i) => tl.from($(`#j${i}`), { x: -40, opacity: 0, duration: 0.4, ease: 'power2.out' }, e + i * 0.18));
      sfx('flip', e, 0.35);
      const pa = at('P', e, 5.92);
      tl.to([0, 1, 2].map(i => $(`#jt${i} .gl[data-i="2"]`)), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.1 }, pa);
      A.fadeUp(tl, $('#cap'), at('holds', e, 8.08) - 0.1, { y: 6, d: 0.45 });
      // "inhabited": every dark lamp flickers as if asked
      const inh = at('inhabited', e, 10.56);
      tl.to([0, 1, 2].map(i => $(`#j${i} circle`)), { attr: { stroke: D.col('a') }, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.12 }, inh);

      // "Some lamps light, some don't."
      const li = at('light', e, 12.4);
      tl.from($('#lo0'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2.5)' }, li - 0.25);
      tl.from($('#lo2'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2.5)' }, li + 0.05);
      sfx('chime', li - 0.2, 0.45);
      const dn = at('don\'t', li, 13.36);
      tl.to($('#j1 circle'), { x: 3, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, dn - 0.1);
      tl.to($('#jt1'), { opacity: 0.55, duration: 0.3 }, dn);
      sfx('blip', dn - 0.05, 0.3);

      // the Dictionary gains its fifth row
      const r = cue.row, r5 = $('#dict .sf[data-f="2"]');
      tl.from(r5, { x: 60, opacity: 0, duration: 0.5, ease: 'power3.out' }, r);
      sfx('whoosh', r, 0.35);
      const ff = at('fifth', r, 14.68);
      tl.to($('#pd'), { scale: 1.08, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, ff);
      tl.to(r5, { opacity: 0.6, duration: 0.3, yoyo: true, repeat: 1 }, ff + 0.6);

      // idle
      A.bob(tl, $('#pd'), d0 + 0.3, 3.4, 2.5);
      A.bob(tl, $('#dict'), 1, 9.6, 1.5);
      A.pulse(tl, [$('#lo0 circle'), $('#lo2 circle')], li + 0.4, Math.min(3.2, dur - li - 0.4), { to: 0.55 });
    },
  };
})(window);
