/* F04 · Three rules, and flags */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, rule, flags, term } = D;
  const S = 16, cw = S * 0.6;
  const VAR = 'Γ ⊢ x : A';
  const AB_P = 'Γ, x : A ⊢ M : B', AB_C = 'Γ ⊢ λx : A. M : A → B';
  // the side note of (var), placed where rule() would put it
  const sideX = 230 + rule.w([], VAR, S) / 2 + 12;
  // centre of x : A in the (abst) premiss (glyphs 3..7, start-anchored) and in its conclusion (glyphs 5..9, centred)
  const pX = 230 - term.w(AB_P, S) / 2 + 5.5 * cw, cX = O.at(230, AB_C, 7, S);
  const FL = [{ flag: 'y : α → β', n: '(a)', f: 11 }, { flag: 'z : α', n: '(b)', f: 12 }, { line: 'yz : β', n: '(1)', f: 13 }, { close: 1 },
    { line: 'λz : α. yz : α → β', n: '(2)', f: 14 }, { close: 1 }, { line: 'λy : α → β. λz : α. yz : (α → β) → α → β', n: '(3)', f: 15 }];

  G.SCENES.F04 = {
    title: 'Three rules, and flags',
    defaults: { duration: 32.8, cues: { appl: 6.56, abst: 12.72, flags: 25.12 } },
    svg: () =>
      `<g id="var">${rule(230, 105, '(var)', [], VAR, 'd', { s: S })}</g>` +
      `<g id="side">${t(sideX, 105 + S * 1.3, 'if x : A is in Γ', { s: 13, c: 'd' })}</g>` +
      `<g id="appl">${rule(230, 225, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ MN : B', 'a', { s: S })}</g>` +
      `<g id="abst">${rule(230, 345, '(abst)', [AB_P], AB_C, 'b', { s: S })}</g>` +
      `<g id="abcap">${t(230, 390, 'the declaration moves into the λ', { a: 'middle', s: 13, c: 'b' })}</g>` +
      `<g id="flags">${flags(560, 110, FL, { s: 14, lh: 38 })}</g>` +
      `<g id="flcap">${t(560, 400, 'flags: each pole runs beside the lines that may use it', { s: 13, c: 's' })}</g>` +
      '<g id="fx"></g>',

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 32.8;
      const parts = id => ({ gl: $$(`#${id} .glyphs`), bar: $(`#${id} > line`), name: $(`#${id} > text`) });

      // (var): the rule, then its side condition on "declaration"
      tl.from($('#var'), { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.15);
      sfx('pop', 0.2, 0.35);
      const decl = at('declaration', 3, 5.04);
      A.fadeUp(tl, $('#side'), decl - 0.2, { y: 6, d: 0.4 });
      tl.to($('#var .gl[data-i="8"]'), { scale: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, decl + 0.2);

      // (appl): name and bar on the cue, then function, argument, result as they are said
      const P = parts('appl'), ap = cue.appl;
      tl.from([P.name, P.bar], { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, ap);
      sfx('pop', ap, 0.35);
      const ta = [at('function', ap, 8.52), at('applied', ap, 10.0), at('gives', ap, 11.36)];
      tl.from(P.gl[0], { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, ta[0] - 0.2);
      tl.from(P.gl[1], { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, ta[1] - 0.2);
      tl.from(P.gl[2], { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, ta[2] - 0.2);
      sfx('flip', ta[2] - 0.1, 0.3);

      // (abst): the premiss on "if", the conclusion on "then"; x : A flies from the context into the λ
      const B = parts('abst'), ab = cue.abst;
      tl.from([B.name, B.bar], { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, ab);
      sfx('pop', ab, 0.35);
      const tb = [at('if', ab, 14.32), at('then', ab, 18.16)];
      tl.from(B.gl[0], { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, tb[0] - 0.1);
      tl.from(B.gl[1], { y: -14, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, tb[1] - 0.1);
      const mv = at('moves', ab + 5, 22.96);
      const pre = [3, 5, 7].map(i => B.gl[0].querySelector(`.gl[data-i="${i}"]`));
      const post = [5, 7, 9].map(i => B.gl[1].querySelector(`.gl[data-i="${i}"]`));
      tl.to(pre, { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.7 }, mv - 0.6);
      A.fly(tl, $('#fx'), 'x : A', pX, 306.6, cX, 345, mv - 0.55, { s: 16, c: D.col('b'), lift: 34, d: 0.75 });
      tl.to(post, { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, mv + 0.15);
      sfx('whoosh', mv - 0.55, 0.35);
      A.fadeUp(tl, $('#abcap'), mv, { y: 6, d: 0.4 });

      // flags: the two flags rise, the derivation lays down, then the poles run down beside the lines
      const fl = cue.flags, sf = k => $$(`#flags .sf[data-f="${k}"]`);
      const tf = [fl + 0.1, at('flags:', fl, 26.48)];
      [11, 12].forEach((k, i) => {
        tl.from(sf(k)[0], { y: 18, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, tf[i]);
        sfx('flip', tf[i], 0.3);
      });
      const tl0 = tf[1] + 0.55;
      [13, 14, 15].forEach((k, i) => tl.from(sf(k)[0], { x: -12, opacity: 0, duration: 0.35, ease: 'power2.out' }, tl0 + i * 0.35));
      const flag = at('flag,', fl, 28.72);
      tl.to([sf(11)[0], sf(12)[0]].map(g => g.querySelector('rect')), { attr: { 'stroke-width': 3.4 }, duration: 0.25, yoyo: true, repeat: 1 }, flag - 0.1);
      const pole = at('pole', fl, 29.76);
      tl.from([sf(11)[1], sf(12)[1]].map(g => g.querySelector('line')), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, pole);
      sfx('snip', pole, 0.3);
      A.fadeIn(tl, $('#flcap'), pole + 0.4, 0.5);
      const every = at('every', pole, 31.2);
      [13, 14].forEach((k, i) => tl.to(sf(k)[0], { x: 6, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.inOut' }, every + i * 0.25));
      sfx('tick', every, 0.3);

      // idle: each rule's name breathes while it is discussed
      A.pulse(tl, $('#var > text'), 0.8, decl - 1.0, { to: 0.5 });
      A.bob(tl, $('#var'), 0.7, Math.max(2.8, decl - 0.9), 2);
      A.pulse(tl, $('#side'), decl + 0.7, ap - decl - 0.8, { to: 0.6 });
      A.pulse(tl, P.name, ta[2] + 0.5, ab - ta[2] - 0.6, { to: 0.5 });
      A.pulse(tl, B.name, tb[0] + 0.5, tb[1] - tb[0] - 0.6, { to: 0.5 });
      A.pulse(tl, B.gl[1], tb[1] + 0.8, mv - tb[1] - 1.5, { to: 0.6 });
      A.pulse(tl, $('#abcap'), mv + 0.8, fl - mv - 0.8, { to: 0.6 });
      A.pulse(tl, $('#flcap'), pole + 1.0, dur - pole - 1.1, { to: 0.6 });
    },
  };
})(window);
