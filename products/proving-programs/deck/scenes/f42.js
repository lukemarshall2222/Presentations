/* F42 · The dial, the blur, and when to reach for which (S8)
   A dial from automation to expressiveness. The needle sweeps end to end, curved arrows cross between
   the families as the lines blur, then three heuristic cards rise while the needle points at each family. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, card, P } = D;
  const cx = 250, cy = 250, R = 160;
  const pt = (th, r = R) => [cx + r * Math.cos(th * Math.PI / 180), cy - r * Math.sin(th * Math.PI / 180)];
  const f1 = v => v.toFixed(1);
  const arc = (id, a0, a1, c) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `<path id="${id}" class="arc" d="M${f1(x0)} ${f1(y0)} A${R} ${R} 0 0 1 ${f1(x1)} ${f1(y1)}" fill="none" stroke="${P[c]}" stroke-width="10" stroke-linecap="round"/>`; };
  const DOTS = [[160, 'mc'], [90, 'dv'], [20, 'pa']];
  const dot = (th, c, i) => { const [x, y] = pt(th); return `<circle class="dot" id="dot${i}" cx="${f1(x)}" cy="${f1(y)}" r="11" fill="#111318" stroke="${P[c]}" stroke-width="4"/>`; };
  // a curved crossing between two points on the dial, bowing towards the centre
  const cross = (id, th0, th1, c, bow) => {
    const [x0, y0] = pt(th0, R - 18), [x1, y1] = pt(th1, R - 18), [mx, my] = pt((th0 + th1) / 2, bow);
    return `<g class="cross" id="${id}"><path d="M${f1(x0)} ${f1(y0)} Q${f1(mx)} ${f1(my)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${P[c]}" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="6" fill="${P[c]}"/></g>`;
  };
  const BLUR = [
    ['kani', 'Kani gains contracts', 'mc', 160, 90, 70],
    ['lemmas', 'Verus / Creusot lemmas look like Lean proofs', 'dv', 90, 20, 70],
    ['leanauto', 'Lean gains grind, bv_decide, mvcgen', 'pa', 20, 90, 30],
    ['aeneas', 'Aeneas carries Rust into Lean', 'pa', 160, 20, 10],
  ];
  const CARDS = [
    ['mc', 'Model checker', ['Find bugs fast in tricky,', 'bounded code: parsers,', 'unsafe, bit tricks.']],
    ['dv', 'Deductive verifier', ['Prove a Rust library', 'correct for all inputs,', 'and keep it executable.']],
    ['pa', 'Proof assistant', ['Deep mathematical', 'properties, or reasoning', 'about semantics itself.']],
  ];
  const needleAt = th => `rotate(${f1(-th)} ${cx} ${cy})`;

  G.SCENES.F42 = {
    title: 'The dial, the blur, and when to reach for which',
    defaults: { duration: 40, cues: { auto: 1.5, expr: 5.8, blur: 12.4, kani: 14.4, lemmas: 16.5, leanauto: 20.5, aeneas: 23, when: 25.8, mc: 26.6, dv: 31.4, pa: 36.1 } },
    svg: () =>
      `<g id="dial">` + arc('arcMc', 180, 122, 'mc') + arc('arcDv', 118, 62, 'dv') + arc('arcPa', 58, 0, 'pa') +
      BLUR.map(([id, , c, a, b, bow]) => cross(`x_${id}`, a, b, c, bow)).join('') +
      DOTS.map(([th, c], i) => dot(th, c, i)).join('') +
      `<g id="needle" transform="${needleAt(90)}"><line x1="${cx}" y1="${cy}" x2="${cx + 128}" y2="${cy}" stroke="${P.i}" stroke-width="5" stroke-linecap="round"/>` +
      `<polygon points="${cx + 140},${cy} ${cx + 124},${cy - 8} ${cx + 124},${cy + 8}" fill="${P.i}"/></g>` +
      `<circle cx="${cx}" cy="${cy}" r="12" fill="${P.i}"/>` +
      `<g id="lMc">${t(pt(148, R + 22)[0], pt(148, R + 22)[1], 'CBMC · Kani', { a: 'end', s: 14, c: 'mc', w: 700 })}</g>` +
      `<g id="lDv">${t(cx, cy - R - 24, 'Verus · Creusot', { a: 'middle', s: 14, c: 'dv', w: 700 })}</g>` +
      `<g id="lPa">${t(pt(32, R + 22)[0], pt(32, R + 22)[1], 'Lean', { s: 14, c: 'pa', w: 700 })}</g>` +
      `<g id="lAuto">${t(cx - R, cy + 40, 'Automation', { a: 'middle', s: 16, w: 800 })}${t(cx - R, cy + 60, 'push a button', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="lExpr">${t(cx + R, cy + 40, 'Expressiveness', { a: 'middle', s: 16, w: 800 })}${t(cx + R, cy + 60, '+ guarantee strength', { a: 'middle', s: 13, c: 'd' })}</g>` +
      `<g id="effort"><line x1="${cx - 110}" y1="${cy + 98}" x2="${cx + 100}" y2="${cy + 98}" stroke="${P.a}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<polygon points="${cx + 112},${cy + 98} ${cx + 100},${cy + 92} ${cx + 100},${cy + 104}" fill="${P.a}"/>${t(cx, cy + 122, 'paid for with your effort', { a: 'middle', s: 13, c: 'a', w: 600 })}</g>` +
      `</g>` +
      `<g id="blurT">${t(520, 92, 'The lines are blurring', { s: 20, w: 800 })}</g>` +
      BLUR.map(([id, l, c], i) => `<g class="bl" id="b_${id}"><circle cx="530" cy="${128 + i * 36}" r="6" fill="${P[c]}"/>${t(546, 133 + i * 36, l, { s: 15.5 })}</g>`).join('') +
      CARDS.map(([c, h, body], i) => `<g class="hc" id="hc${i}">${card(25 + i * 325, 410, 300, 118, h, body, c, { sans: 1, bs: 14.5, lh: 21, bc: 'i' })}</g>`).join(''),

    build(tl, { $, $$, cue, at, sfx }) {
      const needle = $('#needle');
      // the dial draws itself
      A.draw(tl, $$('.arc'), 0.1, { d: 0.7, stagger: 0.2 });
      tl.from($$('.dot'), { scale: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15, ease: 'back.out(3)' }, 0.6);
      A.fadeIn(tl, [$('#lMc'), $('#lDv'), $('#lPa')], 0.8, 0.5);
      tl.from(needle, { opacity: 0, duration: 0.3 }, 0.6);
      sfx('whoosh', 0.1, 0.4);

      // automation end, then the expressive end
      tl.to(needle, { attr: { transform: needleAt(166) }, duration: 0.9, ease: 'back.out(1.6)' }, cue.auto);
      A.pop(tl, $('#lAuto'), cue.auto + 0.4, { from: 0.6 });
      sfx('whoosh', cue.auto, 0.45);
      tl.to(needle, { attr: { transform: needleAt(14) }, duration: 1.6, ease: 'power2.inOut' }, cue.expr);
      A.pop(tl, $('#lExpr'), cue.expr + 1.1, { from: 0.6 });
      sfx('whoosh', cue.expr + 0.3, 0.45);
      A.draw(tl, $('#effort line'), at('effort', cue.expr, cue.expr + 4.5) - 0.3, { d: 0.8 });
      tl.from([$('#effort polygon'), $('#effort text')], { opacity: 0, duration: 0.4 }, at('effort', cue.expr, cue.expr + 4.5) + 0.4);
      // needle drifts back to the middle while the lines blur
      tl.to(needle, { attr: { transform: needleAt(90) }, duration: 1.2, ease: 'power2.inOut' }, cue.blur);

      // the lines are blurring: each crossing draws on the dial as it is named
      A.fadeUp(tl, $('#blurT'), cue.blur);
      BLUR.forEach(([id]) => {
        const c0 = cue[id];
        tl.from($(`#b_${id}`), { x: 30, opacity: 0, duration: 0.5, ease: 'power2.out' }, c0);
        A.draw(tl, $(`#x_${id} path`), c0 + 0.2, { d: 0.8 });
        tl.from($(`#x_${id} circle`), { scale: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)' }, c0 + 0.95);
        sfx('zap', c0 + 0.2, 0.35);
      });

      // when to reach for which: the crossings fade back, cards rise, needle points at each family
      const w = cue.when;
      tl.to([...$$('.cross'), ...$$('.bl'), $('#blurT')], { opacity: 0.28, duration: 0.6 }, w);
      [['mc', 160], ['dv', 90], ['pa', 20]].forEach(([k, th], i) => {
        const c0 = cue[k];
        tl.to(needle, { attr: { transform: needleAt(th) }, duration: 0.8, ease: 'back.out(1.4)' }, c0 - 0.1);
        tl.from($(`#hc${i}`), { y: 90, opacity: 0, duration: 0.7, ease: 'back.out(1.5)' }, c0);
        tl.to($(`#dot${i}`), { attr: { r: 16 }, duration: 0.25, yoyo: true, repeat: 1 }, c0 + 0.3);
        sfx('pop', c0 + 0.1, 0.6);
        if (i < 2) A.bob(tl, $(`#hc${i}`), c0 + 0.8, Math.max(1.4, cue[['dv', 'pa'][i]] - c0 - 1), 2);
      });
      tl.to($$('.hc > rect'), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.14 }, cue.pa + 1.6);
      sfx('ding', cue.pa + 1.6, 0.5);
    },
  };
})(window);
