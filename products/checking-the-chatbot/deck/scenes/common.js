/* Shared pieces for animated scenes: rails, the park example, and small GSAP verbs.
   Scenes author in the same 1000 x 562.5 space as the storyboard sketches. */
(function (G) {
  const D = G.SB_DRAW;
  G.SCENES = G.SCENES || {};

  // the two pipeline rails: Policy Model Creator (S4) and Answer Verifier (S5, S6)
  G.RAIL = {
    pmc: ['document', 'spans', 'policy units', 'merge', 'vet', 'policy model'],
    av: ['Q & A', '3 translations', 'agree?', 'solver', 'finding', 'feedback'],
  };

  // the running example (arithmetic checked in OUTLINE.md)
  G.PARK = {
    Q: "I'm a senior visiting in the low season,\nwith a budget of $35.40. Can I visit the park?",
    A: 'No, $35.40 is not enough.',
    R1: [['Low season (75% of $50)', '$37.50'], ['Senior discount 40%', '−$15.00'], ['Discount fee', '+$10.00'], ['Tax 10%', '+$3.25'], ['Total', '$35.75', 'r']],
    R2: [['Low season', '$37.50'], ['Discount, capped at 25%', '−$9.375'], ['Discount fee', '+$10.00'], ['Admission', '$38.125'], ['Paid with 15 credits', '−$15.00'],
      ['Cost of 15 credits (× $0.60)', '+$9.00'], ['Tax 10% on $32.125', '+$3.2125'], ['Total', '$35.3375', 'g']],
  };

  // budget bar on a $34.50–$36.50 scale; returns { svg, X } so scenes can tween the fill (class "fill")
  D.budget = (id, x, y, w, total, c, o = {}) => {
    const X = v => x + w * (v - 34.5) / 2;
    const lab = '$' + (Number.isInteger(Math.round(total * 1e6) / 1e4) ? total.toFixed(2) : String(total));
    return `<g id="${id}"><rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="#20242c"/>` +
      `<rect class="fill" x="${x}" y="${y}" width="${(X(total) - x).toFixed(1)}" height="16" rx="8" fill="${D.col(c)}" opacity=".85"/>` +
      `<g class="mark">${D.line(X(35.4), y - 14, X(35.4), y + 30, 'i', { sw: 2.5 })}${D.t(X(35.4), y - 20, 'budget $35.40', { a: 'middle', s: 12, c: 'i', w: 700 })}</g>` +
      (o.noLabel ? '' : `<g class="lab">${D.t(X(total), y + 46, lab, { a: 'middle', s: 13, c, w: 800, m: 1 })}</g>`) + '</g>';
  };

  // the seven verdicts as a row of pills (each <g class="vp">)
  D.VNAMES = ['VALID', 'INVALID', 'SATISFIABLE', 'IMPOSSIBLE', 'TRANSLATION AMBIGUOUS', 'NO TRANSLATIONS', 'TOO COMPLEX'];
  D.verdictRow = (x, y, s = 11, gap = 8) => {
    let xx = x, out = '';
    D.VNAMES.forEach(n => { out += `<g class="vp">${D.pill(xx, y, n, D.VERDICT[n], { s, h: 26 })}</g>`; xx += D.pill.width(n, s) + gap; });
    return out;
  };

  // a pipeline rail whose stages are separate groups (#<id> .st), so a scene can light them in turn
  D.railG = (id, stages, act = -1, y = 22) => {
    const n = stages.length, gap = 8, W = 960, w = (W - (n - 1) * gap) / n, acts = Array.isArray(act) ? act : [act];
    return `<g id="${id}">` + stages.map((s, i) => {
      const x = 20 + i * (w + gap), on = acts.includes(i), fs = Math.min(12.5, (w - 10) / (s.length * 0.58));
      return `<g class="st${on ? ' on' : ''}"><rect x="${x.toFixed(1)}" y="${y - 13}" width="${w.toFixed(1)}" height="26" rx="13" fill="${on ? D.P.a : '#20242c'}" stroke="${on ? D.P.a : D.P.k}" stroke-width="1.5"/>` +
        D.t((x + w / 2).toFixed(1), (y + fs * 0.36).toFixed(1), s, { a: 'middle', s: fs.toFixed(1), c: on ? '#16181d' : 'd', w: 700 }) + '</g>';
    }).join('') + `<line x1="20" y1="${y + 24}" x2="980" y2="${y + 24}" stroke="${D.P.k}" stroke-width="1"/></g>`;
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
    // light (or dim) stage i of a rail made by D.railG
    light: (tl, rail, i, at, on = true) => {
      const st = rail.querySelectorAll('.st')[i];
      tl.to(st.querySelector('rect'), { attr: { fill: on ? '#ffbf5e' : '#20242c', stroke: on ? '#ffbf5e' : '#343a46' }, duration: 0.3 }, at);
      tl.to(st.querySelector('text'), { attr: { fill: on ? '#16181d' : '#8b919c' }, duration: 0.3 }, at);
    },
  };
  G.ANIM = A;
})(window);
