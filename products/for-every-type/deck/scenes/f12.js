/* F12 · (abst2) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, shelf, rule, arr } = D;
  const NS = 'http://www.w3.org/2000/svg';
  const BOT = '⊢ λα : ∗. λx : α. x : Πα : ∗. α → α', BS = 22;
  const bx = i => O.at(500, BOT, i, BS);
  // the shelf tag 'α : ∗' (shelf(60, 230, 160, …), s 16): centre of its α glyph
  const TAG_AX = 81 + 0.5 * 16 * 0.6, TAG_AY = 230 + 34 + 16 * 2.05 * 0.5 + 16 * 0.05;
  const bobTo = (tl, el, st, end, amp) => { const k = Math.floor((end - st) / 2.8); if (k > 0) A.bob(tl, el, st, k * 2.8, amp); };
  const pulseTo = (tl, el, st, end, o) => { const k = Math.floor((end - st) / 1.6); if (k > 0) A.pulse(tl, el, st, k * 1.6, o); };
  // clone elements into the fx layer and fly the copy along an arc, scaling about an anchor point
  const flyClone = (tl, layer, els, ax, ay, bx2, by, at, o = {}) => {
    const g = document.createElementNS(NS, 'g');
    els.filter(Boolean).forEach(e => { const c = e.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('style'); g.appendChild(c); });
    layer.appendChild(g);
    const k = o.k || 1, d = o.d || 0.9, lift = o.lift != null ? o.lift : 50, st = { p: 0 };
    const put = p => {
      const X = ax + (bx2 - ax) * p, Y = ay + (by - ay) * p - Math.sin(Math.PI * p) * lift, K = (1 + (k - 1) * p) * (1 + 0.15 * Math.sin(Math.PI * p));
      g.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${-ay})`);
    };
    put(0); g.style.opacity = 0;
    tl.set(g, { opacity: 1 }, at - 0.001);
    tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: o.ease || 'power2.inOut', onUpdate: () => put(st.p) }, at);
    tl.to(g, { opacity: 0, duration: o.fade || 0.2 }, at + d);
    tl.set(g, { opacity: 0 }, 0);
    return g;
  };

  G.SCENES.F12 = {
    title: '(abst2)',
    defaults: { duration: 27.84, cues: { inst: 14.24, ctx: 24.48 } },
    svg: () =>
      `<g id="r1">${rule(240, 130, '(abst)', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 15 })}</g>` +
      `<g id="r2">${rule(690, 130, '(abst2)', ['Γ, α : ∗ ⊢ M : A'], 'Γ ⊢ λα : ∗. M : Πα : ∗. A', 'f', { s: 18 })}</g>` +
      `<g id="sh">${shelf(60, 230, 160, ['α : ∗'])}</g>` +
      `<g id="top"><g class="tu">${t(245, 272, '⊢', { s: 24, c: 'd', m: 1 })}</g>${term(280, 272, 'λx : α. x : α → α', { s: 20 })}</g>` +
      `<g id="dn" class="arrow">${arr(260, 300, 260, 345, 'f')}</g>` +
      `<g id="bot">${term(500, 385, BOT, { s: BS, a: 'middle' })}</g>` +
      `<g id="cap">${t(500, 430, 'the type declaration moves into the λ; the type gains a Π', { a: 'middle', s: 14, c: 'f' })}</g>` +
      `<g id="new">${t(500, 500, 'new: contexts can hold type declarations, α : ∗', { a: 'middle', s: 17, c: 'f', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.84;
      const range = (p, q) => Array.from({ length: q - p + 1 }, (_, k) => p + k);
      const G1 = $$('#r1 .glyphs'), G2 = $$('#r2 .glyphs');               // [premiss, conclusion]
      const g = (root, ids) => ids.map(i => root.querySelector(`.gl[data-i="${i}"]`)).filter(Boolean);
      const gb = ids => g($('#bot'), ids);
      // a part of the new rule and its twin in the old one light up together
      const glow = (els, tt, c = '#ffffff') => tl.to(els, { scale: 1.25, fill: c, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tt);
      const tagR = $$('#sh > rect')[1], tagT = $('#sh > g');
      // the clone that will fly, made before anything touches its source
      const tFly = at('context', 15, 15.68) - 0.3;
      const fly = flyClone(tl, $('#fx'), [tagR, tagT], TAG_AX, TAG_AY, bx(3), 385, tFly, { d: 1.1, k: BS / 16, lift: 40 });

      // the new rule, named; its twin beside it, dimmer
      const tSo = at('second-order', 0, 1.84);
      tl.from($('#r2 line'), { drawSVG: '50% 50%', duration: 0.5 }, 0.3);
      tl.from($('#r2 > text'), { scale: 0.4, opacity: 0, transformOrigin: '0% 50%', duration: 0.45, ease: 'back.out(2)' }, tSo);
      sfx('pop', tSo, 0.4);
      const tOr = at('ordinary', tSo, 4.56);
      tl.from($('#r1'), { opacity: 0, x: -30, duration: 0.5, ease: 'power2.out' }, tOr - 0.4);
      tl.to($('#r1'), { opacity: 0.6, duration: 0.4 }, tOr + 0.5);
      // if M has type A, assuming α is a type
      const tIf = at('If', tOr, 5.92);
      tl.from(g(G2[0], range(0, 15)), { opacity: 0, duration: 0.01, stagger: 0.03 }, tIf - 0.1);
      sfx('type', tIf, 0.3);
      glow([...g(G2[0], range(11, 15)), ...g(G1[0], range(11, 15))], at('has', tIf, 6.4));
      glow([...g(G2[0], range(3, 7)), ...g(G1[0], range(3, 7))], at('alpha', tIf, 8.16) - 0.1, '#8be6d8');
      // then λα : ∗. M has type Πα : ∗. A
      const tTh = at('then', tIf, 9.68);
      tl.from(g(G2[1], range(0, 12)), { opacity: 0, duration: 0.01, stagger: 0.04 }, tTh);
      glow([...g(G2[1], range(4, 12)), ...g(G1[1], range(4, 12))], at('alpha,', tTh, 10.48));
      const tHt = at('has', tTh, 11.52);
      tl.from(g(G2[1], range(13, 24)), { opacity: 0, duration: 0.01, stagger: 0.04 }, tHt);
      glow([...g(G2[1], range(16, 24)), ...g(G1[1], range(16, 20))], at('pi', tHt, 12.24), '#8be6d8');
      sfx('blip', at('pi', tHt, 12.24), 0.3);

      // step 1: an instance. α : ∗ on the shelf; the tag flies into the λ; the type gains a Π
      const c1 = cue.inst;
      tl.from($$('#sh > rect')[0], { opacity: 0, y: 20, duration: 0.45, ease: 'power2.out' }, c1 - 0.3);
      A.fadeIn(tl, $('#sh > text'), c1, 0.3);
      A.pop(tl, [tagR, tagT], c1 + 0.15, { from: 0.6, d: 0.4 });
      tl.from($('#top .tu'), { opacity: 0, duration: 0.3 }, c1 + 0.3);
      A.typeTerm(tl, $('#top'), c1 + 0.35, { per: 0.03 });
      A.wires(tl, $('#top'), c1 + 0.9, { d: 0.35 });
      A.arrow(tl, $('#dn'), at('moves', c1, 15.04) - 0.1, 0.4);
      // the rest of the judgement waits below, with a gap at the front and a gap where Π will go
      tl.from(gb([0, ...range(10, 21), ...range(30, 34)]), { opacity: 0, y: -8, duration: 0.3, stagger: 0.015 }, tFly - 0.2);
      sfx('whoosh', tFly, 0.4);
      tl.to([tagR, tagT], { opacity: 0.3, duration: 0.3 }, tFly);
      tl.to(fly.querySelector('rect'), { attr: { stroke: '#3fd1c0' }, duration: 0.4 }, tFly + 0.3);
      const tLand = tFly + 1.1;
      tl.from(gb(range(2, 8)), { opacity: 0, duration: 0.15 }, tLand - 0.1);
      sfx('pop', tLand, 0.4);
      A.wires(tl, $('#bot'), tLand + 0.15, { only: 'term', d: 0.35 });
      tl.from([...$$('#bot .twire')].filter(w => +w.dataset.to === 3), { drawSVG: 0, duration: 0.45 }, tLand + 0.2);
      // just as before: the twin's declaration and λ answer
      const tBe = at('before.', tLand, 17.92);
      glow([...g(G1[0], range(3, 7)), ...g(G1[1], range(4, 9))], tBe - 0.2, '#6aa9ff');
      // a type declaration, this time
      const tTd = at('type', 19.5, 20);
      glow(gb(range(2, 8)), tTd, '#8be6d8');
      A.fadeUp(tl, $('#cap'), tTd + 0.2, { y: 6, d: 0.45 });
      // the type gains a Π instead of an arrow
      const tPi = at('pi', tTd, 22.6);
      tl.from(gb(range(22, 28)), { opacity: 0, scale: 1.8, transformOrigin: '50% 60%', duration: 0.4, stagger: 0.04, ease: 'back.out(1.6)' }, tPi - 0.2);
      tl.from([...$$('#bot .twire')].filter(w => +w.dataset.to === 23), { drawSVG: 0, duration: 0.45, stagger: 0.08 }, tPi + 0.25);
      sfx('shimmer', tPi - 0.1, 0.35);
      glow([...g(G1[1], [18]), ...g(G2[1], [16])], at('arrow.', tPi, 23.52) - 0.15, '#ffbf5e');

      // step 2: contexts can now hold type declarations. The tag is back on the shelf, glowing
      const c2 = cue.ctx;
      tl.to([tagR, tagT], { opacity: 1, duration: 0.4 }, c2);
      tl.to(tagR, { attr: { stroke: '#3fd1c0', 'stroke-width': 2.6 }, duration: 0.35 }, c2 + 0.1);
      A.fadeUp(tl, $('#new'), at('hold', c2, 25.84) - 0.3, { y: 8, d: 0.45 });
      tl.to(tagR, { attr: { 'stroke-width': 3.4 }, duration: 0.3, yoyo: true, repeat: 1 }, at('declarations', c2, 26.48));
      sfx('chime', at('declarations', c2, 26.48), 0.3);

      // gentle life
      pulseTo(tl, $('#r2 > text'), 2.6, 9.0, { to: 0.6 });
      bobTo(tl, $('#r2'), 13.6, 24.8, 2);
      pulseTo(tl, $('#dn'), 18.6, 23.4, { to: 0.5 });
      bobTo(tl, $('#bot'), 24.0, 27.8, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
