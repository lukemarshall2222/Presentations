/* Shared animation layer for the Pause and Plot decks (from the Arrows and Angles vector-kit decks).
   Every scene draws its storyboard sketch (G.SB.FRAMES[k].svg(), from lib/frames.js, a copy of storyboard/frames.js),
   in the same 1000 x 562.5 space. With G.SB_DECK set, frag(i, …) emits <g class="sf" data-f="i"> (fade-outs: .sf-out).

   A.auto(tl, ctx) is the whole motion of a frame:
     - the opening state (everything outside a step group) builds in during the first ~1.5 s;
     - step k builds in at cue s<k> (the narration's {s<k>} marker), element by element in document order:
       solid lines and arcs draw on, arrowheads pop after their shaft, dashed lines and shapes fade, points pop,
       text rises in, ✓ pops with a ding, ✗ with a blip, stamps thump down;
     - fade-out groups leave at their cue;
     - a countdown ring drains through the narration's recorded <gap 4>;
     - idle: the newest step breathes very slightly, so the picture is never perfectly frozen. */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};
  G.SB_DECK = true;
  const { t } = D;

  // the countdown ring: a grey track, an amber arc that drains (.arc), the number (.num). No caption in the deck.
  const cring = (x, y, n = 4, o = {}) => {
    const r = o.r || 28, C = +(2 * Math.PI * r).toFixed(2);
    return `<g class="cring" data-c="${C}"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle class="arc" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${D.col('a')}" stroke-width="5" stroke-dasharray="${C} ${C}" stroke-dashoffset="0" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      `<text class="num" x="${x}" y="${(y + 9).toFixed(1)}" font-size="26" fill="${D.col('a')}" text-anchor="middle" font-weight="800">${n}</text></g>`;
  };
  // frames.js (loaded after this file) picks these up when it destructures the kit
  D.ring = (x, y, n = 4, o = {}) => cring(x, y, n, o);
  const stamp0 = D.stamp;
  D.stamp = (...a) => `<g class="stampg">${stamp0(...a)}</g>`;

  const fit = (len, d) => { let r = Math.floor(len / d) - 1; if (r % 2 === 0) r--; return Math.max(1, r); };
  const A = {
    pop: (tl, el, at, o = {}) => tl.from(el, { scale: o.from != null ? o.from : 0, opacity: 0, transformOrigin: '50% 50%', duration: o.d || 0.45, ease: o.ease || 'back.out(2)' }, at),

    // the countdown: the arc drains linearly through the gap, the number steps 4 → 1, a tick on each, a chime as it empties
    countdown: (tl, ring, at, d, sfx, n = 4, keep = false) => {
      const arc = ring.querySelector('.arc'), num = ring.querySelector('.num'), C = +ring.dataset.c, st = { p: 0 };
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'none', immediateRender: false, onUpdate: () => {
        arc.setAttribute('stroke-dashoffset', (C * st.p).toFixed(2));
        num.textContent = String(Math.max(1, n - Math.floor(st.p * n)));
      } }, at);
      for (let i = 0; i < n; i++) sfx('tick', at + i * d / n, 0.35);
      sfx('chime', at + d - 0.15, 0.4);
      for (let i = 1; i < n; i++) tl.fromTo(num, { scale: 1.25 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.out', immediateRender: false }, at + i * d / n);
      if (keep) {
        // a demo count: the ring refills to a full 4 and stays
        const rf = { p: 0 };
        tl.fromTo(rf, { p: 0 }, { p: 1, duration: 0.6, ease: 'power2.out', immediateRender: false, onUpdate: () => { arc.setAttribute('stroke-dashoffset', (C * (1 - rf.p)).toFixed(2)); if (rf.p > 0) num.textContent = String(n); } }, at + d + 0.3);
        return;
      }
      // the pause is over: the ring and its spoken cue leave together
      tl.to(ring.closest('.sf') || ring, { opacity: 0, duration: 0.4 }, at + d + 0.1);
    },

    // the units of a group, in document order: atomic groups (stamps, rings, clipped grids) or leaf shapes and texts
    units: root => {
      const out = [];
      const walk = el => {
        for (const c of el.children) {
          const tag = c.tagName.toLowerCase();
          if (tag === 'clippath' || tag === 'defs') continue;
          if (c.classList.contains('sf')) { if (c.classList.contains('sf-out')) walk(c); continue; } // a nested step owns itself
          if (tag === 'g' && (c.classList.contains('stampg') || c.classList.contains('cring') || c.hasAttribute('clip-path'))) { out.push(c); continue; }
          if (tag === 'g') { walk(c); continue; }
          out.push(c);
        }
      };
      walk(root);
      return out;
    },

    // build one group's units in, starting at T; returns when the last one starts
    build: (tl, ctx, root, T, o = {}) => {
      const { sfx } = ctx;
      const us = A.units(root);
      const span = o.span != null ? o.span : 1.3;
      const st = us.length > 1 ? Math.min(o.per || 0.07, span / (us.length - 1)) : 0;
      let k = 0, heads = new Set(), last = T;
      us.forEach(el => {
        if (heads.has(el)) return;
        const at = T + st * k++; last = at;
        const tag = el.tagName.toLowerCase(), cls = el.classList;
        if (cls.contains('stampg')) { tl.from(el, { scale: 1.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.32, ease: 'power3.in' }, at + 0.15); sfx('stamp', at + 0.45, 0.45); return; }
        if (cls.contains('cring')) { A.pop(tl, el, at, { from: 0.4 }); sfx('pop', at, 0.3); return; }
        if (tag === 'g') { tl.from(el, { opacity: 0, duration: 0.7 }, at); return; }
        if (tag === 'line') {
          const nx = el.nextElementSibling;
          const head = nx && nx.tagName.toLowerCase() === 'polygon' && nx.getAttribute('points').split(' ').length === 3 && !nx.getAttribute('fill-opacity') ? nx : null;
          if (el.getAttribute('stroke-dasharray')) tl.from(el, { opacity: 0, duration: 0.45 }, at);
          else tl.from(el, { drawSVG: 0, duration: 0.42, ease: 'power1.inOut' }, at);
          if (head) { heads.add(head); tl.from(head, { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, at + 0.36); }
          return;
        }
        if (tag === 'path' || tag === 'polyline') {
          const fill = el.getAttribute('fill');
          if ((!fill || fill === 'none') && !el.getAttribute('stroke-dasharray')) tl.from(el, { drawSVG: 0, duration: 0.5, ease: 'power1.inOut' }, at);
          else tl.from(el, { opacity: 0, duration: 0.45 }, at);
          return;
        }
        if (tag === 'circle') { A.pop(tl, el, at, { d: 0.3 }); return; }
        if (tag === 'polygon' || tag === 'rect') { tl.from(el, { opacity: 0, scale: 0.96, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.out' }, at); return; }
        if (tag === 'text') {
          const m = el.textContent.trim();
          if (m === '✓') { A.pop(tl, el, at + 0.25, { d: 0.35 }); sfx('ding', at + 0.25, 0.35); return; }
          if (m === '✗') { A.pop(tl, el, at + 0.2, { d: 0.35 }); sfx('blip', at + 0.2, 0.35); return; }
          tl.from(el, { y: 6, opacity: 0, duration: 0.45, ease: 'power2.out' }, at);
          return;
        }
        tl.from(el, { opacity: 0, duration: 0.4 }, at);
      });
      return last;
    },

    // the whole frame: opening state, then each step at its cue, fade-outs, the countdown, a little idle life
    auto: (tl, ctx, o = {}) => {
      const { svg, cue, n, sfx } = ctx;
      const world = svg.querySelector('.world');
      const dur = n ? n.duration : o.dur || 20;
      // the opening state: everything not inside a step group (a top-level fade-out group counts as opening state)
      const base = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      base.setAttribute('class', 'base');
      [...world.children].filter(el => !(el.classList.contains('sf') && !el.classList.contains('sf-out'))).forEach(el => base.appendChild(el));
      world.insertBefore(base, world.firstChild);
      A.build(tl, ctx, base, 0.1, { span: o.baseSpan || 1.4 });
      if (A.units(base).length) sfx('whoosh', 0.05, 0.25);
      const steps = [...new Set([...world.querySelectorAll('.sf')].map(g => +g.dataset.f))].sort((a, b) => a - b);
      const T = k => cue['s' + k] != null ? cue['s' + k] : (k / (steps.length + 1)) * dur;
      let newest = null;
      steps.forEach(k => {
        const at = T(k);
        world.querySelectorAll(`.sf[data-f="${k}"]`).forEach(g => {
          if (g.classList.contains('sf-out')) { tl.to(g, { opacity: 0, duration: 0.45 }, at); return; }
          A.build(tl, ctx, g, at, o);
          newest = { g, at };
        });
        sfx('pop', at, 0.16);
      });
      // countdown through the recorded silence
      const ring = world.querySelector('.cring');
      // o.ring: 'demo' = one quick count that refills (the intro); 'logo' = no count (the outro's title)
      if (ring && o.ring !== 'logo') {
        const rs = ring.closest('.sf'), rk = rs ? +rs.dataset.f : 1;
        if (o.ring === 'demo') A.countdown(tl, ring, T(rk) + 0.6, 2.4, sfx, 4, true);
        else {
          const gap = n && n.gaps && n.gaps[0] ? n.gaps[0] : { at: T(rk) + 1.2, d: 4 };
          A.countdown(tl, ring, gap.at, gap.d, sfx);
        }
      }
      // idle: the newest step breathes once its build is done (and stops before the frame ends)
      if (newest && !o.still) {
        const from = newest.at + 2, len = dur - from - 0.4;
        if (len > 3) tl.to(newest.g, { opacity: 0.9, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 1.4) }, from);
      }
      if (o.hold) tl.to({}, { duration: o.hold }, dur);
    },
  };
  G.ANIM = A;
})(window);
