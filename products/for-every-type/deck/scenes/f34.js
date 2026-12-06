/* F34 · Where it came from */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card, idcard } = D;
  const ID = { name: 'λ2', fam: 'second order', fc: 'f', rows: [['INTRODUCED', 'Girard 1972; Reynolds 1974'], ['NEW', 'terms that depend on types; Π-types'],
    ['KEPT', 'unique types · types survive computation\nevery computation ends'], ['COST', 'type inference is undecidable']] };
  // highlight bands for the NEW, KEPT and COST rows, in the card's own (unscaled) coordinates
  const BANDS = [[144, 54, '#3fd1c0'], [204, 74, '#5fd99a'], [284, 54, '#ff6b6b']];

  G.SCENES.F34 = {
    title: 'Where it came from',
    defaults: { duration: 39.6, cues: { card: 23.36, read: 34.8 } },
    svg: () =>
      `<g id="g1">${card(60, 40, 400, 140, '1972 · Jean-Yves Girard', ['System F, in his PhD thesis', 'for proof theory: the functions', 'second-order arithmetic proves total'], 'f', { sans: 1, bs: 15, lh: 24 })}</g>` +
      `<g id="g2">${card(540, 40, 400, 140, '1974 · John Reynolds', ['the polymorphic lambda calculus', 'for programming: parametricity'], 'a', { sans: 1, bs: 15, lh: 24 })}</g>` +
      `<g id="ind">${t(500, 205, 'independently', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="idc">${idcard(40, 230, 0.68, ID)}<g transform="translate(40 230) scale(0.68)">` +
        BANDS.map(([y, h, c], i) => `<rect class="band" data-i="${i}" x="10" y="${y}" width="440" height="${h}" rx="8" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="2" opacity="0"/>`).join('') + '</g></g>' +
      `<g id="r0">${t(470, 330, 'further reading', { s: 16, c: 'd', w: 700 })}</g>` +
      `<g id="r1">${t(470, 368, 'Girard, Lafont & Taylor (1989):', { s: 17 })}</g>` +
      `<g id="r2">${t(470, 396, 'Proofs and Types', { s: 17, c: 'f' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 39.6;
      const g1 = $$('#g1 text'), g2 = $$('#g2 text');
      // "discovered twice": two empty cards
      tl.from($('#g1 rect'), { opacity: 0, scaleY: 0.4, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, 0.2);
      tl.from($('#g2 rect'), { opacity: 0, scaleY: 0.4, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, at('twice.', 0, 0.96) - 0.2);
      sfx('flip', 0.2, 0.3);
      sfx('flip', at('twice.', 0, 0.96) - 0.2, 0.3);

      // Girard, 1972
      const gi = at('Jean-Yves', 0, 2.08);
      A.fadeUp(tl, g1[0], gi - 0.1, { y: 8 });
      sfx('tick', gi, 0.3);
      A.fadeUp(tl, g1[1], at('thesis', gi, 4) - 0.2, { y: 8 });
      const sf = at('System', gi, 6.88);
      tl.to(g1[1], { attr: { fill: '#3fd1c0' }, duration: 0.3, yoyo: true, repeat: 1 }, sf);
      A.fadeUp(tl, g1[2], at('capture', sf, 8.24) - 0.2, { y: 8 });
      A.fadeUp(tl, g1[3], at('second-order', sf, 9.52) - 0.2, { y: 8 });
      tl.to($('#g1 rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('total.', sf, 11.68) - 0.3);

      // Reynolds, 1974, independently
      const ry = at('Two', gi, 12.56);
      A.fadeUp(tl, g2[0], ry, { y: 8 });
      sfx('tick', ry, 0.3);
      const ind = at('independently,', ry, 14.8);
      A.fadeIn(tl, $('#ind'), ind - 0.1);
      tl.to($('#g1'), { x: -8, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, ind);
      tl.to($('#g2'), { x: 8, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, ind);
      A.fadeUp(tl, g2[1], at('polymorphic', ind, 16.24) - 0.2, { y: 8 });
      A.fadeUp(tl, g2[2], at('program', ind, 19.68) - 0.2, { y: 8 });
      tl.to($('#g2 rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('uniformly', ind, 20.72));

      // the ID card; each row lights as it is named
      const c1 = cue.card, tx = $$('#idc > g:first-child text'), bands = $$('#idc .band');
      A.pop(tl, $('#idc'), c1 - 0.55, { from: 0.85, d: 0.55 });
      sfx('flip', c1 - 0.55, 0.35);
      const rowAt = [c1, at('Kept:', c1, 27.68), at('cost:', c1, 31.28) - 0.1];
      rowAt.forEach((r, i) => {
        tl.from(tx.slice(4 + i * 2, 6 + i * 2), { opacity: 0, x: -8, duration: 0.35, stagger: 0.1 }, r);
        tl.to(bands[i], { opacity: 1, duration: 0.3 }, r);
        if (i < 2) tl.to(bands[i], { opacity: 0, duration: 0.4 }, rowAt[i + 1] - 0.1);
        sfx('tick', r, 0.3);
      });
      // "and pi-types": the Π flashes; "every guarantee": the KEPT band brightens
      tl.to(bands[0], { attr: { 'fill-opacity': 0.32 }, duration: 0.25, yoyo: true, repeat: 1 }, at('pi-types.', c1, 26.4));
      tl.to(bands[1], { attr: { 'fill-opacity': 0.32 }, duration: 0.25, yoyo: true, repeat: 1 }, at('guarantee', rowAt[1], 28.88));
      tl.to(bands[2], { attr: { 'fill-opacity': 0.32 }, duration: 0.25, yoyo: true, repeat: 1 }, at('inferred.', rowAt[2], 33.6));
      tl.to(bands[2], { opacity: 0, duration: 0.4 }, cue.read - 0.2);

      // further reading
      const c2 = cue.read;
      A.fadeUp(tl, $('#r0'), c2, { y: 10 });
      sfx('chime', c2, 0.3);
      A.fadeUp(tl, $('#r2'), at('Proofs', c2, 35.92) - 0.2, { y: 8 });
      A.fadeUp(tl, $('#r1'), at('by', c2, 37.28), { y: 8 });
      tl.to($('#r2 text'), { attr: { fill: '#b7f0e6' }, duration: 0.3, yoyo: true, repeat: 1 }, at('Taylor.', c2, 38.88) - 0.2);

      // idle motion
      A.bob(tl, $('#g1'), gi + 2.4, 5.6, 2);
      A.pulse(tl, $('#ind'), ind + 0.6, 2.4, { to: 0.4 });
      A.bob(tl, $('#idc'), c1 + 0.6, Math.max(1.4, dur - c1 - 0.6 - 1.4), 2);
    },
  };
})(window);
