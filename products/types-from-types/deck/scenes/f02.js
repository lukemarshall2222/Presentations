/* F02 · Three questions */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, grid } = D;
  // the Dependency Grid at (286, 60), default cells 170 x 70: tt at (366, 60), yy at (544, 138)
  const GX = 286, GY = 60, CW = 170, CH = 70;
  const cell = (bx, by, c, ex, tag) => box(bx, by, CW, CH, c, { fo: 0.16 }) +
    D.term(bx + CW / 2, by + CH / 2 + 4, ex, { s: 17, a: 'middle', wires: false }) + t(bx + CW / 2, by + CH - 9, tag, { a: 'middle', s: 12, c });
  const Q = [['What is a machine\'s type?', 40], ['Who checks a type\nis well formed?', 355], ['When a type computes,\nis it the same type?', 670]];

  G.SCENES.F02 = {
    title: 'Three questions',
    defaults: { duration: 27.84, cues: { light: 3.84, questions: 7.28, answer: 24 } },
    svg: () =>
      // the grid with no cell lit; the two lit cells are laid over it on their own
      `<g id="grid">${grid(GX, GY, { lit: [], faint: ['ty', 'yt'], cap: { ty: 'a separate extension' } })}</g>` +
      `<g id="tt">${cell(GX + 80, GY, 'b', 'λx : A. M', 'ordinary functions')}</g>` +
      `<g id="yy">${cell(GX + 80 + CW + 8, GY + CH + 8, 'f', 'λα : ∗. α → α', 'type constructors')}</g>` +
      Q.map(([q, x], i) => `<g id="q${i}"><g class="qb">${box(x, 240, 290, 92, 'a', { fo: 0.07 })}</g>` +
        `<g class="qt">${t(x + 20, 282 - (q.includes('\n') ? 12 : 0), q, { s: 18, w: 600 })}</g>` +
        `<g class="qn">${t(x + 268, 268, `${i + 1}`, { s: 15, c: 'a', w: 800, a: 'end' })}</g></g>`).join('') +
      `<g id="ans">${t(500, 392, 'the answers: a tower of levels, and seven rules', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="rules">${O.rrow(500, 412, O.RULES, 15)}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 27.84;

      // the grid draws itself; terms-on-terms lights as it is said
      A.fadeIn(tl, $('#grid'), 0, 0.6);
      tl.from($('#tt'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, at('functions', 0, 0.6));
      sfx('pop', at('functions', 0, 0.6), 0.35);

      // types-on-types lights teal, diagonally across
      const L = cue.light, ty = at('types', L, L + 1.5);
      tl.from($('#yy'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(2)' }, L);
      tl.to($('#yy rect'), { attr: { 'fill-opacity': 0.42 }, duration: 0.3, yoyo: true, repeat: 1 }, ty);
      tl.to($('#tt rect'), { attr: { 'fill-opacity': 0.42 }, duration: 0.3, yoyo: true, repeat: 1 }, ty + 0.6);
      sfx('shimmer', L, 0.4);

      // three question cards drop in together, dim; each lights as it is asked
      const Qc = cue.questions;
      const asked = [at('if', Qc, 10.96), at('once', Qc, 14.56), at('and', Qc + 4, 19.92)];
      [0, 1, 2].forEach(i => {
        tl.from($(`#q${i}`), { y: -40, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, Qc + 0.1 + i * 0.18);
        tl.from($(`#q${i} .qt`), { opacity: 0.18, duration: 0.4 }, asked[i] - 0.1);
        tl.from($(`#q${i} .qn`), { opacity: 0.25, duration: 0.3 }, asked[i] - 0.1);
        tl.to($(`#q${i} .qn`), { scale: 1.7, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, asked[i] - 0.1);
        tl.to($(`#q${i} .qb rect`), { attr: { 'fill-opacity': 0.24 }, duration: 0.35, yoyo: true, repeat: 1 }, asked[i]);
        sfx('flip', asked[i] - 0.05, 0.35);
      });
      sfx('whoosh', Qc + 0.1, 0.3);

      // the answer: a tower of levels, and the seven rules pop in their colours
      const An = cue.answer, seven = at('seven', An, An + 2.7);
      A.fadeUp(tl, $('#ans'), An, { y: 8, d: 0.45 });
      const pills = $$('#rules > rect').map((r, i) => [r, $$('#rules > text')[i]]);
      pills.forEach(([r, tx], i) => tl.from([r, tx], { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2.2)' }, seven - 0.6 + i * 0.09));
      sfx('pop', seven - 0.6, 0.35);
      sfx('chime', seven, 0.3);

      // idle: the two lit cells breathe; the asked cards glow in turn
      A.pulse(tl, $$('#tt text'), 1.2, L - 1.3, { to: 0.6 });
      A.pulse(tl, $$('#yy text'), ty + 0.8, An - ty - 0.9, { to: 0.6 });
      A.pulse(tl, $$('#tt text'), An + 0.6, dur - An - 0.7, { to: 0.65 });
    },
  };
})(window);
