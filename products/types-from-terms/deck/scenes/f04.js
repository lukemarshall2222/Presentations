/* F04 · Three rules, and flags */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, rule, flags, term } = D;
  const S = 16, cw = S * 0.6;
  const VAR = 'Γ ⊢ x : A';
  const AB_P = 'Γ, x : A ⊢ M : B', AB_C = 'Γ ⊢ λx : A. M : A → B';
  // the side note of (var), placed where rule() puts it
  const sideX = 270 + rule.w([], VAR, S) / 2 + 12;
  // centre of x : A in the (abst) premiss (glyphs 3..7, start-anchored) and in its conclusion (glyphs 5..9, centred)
  const pX = 270 - term.w(AB_P, S) / 2 + 5.5 * cw, cX = O.at(270, AB_C, 7, S);
  const FL = [{ flag: 'f : nat → nat', n: '(a)', f: 11 }, { flag: 'x : nat', n: '(b)', f: 12 }, { line: 'f x : nat', n: '(1)', why: '(appl) on (a), (b)', f: 13 }, { close: 1 },
    { line: 'λx : nat. f x : nat → nat', n: '(2)', why: '(abst) on (1)', f: 14 }];

  G.SCENES.F04 = {
    title: 'Three rules, and flags',
    defaults: { duration: 29.36, cues: { appl: 6.88, abst: 12.24, flags: 21.52 } },
    svg: () =>
      `<g id="var">${rule(270, 100, '(var)', [], VAR, 'd', { s: S })}</g>` +
      `<g id="side">${t(sideX, 100 + S * 1.3, 'if x : A is in Γ', { s: 13, c: 'd' })}</g>` +
      `<g id="appl">${rule(270, 215, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ M N : B', 'a', { s: S })}</g>` +
      `<g id="abst">${rule(270, 330, '(abst)', [AB_P], AB_C, 'b', { s: S })}</g>` +
      `<g id="flags">${flags(590, 100, FL, { s: S, lh: 38, whyX: 985 })}</g>` +
      `<g id="flcap">${t(780, 300, 'each pole runs beside the lines that may use its flag', { a: 'middle', s: 13, c: 's' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 29.36;
      const parts = id => ({ gl: $$(`#${id} .glyphs`), bar: $(`#${id} > line`), name: $(`#${id} > text`) });
      const jump = (els, tx, k = 1.45) => tl.to(els, { scale: k, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, tx);

      // (var): the rule, then its side condition on "declaration"
      tl.from($('#var'), { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.15);
      sfx('pop', 0.2, 0.35);
      const vb = at('Variable:', 1.5, 2.4);
      tl.to($('#var > text'), { scale: 1.3, transformOrigin: '0% 50%', duration: 0.22, yoyo: true, repeat: 1 }, vb);
      const decl = at('declaration', vb, 5.32);
      A.fadeUp(tl, $('#side'), decl - 0.2, { y: 6, d: 0.4 });
      jump($$('#var .gl').filter(g => +g.dataset.i >= 4), decl + 0.2, 1.4);

      // (appl): name and bar on the cue, then function, argument, result as they are said
      const P = parts('appl'), ap = cue.appl;
      tl.from([P.name, P.bar], { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, ap);
      sfx('pop', ap, 0.35);
      const ta = [at('function', ap, 8.16), at('fed', ap, 9.92), at('gives', ap, 10.88)];
      tl.from(P.gl[0], { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, ta[0] - 0.2);
      tl.from(P.gl[1], { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, ta[1] - 0.2);
      tl.from(P.gl[2], { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, ta[2] - 0.2);
      sfx('flip', ta[2] - 0.1, 0.3);

      // (abst): the premiss on "if", the conclusion on "then"; x : A flies from the context into the λ
      const B = parts('abst'), ab = cue.abst;
      tl.from([B.name, B.bar], { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, ab);
      sfx('pop', ab, 0.35);
      const tb = [at('if', ab, 13.44), at('assuming', ab, 15.36), at('then', ab, 17.36)];
      tl.from(B.gl[0], { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, tb[0] - 0.1);
      const pre = [3, 5, 7].map(i => B.gl[0].querySelector(`.gl[data-i="${i}"]`));
      jump(pre, tb[1] + 0.2, 1.4);
      tl.from(B.gl[1], { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, tb[2] - 0.1);
      const lam = at('lambda', tb[2], 18.08);
      const post = [5, 7, 9].map(i => B.gl[1].querySelector(`.gl[data-i="${i}"]`));
      tl.to(pre, { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.6 }, lam - 0.3);
      A.fly(tl, $('#fx'), 'x : A', pX, 330 - S * 2.4, cX, 330, lam - 0.25, { s: S, c: D.col('b'), lift: 34, d: 0.75 });
      jump(post, lam + 0.45, 1.45);
      sfx('whoosh', lam - 0.25, 0.35);

      // flags: the two flags rise, the derivation lays down, then the poles grow down beside the lines
      const fl = cue.flags, sf = k => $$(`#flags .sf[data-f="${k}"]`);
      const tf = [fl, at('flags:', fl, 22.88)];
      [11, 12].forEach((k, i) => {
        tl.from(sf(k)[0], { y: 22, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, tf[i]);
        sfx('flip', tf[i], 0.3);
      });
      const l0 = tf[1] + 0.5;
      [13, 14].forEach((k, i) => tl.from(sf(k)[0], { x: -14, opacity: 0, duration: 0.35, ease: 'power2.out' }, l0 + i * 0.4));
      const flag = at('flag,', fl, 25.28);
      tl.to([sf(11)[0], sf(12)[0]].map(g => g.querySelector('rect')), { attr: { 'stroke-width': 3.4 }, duration: 0.25, yoyo: true, repeat: 1 }, flag - 0.1);
      const pole = at('pole', fl, 26.32);
      tl.from([sf(11)[1], sf(12)[1]].map(g => g.querySelector('line')), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, pole - 0.1);
      sfx('snip', pole, 0.3);
      A.fadeIn(tl, $('#flcap'), pole + 0.3, 0.5);
      const every = at('every', pole, 27.68);
      [13, 14].forEach((k, i) => tl.to(sf(k)[0], { x: 6, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.inOut' }, every + i * 0.3));
      sfx('tick', every, 0.3);

      // idle: each rule breathes while it is discussed, the caption at the end
      A.bob(tl, $('#var'), 0.7, Math.max(2.8, ap - 1.0), 2);
      A.pulse(tl, $('#side'), decl + 0.7, ap - decl - 0.6, { to: 0.6 });
      A.pulse(tl, P.name, ta[2] + 0.5, ab - ta[2] - 0.5, { to: 0.5 });
      A.pulse(tl, B.name, tb[0] + 0.5, tb[2] - tb[0] - 0.6, { to: 0.5 });
      A.pulse(tl, B.gl[1], lam + 1.0, fl - lam - 1.0, { to: 0.6 });
      A.bob(tl, $('#appl'), lam + 1.0, fl - lam - 1.0, 2);
      A.pulse(tl, $('#flcap'), pole + 0.9, Math.max(1.6, dur - pole - 0.9), { to: 0.6 });
    },
  };
})(window);
