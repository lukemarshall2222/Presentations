/* F09 · A tempting guess */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term } = D;
  const s = 24, TMA = 'λα : ∗. λx : α. x', TA = '∗ → (α → α)', TMB = 'λβ : ∗. λx : β. x', TB = '∗ → (β → β)';
  const n = O.len(TMA) + 3 + O.len(TA), cw = s * 0.6, x0 = 500 - n * cw / 2;
  const r1 = v => Math.round(v * 10) / 10;
  const tx = i => r1(x0 + (O.len(TMA) + 3 + i + 0.5) * cw);           // centre of glyph i of the type
  const colonX = r1(x0 + (O.len(TMA) + 1.5) * cw);                     // the colon between term and type
  // j2 as two groups: the term half and the separately drawn type half
  const j2g = (id, x, y, tm, ty, sz, o = {}) => {
    const c = sz * 0.6, w = O.len(tm) + 3 + O.len(ty), xs = x - w * c / 2;
    return `<g id="${id}m">${term(xs, y, tm, { s: sz, wires: o.wires })}</g><g id="${id}t">${term(xs + O.len(tm) * c, y, ' : ' + ty, { s: sz, wires: false })}</g>`;
  };
  const bobTo = (tl, el, st, end, amp) => { const k = Math.floor((end - st) / 2.8); if (k > 0) A.bob(tl, el, st, k * 2.8, amp); };
  const pulseTo = (tl, el, st, end, o) => { const k = Math.floor((end - st) / 1.6); if (k > 0) A.pulse(tl, el, st, k * 1.6, o); };

  G.SCENES.F09 = {
    title: 'A tempting guess',
    defaults: { duration: 26, cues: { guess: 6.56, rename: 11.44, escape: 20.8 } },
    svg: () =>
      j2g('k', 500, 70, 'λx : α. x', 'α → α', 22) +
      `<g id="kl">${t(500, 108, 'known', { a: 'middle', s: 14, c: 'd' })}</g>` +
      j2g('g', 500, 200, TMA, TA, s) +
      `<g id="gc">${t(500, 245, '"takes a type, returns an α → α"', { a: 'middle', s: 14, c: 'd' })}</g>` +
      j2g('r', 500, 320, TMB, TB, s) +
      `<g id="eq">${t(O.at(500, 'x'.repeat(n), 8, s), 268, '≡', { a: 'middle', s: 26, c: 'g', w: 800 })}</g>` +
      `<g id="ne">${t(tx(6), 268, '≡', { a: 'middle', s: 26, c: 'r', w: 800 })}<line x1="${tx(6) - 6}" y1="273" x2="${tx(6) + 7}" y2="247" stroke="#ff6b6b" stroke-width="2.6" stroke-linecap="round"/></g>` +
      // the escaped α's: red rings, and a would-be binding wire that stops dead at the colon
      `<g id="esc">` + [tx(5), tx(9)].map((x, k) =>
        `<path class="ew" d="M${x} 177 C${x} ${150 - k * 8} ${colonX + 20} ${150 - k * 8} ${colonX + 14} 168" fill="none" stroke="#ff6b6b" stroke-width="1.6" stroke-dasharray="4 3"/>`).join('') +
        `<line class="wall" x1="${colonX + 12}" y1="158" x2="${colonX + 12}" y2="184" stroke="#ff6b6b" stroke-width="2.6" stroke-linecap="round"/>` +
        [tx(5), tx(9)].map(x => `<circle class="ring" cx="${x}" cy="192" r="15" fill="none" stroke="#ff6b6b" stroke-width="1.8" stroke-dasharray="4 3"/>`).join('') + `</g>` +
      `<g id="lb">${t(320, 420, 'left: α is bound', { a: 'middle', s: 17, c: 'g', w: 700 })}</g>` +
      `<g id="rb">${t(690, 420, 'right: α has escaped', { a: 'middle', s: 17, c: 'r', w: 700 })}</g>` +
      `<g id="wc">${t(500, 465, 'its binding wire stops at the colon', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26;
      const gl = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);
      const range = (p, q) => Array.from({ length: q - p + 1 }, (_, k) => p + k);
      const swell = (els, tt, c, k = 1.4) => tl.to(els, Object.assign({ scale: k, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, c ? { fill: c } : {}), tt);

      // what we know: the inner part, and its type
      A.typeTerm(tl, $('#km'), 0.2, { per: 0.05 });
      A.wires(tl, $('#km'), 0.8);
      sfx('type', 0.2, 0.3);
      const tIn = at('inner', 0, 3.76);
      tl.to(gl('#km', range(0, 8)), { fill: '#ffffff', duration: 0.25, yoyo: true, repeat: 1 }, tIn);
      A.typeTerm(tl, $('#kt'), at('type', tIn, 4.64), { per: 0.05 });
      A.fadeUp(tl, $('#kl'), at('alpha.', tIn, 5.8) - 0.2, { y: 6 });
      swell(gl('#kt', [3, 7]), at('alpha', tIn, 5.04));

      // step 1: the guess. The term half, then the guessed type, piece by piece
      const c1 = cue.guess;
      A.typeTerm(tl, $('#gm'), c1, { per: 0.035 });
      sfx('type', c1, 0.3);
      A.wires(tl, $('#gm'), c1 + 0.6, { d: 0.5 });
      const tTk = at('takes', c1, 8.04), tRt = at('alpha', at('returns', c1, 9.04), 10.08);
      tl.from(gl('#gt', [1]), { opacity: 0, duration: 0.2 }, at('guess:', c1, 7.12));
      tl.from(gl('#gt', [3]), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2.5)' }, tTk);
      tl.from(gl('#gt', [5]), { opacity: 0, x: -10, duration: 0.3 }, at('returns', c1, 9.04));
      tl.from(gl('#gt', range(7, 13)), { opacity: 0, y: -12, duration: 0.3, stagger: 0.05, ease: 'power2.out' }, tRt - 0.15);
      sfx('pop', tRt, 0.35);
      A.fadeUp(tl, $('#gc'), tTk + 0.2, { y: 6 });

      // step 2: rename the bound α to β; the terms are the same, the guessed types are not
      const c2 = cue.rename;
      tl.from(gl('#rm', range(0, 16)), { opacity: 0, y: -40, duration: 0.5, stagger: 0.015, ease: 'power2.out' }, c2 + 0.05);
      const tBe = at('beta.', c2, 13.2);
      // the renamed binders flip in
      tl.fromTo(gl('#rm', [1, 13]), { scaleY: 0, transformOrigin: '50% 60%' }, { scaleY: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, tBe - 0.1);
      tl.to(gl('#gm', [1, 13]), { fill: '#ffffff', duration: 0.2, yoyo: true, repeat: 1 }, at('alpha', c2, 12.64));
      sfx('flip', tBe - 0.1, 0.4);
      A.wires(tl, $('#rm'), tBe + 0.2, { d: 0.5 });
      const tSm = at('same', c2, 14.6);
      A.pop(tl, $('#eq'), tSm - 0.1);
      sfx('ding', tSm, 0.35);
      tl.to($$('#gm .twire, #rm .twire'), { attr: { 'stroke-width': 3 }, duration: 0.3, yoyo: true, repeat: 1 }, at('changes', tSm, 17.2));
      // yet the guessed type changes
      const tYt = at('guessed', c2, 18.72);
      A.typeTerm(tl, $('#rt'), tYt - 0.2, { per: 0.05 });
      const tCh = at('changes.', tYt, 19.68);
      swell(gl('#rt', [8, 12]), tCh - 0.1, '#ff6b6b');
      swell(gl('#gt', [8, 12]), tCh - 0.1);
      A.pop(tl, $('#ne'), tCh);
      A.shake(tl, $('#ne'), tCh + 0.5, 3);
      sfx('snip', tCh, 0.4);

      // step 3: the diagnosis. Left: bound. Right: escaped, its wire stops at the colon
      const c3 = cue.escape;
      const tL = at('left,', c3, 22.08);
      A.fadeUp(tl, $('#lb'), tL - 0.1, { y: 8, d: 0.45 });
      tl.to(gl('#gm', [1, 13]), { scale: 1.4, fill: '#5fd99a', transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, at('bound.', tL, 23.28) - 0.4);
      tl.to($$('#gm .twire'), { attr: { 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 1 }, at('bound.', tL, 23.28) - 0.4);
      const tR = at('right,', c3, 24.32);
      A.fadeUp(tl, $('#rb'), tR - 0.15, { y: 8, d: 0.45 });
      tl.from($$('#esc .ring'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.1, ease: 'back.out(2.5)' }, tR);
      sfx('zap', tR + 0.1, 0.35);
      const tEs = at('escaped.', tR, 25.2);
      tl.from($$('#esc .ew'), { drawSVG: 0, duration: 0.45, stagger: 0.08 }, tEs - 0.55);
      tl.set($$('#esc .ew'), { strokeDasharray: '4 3', strokeDashoffset: 0 }, tEs + 0.03);
      tl.from($('#esc .wall'), { scaleY: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, tEs - 0.05);
      A.fadeUp(tl, $('#wc'), tEs - 0.2, { y: 6, d: 0.4 });

      // gentle life
      bobTo(tl, $$('#km, #kt'), 6.0, 20.0, 2);
      pulseTo(tl, $$('#gm .twire'), 9.0, 11.4, { to: 0.5 });
      pulseTo(tl, $$('#eq, #ne'), 20.4, 25.2, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 0.25);
    },
  };
})(window);
