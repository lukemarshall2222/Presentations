/* Shared pieces for animated scenes: the frame template (G.PAT), the problem constants, and small GSAP verbs (G.ANIM).
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches.

   Hooks the draw kit leaves in its SVG (use them to animate):
   term(): <rect class="hl"> redex glows · <g class="wires"> holding <path class="wire" data-i data-to>
           (a binding wire, arcs ABOVE the text, from glyph data-i to its binder data-to) and <g class="stub" data-i>
           (a free variable's dangling stub) · <g class="spark"> capture sparks · <g class="glyphs"> holding one
           <text class="gl" data-i> per character.
   frag(i, …): <g class="sf" data-f="i">, so a storyboard sketch can be pasted into svg() almost unchanged
           (prefix the frame-local helpers with P.), and A.steps() reveals its parts on cue.
   The template helpers below leave these classes:
     .tag (problem tag) · .qcard (question card) · .qrow (each lettered row) · .cue (the spoken pause cue)
     .cring with .arc and .num (the countdown ring) · .strip (question strip) · .kit with .kh (the toolkit row in use)
     .ans (green answer box) · .banner (takeaway banner) · .jt (a justification) */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};
  G.SB_DECK = true; // frag() now emits <g class="sf" data-f> instead of reveal.js fragments

  const { t, box, pill, arr, term, frag } = D;
  const W = (src, s = 20) => term.w(src, s);
  const L = (x, y, src, s = 20, o = {}) => term(x, y, src, { s, wires: false, ...o });
  const KIT = ['writing terms', 'renaming (α)', 'substitution', 'β-steps', 'answers (normal forms)'];

  // the countdown ring: a grey track, an amber arc that drains (.arc), the number (.num)
  const cring = (x, y, n = 4, o = {}) => {
    const r = o.r || 28, C = +(2 * Math.PI * r).toFixed(2);
    return `<g class="cring" data-x="${x}" data-y="${y}" data-c="${C}"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle class="arc" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${D.col('a')}" stroke-width="5" stroke-dasharray="${C} ${C}" stroke-dashoffset="0" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      `<text class="num" x="${x}" y="${(y + 9).toFixed(1)}" font-size="26" fill="${D.col('a')}" text-anchor="middle" font-weight="800">${n}</text>` +
      (o.l ? t(x, y + r + 20, o.l, { a: 'middle', s: 13, c: 'a' }) : '') + '</g>';
  };

  const P = G.PAT = {
    // problem constants (OUTLINE.md, storyboard/frames.js)
    P1A: '(λx. (((xz)y)(xx)))', P1B: '((λx. (λy. (λz. (z((xy)z)))))(λu. u))',
    P2: 'λx. x(λz. y)  =α  λz. z(λz. y)',
    S3: ['(λx. y(λy. xy))[y := λz. zx]', '((xyz)[x := y])[y := z]', '((λx. xyz)[x := y])[y := z]', '(λy. yyx)[x := yz]'],
    U: '(λz. zxz)((λy. xy)x)',
    KIT, W, L, cring,
    tag: k => `<g class="tag">${pill(24, 14, `Problem ${k} of 10`, 'a', { s: 14, h: 30 })}</g>`,
    qcard: (prompt, body, h = 334) => `<g class="qcard">${box(90, 66, 790, h, 's', { fo: 0.07 })}<g class="qprompt">${t(485, 108, prompt, { a: 'middle', s: 20, w: 600 })}</g></g>` + body,
    // the pause: the countdown ring in the corner and the spoken cue along the bottom (frag step f)
    pause: (cue, f = 1) => frag(f, cring(930, 62, 4, { l: 'pause · 4 s' }) + `<g class="cue">${t(485, 460, cue, { a: 'middle', s: 20, c: 'a', w: 700 })}</g>`),
    qrow: (y, lab, src, s = 24, x = 170) => `<g class="qrow">${t(x - 50, y, lab, { s: 18, c: 'd' })}${L(x, y, src, s)}</g>`,
    strip: text => `<g class="strip">${box(24, 56, 760, 40, 's', { fo: 0.07 })}${t(40, 82, text, { s: 14, m: 1, c: 'p' })}</g>`,
    kit: hi => `<g class="kit">${box(800, 10, 176, 104, 'k', { fo: 0.25 })}${t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 })}` +
      KIT.map((r, i) => i === hi
        ? `<g class="kh"><circle cx="815" cy="${41 + i * 15}" r="3" fill="${D.col('a')}"/>${t(824, 45 + i * 15, r, { s: 11, c: 'a', w: 700 })}</g>`
        : t(824, 45 + i * 15, r, { s: 11, c: 'd' })).join('') + '</g>',
    ans: (x, y, src, s = 20, a) => {
      const w = W(src, s), x0 = a === 'middle' ? x - w / 2 : x;
      return `<g class="ans">${box(x0 - 10, y - s * 0.95, w + 20, s * 1.4, 'g', { fo: 0.1 })}${L(x, y, src, s, { a })}</g>`;
    },
    jt: (x, y, text, c = 'd') => `<g class="jt">${t(x, y, text, { s: 13, c })}</g>`,
    cont: (x, y) => arr(x, y - 6, x + 26, y - 6, 'd', { h: 9, sw: 2 }),
    banner: (f, text) => frag(f, `<g class="banner">${box(24, 500, 952, 46, 'g', { fo: 0.08 })}${t(44, 529, 'In plain words', { s: 14, c: 'g', w: 700 })}${t(168, 529, text, { s: 16 })}</g>`),
    no: (x, y, s = 22) => t(x, y, '✗', { s, c: 'r', w: 800 }),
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
    // type a term made by D.term glyph by glyph (root = a group around it); returns the duration
    typeTerm: (tl, root, at, o = {}) => {
      const gl = root.querySelectorAll('.gl'), per = o.per || 0.035;
      tl.from(gl, { opacity: 0, duration: 0.01, stagger: per }, at);
      return gl.length * per;
    },
    // draw the binding wires of a term (and pop its free-variable stubs)
    wires: (tl, root, at, o = {}) => {
      const w = root.querySelectorAll('.wire'), s = root.querySelectorAll('.stub');
      if (w.length) tl.from(w, { drawSVG: 0, duration: o.d || 0.6, stagger: o.stagger != null ? o.stagger : 0.12, ease: 'power1.inOut' }, at);
      if (s.length) tl.from(s, { opacity: 0, y: 6, duration: 0.35, stagger: 0.08 }, at + 0.2);
    },
    spin: (tl, el, at, cx, cy, o = {}) => tl.to(el, { rotation: o.deg || 180, svgOrigin: `${cx} ${cy}`, duration: o.d || 1.2, ease: o.ease || 'power2.inOut' }, at),
    // small idle motion so nothing on screen is ever perfectly frozen; both end within len
    // (unless len is shorter than one cycle: 2.8 s for bob, 1.6 s for pulse)
    bob: (tl, el, at, len, amp = 3) => tl.to(el, { y: `-=${amp}`, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 1.4) }, at),
    pulse: (tl, el, at, len, o = {}) => tl.to(el, { opacity: o.to != null ? o.to : 0.55, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 0.8) }, at),
    shake: (tl, el, at, amp = 5) => tl.to(el, { x: amp, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, at).set(el, { x: 0 }, at + 0.32),
    // a brief glow on an element (a toolkit row, a justification): scale up and back
    flash: (tl, el, at, k = 1.12) => tl.to(el, { scale: k, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, at),
    // fly a clone of some text along an arc from (x1,y1) to (x2,y2); the clone is appended to `layer`
    fly: (tl, layer, label, x1, y1, x2, y2, at, o = {}) => {
      const ns = 'http://www.w3.org/2000/svg', el = document.createElementNS(ns, 'text');
      el.setAttribute('x', x1); el.setAttribute('y', y1); el.setAttribute('text-anchor', 'middle');
      el.setAttribute('font-size', o.s || 22); el.setAttribute('fill', o.c || '#ffbf5e'); el.setAttribute('font-weight', 700);
      el.setAttribute('class', 'mono'); el.textContent = label;
      layer.appendChild(el);
      const st = { p: 0 }, lift = o.lift || 50, d = o.d || 0.7;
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
        else tl.from(el, { y: o.y != null ? o.y : 10, opacity: 0, duration: o.d || 0.55, ease: 'power2.out' }, T[k]);
      });
    },
    // the 4-second countdown: the arc drains linearly through the gap, the number steps 4 → 3 → 2 → 1,
    // a tick on each number, a chime as it empties. Works when scrubbing (driven by onUpdate, not callbacks).
    countdown: (tl, ring, at, d, sfx, n = 4) => {
      const arc = ring.querySelector('.arc'), num = ring.querySelector('.num'), C = +ring.dataset.c, st = { p: 0 };
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'none', immediateRender: false, onUpdate: () => {
        arc.setAttribute('stroke-dashoffset', (C * st.p).toFixed(2));
        num.textContent = String(Math.max(1, n - Math.floor(st.p * n)));
      } }, at);
      for (let i = 0; i < n; i++) sfx('tick', at + i * d / n, 0.35);
      sfx('chime', at + d - 0.15, 0.4);
      // the number gives a small beat as it changes
      for (let i = 1; i < n; i++) tl.fromTo(num, { scale: 1.25 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.out', immediateRender: false }, at + i * d / n);
      tl.to(ring, { opacity: 0.35, duration: 0.25 }, at + d);
    },
    // the whole question-frame motion (template Q): tag, card, prompt, rows in step with the reading,
    // then at cue.pause the spoken cue and the ring, and the countdown through the recorded gap.
    // o.rows: extra elements to reveal in order while the question is read (default: the card's .qrow groups and
    // any element with class .qx); o.until: when the last row should be in (default: 0.6 s before the pause cue).
    question: (tl, ctx, o = {}) => {
      const { $, $$, cue, n, sfx } = ctx;
      const gap = n && n.gaps && n.gaps[0] ? n.gaps[0] : { at: (cue.pause || 6) + 1.8, d: 4 };
      A.fadeUp(tl, $('.tag'), 0.05, { y: -8, d: 0.4 });
      A.fadeUp(tl, $('.qcard'), 0.1, { y: 12, d: 0.5 });
      sfx('whoosh', 0.1, 0.35);
      const rows = o.rows || $$('.qrow, .qx');
      const start = o.start != null ? o.start : 0.7, until = Math.max(start + 0.3, o.until != null ? o.until : cue.pause - 0.6);
      const step = rows.length > 1 ? (until - start) / (rows.length - 1) : 0;
      rows.forEach((r, i) => A.fadeUp(tl, r, start + i * Math.min(step, 1.6), { y: 8, d: 0.45 }));
      // the cue and the ring
      const ring = $('.cring'), cueEl = $('.cue');
      tl.from(cueEl, { opacity: 0, y: 8, duration: 0.4, ease: 'power2.out' }, cue.pause);
      A.pop(tl, ring, cue.pause + 0.1, { from: 0.4, d: 0.45 });
      sfx('pop', cue.pause + 0.1, 0.3);
      // during reading the card breathes; during the pause only the ring moves
      A.bob(tl, $('.qcard'), 0.8, Math.max(0.5, gap.at - 1.0), 2);
      A.countdown(tl, ring, gap.at, gap.d, sfx);
      return gap;
    },
    // the takeaway banner: slides up at its cue with a soft chime
    banner: (tl, el, at, sfx) => {
      tl.from(el, { y: 30, opacity: 0, duration: 0.5, ease: 'power3.out' }, at);
      if (sfx) sfx('chime', at + 0.1, 0.3);
    },
    // a green answer box landing: the box pops, the term inside settles
    answer: (tl, el, at, sfx) => {
      tl.from(el.querySelector('rect'), { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, at);
      tl.from(el.querySelector('.glyphs'), { opacity: 0, duration: 0.3 }, at + 0.1);
      if (sfx) sfx('ding', at + 0.1, 0.4);
    },
    // reveal the parts of one group: lines type in glyph by glyph (in document order), arrows draw (dashed ones fade:
    // drawing a dashed line would make it solid), wires draw, sparks pop with a zap, glows pulse, justifications fade
    // in, and a green answer lands after the typing. Returns when the group's motion is done.
    reveal: (tl, ctx, g, T, o = {}) => {
      const { sfx } = ctx;
      const inAns = el => !!el.closest('.ans');
      let t0 = T;
      g.querySelectorAll('.glyphs').forEach(gl => { if (inAns(gl)) return; t0 += A.typeTerm(tl, gl.parentNode === g ? gl : gl, t0, { per: o.per || 0.022 }) * 0.85; });
      const lines = [...g.querySelectorAll('line')].filter(l => !l.closest('.kit, .cring, .stub'));
      lines.forEach(l => {
        const poly = l.nextElementSibling && l.nextElementSibling.tagName === 'polygon' ? l.nextElementSibling : null;
        if (l.getAttribute('stroke-dasharray')) tl.from(l, { opacity: 0, duration: 0.5 }, T);
        else tl.from(l, { drawSVG: 0, duration: 0.4, ease: 'power1.inOut' }, T);
        if (poly) tl.from(poly, { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, T + 0.35);
      });
      const w = [...g.querySelectorAll('.wire')].filter(x => !inAns(x));
      if (w.length) tl.from(w, { drawSVG: 0, duration: 0.5, stagger: 0.08, ease: 'power1.inOut' }, T + 0.25);
      const stubs = g.querySelectorAll('.stub');
      if (stubs.length) tl.from(stubs, { opacity: 0, y: 6, duration: 0.3, stagger: 0.05 }, T + 0.35);
      g.querySelectorAll('.spark').forEach((s, i) => { A.pop(tl, s, T + 0.6 + i * 0.1, { d: 0.35 }); tl.to(s, { rotation: 45, transformOrigin: '50% 50%', duration: 0.5, yoyo: true, repeat: 3 }, T + 0.95); sfx('zap', T + 0.6, 0.3); });
      g.querySelectorAll('.hl').forEach(h => { tl.from(h, { opacity: 0, duration: 0.3 }, T + 0.2); tl.to(h, { opacity: 0.45, duration: 0.4, yoyo: true, repeat: 3 }, T + 0.5); });
      g.querySelectorAll('.jt').forEach(j => tl.from(j, { opacity: 0, x: -8, duration: 0.4 }, Math.max(T + 0.3, t0 - 0.2)));
      g.querySelectorAll('.ans').forEach((a, i) => A.answer(tl, a, Math.max(T + 0.3, t0) + i * 0.2, sfx));
      return t0;
    },
    // the whole work-frame motion (template W): the opening, then mo[0] typed in, then each step group at its time.
    // times: one per step (the narration's cues, in order). Banner steps slide up. o.skip: steps you animate yourself.
    work: (tl, ctx, times, o = {}) => {
      const { svg, n, sfx } = ctx;
      const dur = n ? n.duration : o.dur || 20;
      A.workIn(tl, ctx);
      const world = svg.querySelector('.world');
      const base = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      base.setAttribute('class', 'base');
      [...world.children].filter(el => !el.matches('.sf, .tag, .strip, .kit, #fx')).forEach(el => base.appendChild(el));
      world.insertBefore(base, world.querySelector('.sf') || null);
      base.querySelectorAll(':scope > text').forEach(el => A.fadeIn(tl, el, 0.4, 0.3));
      A.reveal(tl, ctx, base, 0.45, o);
      const skip = new Set(o.skip || []);
      times.forEach((T, i) => {
        const k = i + 1;
        world.querySelectorAll(`.sf[data-f="${k}"]`).forEach(g => {
          if (skip.has(k)) return;
          if (g.querySelector('.banner')) { A.banner(tl, g, T, sfx); return; }
          tl.from(g, { opacity: 0, duration: 0.2 }, T);
          A.reveal(tl, ctx, g, T, o);
        });
      });
      // idle: the toolkit row in use breathes for the whole frame
      const kh = world.querySelector('.kh');
      if (kh) A.pulse(tl, kh, 1.4, Math.max(1.7, dur - 1.6), { to: 0.5 });
    },
    // the opening of every work frame: tag and strip settle, the toolkit slides in and its row in use glows
    workIn: (tl, ctx) => {
      const { $ } = ctx;
      A.fadeIn(tl, $('.tag'), 0, 0.3);
      tl.from($('.strip'), { scaleY: 2.2, y: 60, opacity: 0, transformOrigin: '50% 0%', duration: 0.55, ease: 'power3.out' }, 0.02);
      const kit = $('.kit');
      if (kit) {
        tl.from(kit, { x: 40, opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.15);
        const kh = kit.querySelector('.kh');
        if (kh) A.flash(tl, kh, 0.7, 1.15);
      }
    },
  };
  G.ANIM = A;
})(window);
