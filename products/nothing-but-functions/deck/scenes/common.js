/* Shared pieces for animated scenes: the running examples and small GSAP verbs.
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches.

   Hooks the draw kit leaves in its SVG (use them to animate):
   term(): <rect class="hl"> redex glows · <g class="wires"> holding <path class="wire" data-i data-to>
           (a binding wire, from glyph data-i to its binder data-to) and <g class="stub" data-i> (a free
           variable's dangling stub) · <g class="glyphs"> holding one <text class="gl" data-i> per character
   tree(): <rect class="sub" data-id> subtree glows · <polyline class="rpath"> root paths ·
           <line class="edge" data-to> · <g class="nd" data-id data-k="var|lam|app"> nodes (pre-order ids) */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};

  // the running examples (OUTLINE.md)
  G.NBF = {
    HERO: '(λx. (λy. yx)z)v',          // book Example 1.8.2; normal form zv
    OMEGA: '(λx. xx)(λx. xx)',
    GOOD: ['abstraction, application and β capture\nhow functions behave', 'variable binding handled cleanly', 'substitution made rigorous',
      'conversion: "equal by calculation"', 'normal forms as outcomes', 'confluence (Church–Rosser)', 'outcomes are unique', 'fixed points solve recursion', 'Turing-complete'],
    BAD: ['self-application (xx, MM) is allowed', 'normal forms are not guaranteed:\ninfinite computations', 'every term has a fixed point'],
  };

  // an arrow as one group, so its shaft can draw on and its head can pop
  D.arrG = (id, x1, y1, x2, y2, c = 'd', o = {}) => `<g id="${id}" class="arrow">${D.arr(x1, y1, x2, y2, c, o)}</g>`;

  const odd = n => { const r = Math.max(1, Math.floor(n)); return r % 2 ? r : r - 1; };
  const A = {
    pop: (tl, el, at, o = {}) => tl.from(el, { scale: o.from != null ? o.from : 0, opacity: 0, transformOrigin: '50% 50%', duration: o.d || 0.5, ease: o.ease || 'back.out(2)' }, at),
    fadeUp: (tl, el, at, o = {}) => tl.from(el, { y: o.y != null ? o.y : 14, opacity: 0, duration: o.d || 0.6, ease: 'power2.out' }, at),
    fadeIn: (tl, el, at, d = 0.5) => tl.from(el, { opacity: 0, duration: d, ease: 'power1.out' }, at),
    draw: (tl, el, at, o = {}) => tl.from(el, { drawSVG: 0, duration: o.d || 0.6, ease: o.ease || 'power1.inOut', stagger: o.stagger || 0 }, at),
    // draw an arrow group made by D.arrG (or any group holding one <line> and one <polygon>)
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
    // type a term made by D.term glyph by glyph (root = a group around it); returns the duration
    typeTerm: (tl, root, at, o = {}) => {
      const gl = root.querySelectorAll('.gl'), per = o.per || 0.045;
      tl.from(gl, { opacity: 0, duration: 0.01, stagger: per }, at);
      return gl.length * per;
    },
    // draw the binding wires of a term (and pop its free-variable stubs)
    wires: (tl, root, at, o = {}) => {
      const w = root.querySelectorAll('.wire'), s = root.querySelectorAll('.stub');
      if (w.length) tl.from(w, { drawSVG: 0, duration: o.d || 0.6, stagger: o.stagger != null ? o.stagger : 0.12, ease: 'power1.inOut' }, at);
      if (s.length) tl.from(s, { opacity: 0, y: 6, duration: 0.35, stagger: 0.08 }, at + 0.2);
    },
    // grow a tree made by D.tree from the root down (nodes by depth order, edges with them)
    growTree: (tl, root, at, o = {}) => {
      const nodes = [...root.querySelectorAll('.nd')], per = o.per || 0.12;
      nodes.forEach((n, i) => {
        tl.from(n, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)' }, at + i * per);
        const e = root.querySelector(`.edge[data-to="${n.dataset.id}"]`);
        if (e) tl.from(e, { drawSVG: 0, duration: 0.25 }, at + i * per - 0.05);
      });
      return nodes.length * per;
    },
    // turn a gear (or anything) around a user-space point
    spin: (tl, el, at, cx, cy, o = {}) => tl.to(el, { rotation: o.deg || 180, svgOrigin: `${cx} ${cy}`, duration: o.d || 1.2, ease: o.ease || 'power2.inOut' }, at),
    // small idle wobble so nothing on screen is ever perfectly frozen
    // (yoyo loops use an odd repeat count, so they always end back at the resting state)
    bob: (tl, el, at, len, amp = 3) => tl.to(el, { y: `-=${amp}`, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: odd(len / 1.4) }, at),
    pulse: (tl, el, at, len, o = {}) => tl.to(el, { opacity: o.to != null ? o.to : 0.55, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: odd(len / 0.8) }, at),
    shake: (tl, el, at, amp = 5) => tl.to(el, { x: amp, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, at).set(el, { x: 0 }, at + 0.32),
    // fly a clone of a glyph along an arc from (x1,y1) to (x2,y2); the clone is appended to `layer`
    fly: (tl, layer, label, x1, y1, x2, y2, at, o = {}) => {
      const ns = 'http://www.w3.org/2000/svg', el = document.createElementNS(ns, 'text');
      el.setAttribute('x', x1); el.setAttribute('y', y1); el.setAttribute('text-anchor', 'middle');
      el.setAttribute('font-size', o.s || 30); el.setAttribute('fill', o.c || '#ffbf5e'); el.setAttribute('font-weight', 700);
      el.setAttribute('class', 'mono'); el.textContent = label;
      layer.appendChild(el);
      const st = { p: 0 }, lift = o.lift || 60, d = o.d || 0.8;
      tl.set(el, { opacity: 1 }, at - 0.001);
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power2.inOut', onUpdate: () => {
        const p = st.p, x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p - Math.sin(Math.PI * p) * lift;
        el.setAttribute('x', x.toFixed(1)); el.setAttribute('y', y.toFixed(1));
      } }, at);
      tl.to(el, { opacity: 0, duration: 0.2 }, at + d);
      tl.set(el, { opacity: 0 }, 0);
      return d;
    },
  };
  G.ANIM = A;
})(window);
