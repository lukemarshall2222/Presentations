/* F09 · Feeding computes */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, term, box, grid } = D;
  const S = 26, GX = 286, GY = 300, CW = 170, CH = 64;
  const X = i => O.at(120, '(λn : nat. S n) 3', i, S, 'start');   // glyph centres of the redex
  const RX = O.at(620, 'S 3', 2, S, 'start');                      // the 3 in the result
  const row = (k, y, src, res) =>
    `<g id="L${k}">${term(120, y, src, { s: S, mark: { 16: 'c' } })}</g>` +
    `<g id="b${k}">${t(560, y, '→β', { a: 'middle', s: 26, c: 'a', w: 700, m: 1 })}</g>` +
    `<g id="R${k}">${term(620, y, res, { s: S, wires: false, mark: { 2: 'c' } })}</g>`;
  // the types-on-terms cell (row 1, column 0 of the grid), drawn lit on its own so it can light up
  const BX = GX + 80, BY = GY + CH + 8;

  G.SCENES.F09 = {
    title: 'Feeding computes',
    defaults: { duration: 21.44, cues: { p: 9.36, grid: 16.88 } },
    svg: () =>
      row(1, 110, '(λn : nat. S n) 3', 'S 3') +
      `<g id="cap1">${t(500, 160, 'β-reduction, from a term into a type', { a: 'middle', s: 14, c: 'c' })}</g>` +
      row(2, 220, '(λn : nat. P n) 3', 'P 3') +
      `<g id="say">${t(780, 220, '"3 is prime"', { s: 16, c: 'd' })}</g>` +
      `<g id="grid">${grid(GX, GY, { lit: ['tt'], faint: ['ty', 'yy'], cw: CW, ch: CH, cap: { ty: 'polymorphism', yy: 'type constructors' } })}</g>` +
      `<g id="yt">${box(BX, BY, CW, CH, 'c', { fo: 0.16 })}${term(BX + CW / 2, BY + CH / 2 + 4, 'λn : nat. V n', { s: 17, a: 'middle', wires: false })}` +
      `${t(BX + CW / 2, BY + CH - 9, 'types on terms', { a: 'middle', s: 12, c: 'c' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 21.44;
      const gl = (k, i) => $(`#L${k} .gl[data-i="${i}"]`);
      const flash = (el, tt, k = 1.4) => tl.to(el, { scale: k, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tt);

      // one β-step: the redex writes itself, its wires draw, the 3 flies into n and on into the result type
      const reduce = (k, y, t0, lam, fam, three, comp, res) => {
        A.typeTerm(tl, $(`#L${k}`), t0, { per: 0.03 });
        sfx('type', t0, 0.3);
        flash([gl(k, 1), gl(k, 2)], lam);
        A.wires(tl, $(`#L${k}`), fam - 0.05, { only: 'dep', d: 0.5 });
        A.wires(tl, $(`#L${k}`), fam + 0.15, { only: 'term', d: 0.5 });
        flash(gl(k, 16), three, 1.5);
        A.fly(tl, $('#fx'), '3', X(16), y, X(13), y, comp - 0.1, { s: S, c: D.col('c'), lift: 42, d: 0.45 });
        flash(gl(k, 13), comp + 0.3, 1.5);
        sfx('whoosh', comp - 0.1, 0.3);
        A.pop(tl, $(`#b${k}`), comp + 0.3, { from: 0.4, d: 0.35 });
        tl.from($(`#R${k}`), { x: -30, opacity: 0, duration: 0.4, ease: 'power2.out' }, res - 0.25);
        A.fly(tl, $('#fx'), '3', X(13), y, RX, y, res - 0.35, { s: S, c: D.col('c'), lift: 30, d: 0.5 });
        tl.fromTo($(`#R${k} .gl[data-i="2"]`), { opacity: 0 }, { opacity: 1, duration: 0.05 }, res + 0.1);
        flash($(`#R${k} .gl[data-i="2"]`), res + 0.12, 1.5);
        sfx('pop', res + 0.1, 0.35);
      };

      reduce(1, 110, 0.15, at('Lambda', 3, 4.08), at('S', 4, 5.2), at('three', 6, 6.64), at('computes', 6, 7.44), at('three', 8, 8.4));
      A.fadeUp(tl, $('#cap1'), at('beta-reduction', 1, 2.64), { y: 6, d: 0.45 });

      const p = cue.p;
      reduce(2, 220, p, p + 0.5, at('P', p, 10.4), at('three', 11, 11.68), at('computes', 12, 12.32), at('three', 13, 13.36));
      const st = at('statement', p, 14.24);
      A.fadeUp(tl, $('#say'), st - 0.1, { y: 6, d: 0.4 });
      tl.to($('#say text'), { attr: { fill: D.col('i') }, duration: 0.3, yoyo: true, repeat: 1 }, at('prime', st, 15.6));

      // the grid; the types-on-terms cell lights coral
      const g = cue.grid;
      tl.from($('#grid'), { y: 12, opacity: 0, duration: 0.5, ease: 'power2.out' }, g);
      sfx('whoosh', g, 0.25);
      const fl = at('flows', g, 17.6);
      tl.fromTo($('#yt'), { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, fl);
      sfx('chime', fl + 0.05, 0.4);
      const dp = at('depend', g, 19.92);
      tl.to($('#yt rect'), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1 }, dp - 0.1);
      tl.to($$('#R1 .gl[data-i="2"], #R2 .gl[data-i="2"]'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, at('type', fl, 18.32));

      // idle
      A.pulse(tl, $$('#L1 .dwire, #L1 .wire'), 9, p - 9 + 0.6, { to: 0.4 });
      A.pulse(tl, $$('#L2 .dwire, #L2 .wire'), 14, g - 14 + 0.6, { to: 0.4 });
      A.pulse(tl, $('#yt rect'), fl + 0.5, dur - fl - 0.6, { to: 0.5 });
      A.bob(tl, $$('#R1, #R2'), 14.4, dur - 14.5, 2);
    },
  };
})(window);
