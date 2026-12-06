/* F36 · In real tools */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, term } = D;
  const PILLS = [['Coq (now Rocq)', 150], ['Agda', 210], ['Nuprl', 270]];
  // the code card, as code(520, 110, …, { s: 20 }) draws it, but with each type set as a term so its length n glows coral
  const CX = 520, CY = 110, FS = 20, LH = FS * 1.45, CW = FS * 0.6;
  const ROWS = [['Agda:', 'Vec A n', 6], ['Idris:', 'Vect n a', 5]];
  const card = () => {
    const w = 16 * CW + 32, h = ROWS.length * LH + 22;
    return `<g id="cdt">${t(CX + 2, CY - 9, 'vectors that carry their length', { s: 13, c: 'd' })}</g>` +
      `<g id="cdr"><rect x="${CX}" y="${CY}" width="${w}" height="${h}" rx="10" fill="#1b1f27" stroke="${D.col('k')}" stroke-width="1.5"/></g>` +
      ROWS.map(([lang, ty, ni], i) => {
        const y = +(CY + 11 + FS + i * LH).toFixed(1);
        return `<g id="cl${i}">${t(CX + 16, y, lang, { s: FS, c: 'i', m: 1 })}` +
          `<g class="ty">${term(CX + 16 + 8 * CW, y, ty, { s: FS, wires: false, ink: 'i', mark: { [ni]: 'c' } })}</g></g>`;
      }).join('');
  };
  const FOOT = ['a proof is a term', ' · checking it is type checking'];

  G.SCENES.F36 = {
    title: 'In real tools',
    defaults: { duration: 17.52, cues: { vec: 6.96, idea: 12.56 } },
    svg: () =>
      `<g id="pa">${t(240, 110, 'proof assistants', { a: 'middle', s: 16, c: 'd', w: 700 })}</g>` +
      PILLS.map(([n, y], i) => `<g id="p${i}">${pill(240 - pill.width(n, 18) / 2, y - 20, n, 't', { s: 18, h: 40 })}</g>`).join('') +
      card() +
      `<text id="ft" x="500" y="430" font-size="20" fill="${D.col('g')}" text-anchor="middle" font-weight="700">` +
        FOOT.map((p, i) => `<tspan id="f${i}" fill="${D.col('g')}" fill-opacity="0">${D.e(p)}</tspan>`).join('') + '</text>',

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.52;
      // "Today's proof assistants…": the heading, then each pill pops as it is named
      A.fadeUp(tl, $('#pa'), at('proof', 0, 0.48) - 0.1, { y: 8, d: 0.45 });
      const T = [at('Coq,', 0, 3.12), at('Agda,', 3, 5.04), at('Nuprl.', 5, 5.92)];
      T.forEach((tm, i) => { A.pop(tl, $(`#p${i}`), tm - 0.1, { from: 0.5, d: 0.45 }); sfx('pop', tm - 0.05, 0.35 + i * 0.05); });
      // "now called Rocq": the Coq pill nods
      const rq = at('Rocq,', T[0], 4.24);
      tl.to($('#p0 rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.25, yoyo: true, repeat: 1 }, rq - 0.1);

      // "vectors that carry their length": the code card slides in, the two lines type
      const v = cue.vec;
      tl.from($('#cdr'), { x: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, v);
      A.fadeIn(tl, $('#cdt'), v + 0.1, 0.4);
      sfx('whoosh', v, 0.3);
      tl.from($$('#cl0 > text, #cl0 .gl'), { opacity: 0, duration: 0.01, stagger: 0.05 }, v + 0.35);
      tl.from($$('#cl1 > text, #cl1 .gl'), { opacity: 0, duration: 0.01, stagger: 0.05 }, v + 0.9);
      sfx('type', v + 0.35, 0.3);
      // "length": each n (the length) swells coral
      const ln = at('length', v, 8.44);
      const ns = [$('#cl0 .gl[data-i="6"]'), $('#cl1 .gl[data-i="5"]')];
      tl.to(ns, { scale: 1.45, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, ln - 0.05);
      sfx('tick', ln, 0.3);
      // "like Agda and Idris": each line nudges as its language is said
      const ag = at('Agda', v + 1, 10.72), id = at('Idris.', ag, 11.44);
      [[0, ag], [1, id]].forEach(([i, tm]) => tl.to($(`#cl${i}`), { x: 6, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, tm - 0.05));
      tl.to($('#p1 rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.2, yoyo: true, repeat: 1 }, ag - 0.05);

      // "In every one of them": the pills and the card flash in turn; then the idea, half by half
      const ev = cue.idea;
      [0, 1, 2].forEach(i => tl.to($(`#p${i}`), { y: -5, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.out' }, ev + 0.15 + i * 0.12));
      tl.to($('#cdr rect'), { attr: { stroke: D.col('g') }, duration: 0.25, yoyo: true, repeat: 1, repeatDelay: 0.3 }, ev + 0.5);
      sfx('patter', ev + 0.15, 0.3);
      const pr = at('proof', ev, 14.08), ck = at('checking', pr, 15.76);
      tl.to($('#f0'), { attr: { 'fill-opacity': 1 }, duration: 0.45 }, pr - 0.25);
      tl.from($('#ft'), { y: 10, duration: 0.6, ease: 'power2.out' }, pr - 0.25);
      sfx('chime', pr - 0.1, 0.4);
      tl.to($('#f1'), { attr: { 'fill-opacity': 1 }, duration: 0.45 }, ck - 0.2);
      sfx('ding', at('checking.', ck + 0.3, 16.88), 0.35);
      tl.to($('#ft'), { scale: 1.04, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('checking.', ck + 0.3, 16.88));

      // idle: the pills drift; the code card breathes
      A.bob(tl, $$('#p0, #p1, #p2'), 6.4, 5.6, 2);
      A.pulse(tl, $('#cdt'), v + 1.2, 4.0, { to: 0.6 });
      A.bob(tl, $$('#cl0, #cl1, #cdr, #cdt'), ev + 1.2, dur - ev - 1.4, 2);
      tl.to({}, { duration: 0.01 }, dur - 0.1);
    },
  };
})(window);
