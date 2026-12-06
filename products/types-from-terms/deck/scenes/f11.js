/* F11 · The Π-type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term } = D;
  const TOP = 'zeros : Πn : nat. V n';
  const PROD = 'Πx : A. B   ≈   B[x := a₁] × B[x := a₂]';
  const P = [...PROD], i1 = P.indexOf('B', 9), i2 = P.lastIndexOf('B'), ix = P.indexOf('×');

  G.SCENES.F11 = {
    title: 'The Π-type',
    defaults: { duration: 34, cues: { same: 12.72, short: 18.88, product: 25.92 } },
    svg: () =>
      `<g id="top">${term(500, 100, TOP, { s: 34, a: 'middle' })}</g>` +
      `<g id="read">${t(500, 165, '"for every n in nat, a V n"', { a: 'middle', s: 17, c: 'c' })}</g>` +
      `<g id="s1l">${O.ty(330, 250, 'Πn : nat. nat', { s: 24, a: 'middle' })}</g>` +
      `<g id="s1e">${t(500, 250, '=', { a: 'middle', s: 24, c: 'd' })}</g>` +
      `<g id="s1r">${O.ty(640, 250, 'nat → nat', { s: 24, a: 'middle' })}</g>` +
      `<g id="s1c">${t(500, 285, 'when the output ignores n, Π is the ordinary arrow', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="s2l">${O.ty(330, 345, 'A → B', { s: 22, a: 'middle' })}</g>` +
      `<g id="s2m">${t(470, 345, 'is short for', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="s2r">${O.ty(640, 345, 'Πx : A. B', { s: 22, a: 'middle' })}</g>` +
      `<g id="s2n">${t(780, 345, '(x not in B)', { s: 14, c: 'd' })}</g>` +
      `<g id="nb">${box(150, 400, 700, 120, 'c', { fo: 0.05, dash: 1 })}</g>` +
      `<g id="nbt">${t(170, 428, 'why "dependent product"?', { s: 14, c: 'c', w: 700 })}</g>` +
      `<g id="nbm">${t(830, 428, 'Martin-Löf', { a: 'end', s: 13, c: 'd' })}</g>` +
      `<g id="nbl">${t(170, 458, 'if A had just two values a₁ and a₂:', { s: 14, c: 'd' })}</g>` +
      `<g id="nbf">${O.ty(500, 495, PROD, { s: 20, a: 'middle', wires: false })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 34;
      const R = (sel, a, b) => $$(`${sel} .gl`).filter(e => +e.dataset.i >= a && +e.dataset.i <= b);
      const show = (els, tt, per = 0.04) => tl.from(els, { opacity: 0, duration: 0.01, stagger: per }, tt);
      const Pi = $('#top .gl[data-i="8"]');

      // the Π arrives first, then the rest of the type writes itself around it; the coral wire draws from n into V n
      const pi = at('pi', 1, 1.36);
      tl.from(Pi, { scale: 2.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)' }, pi - 0.15);
      sfx('pop', pi - 0.1, 0.4);
      const z = at('Zeros', pi, 2.72), pn = at('n', z, 4.48), vn = at('V', pn, 5.44), nn = at('n.', vn, 5.84);
      show(R('#top', 0, 6), z);
      sfx('type', z, 0.25);
      show(R('#top', 9, 16), pn, 0.05);
      show(R('#top', 18, 20), vn, 0.08);
      A.wires(tl, $('#top'), nn, { only: 'dep', d: 0.6 });
      sfx('whoosh', nn, 0.25);
      const fe = at('for', nn, 7.52);
      tl.from($('#read'), { opacity: 0, duration: 0.2 }, fe - 0.1);
      A.type(tl, $('#read text'), fe - 0.1, { d: 1.9 });
      // "The output type mentions the input": the two n's flash, the wire thickens
      const me = at('mentions', fe, 11.44);
      tl.to([$('#top .gl[data-i="9"]'), $('#top .gl[data-i="20"]')], { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.25 }, me - 0.3);
      tl.to($('#top .dwire'), { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 1 }, me - 0.1);

      // Π that ignores its input is the arrow
      const sm = cue.same;
      A.fadeUp(tl, $('#s1l'), sm, { y: 10, d: 0.45 });
      sfx('whoosh', sm, 0.25);
      const dn = at("doesn't,", sm, 13.12);
      tl.to(R('#s1l', 10, 12), { opacity: 0.35, duration: 0.25, yoyo: true, repeat: 1 }, dn);
      A.fadeUp(tl, $('#s1c'), at('just', sm, 14.4) - 0.1, { y: 6, d: 0.4 });
      tl.to(R('#s1l', 0, 12), { y: -4, duration: 0.15, yoyo: true, repeat: 1, stagger: 0.04 }, at('pi', 15, 15.68));
      const eq = at('is', 17, 17.44);
      A.pop(tl, $('#s1e'), eq - 0.05, { d: 0.35 });
      tl.from($('#s1r'), { x: 30, opacity: 0, duration: 0.4, ease: 'power2.out' }, eq + 0.2);
      sfx('pop', eq, 0.3);

      // A → B is short for Πx : A. B, when x is not in B
      const sh = cue.short;
      A.fadeUp(tl, $('#s2l'), sh, { y: 10, d: 0.45 });
      const sp = at('special', sh, 20.32);
      A.fadeIn(tl, $('#s2m'), sp - 0.2, 0.35);
      tl.from($('#s2r'), { x: 30, opacity: 0, duration: 0.4, ease: 'power2.out' }, sp + 0.1);
      sfx('whoosh', sp + 0.1, 0.25);
      A.fadeUp(tl, $('#s2n'), at("doesn't", sp, 21.92) - 0.1, { y: 6, d: 0.4 });
      // "Pi is the arrow, grown up": every Π on screen swells
      const gu = at('Pi', 23, 23.72), gr = at('grown', gu, 25.04);
      tl.to([$('#s1l .gl[data-i="0"]'), $('#s2r .gl[data-i="0"]')], { scale: 1.5, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, gu);
      tl.to(Pi, { scale: 1.4, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 1, ease: 'power2.out' }, gr - 0.1);
      sfx('shimmer', gr - 0.1, 0.35);

      // the side note: why "dependent product"
      const pr = cue.product;
      tl.from($('#nb'), { scaleY: 0.2, opacity: 0, svgOrigin: '500 460', duration: 0.45, ease: 'power2.out' }, pr);
      sfx('flip', pr, 0.3);
      const dp = at('dependent', pr, 27.12);
      A.fadeUp(tl, $('#nbt'), dp - 0.2, { y: 6, d: 0.4 });
      A.fadeIn(tl, $('#nbm'), at('product', dp, 27.68), 0.4);
      A.fadeUp(tl, $('#nbl'), at('if', dp, 28.4) - 0.1, { y: 6, d: 0.4 });
      const pt = at('pi', 30, 30.96), pa = at('pair,', pt, 32.12), each = at('one', pa, 32.72);
      show(R('#nbf', 0, i1 - 1), pt - 0.1, 0.03);
      show(R('#nbf', i1, P.length - 1), pa - 0.2, 0.025);
      sfx('type', pt - 0.1, 0.25);
      tl.to(R('#nbf', i1, ix - 2), { y: -5, duration: 0.2, yoyo: true, repeat: 1 }, each);
      tl.to(R('#nbf', i2, P.length - 1), { y: -5, duration: 0.2, yoyo: true, repeat: 1 }, at('each.', each, 33.52) - 0.1);
      sfx('tick', each, 0.3); sfx('tick', at('each.', each, 33.52) - 0.1, 0.3);

      // idle
      A.pulse(tl, $('#top .dwire'), me + 0.7, sm - me - 0.7 + 1.0, { to: 0.45 });
      A.bob(tl, $('#top'), sm + 0.5, pr - sm - 0.5, 2.5);
      A.pulse(tl, $('#nb rect'), pr + 0.6, dur - pr - 0.8, { to: 0.5 });
    },
  };
})(window);
