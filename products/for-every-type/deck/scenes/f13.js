/* F13 · (appl2) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, rule, badge, star, tcard, arr, pill } = D;
  const NS = 'http://www.w3.org/2000/svg';
  const P1 = 'Γ ⊢ M : Πα : ∗. A', P2 = 'Γ ⊢ B : ∗', CC = 'Γ ⊢ M B : A[α := B]', RS = 19, RW = RS * 0.6;
  const p2x = 500 - (term.w(P1, RS) + 44 + term.w(P2, RS)) / 2 + term.w(P1, RS) + 44;   // left edge of the second premiss
  const p2B = p2x + 4.5 * RW, ccB = O.at(500, CC, 17, RS);                                // the B's centres
  const SIDE = 'side condition: B has to be a type, B : ∗';
  const bobTo = (tl, el, st, end, amp) => { const k = Math.floor((end - st) / 2.8); if (k > 0) A.bob(tl, el, st, k * 2.8, amp); };
  const pulseTo = (tl, el, st, end, o) => { const k = Math.floor((end - st) / 1.6); if (k > 0) A.pulse(tl, el, st, k * 1.6, o); };
  // clone elements into the fx layer and fly the copy along an arc, scaling about an anchor point
  const flyClone = (tl, layer, els, ax, ay, bx, by, at, o = {}) => {
    const g = document.createElementNS(NS, 'g');
    els.filter(Boolean).forEach(e => { const c = e.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('style'); g.appendChild(c); });
    layer.appendChild(g);
    const k = o.k || 1, d = o.d || 0.9, lift = o.lift != null ? o.lift : 50, st = { p: 0 };
    const put = p => {
      const X = ax + (bx - ax) * p, Y = ay + (by - ay) * p - Math.sin(Math.PI * p) * lift, K = 1 + (k - 1) * p;
      g.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${-ay})`);
    };
    put(0); g.style.opacity = 0;
    tl.set(g, { opacity: 1 }, at - 0.001);
    tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: o.ease || 'power2.inOut', onUpdate: () => put(st.p) }, at);
    tl.to(g, { opacity: 0, duration: o.fade || 0.2 }, at + d);
    tl.set(g, { opacity: 0 }, 0);
    return g;
  };

  G.SCENES.F13 = {
    title: '(appl2)',
    defaults: { duration: 23.12, cues: { inst: 12.8, side: 18 } },
    svg: () =>
      `<g id="r">${rule(500, 130, '(appl2)', [P1, P2], CC, 'f', { s: RS })}</g>` +
      `<g id="I">${term(120, 290, 'I', { s: 32, a: 'middle' })}</g><g id="Il">${t(120, 325, 'the identity', { a: 'middle', s: 12, c: 'd' })}</g>` +
      `<g id="bd">${badge(290, 280, O.ID_T, { s: 20 })}</g>` +
      `<g id="st"><circle cx="205" cy="254" r="13" fill="#16181d"/>${star(205, 254, 11, { dash: 1, fo: 0.05 })}</g>` +
      `<g id="plus">${t(445, 290, '+', { a: 'middle', s: 28, c: 'd' })}</g>` +
      `<g id="nat">${tcard(530, 280, 'nat', { s: 20 })}</g><g id="natl">${t(530, 325, 'nat : ∗', { a: 'middle', s: 13, c: 'f', m: 1 })}</g>` +
      `<g id="ar" class="arrow">${arr(600, 280, 660, 280, 'f')}</g>` +
      `<g id="In">${term(700, 290, 'I nat', { s: 24 })}</g>` +
      `<g id="out">${badge(880, 280, 'nat → nat', { s: 20 })}</g>` +
      `<g id="cap">${t(500, 410, 'A[α := B]: the type A, with B put in for α', { a: 'middle', s: 16, c: 't' })}</g>` +
      `<g id="side">${pill(500 - pill.width(SIDE, 15) / 2, 445, SIDE, 'f', { s: 15 })}</g>` +
      // a term that is not a type: it will not fit the slot
      `<g id="bad"><rect x="190" y="205" width="30" height="34" rx="5" fill="#2a1a1d" stroke="#ff6b6b" stroke-width="1.8"/>` +
        `${term(205, 229, 'x', { s: 20, a: 'middle', wires: false, ink: 'r' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 23.12;
      const range = (p, q) => Array.from({ length: q - p + 1 }, (_, k) => p + k);
      const RG = $$('#r .glyphs');                                    // [premiss 1, premiss 2, conclusion]
      const g = (root, ids) => ids.map(i => root.querySelector(`.gl[data-i="${i}"]`)).filter(Boolean);
      const glow = (els, tt, c = '#ffffff', k = 1.3) => tl.to(els, { scale: k, fill: c, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tt);
      // clones first, before any tween touches their sources
      const tDrop = at('nat,', 14, 15.04) + 0.25;
      const natFly = flyClone(tl, $('#fx'), [...$('#nat').children], 530, 280, 205, 254, tDrop, { d: 0.6, k: 0.45, lift: 60 });
      const tOut = at('has', tDrop, 15.68) + 0.45;
      const bdFly = flyClone(tl, $('#fx'), [...$('#bd').children], 290, 280, 880, 280, tOut, { d: 0.85, lift: 70 });

      // the rule: name, premisses as spoken, bar, conclusion
      const tSo = at('second-order', 0, 0.4);
      tl.from($('#r > text'), { scale: 0.4, opacity: 0, transformOrigin: '0% 50%', duration: 0.45, ease: 'back.out(2)' }, tSo);
      sfx('pop', tSo, 0.4);
      const tIf = at('If', tSo, 2.72);
      tl.from(g(RG[0], range(0, 6)), { opacity: 0, duration: 0.01, stagger: 0.05 }, tIf);
      tl.from(g(RG[0], range(8, 16)), { opacity: 0, duration: 0.01, stagger: 0.05 }, at('pi', tIf, 4) - 0.05);
      sfx('type', tIf, 0.3);
      const tB = at('B', tIf, 6.08);
      tl.from(g(RG[1], range(0, 8)), { opacity: 0, duration: 0.01, stagger: 0.05 }, tB - 0.3);
      glow(g(RG[1], [8]), at('type,', tB, 6.72), '#8be6d8', 1.5);
      const tTh = at('then', tB, 7.64);
      tl.from($('#r line'), { drawSVG: '50% 50%', duration: 0.4 }, tTh - 0.1);
      tl.from(g(RG[2], range(0, 6)), { opacity: 0, duration: 0.01, stagger: 0.06 }, at('M', tTh, 7.92) - 0.1);
      tl.from(g(RG[2], range(8, 10)), { opacity: 0, duration: 0.01, stagger: 0.06 }, at('has', tTh, 9.28));
      // with B in place of α: B flies down from its premiss into the brackets
      const tWi = at('with', tTh, 10.64);
      tl.from(g(RG[2], range(11, 16).concat([18])), { opacity: 0, duration: 0.01, stagger: 0.05 }, tWi - 0.1);
      A.fly(tl, $('#fx'), 'B', p2B, 130 - RS * 2.4, ccB, 130, tWi + 0.05, { s: RS, c: '#ebe7e0', lift: 26, d: 0.6 });
      tl.from(g(RG[2], [17]), { opacity: 0, duration: 0.1 }, tWi + 0.62);
      sfx('whoosh', tWi + 0.05, 0.3);
      glow(g(RG[2], [12]), at('alpha.', tWi, 11.76) - 0.1, '#8be6d8', 1.5);

      // step 1: the instance. I wears a Π badge with a star slot; nat drops in; out comes nat → nat
      const c1 = cue.inst;
      A.pop(tl, $('#I'), c1 + 0.05);
      A.fadeIn(tl, $('#Il'), c1 + 0.3, 0.4);
      const tId = at('identity,', c1, 13.6);
      tl.from($$('#bd > *'), { opacity: 0, x: -24, duration: 0.45, ease: 'power2.out' }, tId - 0.3);
      tl.from($('#st'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2.4)' }, tId + 0.1);
      A.spin(tl, $('#st polygon'), tId + 0.4, 205, 254, { deg: 72, d: 0.8 });
      sfx('pop', tId + 0.1, 0.35);
      const tAp = at('applied', tId, 14.48);
      A.fadeIn(tl, $('#plus'), tAp, 0.3);
      tl.from($('#nat'), { y: -50, opacity: 0, duration: 0.4, ease: 'back.out(1.6)' }, tDrop - 0.55);
      A.fadeUp(tl, $('#natl'), tDrop - 0.3, { y: 6, d: 0.35 });
      // the card drops into the slot; the star fills
      sfx('flip', tDrop, 0.4);
      tl.to($('#nat'), { opacity: 0.35, duration: 0.25 }, tDrop);
      tl.to($('#st polygon'), { attr: { 'fill-opacity': 0.7 }, scale: 1.4, svgOrigin: '205 254', duration: 0.2, yoyo: true, repeat: 1 }, tDrop + 0.55);
      // the badge, with nat put in for α, travels along the arrow; its Π folds away on the way
      A.arrow(tl, $('#ar'), tOut - 0.3, 0.35);
      A.typeTerm(tl, $('#In'), tOut - 0.15, { per: 0.07 });
      const fg = [...bdFly.querySelectorAll('.gl')];
      tl.to(fg.filter(e => +e.dataset.i <= 6), { opacity: 0, scaleX: 0.2, transformOrigin: '0% 50%', duration: 0.35, stagger: 0.03 }, tOut + 0.15);
      tl.to(fg.filter(e => +e.dataset.i === 8 || +e.dataset.i === 12), { fill: '#ffffff', duration: 0.3 }, tOut + 0.3);
      sfx('whoosh', tOut, 0.35);
      const tLand = tOut + 0.85;
      tl.from($$('#out > *'), { opacity: 0, scaleX: 0.3, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, tLand - 0.05);
      tl.to($('#nat'), { opacity: 1, duration: 0.3 }, tLand);
      sfx('pop', tLand, 0.4);
      glow(g($('#out'), [0, 1, 2, 6, 7, 8]), at('nat.', tLand - 0.3, 17.04), '#ffffff', 1.25);

      // step 2: the substitution in words, and the side condition
      const c2 = cue.side;
      A.fadeUp(tl, $('#cap'), c2 - 0.1, { y: 8, d: 0.45 });
      glow(g(RG[2], range(10, 18)), c2 + 0.1, '#8be6d8', 1.2);
      A.pop(tl, $('#side'), at('condition', c2, 18.48) - 0.1, { from: 0.6, d: 0.45 });
      sfx('ding', at('condition', c2, 18.48), 0.3);
      const tBt = at('B', c2, 20.08);
      glow(g(RG[1], range(4, 8)), tBt - 0.05, '#8be6d8', 1.35);
      tl.to($('#side rect'), { attr: { 'fill-opacity': 0.32 }, duration: 0.3, yoyo: true, repeat: 1 }, at('type,', tBt, 21.12) - 0.2);
      // a term tries the slot: it does not fit
      const tFit = at('fit', tBt, 22.24);
      tl.from($('#bad'), { y: -40, opacity: 0, duration: 0.4, ease: 'power2.in' }, tFit - 0.45);
      A.shake(tl, $('#bad'), tFit, 4);
      tl.to($('#st polygon'), { attr: { stroke: '#ff6b6b' }, duration: 0.15, yoyo: true, repeat: 1 }, tFit);
      sfx('snip', tFit, 0.4);
      tl.to($('#bad'), { y: -30, rotation: -18, svgOrigin: '205 222', opacity: 0, duration: 0.45, ease: 'power2.out' }, tFit + 0.35);

      // gentle life
      pulseTo(tl, $('#r > text'), 1.2, 12.4, { to: 0.6 });
      bobTo(tl, $('#I'), 13.6, 22.0, 2);
      pulseTo(tl, $('#st polygon'), 17.6, 22.4, { to: 0.5 });
      bobTo(tl, $('#out'), 17.8, 23.0, 2);
      tl.to({}, { duration: 0.01 }, dur + 0.3);
    },
  };
})(window);
