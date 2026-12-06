/* Shared pieces for animated scenes: the running examples and small GSAP verbs.
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches.

   Hooks the draw kit leaves in its SVG (use them to animate):
   term(): <rect class="hl"> redex glows · <g class="wires"> holding <path class="wire" data-i data-to>
           (a binding wire, from glyph data-i to its binder data-to) and <g class="stub" data-i> (a free
           variable's dangling stub) · <g class="glyphs"> holding one <text class="gl" data-i> per character
   frag(i, …) / fragOut(i, …) and every kit helper that takes a step option (shelf {f}, dtree node {f},
           flags item {f}, trouble {sf, wf}, trio {f, rules}): <g class="sf" data-f="i">, fade-outs also .sf-out.
           So a storyboard sketch can be pasted into svg() unchanged, and A.steps() reveals its parts on cue. */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};
  G.SB_DECK = true; // frag() now emits <g class="sf" data-f> instead of reveal.js fragments

  const { t, line, term } = D;
  // the running examples (OUTLINE.md), the same constants as storyboard/frames.js
  const HERO = 'λy : α → β. λz : α. yz', HERO_T = '(α → β) → α → β';
  const O = G.OWF = {
    HERO, HERO_T,                                   // the derivation hero
    CHK: '(λz : β. λu : γ. z)(yx)',                 // the type-checking example
    CHK_CTX: 'x : α → α, y : (α → α) → β',
    TWO: '(λx. (λy. yx)z)v',                        // two redexes, outcome zv
    TWO_T: '(λx : α. (λy : α → β. yx)z)v',
    OMEGA: '(λx. xx)(λx. xx)',
    at: (x, src, i, s, a = 'middle') => term.at(x, src, i, s, a),
    idx: (src, ch, from = 0) => [...src].indexOf(ch, from),
    // the hero derivation as a tree (i)-(v); f: step index per node
    heroTree: (f = {}) => ({ j: '⊢ ' + HERO + ' : ' + HERO_T, r: '(abst)', n: '(v)', f: f[5], c: [
      { j: 'y : α → β ⊢ λz : α. yz : α → β', r: '(abst)', n: '(iv)', f: f[4], c: [
        { j: 'y : α → β, z : α ⊢ yz : β', r: '(appl)', n: '(iii)', f: f[3], c: [
          { j: 'y : α → β, z : α ⊢ y : α → β', r: '(var)', n: '(i)', f: f[1] },
          { j: 'y : α → β, z : α ⊢ z : α', r: '(var)', n: '(ii)', f: f[2] }] }] }] }),
    HERO_LIST: [
      ['(i)', 'y : α → β, z : α ⊢ y : α → β', '(var)'],
      ['(ii)', 'y : α → β, z : α ⊢ z : α', '(var)'],
      ['(iii)', 'y : α → β, z : α ⊢ yz : β', '(appl) on (i), (ii)'],
      ['(iv)', 'y : α → β ⊢ λz : α. yz : α → β', '(abst) on (iii)'],
      ['(v)', '⊢ ' + HERO + ' : ' + HERO_T, '(abst) on (iv)'],
    ],
    // a small logic rule (gold), premisses over a bar; centred on x, y = conclusion baseline
    lrule: (x, y, prems, concl, s = 17) => {
      const w = Math.max(prems.join('     ').length, concl.length) * s * 0.6 + 24;
      return (prems.length ? t(x, y - s * 2.3, prems.join('     '), { a: 'middle', s, c: 'l', m: 1, w: 600 }) + line(x - w / 2, y - s * 1.3, x + w / 2, y - s * 1.3, 'l', { sw: 1.6 }) : '') +
        t(x, y, concl, { a: 'middle', s, c: 'l', m: 1, w: 600 });
    },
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
    // reveal a sketch's step groups (<g class="sf" data-f="k">) at cue k: entering ones rise in, fade-outs leave.
    // times: [t1, t2, …] for steps 1, 2, …  (or an object {k: time}). o.skip: step indices you animate yourself.
    steps: (tl, root, times, o = {}) => {
      const T = Array.isArray(times) ? Object.fromEntries(times.map((v, i) => [i + 1, v])) : times;
      const skip = new Set(o.skip || []);
      root.querySelectorAll('.sf').forEach(el => {
        const k = +el.dataset.f;
        if (skip.has(k) || T[k] == null) return;
        if (el.classList.contains('sf-out')) tl.to(el, { opacity: 0, duration: 0.4 }, T[k]);
        else tl.from(el, { y: o.y != null ? o.y : 10, opacity: 0, duration: o.d || 0.55, ease: 'power2.out' }, T[k] + (o.stagger ? 0 : 0));
      });
    },
  };
  G.ANIM = A;
})(window);
