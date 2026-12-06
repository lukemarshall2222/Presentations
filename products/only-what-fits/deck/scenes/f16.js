/* F16 · The first derivation */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.OWF, { t, term, dtree, stamp, arr } = D;
  const NS = 'http://www.w3.org/2000/svg';
  const S = 14, CW = S * 0.6, RH = 72, GAP = 100, X0 = 570, Y0 = 470;
  const TREE = O.heroTree({ 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 });
  // node positions, as dtree lays them out: (v), (iv), (iii) stacked on x = 570; the leaves split
  const J5 = TREE.j, J4 = TREE.c[0].j, J3 = TREE.c[0].c[0].j, J1 = TREE.c[0].c[0].c[0].j, J2 = TREE.c[0].c[0].c[1].j;
  const span = term.w(J1, S) + GAP + term.w(J2, S);
  const POS = { 5: [X0, Y0, J5], 4: [X0, Y0 - RH, J4], 3: [X0, Y0 - 2 * RH, J3],
    1: [X0 - span / 2 + term.w(J1, S) / 2, Y0 - 3 * RH, J1], 2: [X0 + span / 2 - term.w(J2, S) / 2, Y0 - 3 * RH, J2] };
  const left = (k, i) => O.at(POS[k][0], POS[k][2], i, S) - CW / 2;   // left edge of glyph i of node k
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
  const lam4 = [...J4].indexOf('λ'), z3 = [...J3].indexOf('z'), y5 = [...J5].indexOf('y'), c5 = [...J5].lastIndexOf(':');

  // clone glyphs (plus a slate tag behind them) and fly the copy along an arc
  const flyTag = (tl, layer, glyphs, ax, ay, bx, by, at, o = {}) => {
    const g = document.createElementNS(NS, 'g'), w = glyphs.length ? (+glyphs[glyphs.length - 1].getAttribute('x') - +glyphs[0].getAttribute('x') + CW + 8) : 40;
    const r = document.createElementNS(NS, 'rect');
    Object.entries({ x: ax - 4, y: ay - S - 3, width: w, height: S * 1.45, rx: 4, fill: '#232833', stroke: '#9aa3b5', 'stroke-width': 1.5 }).forEach(([k, v]) => r.setAttribute(k, v));
    g.appendChild(r);
    glyphs.forEach(e => { const c = e.cloneNode(true); c.removeAttribute('style'); g.appendChild(c); });
    layer.appendChild(g);
    const d = o.d || 1, lift = o.lift != null ? o.lift : 40, st = { p: 0 };
    const put = p => {
      const X = ax + (bx - ax) * p, Y = ay + (by - ay) * p - Math.sin(Math.PI * p) * lift, K = 1 + 0.25 * Math.sin(Math.PI * p);
      g.setAttribute('transform', `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${K.toFixed(4)}) translate(${-ax} ${-ay})`);
    };
    put(0); g.style.opacity = 0;
    tl.set(g, { opacity: 1 }, at - 0.001);
    tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power2.inOut', onUpdate: () => put(st.p) }, at);
    tl.to(r, { attr: { stroke: '#6aa9ff' }, duration: d * 0.6 }, at + d * 0.2);
    tl.to(r, { opacity: 0, duration: 0.3 }, at + d - 0.3);
    tl.to(g, { opacity: 0, duration: 0.15 }, at + d);
    return g;
  };

  G.SCENES.F16 = {
    title: 'The first derivation',
    defaults: { duration: 34.32, cues: { i: 1.76, ii: 5, iii: 6.48, iv: 11.04, v: 15.64, legal: 22.16, read: 25.84 } },
    svg: () =>
      `<rect id="sweepD" x="285" y="228" width="590" height="30" rx="8" fill="#5fd99a" fill-opacity=".14" opacity="0"/>` +
      `<rect id="sweepU" x="285" y="450" width="590" height="30" rx="8" fill="#ffbf5e" fill-opacity=".14" opacity="0"/>` +
      `<g id="gl0">${t(500, 40, 'goal: a type for', { a: 'middle', s: 14, c: 'd' })}</g>` +
      `<g id="hero">${term(500, 70, O.HERO, { s: 22, a: 'middle', wires: false })}</g>` +
      `<g id="tree">${dtree(X0, Y0, TREE, { s: S, rh: RH, gap: GAP })}</g>` +
      `<g id="st">${stamp(870, 140, 'LEGAL', 'g', { s: 22 })}</g>` +
      `<g id="dn"><g class="arrow">${arr(60, 210, 60, 470, 'g')}</g>${t(80, 230, 'top-down:', { s: 14, c: 'g', w: 700 })}${t(80, 250, 'these, so that', { s: 13, c: 'd' })}</g>` +
      `<g id="up"><g class="arrow">${arr(130, 470, 130, 330, 'a')}</g>${t(150, 430, 'bottom-up:', { s: 14, c: 'a', w: 700 })}${t(150, 450, 'to get that,', { s: 13, c: 'd' })}${t(150, 468, 'find these', { s: 13, c: 'd' })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 34.32;
      const node = k => $(`#tree .sf[data-f="${k}"]`);
      const G_ = (k, ids) => ids.map(i => node(k).querySelector(`.gl[data-i="${i}"]`)).filter(Boolean);
      const parts = k => { const n = node(k), tx = [...n.querySelectorAll('text:not(.gl)')]; return { bar: n.querySelector('line'), rule: tx[0], num: tx[1] }; };

      // clones for the two (abst) moves, made before anything is tweened
      const tFly4 = at('first', 12, 13.36) + 0.2, tFly5 = at('then', 15, 15.64) + 0.15;
      const fly4 = flyTag(tl, $('#fx'), G_(3, range(z3, z3 + 4)), left(3, z3), POS[3][1], left(4, lam4 + 1), POS[4][1], tFly4, { d: 1.35, lift: 34 });
      const fly5 = flyTag(tl, $('#fx'), G_(4, range(0, 8)), left(4, 0), POS[4][1], left(5, y5), POS[5][1], tFly5, { d: 1.2, lift: 34 });

      // the goal
      A.fadeIn(tl, $('#gl0'), 0.1, 0.4);
      A.typeTerm(tl, $('#hero'), 0.3, { per: 0.04 });
      sfx('type', 0.3, 0.3);

      // a node: bar draws left to right, the judgement types, the rule name pops in its colour
      const grow = (k, tb, tj, tr, sub) => {
        const p = parts(k);
        if (p.bar) tl.from(p.bar, { drawSVG: 0, duration: 0.45, ease: 'power2.out' }, tb);
        const gl = sub ? G_(k, sub) : [...node(k).querySelectorAll('.gl')];
        tl.from(gl, { opacity: 0, duration: 0.01, stagger: 0.022 }, tj);
        A.pop(tl, p.rule, tr, { d: 0.45 });
        A.fadeIn(tl, p.num, tb + 0.1, 0.4);
        sfx('pop', tr, 0.35);
      };
      // (i) and (ii): two variables, straight from the context
      grow(1, cue.i, cue.i + 0.1, cue.i + 0.5);
      grow(2, cue.ii, cue.ii + 0.05, cue.ii + 0.45);
      tl.to(G_(1, [[...J1].lastIndexOf('y')]), { scale: 1.6, fill: '#ffffff', transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('y,', 4, 5));
      tl.to(G_(2, [[...J2].lastIndexOf('z')]), { scale: 1.6, fill: '#ffffff', transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1 }, at('z.', 5, 5.6));
      // (iii): (appl) joins them
      grow(3, cue.iii, at('joins', cue.iii, 7.6) - 0.2, at('application', cue.iii, 6.88));
      tl.to(G_(3, [[...J3].lastIndexOf('β')]), { scale: 1.6, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('beta.', 9, 10.08));
      // (iv): (abst); the z declaration lifts out of the context above and lands in its λ
      const j4l = [...J4].length - 1;
      grow(4, cue.iv, cue.iv + 0.5, at('abstraction,', cue.iv, 11.36) + 0.1, range(0, lam4));
      tl.to(G_(3, range(z3 - 2, z3 + 4)), { opacity: 0.3, duration: 0.3 }, tFly4);
      tl.to(G_(3, range(z3 - 2, z3 + 4)), { opacity: 1, duration: 0.5 }, tFly4 + 1.8);
      tl.from(G_(4, range(lam4 + 1, lam4 + 5)), { opacity: 0, duration: 0.1 }, tFly4 + 1.3);
      tl.from(G_(4, range(lam4 + 6, j4l)), { opacity: 0, duration: 0.01, stagger: 0.04 }, tFly4 + 1.4);
      sfx('whoosh', tFly4, 0.35);
      // (v): (abst) again, now y moves; the context is empty
      const j5l = [...J5].length - 1;
      grow(5, cue.v, cue.v + 0.05, cue.v + 0.45, range(0, y5 - 1));
      tl.to(G_(4, range(0, 9)), { opacity: 0.3, duration: 0.3 }, tFly5);
      tl.to(G_(4, range(0, 9)), { opacity: 1, duration: 0.5 }, tFly5 + 1.6);
      tl.from(G_(5, range(y5, y5 + 8)), { opacity: 0, duration: 0.1 }, tFly5 + 1.15);
      tl.from(G_(5, range(y5 + 9, c5 - 2)), { opacity: 0, duration: 0.01, stagger: 0.04 }, tFly5 + 1.25);
      sfx('whoosh', tFly5, 0.35);
      const emp = at('empty,', 16, 17.52);
      tl.to(G_(5, [0]), { scale: 1.8, fill: '#9aa3b5', transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, emp - 0.1);
      tl.from(G_(5, range(c5 - 1, j5l)), { opacity: 0, duration: 0.01, stagger: 0.11 }, at('alpha-to-beta,', 18, 19.36) - 0.3);

      // legal
      const cl = cue.legal;
      tl.from($('#st'), { scale: 2.2, opacity: 0, svgOrigin: '870 140', duration: 0.35, ease: 'power4.in' }, cl + 0.15);
      sfx('stamp', cl + 0.45, 0.6);
      tl.to($$('#hero .gl'), { fill: '#5fd99a', duration: 0.3, yoyo: true, repeat: 1, stagger: 0.02 }, at('legal.', cl, 24.8) - 0.2);

      // two readings: down (what you have → what follows), up (what you want → what you need)
      const dn = at('downward,', cue.read, 28.48);
      A.arrow(tl, $('#dn .arrow'), dn - 0.2, 0.7);
      A.fadeIn(tl, $$('#dn text'), dn + 0.1, 0.4);
      tl.fromTo($('#sweepD'), { y: 0, opacity: 0 }, { y: 230, opacity: 1, duration: 1.7, ease: 'power1.inOut', immediateRender: false }, dn);
      tl.to($('#sweepD'), { opacity: 0, duration: 0.4 }, dn + 1.7);
      sfx('whoosh', dn, 0.3);
      const up = at('upward,', dn, 31.36);
      A.arrow(tl, $('#up .arrow'), up - 0.2, 0.6);
      A.fadeIn(tl, $$('#up text'), up + 0.1, 0.4);
      tl.fromTo($('#sweepU'), { y: 0, opacity: 0 }, { y: -230, opacity: 1, duration: 1.7, ease: 'power1.inOut', immediateRender: false }, up + 0.4);
      tl.to($('#sweepU'), { opacity: 0, duration: 0.4 }, up + 2.1);
      sfx('whoosh', up, 0.3);

      // gentle life
      A.bob(tl, $('#st'), cl + 1, dur - cl - 1.4, 2);
      A.pulse(tl, $$('#tree text:not(.gl)'), 21.6, 4.0, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 0.6);
    },
  };
})(window);
