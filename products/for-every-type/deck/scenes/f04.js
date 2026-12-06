/* F04 · Three rules, and flags */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, rule, flags } = D;
  const NS = 'http://www.w3.org/2000/svg';
  // clone elements into the fx layer and fly the copy along an arc from anchor (ax, ay) to (bx, by)
  const flyClone = (tl, layer, els, ax, ay, bx, by, at, o = {}) => {
    const g = document.createElementNS(NS, 'g');
    els.filter(Boolean).forEach(e => { const c = e.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('style'); g.appendChild(c); });
    layer.appendChild(g);
    const d = o.d || 0.9, lift = o.lift != null ? o.lift : 40, st = { p: 0 };
    const put = p => {
      const X = ax + (bx - ax) * p - Math.sin(Math.PI * p) * (o.side || 0), Y = ay + (by - ay) * p - Math.sin(Math.PI * p) * lift, K = 1 + 0.2 * Math.sin(Math.PI * p);
      g.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${-ay})`);
    };
    put(0); g.style.opacity = 0;
    tl.set(g, { opacity: 1 }, at - 0.001);
    tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: o.ease || 'power2.inOut', onUpdate: () => put(st.p) }, at);
    tl.to(g, { opacity: 0, duration: 0.15 }, at + d);
    return g;
  };

  const P3 = 'Γ, x : σ ⊢ M : τ', C3 = 'Γ ⊢ λx : σ. M : σ → τ';
  const p3x = 230 - term.w(P3, 16) / 2, c3x = 230 - term.w(C3, 16) / 2;   // left edges of the (abst) premiss and conclusion
  const FL = [{ flag: 'y : α → β', n: '(a)', f: 10 }, { flag: 'z : α', n: '(b)', f: 11 }, { line: 'yz : β', n: '(1)', f: 12 }, { close: 1 },
    { line: 'λz : α. yz : α → β', n: '(2)', f: 13 }, { close: 1 }, { line: 'λy : α → β. λz : α. yz : (α → β) → α → β', n: '(3)', f: 14 }];

  G.SCENES.F04 = {
    title: 'Three rules, and flags',
    defaults: { duration: 33.92, cues: { appl: 6.8, abst: 13.36, flags: 26.08 } },
    svg: () =>
      `<g id="r1">${rule(230, 105, '(var)', [], 'Γ ⊢ x : σ', 'd', { s: 16, side: 'if x : σ is in Γ' })}</g>` +
      `<g id="r2">${rule(230, 225, '(appl)', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', 'a', { s: 16 })}</g>` +
      `<g id="r3">${rule(230, 345, '(abst)', [P3], C3, 'b', { s: 16 })}</g>` +
      `<g id="r3c">${t(230, 390, 'the declaration moves into the λ', { a: 'middle', s: 13, c: 'b' })}</g>` +
      `<g id="flg">${flags(560, 110, FL, { s: 14, lh: 38 })}</g>` +
      `<g id="fcap">${t(560, 400, 'flags: each pole runs beside the lines that may use it', { s: 13, c: 's' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 33.92;
      const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
      const gls = (g, ids) => ids.map(i => g.querySelector(`.gl[data-i="${i}"]`)).filter(Boolean);
      const bump = (els, time, o = {}) => tl.to(els, Object.assign({ scale: 1.45, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, o), time);
      const parts = id => ({ glyphs: $$(`${id} .glyphs`), name: $$(`${id} > text`)[0], side: $$(`${id} > text`)[1], bar: $(`${id} > line`) });

      // clone for the (abst) flight first, before any tween touches its source
      const r3 = parts('#r3');
      const tFly = at('assumption', 23, 23.44);
      const fly = flyClone(tl, $('#fx'), gls(r3.glyphs[0], range(3, 7)), D.term.at(p3x, P3, 3, 16), 306.6, D.term.at(c3x, C3, 5, 16), 345, tFly, { d: 0.9, lift: 45, side: 70 });

      // (var): a variable has the type its declaration says
      const r1 = parts('#r1');
      const tv = at('variable', 1, 1.68);
      A.pop(tl, r1.name, tv - 0.1);
      sfx('pop', tv, 0.35);
      tl.from(gls(r1.glyphs[0], range(0, 4)), { opacity: 0, duration: 0.01, stagger: 0.07 }, at('a', 3, 3.28));
      tl.from(gls(r1.glyphs[0], range(5, 8)), { opacity: 0, duration: 0.01, stagger: 0.07 }, at('type', 4, 4.4) - 0.1);
      A.fadeUp(tl, r1.side, at('declaration', 4, 4.96) - 0.1, { y: 6, d: 0.4 });
      tl.to([...gls(r1.glyphs[0], [8])], { scale: 1.6, fill: '#b39dff', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('says', 5, 5.68));
      sfx('blip', at('says', 5, 5.68), 0.3);

      // (appl): a function from σ to τ, applied to a σ, gives a τ
      const ap = cue.appl, r2 = parts('#r2');
      A.pop(tl, r2.name, ap);
      sfx('pop', ap, 0.35);
      A.typeTerm(tl, r2.glyphs[0], at('function', ap, 8.84) - 0.2, { per: 0.05 });
      A.typeTerm(tl, r2.glyphs[1], at('applied', ap, 10.56) - 0.1, { per: 0.05 });
      bump([...gls(r2.glyphs[0], [8]), ...gls(r2.glyphs[1], [8])], at('sigma', 11, 11.28) + 0.1, { fill: '#ffbf5e' });
      sfx('blip', at('sigma', 11, 11.28) + 0.1, 0.35);
      tl.from(r2.bar, { drawSVG: '50% 50%', opacity: 0, duration: 0.4 }, at('gives', 11.5, 11.96) - 0.2);
      A.typeTerm(tl, r2.glyphs[2], at('gives', 11.5, 11.96), { per: 0.04 });
      bump([...gls(r2.glyphs[0], [12]), ...gls(r2.glyphs[2], [9])], at('tau', 12, 12.48) + 0.1, { fill: '#ffbf5e' });

      // (abst): the premiss, then the λ; the declaration x : σ flies out of the context into the λ
      const ab = cue.abst;
      A.pop(tl, r3.name, ab);
      sfx('pop', ab, 0.35);
      A.typeTerm(tl, r3.glyphs[0], at('if', ab, 15.16) - 0.1, { per: 0.05 });
      tl.to(gls(r3.glyphs[0], range(3, 7)), { fill: '#9aa3b5', scale: 1.3, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.04 }, at('assuming', ab, 17.04));
      tl.from(r3.bar, { drawSVG: '50% 50%', opacity: 0, duration: 0.4 }, at('then', 18.5, 19.04) - 0.1);
      const cg = r3.glyphs[1];
      tl.from(gls(cg, range(0, 4)), { opacity: 0, duration: 0.01, stagger: 0.07 }, at('lambda', 18.5, 19.28) - 0.1);
      tl.from(gls(cg, range(10, 12)), { opacity: 0, duration: 0.01, stagger: 0.07 }, at('M', 20, 20.4) - 0.1);
      tl.from(gls(cg, range(13, 20)), { opacity: 0, duration: 0.01, stagger: 0.06 }, at('function', 21, 21.48) - 0.1);
      // the flight: the premiss's declaration goes pale while it is away, then comes back
      sfx('whoosh', tFly, 0.4);
      tl.to(gls(r3.glyphs[0], range(1, 7)), { opacity: 0.25, duration: 0.25 }, tFly);
      tl.from(gls(cg, range(5, 9)), { opacity: 0, duration: 0.15 }, tFly + 0.85);
      bump(gls(cg, range(5, 9)), tFly + 0.95, { scale: 1.3, fill: '#6aa9ff' });
      sfx('pop', tFly + 0.9, 0.4);
      A.fadeUp(tl, $('#r3c'), tFly + 1.1, { y: 8 });
      tl.to(gls(r3.glyphs[0], range(1, 7)), { opacity: 1, duration: 0.5 }, at('Derivations', 25, 26.08) - 0.6);

      // flags: each declaration is a flag, and its pole runs down beside the lines that may use it
      const fl = cue.flags, sf = k => $$(`#flg .sf[data-f="${k}"]`);
      const [flagA, poleA] = sf(10), [flagB, poleB] = sf(11);
      tl.from(flagA, { y: 22, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, fl);
      tl.from(flagB, { y: 22, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, fl + 0.35);
      sfx('flip', fl, 0.4);
      sfx('flip', fl + 0.35, 0.35);
      [12, 13, 14].forEach((k, i) => tl.from(sf(k)[0], { x: -14, opacity: 0, duration: 0.4, ease: 'power2.out' }, at('written', fl, 27.12) - 0.2 + i * 0.5));
      // each declaration is a flag
      tl.to([flagA, flagB].map(f => f.querySelector('rect')), { attr: { 'stroke-width': 3.4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.15 }, at('flag', 29, 29.96) - 0.1);
      sfx('tick', at('flag', 29, 29.96), 0.3);
      // the poles run down
      const tp = at('pole', 30, 30.8);
      tl.from(poleA.querySelector('line'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, tp);
      tl.from(poleB.querySelector('line'), { drawSVG: 0, duration: 0.45, ease: 'power1.inOut' }, tp + 0.2);
      sfx('whoosh', tp, 0.3);
      // beside every line that may use it
      const tb = at('beside', 31, 31.88);
      A.fadeUp(tl, $('#fcap'), tb - 0.3, { y: 8 });
      tl.to(sf(12)[0].querySelectorAll('.gl'), { fill: '#9aa3b5', duration: 0.3, yoyo: true, repeat: 1 }, at('line', 32, 32.56) - 0.2);
      tl.to(sf(13)[0].querySelectorAll('.gl'), { fill: '#9aa3b5', duration: 0.3, yoyo: true, repeat: 1 }, at('line', 32, 32.56) + 0.15);

      // gentle life
      A.pulse(tl, [r1.name, r2.name, r3.name], 26.2, 3.2, { to: 0.6 });
      A.bob(tl, $$('#r1, #r2, #r3, #r3c'), 28.3, 5.6, 1.5);
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
