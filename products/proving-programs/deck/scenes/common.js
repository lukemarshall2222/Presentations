/* Shared pieces for animated scenes: pipeline rails and small GSAP verbs.
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches. */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};

  G.RAIL = {
    3: ['C source', 'goto-cc', 'GOTO program', 'unwind', 'SSA', 'bit-blast', 'SAT', 'trace'],
    4: ['Rust', 'rustc', 'MIR', 'kani-compiler', 'GOTO', 'CBMC', 'trace / test'],
    5: ['Rust + verus!{}', 'rustc HIR', 'VIR', 'modes / erasure', 'AIR', 'SMT-LIB', 'Z3'],
    6: ['Rust + attrs', 'rustc', 'MIR', 'Creusot', 'Coma', 'Why3 VCs', 'split', 'Alt-Ergo · Z3 · CVC5'],
    7: ['Lean source', 'elaborator', 'Expr', 'tactics → proof term', 'kernel'],
  };

  // card whose body lines can be typed one by one: each line is <g class="ln"><text/></g>
  D.cardT = (id, x, y, w, h, title, lines, c = 'a', o = {}) =>
    `<g id="${id}">` + D.box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.12, fill: o.fill }) +
    `<g class="ttl">${D.t(x + 14, y + 26, title, { c, s: o.ts || 15, w: 700 })}</g>` +
    lines.map((l, i) => `<g class="ln">${D.t(x + 14, y + 50 + i * (o.lh || 20), l, { s: o.bs || 13.5, m: 1, c: o.bc || 'i' })}</g>`).join('') + '</g>';

  // an arrow as one group, so its shaft can draw on and its head can pop
  D.arrG = (id, x1, y1, x2, y2, c = 'd', o = {}) => `<g id="${id}" class="arrow">${D.arr(x1, y1, x2, y2, c, o)}</g>`;

  const A = {
    pop: (tl, el, at, o = {}) => tl.from(el, { scale: o.from != null ? o.from : 0, opacity: 0, transformOrigin: '50% 50%', duration: o.d || 0.5, ease: o.ease || 'back.out(2)' }, at),
    fadeUp: (tl, el, at, o = {}) => tl.from(el, { y: o.y != null ? o.y : 14, opacity: 0, duration: o.d || 0.6, ease: 'power2.out' }, at),
    fadeIn: (tl, el, at, d = 0.5) => tl.from(el, { opacity: 0, duration: d, ease: 'power1.out' }, at),
    draw: (tl, el, at, o = {}) => tl.from(el, { drawSVG: 0, duration: o.d || 0.6, ease: o.ease || 'power1.inOut', stagger: o.stagger || 0 }, at),
    // draw an arrow group made by D.arrG
    arrow: (tl, g, at, d = 0.45) => {
      tl.from(g.querySelector('line'), { drawSVG: 0, duration: d, ease: 'power1.inOut' }, at);
      tl.from(g.querySelector('polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, at + d * 0.85);
    },
    // typewriter on an SVG <text>; returns how long it takes
    type: (tl, text, at, o = {}) => {
      const full = text.textContent, cps = o.cps || 42, d = o.d || Math.max(0.15, full.length / cps), st = { n: 0 };
      text.textContent = '';
      tl.to(st, { n: full.length, duration: d, ease: 'none', onUpdate: () => { text.textContent = full.slice(0, Math.round(st.n)); } }, at);
      return d;
    },
    // small idle wobble so nothing on screen is ever perfectly frozen
    bob: (tl, el, at, len, amp = 3) => tl.to(el, { y: `-=${amp}`, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: Math.max(1, Math.floor(len / 1.4)) }, at),
    shake: (tl, el, at, amp = 5) => tl.to(el, { x: amp, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, at).set(el, { x: 0 }, at + 0.32),
    pupil: svgRoot => svgRoot.querySelectorAll('circle')[1],
  };
  G.ANIM = A;
})(window);
