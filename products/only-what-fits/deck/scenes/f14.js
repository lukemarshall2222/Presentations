/* F14 · Three rules */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, box, pill, rule } = D;
  const NS = 'http://www.w3.org/2000/svg';
  // clone elements into the fx layer and fly the copy along an arc, scaling about an anchor point
  const flyClone = (tl, layer, els, ax, ay, bx, by, at, o = {}) => {
    const g = document.createElementNS(NS, 'g');
    els.filter(Boolean).forEach(e => { const c = e.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('style'); g.appendChild(c); });
    layer.appendChild(g);
    const k = o.k || 1, d = o.d || 0.9, lift = o.lift != null ? o.lift : 50, st = { p: 0 };
    const put = p => {
      const X = ax + (bx - ax) * p, Y = ay + (by - ay) * p - Math.sin(Math.PI * p) * lift, K = (1 + (k - 1) * p) * (1 + 0.18 * Math.sin(Math.PI * p));
      g.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${-ay})`);
    };
    put(0); g.style.opacity = 0;
    tl.set(g, { opacity: 1 }, at - 0.001);
    tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: o.ease || 'power2.inOut', onUpdate: () => put(st.p) }, at);
    tl.to(g, { opacity: 0, duration: o.fade || 0.2 }, at + d);
    return g;
  };

  const COLS = [['(var)', 'variable', 'd', 175], ['(appl)', 'application', 'a', 500], ['(abst)', 'abstraction', 'b', 825]];
  const P3 = 'Γ, x : σ ⊢ M : τ', C3 = 'Γ ⊢ λx : σ. M : σ → τ';
  const p3x = 825 - term.w(P3, 15) / 2, c3x = 825 - term.w(C3, 15) / 2;     // left edges of the (abst) premiss and conclusion
  const SIDE = 'if x : σ is in Γ', C1 = 'Γ ⊢ x : σ';
  const s1x = 175 - term.w(SIDE, 14) / 2, c1x = 175 - term.w(C1, 17) / 2;

  G.SCENES.F14 = {
    title: 'Three rules',
    defaults: { duration: 46.64, cues: { var: 10.4, appl: 15.44, abst: 24.24, one: 44.16 } },
    svg: () =>
      `<g id="r0">${rule(240, 80, '', ['premiss 1', 'premiss 2'], 'conclusion', 'd', { s: 16 })}</g>` +
      `<g id="r0a">${t(470, 52, 'if everything above holds,', { s: 16 })}</g>` +
      `<g id="r0b">${t(470, 76, 'you may conclude what\'s below', { s: 16 })}</g>` +
      `<g id="r0c">${t(470, 104, 'no premisses: a starting point', { s: 14, c: 'd' })}</g>` +
      COLS.map(([rn, nm, c, cx], i) => `<g id="c${i}">` +
        `<g class="bx">${box(cx - 155, 140, 310, 300, c, { fo: 0.05 })}</g>` +
        `<g class="pl">${pill(cx - D.pill.width(rn, 17) / 2, 156, rn, c, { s: 17 })}</g>` +
        `<g class="nm">${t(cx, 214, nm, { a: 'middle', s: 14, c: 'd' })}</g>` +
        (i === 0 ? `<g class="ru">${rule(cx, 300, '', [], C1, c, { s: 17 })}</g>` +
            `<g class="sd">${term(cx, 332, SIDE, { s: 14, a: 'middle', wires: false, plain: [[8, 16]] })}</g>` +
            `<g class="cp">${t(cx, 390, 'copy a type off the shelf', { a: 'middle', s: 14 })}</g>`
          : i === 1 ? `<g class="ru">${rule(cx, 300, '', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', c, { s: 14.5 })}</g>` +
            `<g class="cp">${t(cx, 390, 'the plug test, made formal', { a: 'middle', s: 14 })}</g>`
            : `<rect class="tag" x="${(p3x + 27 - 3).toFixed(1)}" y="249" width="${(45 + 6).toFixed(1)}" height="21" rx="4" fill="#232833" stroke="#9aa3b5" stroke-width="1.5"/>` +
              `<g class="ru">${rule(cx, 300, '', [P3], C3, c, { s: 15 })}</g>` +
              `<g class="cp">${t(cx, 372, 'x : σ leaves the context', { a: 'middle', s: 14 })}</g>` +
              `<g class="cq">${t(cx, 394, 'and becomes the λ\'s annotation', { a: 'middle', s: 14 })}</g>`) +
        '</g>').join('') +
      `<g id="one">${t(500, 500, 'one rule for each way of building a term', { a: 'middle', s: 18, c: 'i', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 46.64;
      const gl = (sel, ids) => ids.map(i => $(`${sel} .gl[data-i="${i}"]`)).filter(Boolean);
      const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
      const fx = $('#fx');
      // clones first, before any tween touches their sources
      const g3 = $$('#c2 .ru .glyphs');            // [premiss, conclusion]
      const tag3 = $('#c2 .tag');
      const fly3 = flyClone(tl, fx, [tag3, ...range(3, 7).map(i => g3[0].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean)], p3x + 27, 264, c3x + 45, 300, at('x', 30, 30.48) - 0.2, { d: 1.0, lift: 46 });
      const g1 = $$('#c0 .ru .glyphs');
      const fly1 = flyClone(tl, fx, range(3, 7).map(i => $(`#c0 .sd .gl[data-i="${i}"]`)).filter(Boolean), s1x + 3 * 8.4, 332, c1x + 4 * 10.2, 300, at('type', 12, 13.36) - 0.1, { d: 0.8, k: 17 / 14, lift: 34 });
      tl.to(fly1.querySelectorAll('.gl'), { fill: '#b39dff', duration: 0.3 }, at('type', 12, 13.36));

      // how to read a rule
      const r0 = $$('#r0 .glyphs');
      A.typeTerm(tl, r0[0], at('premises', 0, 0.88), { per: 0.04 });
      A.typeTerm(tl, r0[1], at('premises', 0, 0.88) + 0.3, { per: 0.04 });
      sfx('type', 0.88, 0.3);
      tl.from($('#r0 line'), { drawSVG: '50% 50%', duration: 0.5, ease: 'power2.out' }, at('line', 0, 1.84));
      A.typeTerm(tl, r0[2], at('conclusion', 0, 2.64), { per: 0.04 });
      A.fadeUp(tl, $('#r0a'), at('if', 3, 4.4));
      tl.to([r0[0], r0[1]], { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 1 }, at('holds,', 3, 5.36));
      A.fadeUp(tl, $('#r0b'), at('you', 5, 6.16));
      tl.to(r0[2], { y: 4, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.out' }, at('below.', 6, 7.52));
      A.fadeUp(tl, $('#r0c'), at('There', 8, 8.64));

      const column = (i, c0, nmT) => {
        tl.from($(`#c${i} .bx`), { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, c0);
        A.pop(tl, $(`#c${i} .pl`), c0 + 0.15);
        A.fadeIn(tl, $(`#c${i} .nm`), nmT, 0.4);
        sfx('pop', c0 + 0.2, 0.4);
      };

      // (var): Γ ⊢ x, then x : σ copied up off the side condition
      const cv = cue.var;
      column(0, cv, at('variable', cv, 10.56));
      tl.from(gl('#c0 .ru', range(0, 4)), { opacity: 0, duration: 0.01, stagger: 0.06 }, at('a', cv, 12.04));
      A.typeTerm(tl, $('#c0 .sd'), at('a', cv, 12.04) + 0.45, { per: 0.03 });
      tl.from(gl('#c0 .ru', range(5, 8)), { opacity: 0, duration: 0.15 }, at('type', 12, 13.36) + 0.7);
      tl.to(gl('#c0 .ru', [8]), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('type', 12, 13.36) + 0.75);
      sfx('blip', at('type', 12, 13.36) + 0.75, 0.35);
      A.fadeUp(tl, $('#c0 .cp'), at('says.', cv, 14.4));

      // (appl): two premisses, the σ's must match, bar, conclusion
      const ca = cue.appl;
      column(1, ca, at('application', ca, 15.84));
      const g2 = $$('#c1 .ru .glyphs');
      A.typeTerm(tl, g2[0], at('M', ca, 17.44), { per: 0.05 });
      A.typeTerm(tl, g2[1], at('N', ca, 20.08) - 0.2, { per: 0.05 });
      tl.to([g2[0].querySelector('.gl[data-i="8"]'), g2[1].querySelector('.gl[data-i="8"]')], { fill: '#ffbf5e', scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('sigma,', 20, 20.96));
      sfx('blip', at('sigma,', 20, 20.96), 0.35);
      tl.from($('#c1 .ru line'), { drawSVG: 0, duration: 0.4 }, at('then', 21, 21.76) - 0.1);
      A.typeTerm(tl, g2[2], at('M', 21.5, 22.08), { per: 0.05 });
      tl.to([g2[0].querySelector('.gl[data-i="12"]'), g2[2].querySelector('.gl[data-i="9"]')], { fill: '#ffbf5e', scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('tau.', 23, 23.28));
      A.fadeUp(tl, $('#c1 .cp'), at('tau.', 23, 23.28) + 0.3);

      // (abst): the declaration lifts out of the premiss's context and lands in the λ
      const cb = cue.abst;
      column(2, cb, at('abstraction', cb, 24.68));
      const tIf = at('if', cb, 26.28);
      A.typeTerm(tl, g3[0], tIf, { per: 0.05 });
      A.pop(tl, tag3, at('x', tIf, 28.08) - 0.1, { from: 0.6 });
      tl.to(tag3, { attr: { 'stroke-width': 2.8 }, duration: 0.25, yoyo: true, repeat: 1 }, at('sigma,', tIf, 28.88));
      tl.from($('#c2 .ru line'), { drawSVG: 0, duration: 0.4 }, at('then', 29, 29.76) - 0.15);
      const tLam = at('lambda', 29.5, 30);
      tl.from(range(0, 4).map(i => g3[1].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean), { opacity: 0, duration: 0.01, stagger: 0.06 }, tLam - 0.1);
      const tFly = at('x', 30, 30.48) - 0.2;
      sfx('whoosh', tFly, 0.4);
      tl.to(fly3.querySelector('rect'), { attr: { stroke: '#6aa9ff' }, duration: 0.5 }, tFly + 0.3);
      // the premiss's declaration goes pale while it is away
      tl.to([tag3, ...range(1, 7).map(i => g3[0].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean)], { opacity: 0.3, duration: 0.3 }, tFly);
      tl.from(range(5, 9).map(i => g3[1].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean), { opacity: 0, duration: 0.15 }, tFly + 0.95);
      sfx('pop', tFly + 1.0, 0.4);
      tl.from(range(10, 12).map(i => g3[1].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean), { opacity: 0, duration: 0.01, stagger: 0.08 }, at('M,', 31, 31.92) - 0.1);
      tl.from(range(13, 20).map(i => g3[1].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean), { opacity: 0, duration: 0.01, stagger: 0.09 }, at('function', 32, 32.8));
      // above: x free, the context says what it is; below: x bound, the λ carries its type
      const tAb = at('Above', 34, 35.12);
      A.fadeUp(tl, $('#c2 .cp'), tAb);
      tl.to([tag3, ...range(1, 7).map(i => g3[0].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean)], { opacity: 1, duration: 0.4 }, tAb + 0.6);
      tl.to(tag3, { attr: { 'stroke-width': 3 }, duration: 0.3, yoyo: true, repeat: 3 }, at('context', tAb, 37.96));
      const tBe = at('Below,', 39, 40.2);
      A.fadeUp(tl, $('#c2 .cq'), tBe);
      tl.to(range(5, 9).map(i => g3[1].querySelector(`.gl[data-i="${i}"]`)).filter(Boolean), { fill: '#6aa9ff', scale: 1.3, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.04 }, at('bound,', tBe, 41.44));
      tl.to(g3[1].querySelector('.gl[data-i="4"]'), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, at('lambda', tBe, 42.16));

      // one rule for each way of building a term
      const co = cue.one;
      A.fadeUp(tl, $('#one'), co);
      $$('.pl').forEach((p, k) => tl.to(p, { scale: 1.15, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('building', co, 45.68) - 0.6 + k * 0.25));
      sfx('chime', co + 0.2, 0.35);

      // gentle life
      A.bob(tl, $('#r0'), 9.2, 35, 1.5);
      A.pulse(tl, $$('.pl rect'), 10.8, 33, { to: 0.7 });
      tl.to({}, { duration: 0.01 }, dur + 0.6);
    },
  };
})(window);
