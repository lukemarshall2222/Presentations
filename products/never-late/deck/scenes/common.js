/* Shared pieces for the Never Late scenes: the storyboard's frame helpers (G.NL) and small GSAP verbs (G.ANIM).
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches.

   Hooks the draw kit leaves in its SVG (animate these):
     frag(i, …)   <g class="sf" data-f="i">  (fade-outs also .sf-out); A.steps() reveals them on cue
     TL           .axis · .job[data-lane data-a data-b data-x data-y] (its <rect>; a Critical Section outline .cs)
                  · .rel (release arrow) · .dl (deadline) · .win · .span · .brk · .vl
     ladder       .ladder · .rung[data-l] · .tk[data-l] (a Task pill on its rung) · .pend[data-l] (pending dot)
                  · .ceil[data-l] (the Ceiling Bar group: its rect, its line, its label)
     rs           .rsbg (card) · .rl[data-i] (one code line) · .rhl[data-i] (a highlight bar)
     tty          .ttybg · .tr[data-i] (one terminal row)
     panel        .pr[data-i] (one row)
     memmap       .room[data-i]      mailbox  .mslot[data-i] (filled) · .eslot[data-i] (empty)
     scard        .meth[data-i] · .meth-empty      meter .meter · .mfill
     ring         .cring[data-c] with .arc and .num (A.countdown drains it)
     also .stamp · .spark · .ck (✓) · .x (✗) · .chip · .wheel[data-x data-y]
   D.g(inner, { id, cls }) wraps anything in a group you can address. */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};
  G.SB_DECK = true; // frag() now emits <g class="sf" data-f> instead of reveal.js fragments; ring() starts full

  const { t, line, frag, ring } = D;

  /* ---------- the storyboard's frame helpers (storyboard/frames.js), same names ---------- */
  const hd = (s, sub) => t(28, 40, s, { s: 22, w: 800 }) + (sub ? t(28, 62, sub, { s: 14, c: 'd' }) : '');
  const cap = (s, c = 'd', y = 540) => t(500, y, s, { a: 'middle', s: 15, c, w: 600 });
  const path = s => t(28, 548, s, { s: 11, c: 'd', m: 1 });
  function tbl(x, y, cols, rows, o = {}) {
    const fs = o.s || 14, rh = o.rh || fs * 1.9;
    let s = '';
    rows.forEach((r, i) => {
      let cx = x;
      const ry = y + i * rh;
      if (i === 0 && o.head !== false) s += line(x, ry + rh * 0.35, x + cols.reduce((a, c) => a + c.w, 0), ry + rh * 0.35, 'k', { sw: 1.5 });
      let row = '';
      r.forEach((cell, j) => {
        let c = i === 0 && o.head !== false ? 'd' : (o.c || 'i'), txt = String(cell);
        const m = /^([a-z]{1,2})\|/.exec(txt); if (m && D.P[m[1]]) { c = m[1]; txt = txt.slice(m[0].length); }
        const ax = cols[j].a === 'middle' ? cx + cols[j].w / 2 : cols[j].a === 'end' ? cx + cols[j].w - 8 : cx;
        row += t(ax, ry, txt, { s: fs, c, a: cols[j].a, m: cols[j].m, w: i === 0 && o.head !== false ? 700 : (cols[j].b ? 700 : 500) });
        cx += cols[j].w;
      });
      s += `<g class="trow" data-i="${i}">${row}</g>`; // deck addition: one group per table row
    });
    return s;
  }
  // the pause-and-try corner: the countdown ring and the spoken cue (step f)
  const pause = (f, cue = 'pause the video and try it') => frag(f, ring(940, 58, 4, { l: 'pause · 4 s' }) + `<g class="cue">${t(500, 522, cue, { a: 'middle', s: 18, c: 'a', w: 700 })}</g>`);
  const TK = { control: 'pa', echo: 'pa', sensor: 'pa', pulse: 'pc', log: 'pc', filter: 'pb', sampler: 'pb' };
  G.NL = { hd, cap, path, tbl, pause, TK };

  // an arrow as one group, so its shaft can draw on and its head can pop
  D.arrG = (id, x1, y1, x2, y2, c = 'd', o = {}) => `<g id="${id}" class="arrow">${D.arr(x1, y1, x2, y2, c, o)}</g>`;

  // yoyo repeats for a loop of legs of d seconds that must END within len: an odd repeat count r with (r + 1) * d <= len
  const fit = (len, d) => { let r = Math.floor(len / d) - 1; if (r % 2 === 0) r--; return Math.max(1, r); };
  const all = x => (x == null ? [] : x.length != null && typeof x !== 'string' ? [...x] : [x]);

  const A = {
    pop: (tl, el, at, o = {}) => tl.from(el, { scale: o.from != null ? o.from : 0, opacity: 0, transformOrigin: '50% 50%', duration: o.d || 0.5, ease: o.ease || 'back.out(2)' }, at),
    fadeUp: (tl, el, at, o = {}) => tl.from(el, { y: o.y != null ? o.y : 14, opacity: 0, duration: o.d || 0.6, ease: 'power2.out', stagger: o.stagger || 0 }, at),
    fadeIn: (tl, el, at, d = 0.5) => tl.from(el, { opacity: 0, duration: d, ease: 'power1.out' }, at),
    fadeOut: (tl, el, at, d = 0.4) => tl.to(el, { opacity: 0, duration: d, ease: 'power1.in' }, at),
    slideIn: (tl, el, at, o = {}) => tl.from(el, { x: o.x != null ? o.x : -30, opacity: 0, duration: o.d || 0.5, ease: 'power2.out', stagger: o.stagger || 0 }, at),
    draw: (tl, el, at, o = {}) => tl.from(el, { drawSVG: 0, duration: o.d || 0.6, ease: o.ease || 'power1.inOut', stagger: o.stagger || 0 }, at),
    // draw an arrow group made by D.arr / D.arrG (a <line> and a <polygon>)
    arrow: (tl, g, at, d = 0.45) => {
      tl.from(g.querySelector('line'), { drawSVG: 0, duration: d, ease: 'power1.inOut' }, at);
      tl.from(g.querySelector('polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, at + d * 0.85);
    },
    spin: (tl, el, at, cx, cy, o = {}) => tl.to(el, { rotation: o.deg || 180, svgOrigin: `${cx} ${cy}`, duration: o.d || 1.2, ease: o.ease || 'power2.inOut' }, at),
    // idle motion so nothing is ever perfectly frozen; ends within len (if len ≥ one cycle: 2.8 s bob, 1.6 s pulse)
    bob: (tl, el, at, len, amp = 3) => tl.to(el, { y: `-=${amp}`, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 1.4) }, at),
    pulse: (tl, el, at, len, o = {}) => tl.to(el, { opacity: o.to != null ? o.to : 0.55, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: fit(len, 0.8) }, at),
    shake: (tl, el, at, amp = 5) => tl.to(el, { x: amp, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, at).set(el, { x: 0 }, at + 0.32),
    flash: (tl, el, at, k = 1.12) => tl.to(el, { scale: k, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, at),
    // a glow: an element blinks between `from` and full opacity and ENDS at full (an even repeat count)
    glow: (tl, el, at, o = {}) => tl.fromTo(el, { opacity: o.from != null ? o.from : 0.5 }, { opacity: 1, duration: o.d || 0.3, yoyo: true, repeat: o.repeat != null ? o.repeat + (o.repeat % 2) : 4, ease: 'sine.inOut', immediateRender: false }, at),
    // fly a clone of some text along an arc from (x1,y1) to (x2,y2) into `layer` (an empty <g id="fx">)
    fly: (tl, layer, label, x1, y1, x2, y2, at, o = {}) => {
      const ns = 'http://www.w3.org/2000/svg', el = document.createElementNS(ns, 'text');
      el.setAttribute('x', x1); el.setAttribute('y', y1); el.setAttribute('text-anchor', 'middle');
      el.setAttribute('font-size', o.s || 18); el.setAttribute('fill', D.col(o.c || 'a')); el.setAttribute('font-weight', 700);
      if (o.m !== false) el.setAttribute('class', 'mono');
      el.textContent = label;
      layer.appendChild(el);
      const st = { p: 0 }, lift = o.lift != null ? o.lift : 50, d = o.d || 0.7;
      tl.set(el, { opacity: 1 }, at - 0.001);
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'power2.inOut', immediateRender: false, onUpdate: () => {
        const p = st.p, x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p - Math.sin(Math.PI * p) * lift;
        el.setAttribute('x', x.toFixed(1)); el.setAttribute('y', y.toFixed(1));
      } }, at);
      if (!o.keep) tl.to(el, { opacity: 0, duration: 0.2 }, at + d);
      tl.set(el, { opacity: 0 }, 0);
      return d;
    },
    // reveal a sketch's step groups (<g class="sf" data-f="k">) at time k: entering ones rise in, fade-outs leave.
    // times: [t1, t2, …] for steps 1, 2, … (or {k: time}). o.skip: steps you animate yourself.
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

    /* ---------- verbs for this kit ---------- */
    // grow Timeline job blocks (.job groups) from their left edge, as if the processor were running them.
    // o.rate: ms of Timeline per second of video (default: each block takes o.d, 0.5 s); o.stagger
    jobs: (tl, els, at, o = {}) => {
      all(els).forEach((j, k) => {
        const r = j.querySelector('rect'), x = j.dataset.x || (r && r.getAttribute('x'));
        const d = o.rate ? Math.max(0.15, (+j.dataset.b - +j.dataset.a) / o.rate) : (o.d || 0.5);
        const when = at + (o.stagger || 0) * k;
        tl.from(j.querySelectorAll('rect'), { scaleX: 0, svgOrigin: `${x} 0`, duration: d, ease: o.ease || 'none' }, when);
        const lab = j.querySelector('text');
        if (lab) tl.from(lab, { opacity: 0, duration: 0.2 }, when + d * 0.7);
      });
    },
    // play a Timeline in time order: every .job, .rel, .dl inside root appears when its own start time is reached.
    // t0: video time at which Timeline time v0 is reached; rate: Timeline units per second of video.
    play: (tl, root, at, o = {}) => {
      const rate = o.rate || 4, v0 = o.v0 || 0;
      const when = v => at + Math.max(0, (v - v0) / rate);
      root.querySelectorAll('.job').forEach(j => A.jobs(tl, j, when(+j.dataset.a), { rate }));
      return when;
    },
    // a release arrow shooting up (a .rel group), with an optional sound
    rel: (tl, el, at, sfx, gain = 0.25) => {
      all(el).forEach((r, k) => {
        tl.from(r, { y: 10, opacity: 0, duration: 0.3, ease: 'back.out(2)' }, at + k * 0.08);
      });
      if (sfx) sfx('tick', at, gain);
    },
    // type the lines of a code card (.rl), terminal (.tr) or panel (.pr) one after another
    lines: (tl, els, at, o = {}) => {
      const L = all(els), per = o.per != null ? o.per : 0.18;
      L.forEach((l, k) => tl.from(l, { opacity: 0, x: o.x != null ? o.x : -6, duration: 0.25, ease: 'power1.out' }, at + k * per));
      return L.length * per;
    },
    // a terminal row typed character by character (works on a .tr group; its <text> may hold <tspan>s)
    typeRow: (tl, row, at, o = {}) => {
      const txt = row.querySelector('text'), d = o.d || 0.6;
      tl.from(txt, { clipPath: 'inset(0 100% 0 0)', duration: d, ease: 'steps(' + (o.steps || 18) + ')' }, at);
      return d;
    },
    // move a highlight bar (.rhl rect) to sit on code line i of a card made with rs(x, y, …, { s })
    hlTo: (tl, bar, at, dy, d = 0.35) => tl.to(bar, { y: dy, duration: d, ease: 'power2.inOut' }, at),
    // the Ceiling Bar (.ceil group) rising from the floor: it grows from its bottom edge
    ceilUp: (tl, ceil, at, sfx, o = {}) => {
      const r = ceil.querySelector('rect'), bottom = +r.getAttribute('y') + +r.getAttribute('height');
      tl.from(r, { scaleY: 0, svgOrigin: `0 ${bottom}`, duration: o.d || 0.6, ease: 'power2.out' }, at);
      tl.from(ceil.querySelectorAll('line, text'), { y: +r.getAttribute('height'), opacity: 0, duration: o.d || 0.6, ease: 'power2.out' }, at);
      if (sfx) sfx('whoosh', at, 0.3);
    },
    ceilDown: (tl, ceil, at, sfx, o = {}) => {
      const r = ceil.querySelector('rect'), h = +r.getAttribute('height');
      tl.to(ceil.querySelectorAll('line, text'), { y: h, opacity: 0, duration: o.d || 0.5, ease: 'power2.in' }, at);
      tl.to(r, { scaleY: 0, svgOrigin: `0 ${+r.getAttribute('y') + h}`, duration: o.d || 0.5, ease: 'power2.in' }, at);
      if (sfx) sfx('whoosh', at, 0.25);
    },
    // a meter draining from full to frac (0 = empty) over d seconds
    drain: (tl, meter, at, d, frac = 0) => {
      const f = meter.querySelector('.mfill');
      if (f) tl.fromTo(f, { scaleX: 1 }, { scaleX: Math.max(0.001, frac), svgOrigin: `${f.getAttribute('x')} 0`, duration: d, ease: 'none', immediateRender: false }, at);
    },
    // a stamp slamming in
    stamp: (tl, el, at, sfx) => {
      tl.from(el, { scale: 2.2, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'power3.in' }, at);
      if (sfx) sfx('stamp', at + 0.3, 0.5);
    },
    // a red ✗ / spark arriving with a shake and a blip
    fail: (tl, el, at, sfx) => {
      A.pop(tl, el, at, { d: 0.35, ease: 'back.out(3)' });
      A.shake(tl, el, at + 0.35, 4);
      if (sfx) sfx('blip', at, 0.45);
    },
    // a green ✓ landing with a ding
    pass: (tl, el, at, sfx) => {
      A.pop(tl, el, at, { d: 0.4 });
      if (sfx) sfx('ding', at + 0.05, 0.4);
    },
    // the 4-second countdown on a .cring: the arc drains through the recorded gap, the number steps 4 → 1,
    // a tick on each number, a chime as it empties. Scrub-safe (driven by onUpdate).
    countdown: (tl, ring, at, d, sfx, n = 4) => {
      const arc = ring.querySelector('.arc'), num = ring.querySelector('.num'), C = +ring.dataset.c, st = { p: 0 };
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'none', immediateRender: false, onUpdate: () => {
        arc.setAttribute('stroke-dashoffset', (C * st.p).toFixed(2));
        num.textContent = String(Math.max(1, n - Math.floor(st.p * n)));
      } }, at);
      for (let i = 0; i < n; i++) sfx('tick', at + i * d / n, 0.35);
      sfx('chime', at + d - 0.15, 0.4);
      for (let i = 1; i < n; i++) tl.fromTo(num, { scale: 1.25 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'power2.out', immediateRender: false }, at + i * d / n);
      tl.to(ring, { opacity: 0.35, duration: 0.25 }, at + d);
    },
    // the whole pause beat: at cue time `at` the ring pops and the spoken cue rises; the ring counts through the gap
    pauseBeat: (tl, ctx, at) => {
      const { $, n, sfx } = ctx;
      const gap = n && n.gaps && n.gaps[0] ? n.gaps[0] : { at: at + 1.5, d: 4 };
      const ring = $('.cring'), cue = $('.cue');
      if (cue) tl.from(cue, { opacity: 0, y: 8, duration: 0.4, ease: 'power2.out' }, at);
      A.pop(tl, ring, at + 0.1, { from: 0.4, d: 0.45 });
      sfx('pop', at + 0.1, 0.3);
      A.countdown(tl, ring, gap.at, gap.d, sfx);
      return gap;
    },
  };
  G.ANIM = A;
})(window);
