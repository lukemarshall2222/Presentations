/* F05 · Computing, and a fixed set of types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, box, badge, line, grid, term, stamp } = D;
  const L = '(λx : α. f x) y', R = 'f y', S = 28;
  // the Dependency Grid at (560, 300), cells 140 x 56: tt at (640, 300), yy at (788, 364)
  const GX = 560, GY = 300, CW = 140, CH = 56;

  G.SCENES.F05 = {
    title: 'Computing, and a fixed set of types',
    defaults: { duration: 30.72, cues: { same: 7.28, fixed: 13.44, grid: 23.52 } },
    svg: () =>
      `<g id="L">${term(360, 90, L, { s: S, a: 'middle' })}</g>` +
      `<g id="red">${t(560, 90, '→β', { a: 'middle', s: 26, c: 'a', w: 700, m: 1 })}</g>` +
      `<g id="R">${term(660, 90, R, { s: S, a: 'middle' })}</g>` +
      `<g id="ctx">${t(500, 140, 'in context f : α → β, y : α', { a: 'middle', s: 14, c: 's' })}</g>` +
      `<g id="bL">${badge(360, 182, 'β', { s: 18 })}</g><g id="bR">${badge(660, 182, 'β', { s: 18 })}</g>` +
      `<g id="link">${line(385, 182, 635, 182, 'g', { dash: 1 })}</g>` +
      `<g id="sr">${t(510, 214, 'Subject Reduction: computing never changes the type', { a: 'middle', s: 14, c: 'g' })}</g>` +
      `<g id="box">${box(60, 270, 430, 190, 't', { fo: 0.06 })}${t(80, 298, 'the types: a fixed set, given in advance', { s: 15, c: 't', w: 700 })}</g>` +
      `<g id="l1">${O.ty(80, 340, 'α    β    γ    α → β', { s: 20 })}</g>` +
      `<g id="l2">${O.ty(80, 378, '(α → β) → γ    β → β → α    …', { s: 20 })}</g>` +
      `<g id="stamp">${stamp(432, 336, 'given', 's', { s: 14 })}</g>` +
      `<g id="any">${t(80, 430, 'any arrow expression is a type, no questions asked', { s: 14, c: 'd' })}</g>` +
      `<g id="grid">${grid(GX, GY, { lit: [], faint: [], cw: CW, ch: CH })}</g>` +
      `<g id="tt">${box(GX + 80, GY, CW, CH, 'b', { fo: 0.16 })}${term(GX + 80 + CW / 2, GY + CH / 2 + 4, 'λx : A. M', { s: 17, a: 'middle', wires: false })}</g>` +
      `<rect id="hint" x="${GX + 80 + CW + 8}" y="${GY + CH + 8}" width="${CW}" height="${CH}" rx="10" fill="${D.col('f')}" fill-opacity=".1" stroke="${D.col('f')}" stroke-width="2" stroke-dasharray="6 5" opacity=".45"/>` +
      `<g id="rem">${t(560, 470, 'remember the fixed set: it is about to go', { s: 14, c: 'r' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 30.72;
      const ax = (src, x, i) => O.at(x, src, i, S);

      // β-reduction: the redex types in, its wire draws, the →β lands
      A.typeTerm(tl, $('#L'), 0.05, { per: 0.04 });
      A.wires(tl, $('#L'), 0.7);
      sfx('type', 0.05, 0.3);
      const br = at('beta-reduction:', 0, 0.88);
      A.pop(tl, $('#red'), br);
      A.fadeIn(tl, $('#ctx'), br + 0.8, 0.5);
      // feed it an argument: y glows, then flows along the arc into x; the result appears
      const arg = at('argument,', 2, 3.44), fl = at('flows', 3, 4.96), xx = at('x.', fl, 6.16);
      tl.to($('#L .gl[data-i="14"]'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, arg);
      A.fly(tl, $('#fx'), 'y', ax(L, 360, 14), 90, ax(L, 360, 11), 90, fl - 0.1, { s: S, c: '#c7e36a', lift: 56, d: 0.8 });
      tl.to($('#L .gl[data-i="11"]'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, fl + 0.65);
      sfx('whoosh', fl - 0.1, 0.35);
      tl.from($('#R'), { x: -24, opacity: 0, duration: 0.5, ease: 'power2.out' }, xx - 0.3);
      A.wires(tl, $('#R'), xx + 0.1);
      sfx('pop', xx - 0.2, 0.35);

      // Subject Reduction: caption on the cue, a β badge under each side, then the green link
      const sm = cue.same;
      A.fadeUp(tl, $('#sr'), sm, { y: 8, d: 0.45 });
      const tb = [at('computing', sm, 8.56), at('changes', sm, 9.52)], both = at('both', sm, 11.0);
      tl.from($('#bL'), { y: -18, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, tb[0]);
      tl.from($('#bR'), { y: -18, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, tb[1]);
      sfx('pop', tb[0], 0.3); sfx('pop', tb[1], 0.3);
      tl.from($('#link line'), { scaleX: 0, svgOrigin: '385 182', opacity: 0, duration: 0.6, ease: 'power1.inOut' }, both);
      tl.to([$('#bL'), $('#bR')], { scale: 1.2, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, both + 0.6);
      sfx('chime', both + 0.6, 0.3);

      // the types: a fixed set, given in advance
      const fx = cue.fixed;
      A.fadeUp(tl, $('#box'), fx, { y: 12, d: 0.5 });
      const t1 = at('simple', fx, 16.16), t2 = at('set', fx, 17.12), fixd = at('fixed', fx, 18.16);
      A.typeTerm(tl, $('#l1'), t1, { per: 0.03 });
      A.typeTerm(tl, $('#l2'), t2, { per: 0.03 });
      sfx('type', t1, 0.25);
      tl.from($('#stamp'), { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'power3.in' }, fixd - 0.1);
      sfx('stamp', fixd + 0.2, 0.45);
      const any = at('any', fx, 19.76), noq = at('no', any, 21.68);
      A.fadeUp(tl, $('#any'), any - 0.1, { y: 6, d: 0.4 });
      tl.to($$('#l1 .gl, #l2 .gl'), { y: -4, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.025, ease: 'power1.out' }, noq);

      // the grid: only terms on terms; the fixed set is about to go
      const gr = cue.grid;
      A.fadeIn(tl, $('#grid'), gr, 0.5);
      const tm = at('terms', gr, 24.11);
      A.pop(tl, $('#tt'), tm - 0.1, { from: 0.6 });
      sfx('pop', tm - 0.1, 0.3);
      const rem = at('remember', gr, 26.68), stop = at('stop', rem, 29.52);
      A.fadeUp(tl, $('#rem'), rem - 0.1, { y: 6, d: 0.4 });
      tl.to($('#box > rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.3, yoyo: true, repeat: 1 }, at('fixed', rem, 27.2));
      // the empty types-on-types cell flickers teal: something is coming
      tl.from($('#hint'), { opacity: 0, duration: 0.12, repeat: 4, yoyo: true, ease: 'none' }, stop - 0.2);
      A.shake(tl, $('#stamp'), stop, 4);
      sfx('zap', stop, 0.3);

      // idle
      A.pulse(tl, $$('#L .wire, #L .stub'), xx + 0.5, sm - xx - 0.5 + 0.1, { to: 0.4 });
      A.pulse(tl, $('#link'), both + 1.2, fx - both - 1.2 + 1.6, { to: 0.45 });
      A.pulse(tl, $('#box > rect'), fx + 0.6, Math.max(1.6, t1 - fx - 0.6), { to: 0.5 });
      A.pulse(tl, $('#stamp'), any + 0.4, noq - any - 0.4, { to: 0.6 });
      A.bob(tl, $('#tt'), tm + 0.6, rem - tm - 0.6, 2);
      A.pulse(tl, $('#rem'), rem + 0.6, stop - rem - 0.8, { to: 0.6 });
    },
  };
})(window);
