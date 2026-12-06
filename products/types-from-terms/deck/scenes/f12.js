/* F12 · Kinds that depend on terms */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, term, tower, vcard } = D;
  const fh = 72, Y = k => tower.y(40, k, fh);
  const up = (id, x, k) => D.arrG(id, x, Y(k) - 14, x, Y(k + 1) + 14, 'd');

  G.SCENES.F12 = {
    title: 'Kinds that depend on terms',
    defaults: { duration: 45.28, cues: { tower: 15.76, not: 30.8 } },
    svg: () =>
      `<g id="k1">${O.ty(40, 80, 'nat → ∗', { s: 24 })}</g>` +
      `<g id="eq">${t(185, 80, '=', { a: 'middle', s: 22, c: 'd' })}</g>` +
      `<g id="k2">${O.ty(215, 80, 'Πn : nat. ∗', { s: 24 })}</g>` +
      `<g id="j1">${O.ty(40, 140, '∗ : □', { s: 22 })}</g>` +
      `<g id="j2">${O.ty(200, 140, 'nat → ∗ : □', { s: 22 })}</g>` +
      `<g id="bx">${term(40, 180, '□', { s: 15, wires: false })}</g>` +
      `<g id="bxc">${t(58, 180, '("box"): the type of all kinds', { s: 14, c: 'q' })}</g>` +
      `<g id="tw">${tower(540, 40, { w: 420, fh, names: { 2: 'types and propositions' }, f: { 1: 1, 2: 2, 3: 3, 4: 4 } })}</g>` +
      // chain 1: a vector, its type, its kind, □
      `<g id="c1v">${vcard(780, Y(1), '⟨0, 0, 0⟩', { s: 15 })}</g>${up('c1a', 780, 1)}` +
      `<g id="c1t">${O.ty(780, Y(2) + 6, 'V 3', { s: 18, a: 'middle', mark: { 2: 'c' } })}</g>${up('c1b', 780, 2)}` +
      `<g id="c1k">${O.ty(780, Y(3) + 8, '∗', { s: 20, a: 'middle' })}</g>${up('c1c', 780, 3)}` +
      `<g id="c1s">${O.ty(780, Y(4) + 6, '□', { s: 18, a: 'middle' })}</g>` +
      // chain 2: the family V, its kind, □
      `<g id="c2t">${O.ty(910, Y(2) + 6, 'V', { s: 18, a: 'middle' })}</g>${up('c2a', 910, 2)}` +
      `<g id="c2k">${O.ty(910, Y(3) + 6, 'nat → ∗', { s: 18, a: 'middle' })}</g>${up('c2b', 910, 3)}` +
      `<g id="c2s">${O.ty(910, Y(4) + 6, '□', { s: 18, a: 'middle' })}</g>` +
      // not in λP
      `<g id="nb">${box(40, 360, 400, 150, 'r', { fo: 0.05, dash: 1 })}</g>` +
      `<g id="nbt">${t(60, 390, 'not in λP:', { s: 15, c: 'r', w: 700 })}</g>` +
      `<g id="ss">${O.ty(170, 440, '∗ → ∗', { s: 28, a: 'middle', wires: false })}</g>` +
      `<g id="nx">${O.no(240, 446, 26)}</g>` +
      `<g id="nc1">${t(60, 478, 'the input of a Π is always a type of values', { s: 14, c: 'd' })}</g>` +
      `<g id="nc2">${t(60, 498, 'families take numbers, not types', { s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 45.28;
      const gl = (id, i) => $(`#${id} .gl[data-i="${i}"]`);
      const flash = (el, tt, k = 1.4) => tl.to(el, { scale: k, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tt);
      const fl = k => $(`#tw .sf[data-f="${k}"]`);

      // nat → ∗ is Πn : nat. ∗
      A.typeTerm(tl, $('#k1'), 0.3, { per: 0.12 });
      sfx('type', 0.3, 0.25);
      flash(gl('k1', 6), at('star,', 1, 2.16), 1.5);
      const py = at('pi', 2, 3.16);
      A.pop(tl, $('#eq'), py, { d: 0.35 });
      const pn = at('pi', py + 0.5, 4.56);
      A.typeTerm(tl, $('#k2'), pn, { per: 0.08 });
      sfx('type', pn, 0.25);
      flash(gl('k2', 10), at('star.', pn, 6.16), 1.5);

      // □, "box", the type of all kinds
      const bw = at('box,', 7, 9.04);
      tl.from($('#bx'), { scale: 3, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, bw - 0.15);
      sfx('pop', bw - 0.1, 0.4);
      A.fadeIn(tl, $('#bxc'), at('the', bw, 9.84) - 0.1, 0.45);
      const st = at('Star', bw, 11.68), so = at('so', st, 13.76);
      tl.from($('#j1'), { x: -20, opacity: 0, duration: 0.4, ease: 'power2.out' }, st - 0.1);
      flash(gl('j1', 4), at('box,', st, 12.88), 1.5);
      tl.from($('#j2'), { x: -20, opacity: 0, duration: 0.4, ease: 'power2.out' }, so - 0.1);
      flash(gl('j2', 10), at('star.', so, 14.56), 1.5);
      sfx('pop', so, 0.3);

      // the Level Tower stacks floor by floor; each floor's name flickers as it is said
      const tw = cue.tower;
      [1, 2, 3, 4].forEach((k, i) => tl.from(fl(k), { y: -40, opacity: 0, duration: 0.45, ease: 'bounce.out' }, tw + i * 0.22));
      sfx('stamp', tw + 0.1, 0.3); sfx('stamp', tw + 0.76, 0.3);
      const names = [at('terms,', tw, 17.72), at('types,', tw, 18.48), at('kinds,', tw, 19.0), at('box.', tw, 19.92)];
      names.forEach((tt, i) => tl.to($$(`#tw .sf[data-f="${i + 1}"] > text, #tw .sf[data-f="${i + 1}"] > g`), { x: 6, duration: 0.18, yoyo: true, repeat: 1 }, tt - 0.05));
      names.forEach((tt, i) => tl.to(fl(i + 1).querySelector('rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.2, yoyo: true, repeat: 1 }, tt - 0.05));

      // chain 1: a vector on the ground floor climbs to V 3, to ∗, to □
      const vc = at('vector', tw, 21.2);
      A.pop(tl, $('#c1v'), vc - 0.1, { from: 0.4 });
      sfx('pop', vc - 0.05, 0.35);
      const v3 = at('V', vc, 23.92), fu = at('floor', v3, 24.88);
      A.arrow(tl, $('#c1a'), v3 - 0.35, 0.35);
      A.pop(tl, $('#c1t'), v3, { from: 0.4, d: 0.4 });
      sfx('pop', v3, 0.3);
      A.arrow(tl, $('#c1b'), fu - 0.2, 0.3);
      A.pop(tl, $('#c1k'), fu + 0.1, { from: 0.4, d: 0.35 });
      A.arrow(tl, $('#c1c'), fu + 0.4, 0.3);
      A.pop(tl, $('#c1s'), fu + 0.7, { from: 0.4, d: 0.35 });
      sfx('tick', fu + 0.1, 0.3); sfx('tick', fu + 0.7, 0.3);

      // chain 2: the family V on floor two climbs to nat → ∗ on floor three, then □
      const fv = at('V', fu, 26.56), kd = at('kind', fv, 28.84), f3 = at('three.', kd, 29.68);
      A.pop(tl, $('#c2t'), fv - 0.1, { from: 0.4, d: 0.4 });
      sfx('pop', fv - 0.05, 0.35);
      tl.to(fl(2).querySelector('rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.2, yoyo: true, repeat: 1 }, at('two,', fv, 27.84));
      A.arrow(tl, $('#c2a'), kd - 0.3, 0.3);
      A.pop(tl, $('#c2k'), kd, { from: 0.4, d: 0.4 });
      sfx('pop', kd, 0.3);
      tl.to(fl(3).querySelector('rect'), { attr: { 'fill-opacity': 0.22 }, duration: 0.2, yoyo: true, repeat: 1 }, f3 - 0.3);
      A.arrow(tl, $('#c2b'), f3 - 0.1, 0.3);
      A.pop(tl, $('#c2s'), f3 + 0.2, { from: 0.4, d: 0.35 });
      sfx('tick', f3 + 0.2, 0.3);

      // not in λP: ∗ → ∗, with a shaking ✗
      const nt = cue.not;
      tl.from($('#nb'), { scaleY: 0.2, opacity: 0, svgOrigin: '240 435', duration: 0.45, ease: 'power2.out' }, nt);
      sfx('flip', nt, 0.3);
      A.fadeUp(tl, $('#nbt'), at('lambda', nt, 31.28) - 0.1, { y: 6, d: 0.4 });
      const ss = at('star', nt, 33.12);
      A.typeTerm(tl, $('#ss'), ss - 0.05, { per: 0.12 });
      const sx = at('star.', ss + 0.3, 33.76) + 0.25;
      A.pop(tl, $('#nx'), sx);
      A.shake(tl, $('#ss'), sx + 0.1, 5);
      sfx('blip', sx + 0.1, 0.45);
      A.fadeUp(tl, $('#nc1'), at("pi's", sx, 35.0) - 0.25, { y: 6, d: 0.4 });
      const nv = at('never', sx, 37.68);
      tl.to(gl('ss', 0), { attr: { fill: D.col('r') }, scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, nv + 0.25);
      const fm = at('Families', nv, 39.44);
      A.fadeUp(tl, $('#nc2'), fm - 0.1, { y: 6, d: 0.4 });
      const yes = at('yes.', fm, 41.36);
      tl.to($$('#c2t .gl, #c2k .gl'), { y: -5, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.04 }, yes - 0.15);
      sfx('chime', yes - 0.1, 0.3);
      const mc = at('Machines', yes, 42.08), no = at('no.', mc, 44.72);
      tl.to($('#nb rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.3, yoyo: true, repeat: 1 }, mc);
      A.shake(tl, $('#nx'), no - 0.05, 6);
      sfx('blip', no - 0.05, 0.4);

      // idle
      A.bob(tl, $$('#k1, #eq, #k2'), 7, 8.2, 2);
      A.pulse(tl, $('#bx'), so + 0.6, tw - so - 0.4, { to: 0.5 });
      A.bob(tl, $$('#c1v, #c1t, #c1k, #c1s'), f3 + 0.6, nt - f3 - 0.4, 2);
      A.bob(tl, $$('#c2t, #c2k, #c2s'), f3 + 1.2, 9.0, 2);
      A.pulse(tl, $('#nx'), sx + 0.6, no - sx - 1.0, { to: 0.45 });
      A.pulse(tl, $$('#tw .sf > rect'), 32, 9.2, { to: 0.6 });
    },
  };
})(window);
