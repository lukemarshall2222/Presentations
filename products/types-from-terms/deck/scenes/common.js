/* Shared pieces for animated scenes: the running examples and small GSAP verbs.
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches.

   Hooks the draw kit leaves in its SVG (use them to animate):
   term(): <rect class="hl"> redex glows · <g class="wires"> holding <path class="wire" data-i data-to>
           (term wires, arcs ABOVE the text) and <path class="dwire" data-i data-to> (DEPENDENCY wires, coral arcs BELOW the text,
           from a Π / λ binder to each term variable used inside a type, e.g. the n in V n); A.wires draws all
           ({ only: 'dep' | 'term' } for one kind). dplug() also leaves a dashed .dwire from its input socket to the output.
           (a binding wire, from glyph data-i to its binder data-to) and <g class="stub" data-i> (a free
           variable's dangling stub) · <g class="glyphs"> holding one <text class="gl" data-i> per character
   frag(i, …) / fragOut(i, …) and every kit helper that takes a step option (shelf {f}, dtree node {f},
           flags item {f}, grid {f}, checklist {f}, tower {f}): <g class="sf" data-f="i">, fade-outs also .sf-out.
   machine(): the Family Machine (with { only: 'base' } / { only: 'feed' } draw the body and the fed cards separately).
           So a storyboard sketch can be pasted into svg() unchanged, and A.steps() reveals its parts on cue. */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};
  G.SB_DECK = true; // frag() now emits <g class="sf" data-f> instead of reveal.js fragments

  const { t, line, term } = D;
  // the running examples (OUTLINE.md), the same constants and helpers as the top of storyboard/frames.js
  const len = s => [...s].length;
  const at = (x, src, i, s, a = 'middle') => term.at(x, src, i, s, a);
  const ty = (x, y, src, o = {}) => term(x, y, src, { type: true, ...o });
  const PI3 = new Set(['(form)', '(appl)', '(abst)']);
  const O = G.TFM = {
    L18: 'λx : A. λy : P x. y',                        // the inhabitant built in S5 (line 18)
    T18: 'Πx : A. P x → P x',                          // its type
    PRF: 'λz : (Πx : S. Πy : S. Q x y). λu : S. z u u', // the proof object of S8
    GOAL: '(Πx : S. Πy : S. Q x y) → Πu : S. Q u u',    // the theorem, coded
    RULES: [['(sort)', 'q'], ['(var)', 'd'], ['(weak)', 's'], ['(form)', 't'], ['(appl)', 'a'], ['(abst)', 'b'], ['(conv)', 'f']],
    PI3, len, at, ty,
    idx: (src, ch, from = 0) => [...src].indexOf(ch, from),
    rp: (x, y, name, c, s = 15) => D.pill(x - D.pill.width(name, s) / 2, y, name, c, { s, h: 30 }), // a rule-name pill centred on x
    // a row of rule pills centred on x; o.pi marks the three rules rewritten for Π with a coral Π badge (class "pib")
    rrow: (x, y, list, s = 15, gap = 12, o = {}) => {
      const W = list.map(([n]) => D.pill.width(n, s)), tot = W.reduce((a, b) => a + b, 0) + gap * (list.length - 1);
      let px = x - tot / 2;
      return list.map(([n, c], i) => {
        let el = D.pill(px, y, n, c, { s, h: 30 });
        if (o.pi && PI3.has(n)) el += `<g class="pib"><circle cx="${px + W[i] - 4}" cy="${y + 2}" r="10" fill="#16181d" stroke="${D.col('c')}" stroke-width="1.8"/>` + t(px + W[i] - 4, y + 7, 'Π', { a: 'middle', s: 13, c: 'c', w: 800 }) + '</g>';
        px += W[i] + gap; return `<g class="rp">${el}</g>`;
      }).join('');
    },
    // a pill whose label is drawn in mono (so ∗ and □ render properly)
    chip: (x, y, w, label, c, s = 16) => D.box(x, y, w, 32, c, { rx: 16, fo: 0.14 }) + term(x + w / 2, y + 22, label, { s, a: 'middle', wires: false, ink: c === 'd' || c === 's' ? 'i' : c }),
    no: (x, y, s = 20) => t(x, y, '✗', { s, c: 'r', w: 800 }),
    yes: (x, y, s = 20) => t(x, y, '✓', { s, c: 'g', w: 800 }),
    // a lilac type card with an optional coral mark on some glyphs, centred on x
    tybox: (x, y, src, o = {}) => {
      const s = o.s || 24, w = term.w(src, s) + 40, h = s * 2;
      return D.box(x - w / 2, y - h * 0.68, w, h, o.c || 't', { fo: 0.1 }) + ty(x, y, src, { s, a: 'middle', mark: o.mark, wires: false });
    },
    // a ⟺ chain of statements; items: [text, kind ('l' logic | 's' sans | 't' term), step]
    chain: (x, y, items, o = {}) => items.map(([tx, k, f], i) => {
      const yy = y + i * (o.lh || 46), s = o.s || 17;
      const el = (i ? t(x - 26, yy, '⟺', { s: 16, c: 'd', a: 'middle' }) : '') +
        (k === 'l' ? D.logic(x, yy, tx, { s }) : k === 't' ? term(x, yy, tx, { s, wires: false }) : t(x, yy, tx, { s: s - 1, c: 'i' }));
      return f != null ? D.frag(f, el) : el;
    }).join(''),
    // a small sans label followed by a mono context (so ∗ and □ are drawn as glyphs), centred on cx
    ctxl: (cx, y, lab, src, s = 13) => { const lw = [...lab].length * s * 0.5, x0 = cx - (lw + 8 + term.w(src, s)) / 2; return t(x0, y, lab, { s, c: 's' }) + term(x0 + lw + 8, y, src, { s, wires: false }); },
    // the full Dictionary rows (logic ↔ λP)
    DICT: [['S is a set', 'S : ∗', { sans: 1 }], ['A is a proposition', 'A : ∗', { sans: 1 }], ['a ∈ S', 'a : S'], ['p proves A', 'p : A', { sans: 1 }],
      ['P is a predicate on S', 'P : S → ∗', { sans: 1 }], ['A ⇒ B', 'A → B'], ['∀x∈S P(x)', 'Πx : S. P x'], ['(⇒-elim), (∀-elim)', '(appl)', { rc: 'a' }], ['(⇒-intro), (∀-intro)', '(abst)', { rc: 'b' }]],
  };

  // an arrow as one group, so its shaft can draw on and its head can pop
  D.arrG = (id, x1, y1, x2, y2, c = 'd', o = {}) => `<g id="${id}" class="arrow">${D.arr(x1, y1, x2, y2, c, o)}</g>`;

  // yoyo repeats for a loop of legs of d seconds that must END within len: an odd repeat count r with (r + 1) * d <= len
  const fit = (len, d) => { let r = Math.floor(len / d) - 1; if (r % 2 === 0) r--; return Math.max(1, r); };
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
      const w = root.querySelectorAll(o.only === 'type' ? '.twire, .dwire' : o.only === 'dep' ? '.dwire' : o.only === 'term' ? '.wire' : '.wire, .twire, .dwire'), s = root.querySelectorAll('.stub');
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
    // (both end within len, unless len is shorter than one cycle: 2.8 s for bob, 1.6 s for pulse)
    bob: (tl, el, at, len, amp = 3) => tl.to(el, { y: `-=${amp}`, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 1.4) }, at),
    pulse: (tl, el, at, len, o = {}) => tl.to(el, { opacity: o.to != null ? o.to : 0.55, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 0.8) }, at),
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
