/* F05 · Where does the property live? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, pill } = D;
  const P = D.P;
  const COLS = [
    ['mc', 200, 'Model checkers', 'inside the code', 'assertions are statements'],
    ['dv', 500, 'Deductive verifiers', 'at the function’s edges', 'contracts and invariants'],
    ['pa', 800, 'Proof assistants', 'as a type', 'theorems are types'],
  ];
  // a tiny picture of each answer, centred on x, top at y
  const ICON = {
    mc: (x, y) => [70, 54, 82, 40].map((w, i) => `<rect x="${x - 60}" y="${y + i * 13}" width="${w}" height="7" rx="3" fill="${P.b}" opacity=".7"/>`).join('') +
      `<rect x="${x - 64}" y="${y + 50}" width="128" height="20" rx="5" fill="${P.a}" fill-opacity=".22" stroke="${P.a}" stroke-width="1.5"/>` +
      t(x, y + 64, 'assert!(…)', { a: 'middle', s: 12, m: 1, c: 'a', w: 700 }),
    dv: (x, y) => `<rect x="${x - 44}" y="${y}" width="88" height="70" rx="8" fill="${P.b}" fill-opacity=".16" stroke="${P.b}" stroke-width="2"/>` +
      [0, 1, 2, 3].map(i => `<rect x="${x - 32}" y="${y + 12 + i * 13}" width="${[52, 40, 60, 34][i]}" height="6" rx="3" fill="${P.b}" opacity=".6"/>`).join('') +
      `<rect x="${x - 56}" y="${y}" width="7" height="70" rx="3" fill="${P.a}"/><rect x="${x + 49}" y="${y}" width="7" height="70" rx="3" fill="${P.a}"/>`,
    pa: (x, y) => pill(x - 78, y + 18, 'proof : theorem', 'a', { s: 15, w: 156, h: 34 }),
  };

  G.SCENES.F05 = {
    title: 'Where does the property live?',
    defaults: { duration: 19, cues: { ask: 2.6, mc: 4.7, dv: 7.6, pa: 11.1, hold: 14.5 } },
    svg: () =>
      `<defs>${COLS.map(([c]) => `<filter id="f05b_${c}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>`).join('')}</defs>` +
      `<g id="title">${t(500, 66, 'Where does the property live?', { a: 'middle', s: 30, w: 800 })}</g>` +
      COLS.map(([c, x, h, a, sub]) =>
        `<g id="h_${c}">${box(x - 135, 100, 270, 48, c, { l: h, ls: 17, fo: 0.2 })}</g>` +
        `<g id="ph_${c}"><rect x="${x - 135}" y="165" width="270" height="210" rx="10" fill="#1b1f27" stroke="${D.col(c)}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 5"/>` +
        `<g filter="url(#f05b_${c})"><rect x="${x - 110}" y="190" width="220" height="44" rx="8" fill="#3a404c"/><rect x="${x - 90}" y="252" width="180" height="22" rx="8" fill="#2c313b"/><rect x="${x - 100}" y="292" width="200" height="56" rx="8" fill="#2c313b"/></g>` +
        t(x, 282, '?', { a: 'middle', s: 40, c: 'd', w: 800, op: 0.6 }) + '</g>' +
        `<g id="ans_${c}" filter="url(#f05b_${c})">${box(x - 135, 165, 270, 210, c, { fo: 1, fill: '#1b1f27' })}${box(x - 135, 165, 270, 210, c, { fo: 0.12 })}` +
        `<g class="icon">${ICON[c](x, 186)}</g>` +
        t(x, 296, a, { a: 'middle', s: 23, w: 800, c }) + t(x, 326, sub, { a: 'middle', s: 15, c: 'd' }) + '</g>').join('') +
      `<g id="hold">${t(500, 470, 'Hold on to this question.', { a: 'middle', s: 22, c: 'i', w: 700 })}</g>` +
      `<g id="sub2">${t(500, 504, 'Each answer changes everything downstream.', { a: 'middle', s: 17, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      tl.from($('#title'), { y: -18, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.2);
      // headers drop in, blurred cells wait underneath
      COLS.forEach(([c], i) => {
        tl.from($(`#h_${c}`), { y: -40, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, cue.ask + i * 0.15);
        tl.from($(`#ph_${c}`), { opacity: 0, duration: 0.6 }, cue.ask + 0.3 + i * 0.15);
        tl.set($(`#ans_${c}`), { opacity: 0 }, 0);
      });
      sfx('whoosh', cue.ask, 0.5);
      tl.to($$('[id^="ph_"] > text'), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.1 }, at('LIVE?', cue.ask, cue.ask + 1.2));

      // each answer comes into focus: blur melts away, the card fills in
      COLS.forEach(([c, x]) => {
        const w = c === 'mc' ? at('inside', cue.mc, cue.mc + 1.4) - 0.3 : cue[c] + 0.4;
        tl.to($(`#ans_${c}`), { opacity: 1, duration: 0.3 }, w);
        tl.fromTo($(`#f05b_${c} feGaussianBlur`), { attr: { stdDeviation: 9 } }, { attr: { stdDeviation: 0 }, duration: 0.9, ease: 'power2.out', immediateRender: false }, w);
        tl.to($(`#ph_${c}`), { opacity: 0, duration: 0.4 }, w + 0.2);
        tl.from($(`#ans_${c} .icon`), { y: 14, scale: 0.7, transformOrigin: `${x}px 220px`, duration: 0.6, ease: 'back.out(2)' }, w + 0.3);
        sfx('shimmer', w, 0.45);
      });

      // hold on to it: the three answers pulse in turn
      const h = cue.hold;
      A.fadeUp(tl, $('#hold'), h);
      A.fadeUp(tl, $('#sub2'), at('changes', h, h + 2.8));
      tl.to(COLS.map(([c]) => $(`#ans_${c} > rect:nth-of-type(2)`)), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.18 }, h + 0.4);
      A.bob(tl, COLS.map(([c]) => $(`#ans_${c}`)), h + 1.2, 3.5, 2);
    },
  };
})(window);
