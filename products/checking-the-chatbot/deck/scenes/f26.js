/* F26 · Revising answers */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr, bot, mach, verdict } = D;
  // Valid share from the paper (9% → 46%); the other bands are illustrative
  const BARS = [[9, 50, 26, 15], [30, 33, 22, 15], [40, 22, 23, 15], [46, 16, 23, 15]];
  const BC = ['g', 'a', 'r', 'd'], H = 220, Y0 = 290, BX = k => 560 + k * 100;
  // segment geometry: [y, h] for column k, band j (bottom-up)
  const SEG = BARS.map(b => { let y = Y0; return b.map(p => { const h = H * p / 100; y -= h; return [+y.toFixed(1), +h.toFixed(1)]; }); });
  const TAB = [['Invalid', '83.3%', '2.40', 'r'], ['Satisfiable', '68.8%', '1.45', 'a'], ['No Translations', '40.0%', '2.33', 'd'], ['Ambiguous', '24.6%', '1.71', 'v'], ['Impossible', '0%', '—', 'r']];

  G.SCENES.F26 = {
    title: 'Revising answers',
    defaults: { duration: 25.76, cues: { bars: 4.48, table: 17.12, lesson: 22.213 } },
    svg: () =>
      D.railG('rail', G.RAIL.av) +
      `<g id="bot">${bot(90, 150, { l: 'chatbot' })}</g>` +
      `<g id="a1" class="arrow">${arr(130, 140, 220, 140)}</g>` +
      `<g id="mach">${mach(270, 140, { k: 0.7 })}</g>` +
      `<g id="a2" class="arrow">${arr(310, 140, 356, 140)}</g>` +
      `<g id="sat">${verdict(420, 140, 'SATISFIABLE', { s: 11, r: 0 })}</g>` +
      `<g id="fb"><path id="fbp" d="M420 165 Q420 260 260 250 Q145 243 127 195" fill="none" stroke="#ffbf5e" stroke-width="2.5" stroke-dasharray="6 6"/>` +
        `<polygon points="123.1,184.7 131.7,193.2 122.3,196.8" fill="#ffbf5e"/></g>` +
      `<g id="fbl">${t(260, 272, 'feedback: scenarios', { a: 'middle', s: 13, c: 'a' })}</g>` +
      BARS.map((b, k) => `<g class="col" id="col${k}">` + b.map((p, j) => `<rect class="sg${j}" x="${BX(k)}" y="${SEG[k][j][0]}" width="60" height="${SEG[k][j][1]}" fill="${D.col(BC[j])}" opacity=".75"/>`).join('') +
        `<g class="pct">${t(BX(k) + 30, Y0 - H * b[0] / 100 / 2 + 5, b[0] + '%', { a: 'middle', s: 13, c: '#16181d', w: 800 })}</g>` +
        `<g class="rl">${t(BX(k) + 30, Y0 + 20, k ? `round ${k}` : 'start', { a: 'middle', s: 12, c: 'd' })}</g></g>`).join('') +
      `<g id="bcap">${t(760, 340, 'Valid share from the paper; other bands illustrative', { a: 'middle', s: 11, c: 'd' })}</g>` +
      `<g id="thead">${t(60, 356, 'starting verdict', { s: 11, c: 'd' })}${t(270, 356, 'fixed ≤5 rounds', { a: 'end', s: 11, c: 'd' })}${t(360, 356, 'avg rounds', { a: 'end', s: 11, c: 'd' })}</g>` +
      TAB.map(([n, s, r, c], i) => `<g class="row" id="row${i}"><rect class="rhl" x="50" y="${380 + i * 24 - 17}" width="320" height="23" rx="5" fill="${D.col(i === 4 ? 'r' : 'g')}" opacity="0"/>` +
        t(60, 380 + i * 24, n, { s: 14, c, w: 700 }) + t(270, 380 + i * 24, s, { a: 'end', s: 14, m: 1, c: 'i' }) + t(360, 380 + i * 24, r, { a: 'end', s: 14, m: 1, c: 'd' }) + '</g>').join('') +
      `<g id="les"><g class="lb">${box(440, 380, 520, 100, 'b', { fo: 0.08 })}</g>` +
        `<g class="l1">${t(700, 418, 'Impossible · Ambiguous · No Translations', { a: 'middle', s: 15, c: 'b', w: 700 })}</g>` +
        `<g class="l2">${t(700, 446, '→ usually fix the policy model, not the answer', { a: 'middle', s: 15, c: 'i' })}</g></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const rail = $('#rail');
      A.fadeIn(tl, rail, 0, 0.4);
      A.light(tl, rail, 5, 0.3);

      // the loop builds: chatbot → ARc → verdict → feedback → chatbot
      A.pop(tl, $('#bot'), 0.1, { from: 0.5 });
      A.arrow(tl, $('#a1'), 0.5, 0.35);
      A.pop(tl, $('#mach'), 0.75, { from: 0.5 });
      A.arrow(tl, $('#a2'), 1.05, 0.3);
      tl.from($('#sat'), { scale: 1.8, opacity: 0, svgOrigin: '420 140', duration: 0.3, ease: 'power3.in' }, 1.3);
      sfx('pop', 0.1, 0.4);
      sfx('stamp', 1.5, 0.4);
      const bk = at('back', 0.5, 1.12);
      tl.from($('#fb'), { opacity: 0, duration: 0.5 }, bk + 0.4);
      tl.from($('#fbp'), { attr: { 'stroke-dashoffset': 60 }, duration: 0.8, ease: 'power1.out' }, bk + 0.4);
      A.fadeUp(tl, $('#fbl'), bk + 0.7, { y: 6 });
      sfx('whoosh', bk + 0.4, 0.35);
      // marching feedback, the whole time
      tl.to($('#fbp'), { attr: { 'stroke-dashoffset': -240 }, duration: 23, ease: 'none' }, bk + 1.2);
      const bt = at('better', bk, 3.44);
      tl.to($('#bot'), { rotation: -6, svgOrigin: '90 186', duration: 0.15, yoyo: true, repeat: 3 }, bt);
      sfx('blip', bt, 0.35);

      // the bars grow, then reshape round by round
      const b = cue.bars;
      $$('#col0 rect').forEach((r, j) => tl.from(r, { attr: { y: SEG[0][j][0] + SEG[0][j][1], height: 0 }, duration: 0.35, ease: 'power2.out' }, b + 0.1 + j * 0.15));
      A.fadeIn(tl, $$('#col0 .pct, #col0 .rl'), b + 0.6, 0.3);
      sfx('pop', b + 0.1, 0.35);
      const rnd = [at('rounds', b, b + 0.56), b + 1.4, b + 2.1];
      for (let k = 1; k < 4; k++) {
        const s = Math.max(rnd[k - 1] + 0.1, b + 0.8 * k);
        $$(`#col${k} rect`).forEach((r, j) => tl.from(r, { attr: { x: BX(k - 1), y: SEG[k - 1][j][0], height: SEG[k - 1][j][1] }, opacity: 0, duration: 0.6, ease: 'power2.inOut' }, s));
        tl.from($$(`#col${k} .pct, #col${k} .rl`), { opacity: 0, duration: 0.3 }, s + 0.5);
        sfx('tick', s, 0.3);
      }
      const nn = at('nine', b, b + 3.12), ff = at('forty-six', nn, b + 4.16);
      tl.to($('#col0 .pct'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, nn);
      tl.to($('#col3 .pct'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, ff);
      tl.to($$('.sg0'), { opacity: 1, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.1 }, ff);
      sfx('chime', ff, 0.4);
      A.fadeIn(tl, $('#bcap'), ff + 0.6, 0.5);
      // scenarios are what fixes a "depends" answer
      const sc = at('scenarios', ff, b + 5.6);
      tl.to($$('.sg1'), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.12 }, sc);
      tl.to($('#fbl'), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, sc);
      const fg = at('forgot', sc, b + 11.8);
      tl.to($('#fbp'), { attr: { 'stroke-width': 4.5 }, duration: 0.25, yoyo: true, repeat: 1 }, fg - 0.4);
      tl.to($('#sat'), { y: -6, duration: 0.15, yoyo: true, repeat: 1 }, fg - 0.4);

      // Table 5 types in
      const tb = cue.table;
      A.fadeIn(tl, $('#thead'), tb - 0.3, 0.4);
      TAB.forEach((_, i) => {
        $$(`#row${i} text`).forEach((x, k) => A.type(tl, x, tb + i * 0.45 + k * 0.12, { cps: 50 }));
      });
      sfx('type', tb, 0.35);
      const of = at('often', tb, tb + 1.9);
      tl.to($('#row0 .rhl'), { opacity: 0.2, duration: 0.25 }, of);
      tl.to($('#row0 .rhl'), { opacity: 0, duration: 0.4 }, of + 1.6);
      const nv = at('never', of, tb + 4);
      tl.to($('#row4 .rhl'), { opacity: 0.22, duration: 0.25 }, nv);
      A.shake(tl, $('#row4'), nv + 0.1, 4);
      sfx('zap', nv, 0.4);

      // the lesson
      const ls = cue.lesson;
      tl.from($('#les .lb'), { scaleY: 0, opacity: 0, svgOrigin: '700 430', duration: 0.45, ease: 'back.out(1.6)' }, ls);
      A.fadeUp(tl, $('#les .l1'), ls + 0.3, { y: 8 });
      const pm = at('policy', ls, ls + 1.5);
      A.fadeUp(tl, $('#les .l2'), pm - 0.2, { y: 8 });
      tl.to($('#les .lb rect'), { attr: { 'stroke-width': 3.5 }, duration: 0.25, yoyo: true, repeat: 1 }, pm + 0.3);
      sfx('ding', pm, 0.4);

      // idle
      A.bob(tl, $('#bot'), bt + 1, 25.4 - bt - 1, 2);
      tl.to($$('#mach circle')[1], { attr: { cx: -3 }, duration: 0.9, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 2);
    },
  };
})(window);
