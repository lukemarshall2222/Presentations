/* F15 · Beyond the horizon · Meeting Point #1 (CBMC) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail, line, trap, mach, arr, box } = D;
  const NY = 150;                 // number line
  const MPX = 500, MPY = 352, MPK = 1.15;
  const CLAUSES = ['(x₁ ∨ ¬x₂ ∨ x₉)', '(¬x₃ ∨ x₄)', '(x₂ ∨ ¬x₇)', '(¬x₁ ∨ x₈)'];
  const fmt = v => Math.round(v).toLocaleString('en-US');

  // Meeting Point 1, drawn like SB_DRAW.mp1 but in parts that can move
  const mp = () =>
    `<g id="mp" transform="translate(${MPX} ${MPY}) scale(${MPK})">` +
    `<g id="mpCode"><circle cx="-118" cy="-34" r="32" fill="#6aa9ff" fill-opacity=".22" stroke="#6aa9ff" stroke-width="2.5"/>${t(-118, -28, 'code', { a: 'middle', s: 15, c: 'b', w: 700 })}</g>` +
    `<g id="mpP"><circle cx="-118" cy="46" r="32" fill="#ffbf5e" fill-opacity=".22" stroke="#ffbf5e" stroke-width="2.5"/>${t(-118, 53, '¬P', { a: 'middle', s: 19, c: 'r', w: 800 })}</g>` +
    `<g id="mpA1">${arr(-84, -24, -34, -6, 'd', { sw: 2 })}</g><g id="mpA2">${arr(-84, 36, -34, 18, 'd', { sw: 2 })}</g>` +
    `<g id="mpBox"><rect x="-28" y="-50" width="156" height="104" rx="12" fill="#2a2f3a" stroke="#9aa3ad" stroke-width="2"/>` +
    CLAUSES.map((c, i) => `<g class="mpCl">${t(50, -22 + i * 21, c, { a: 'middle', s: 12.5, m: 1, c: '#c9ced6' })}</g>`).join('') + '</g>' +
    `<g id="mpLbl">${t(50, 76, 'one formula', { a: 'middle', s: 14, c: 'd' })}</g>` +
    `<g id="blobC"><circle cx="-118" cy="-34" r="32" fill="#6aa9ff" opacity=".5"/></g>` +
    `<g id="blobP"><circle cx="-118" cy="46" r="32" fill="#ffbf5e" opacity=".5"/></g>` +
    '</g>';

  G.SCENES.F15 = {
    title: 'Beyond the horizon · Meeting Point #1',
    defaults: { duration: 33, cues: { lit: 2.6, trap: 8.2, drop: 14.1, hot: 17.9, lesson: 20.0, mp: 25.4 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[3])}</g>` +
      `<g id="nl">` +
        `<rect id="lit" x="60" y="${NY - 22}" width="240" height="44" rx="4" fill="#ffbf5e" opacity=".2"/>` +
        `<rect id="beam" x="60" y="${NY - 22}" width="240" height="44" rx="4" fill="#ffbf5e" opacity="0"/>` +
        line(60, NY, 300, NY, 'd') + line(360, NY, 940, NY, 'd') + t(330, NY + 8, '//', { a: 'middle', s: 22, c: 'd' }) +
        t(60, NY + 42, '0', { s: 14, c: 'd', a: 'middle' }) + t(300, NY + 42, '100', { a: 'middle', s: 14, c: 'a', w: 700 }) +
        t(940, NY + 42, '4,294,967,295', { a: 'end', s: 14, c: 'd' }) +
      `</g>` +
      `<g id="litLbl">${t(180, NY - 36, 'checked exhaustively ✓', { a: 'middle', s: 16, c: 'a', w: 700 })}</g>` +
      `<g id="trapG">${trap(640, NY - 4, { k: 0.6 })}</g>` +
      `<g id="trapLbl">${t(640, NY - 36, 'the overflow, beyond the horizon', { a: 'middle', s: 15, c: 'r' })}${t(640, NY + 42, '92,682', { a: 'middle', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="mid">` +
        `<g id="asm">${box(60, 236, 300, 44, 'a', { fo: 0.12, l: '__CPROVER_assume(n <= 100);', ls: 15, lm: 1 })}</g>` +
        `<line id="strike" x1="70" y1="258" x2="350" y2="258" stroke="#ff6b6b" stroke-width="3.5" stroke-linecap="round"/>` +
        `<g id="cnt">${t(60, 326, 'loop copies needed:', { s: 15, c: 'd' })}<text id="cntN" x="60" y="364" font-size="30" font-weight="800" fill="#ebe7e0" class="mono">100</text></g>` +
        `<g id="m">${mach(790, 280, { l: 'SAT solver', k: 0.95 })}</g>` +
        `<g id="mHot" opacity="0">${mach(790, 280, { c: 'r', k: 0.95 })}${t(790, 380, 'overheating', { a: 'middle', s: 15, c: 'r', w: 700 })}</g>` +
      `</g>` +
      `<g id="lesson">${t(500, 512, 'A bounded proof is exhaustive within its bound. The bound is a choice.', { a: 'middle', s: 20, w: 700 })}</g>` +
      `<g id="mpHead">${t(500, 236, 'MEETING POINT 1 · MODEL CHECKING', { a: 'middle', s: 13, c: 'mc', w: 800 })}</g>` +
      mp() +
      `<g id="cap">${t(500, 512, 'Code becomes constraints. The solver hunts for a bug.', { a: 'middle', s: 22, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      A.fadeIn(tl, $('#nl'), 0.2, 0.6);
      tl.from($('#nl'), { y: 20, duration: 0.7, ease: 'power2.out' }, 0.2);

      // the searchlight sweeps 0…100: every value checked
      const l = cue.lit;
      tl.from($('#lit'), { scaleX: 0, transformOrigin: '0% 50%', duration: 1.4, ease: 'power1.inOut' }, l);
      tl.to($('#beam'), { opacity: 0.25, duration: 0.25, yoyo: true, repeat: 1 }, l + 1.4);
      A.fadeUp(tl, $('#litLbl'), l + 1.2);
      sfx('ding', l + 1.4, 0.5);
      tl.to($('#beam'), { opacity: 0.3, duration: 0.2, yoyo: true, repeat: 1 }, at('EXHAUSTIVELY', l, l + 3.4));

      // out in the dark, the trap
      const tr = cue.trap;
      tl.from($('#trapG'), { y: -60, opacity: 0, duration: 0.6, ease: 'bounce.out' }, tr + 0.3);
      A.fadeUp(tl, $('#trapLbl'), tr + 0.6);
      sfx('chomp', tr + 0.8, 0.4);
      tl.to($('#trapG'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, at('ninety-two', tr, tr + 3));

      // drop the bound: the assumption is struck out, the copy counter runs away
      const d = cue.drop;
      A.pop(tl, $('#asm'), d - 1.2, { from: 0.6 });
      A.draw(tl, $('#strike'), d + 0.1, { d: 0.35 });
      sfx('snip', d + 0.1, 0.8);
      tl.to([$('#asm'), $('#strike')], { x: -40, opacity: 0, duration: 0.6, ease: 'power2.in' }, d + 0.8);
      A.fadeIn(tl, $('#cnt'), d + 0.4, 0.4);
      const st = { v: 100 }, num = $('#cntN');
      tl.to(st, { v: 4294967296, duration: 4.2, ease: 'expo.in', onUpdate: () => { num.textContent = fmt(st.v); } }, d + 0.7);
      tl.to(num, { attr: { fill: '#ff6b6b' }, duration: 0.8 }, d + 3.5);
      tl.to($('#lit'), { scaleX: 1.12, transformOrigin: '0% 50%', duration: 3, ease: 'power1.in' }, d + 0.7);
      tl.to($('#lit'), { scaleX: 1, duration: 0.4 }, d + 3.8);

      // the solver overheats
      A.pop(tl, $('#m'), d - 0.8, { from: 0.6 });
      const h = cue.hot;
      tl.to($('#mHot'), { opacity: 1, duration: 0.6 }, h);
      tl.to($('#m'), { opacity: 0, duration: 0.6 }, h);
      A.shake(tl, $('#mHot'), h + 0.3, 4);
      A.shake(tl, $('#mHot'), h + 1.1, 4);
      sfx('blip', h + 0.3, 0.7);

      // the lesson
      A.fadeUp(tl, $('#lesson'), cue.lesson);
      tl.to($('#lit'), { opacity: 0.4, duration: 0.25, yoyo: true, repeat: 1 }, at('choice', cue.lesson, cue.lesson + 4));

      // Meeting Point 1: code and the flipped property melt into one formula
      const m = cue.mp;
      tl.to([$('#mid'), $('#lesson')], { opacity: 0, duration: 0.5 }, m - 0.3);
      tl.to([$('#nl'), $('#litLbl'), $('#trapG'), $('#trapLbl')], { opacity: 0.3, duration: 0.6 }, m - 0.3);
      A.fadeIn(tl, $('#mpHead'), m, 0.5);
      tl.from($('#mpCode'), { x: -80, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, m + 0.1);
      tl.from($('#mpP'), { x: -80, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, m + 0.3);
      A.arrow(tl, $('#mpA1'), m + 0.8, 0.35);
      A.arrow(tl, $('#mpA2'), m + 0.9, 0.35);
      A.pop(tl, $('#mpBox'), m + 1.0, { from: 0.5 });
      // copies of the two circles pour into the box and dissolve
      tl.set([$('#blobC'), $('#blobP')], { opacity: 0 }, 0);
      tl.set([$('#blobC'), $('#blobP')], { opacity: 1 }, m + 1.2);
      tl.to($('#blobC'), { x: 168, y: 34, scale: 0.3, transformOrigin: '50% 50%', opacity: 0, duration: 0.8, ease: 'power2.in' }, m + 1.2);
      tl.to($('#blobP'), { x: 168, y: -46, scale: 0.3, transformOrigin: '50% 50%', opacity: 0, duration: 0.8, ease: 'power2.in' }, m + 1.35);
      $$('.mpCl').forEach((c, i) => tl.from(c, { opacity: 0, y: -6, duration: 0.3 }, m + 1.8 + i * 0.18));
      A.fadeIn(tl, $('#mpLbl'), m + 2.4, 0.4);
      sfx('shimmer', m + 1.4, 0.7);
      const con = at('constraints', m, m + 3.5);
      A.fadeUp(tl, $('#cap'), con - 0.4);
      tl.to($('#mpBox rect'), { attr: { stroke: '#ebe7e0' }, duration: 0.25, yoyo: true, repeat: 1 }, con);
      const hunt = at('hunts', m, m + 5);
      tl.to($('#mp'), { scale: MPK * 1.03, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, hunt);
      sfx('chime', hunt + 0.3, 0.5);
    },
  };
})(window);
