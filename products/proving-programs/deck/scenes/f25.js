/* F25 · When it fails: you join the loop, and the trap (Verus) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill, rail, code, you, trap, line } = D;
  const cx = 200, cy = 300, R = 100;
  const CHIPS = [['entry', 30], ['preserve', 140], ['exit', 250]];
  const LEMMA = ['v|proof fn lemma_tri(n: nat)', 'v|    ensures 2 * tri(n) == n * (n + 1)', 'v|    decreases n', 'v|{ if n > 0 { lemma_tri((n - 1) as nat); }', 'v|  /* + nonlinear_arith hint */ }'];

  G.SCENES.F25 = {
    title: 'When it fails: you join the loop · the trap',
    defaults: { duration: 40, cues: { error: 3.5, loop: 7.7, lemma: 13.8, insight: 20.6, trap: 24.3, every: 29.6, refuse: 32.2 } },
    svg: () =>
      `<g id="rail">${rail(G.RAIL[5], -1)}</g>` +
      // three obligation chips; the middle one goes red and becomes the error card
      CHIPS.map(([l, x], i) => i === 1
        ? `<rect id="errBox" x="${x}" y="70" width="100" height="40" rx="8" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/>` +
          `<g id="chipLbl">${t(x + 50, 95, l, { a: 'middle', s: 13, c: 'a', w: 700 })}</g>`
        : `<g class="chip">${box(x, 70, 100, 40, 'a', { fo: 0.14, rx: 8 })}<g class="lbl">${t(x + 50, 95, l, { a: 'middle', s: 13, c: 'a', w: 700 })}</g>` +
          `<g class="ok" opacity="0"><rect x="${x}" y="70" width="100" height="40" rx="8" fill="#16261e" stroke="#5fd99a" stroke-width="2"/>${t(x + 50, 95, '✓ ' + l, { a: 'middle', s: 13, c: 'g', w: 700 })}</g></g>`).join('') +
      `<g id="err1">${t(386, 110, 'error: invariant not satisfied', { s: 14, m: 1, c: 'r' })}</g>` +
      `<g id="err2">${t(386, 135, 'at the end of the loop body', { s: 13, c: 'd' })}</g>` +
      `<g id="fixed" opacity="0">${t(520, 124, '✓ verified, in seconds', { a: 'middle', s: 17, c: 'g', w: 800 })}</g>` +
      // the edit → verify → error loop, with you in the middle
      `<circle id="ring" cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#8b919c" stroke-width="2" stroke-dasharray="5 7"/>` +
      `<g id="orb"><circle cx="${cx + R}" cy="${cy}" r="7" fill="#ffbf5e"/></g>` +
      `<g id="sEdit">${pill(cx - 38, cy - R - 16, 'edit', 'v', { s: 14, w: 76 })}</g>` +
      `<g id="sVerify">${pill(cx + 30, cy + 58, 'verify · seconds', 'g', { s: 13 })}</g>` +
      `<g id="sErr">${pill(cx - 170, cy + 58, 'error at a line', 'r', { s: 13 })}</g>` +
      `<g id="you">${you(cx, cy, { k: 0.9 })}</g>` +
      // the lemma you add
      `<g id="lemma">${code(370, 180, LEMMA, { s: 13 })}</g>` +
      `<g id="lemLbl">${t(370, 326, 'Induction = a recursive ghost function.', { s: 14, c: 'v', w: 600 })}</g>` +
      // the trap: delete the precondition
      `<g id="del">${t(760, 96, 'Delete the precondition:', { s: 14, c: 'd' })}</g>` +
      `<g id="pre">${code(760, 106, ['a|requires n <= 92681'], { s: 13 })}</g>` +
      `<line id="strike" x1="770" y1="126" x2="940" y2="126" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/>` +
      `<g id="ovf">${box(760, 176, 220, 92, 'r', { fill: '#2b1a1f', fo: 1 })}${t(774, 202, 'possible overflow', { c: 'r', s: 15, w: 700 })}` +
      `<g class="ln">${t(774, 228, 's += i', { s: 13, m: 1 })}</g><g class="ln">${t(774, 248, 'for every n', { s: 13, m: 1 })}</g></g>` +
      `<g id="nl">${line(770, 304, 970, 304, 'd')}${t(770, 326, '0', { s: 12, c: 'd' })}${t(970, 326, '2³²', { a: 'end', s: 12, c: 'd' })}</g>` +
      `<rect id="sweep" x="770" y="296" width="200" height="16" rx="4" fill="#ff6b6b" opacity=".55"/>` +
      `<g id="trap">${trap(870, 372, { closed: 1, k: 0.8, c: 'a' })}</g>` +
      `<g id="refuse">${t(870, 420, 'Refuses until you say\nwhy it’s safe.', { a: 'middle', s: 14 })}</g>` +
      `<g id="cap">${t(30, 498, 'The solver does the bookkeeping. You supply the insight.', { s: 20, w: 700 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);

      // three obligations come back from the solver: two green, one red
      tl.from([...$$('.chip'), $('#errBox'), $('#chipLbl')], { y: -20, opacity: 0, duration: 0.4, stagger: 0.1 }, 0.3);
      $$('.chip').forEach((c, i) => { tl.to(c.querySelector('.ok'), { opacity: 1, duration: 0.3 }, 1.2 + i * 0.3); });
      sfx('ding', 1.2, 0.4);
      const red = at('red', 0, 2);
      tl.to($('#errBox'), { stroke: '#ff6b6b', fill: '#ff6b6b', duration: 0.3 }, red);
      tl.to($('#chipLbl text'), { fill: '#ff6b6b', duration: 0.3 }, red);
      tl.to($('#errBox'), { x: 4, duration: 0.06, yoyo: true, repeat: 5 }, red + 0.3);
      sfx('blip', red, 0.6);

      // ... and the red chip opens into the error message
      const e = cue.error;
      tl.to($('#chipLbl'), { opacity: 0, duration: 0.2 }, e);
      tl.to($('#errBox'), { attr: { x: 370, y: 80, width: 300, height: 72 }, fill: '#2b1a1f', duration: 0.8, ease: 'power3.inOut' }, e);
      tl.to($('#errBox'), { attr: { 'fill-opacity': 1 }, duration: 0.4 }, e + 0.4);
      A.type(tl, $('#err1 text'), e + 0.8, { cps: 45 });
      A.fadeIn(tl, $('#err2'), e + 1.5);
      sfx('whoosh', e, 0.5);

      // you step into the loop
      const l = cue.loop;
      tl.from($('#ring'), { opacity: 0, scale: 0.5, rotation: -120, svgOrigin: `${cx} ${cy}`, duration: 0.8, ease: 'back.out(1.6)' }, l);
      A.pop(tl, $('#you'), l + 0.2, { ease: 'back.out(2.4)' });
      sfx('pop', l + 0.2, 0.6);
      [['#sEdit', 'Edit'], ['#sVerify', 'verify'], ['#sErr', 'read']].forEach(([s, w], i) => {
        const tw = at(w, l, l + 1.5 + i * 0.9);
        A.pop(tl, $(s), tw, { from: 0.5 });
        sfx('pop', tw, 0.4);
      });
      tl.from($('#orb'), { opacity: 0, duration: 0.3 }, l + 1);
      tl.to($('#orb'), { rotation: 360 * 6, svgOrigin: `${cx} ${cy}`, duration: 18, ease: 'none' }, l + 1);
      A.bob(tl, $('#you'), l + 1, 30, 3);

      // the lemma: induction as a recursive ghost function
      const m = cue.lemma;
      tl.from($('#lemma'), { x: 60, opacity: 0, duration: 0.7, ease: 'back.out(1.3)' }, m);
      sfx('whoosh', m, 0.6);
      sfx('type', m + 0.5, 0.4);
      A.fadeUp(tl, $('#lemLbl'), at('ghost', m, m + 4));
      tl.to($('#sEdit'), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, m);

      // the solver re-runs: the red card turns green
      const s = cue.insight;
      tl.to([$('#err1'), $('#err2')], { opacity: 0, duration: 0.3 }, s - 1.6);
      tl.to($('#errBox'), { stroke: '#5fd99a', fill: '#16261e', duration: 0.4 }, s - 1.3);
      tl.to($('#fixed'), { opacity: 1, duration: 0.4 }, s - 1.1);
      sfx('ding', s - 1.2, 0.7);
      A.fadeUp(tl, $('#cap'), s);

      // the trap: delete the precondition
      const tp = cue.trap, del = at('Delete', tp, tp + 1.2);
      tl.to([$('#lemma'), $('#lemLbl')], { opacity: 0.35, duration: 0.5 }, tp);
      A.fadeIn(tl, [$('#del'), $('#pre')], tp, 0.4);
      A.draw(tl, $('#strike'), del + 0.3, { d: 0.4 });
      tl.to($('#pre'), { opacity: 0.4, duration: 0.3 }, del + 0.7);
      sfx('snip', del + 0.3, 0.6);
      const fl = at('flags', tp, tp + 2.6);
      tl.from($('#ovf'), { y: -40, scale: 0.6, opacity: 0, transformOrigin: '50% 0%', duration: 0.5, ease: 'back.out(2)' }, fl);
      A.type(tl, $$('#ovf .ln text')[0], fl + 0.5);
      sfx('blip', fl, 0.7);

      // for every n: the whole line lights red, no bound
      const ev = cue.every;
      A.type(tl, $$('#ovf .ln text')[1], ev);
      A.fadeIn(tl, $('#nl'), ev - 0.3, 0.3);
      tl.from($('#sweep'), { scaleX: 0, transformOrigin: '0% 50%', duration: 1.1, ease: 'power2.inOut' }, ev + 0.2);
      sfx('zap', ev + 0.2, 0.5);

      // it refuses to believe your code is safe
      const r = cue.refuse, w = at('refuses', r, r + 3.5);
      tl.from($('#trap'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.5)' }, w);
      sfx('stamp', w + 0.2, 0.8);
      A.fadeUp(tl, $('#refuse'), w + 0.4);
    },
  };
})(window);
