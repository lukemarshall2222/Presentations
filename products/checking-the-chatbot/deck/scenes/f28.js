/* F28 · The airline: Impossible */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, page, bubble, verdict } = D;

  // a burst of short red rays around (cx, cy), each its own <line class="ray">
  const rays = (cx, cy, n, r0, r1) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + 0.2, c = Math.cos(a), s = Math.sin(a);
    return `<line class="ray" x1="${(cx + r0 * c).toFixed(1)}" y1="${(cy + r0 * s).toFixed(1)}" x2="${(cx + r1 * c).toFixed(1)}" y2="${(cy + r1 * s).toFixed(1)}" stroke="#ff6b6b" stroke-width="${i % 2 ? 3 : 4.5}" stroke-linecap="round"/>`;
  }).join('');

  G.SCENES.F28 = {
    title: 'The airline: Impossible',
    defaults: { duration: 41.12, cues: { premises: 10, rules: 17.12, crash: 28.057, caption: 31.744 } },
    svg: () =>
      `<g id="all">` +
      `<g id="pg">${page(40, 70, 150, 220, { title: 'refund policy', hl: [1, 9], hc: 'b' })}</g>` +
      `<g id="pgCap">${t(115, 312, 'airline case study (RyanAir)', { a: 'middle', s: 11, c: 'd' })}</g>` +
      `<g id="q">${bubble(230, 70, 420, 'My flight operated, but I was denied\nboarding. Am I eligible for a refund?', { side: 'u', s: 14 })}</g>` +
      `<g id="yes">${bubble(230, 150, 120, 'Yes.', { s: 15 })}</g>` +
      `<g id="prem">${box(400, 140, 560, 50, 'a', { fo: 0.1 })}${t(416, 170, 'P: operated ∧ ¬travelled ∧ reason = DENIED_BOARDING', { s: 13, m: 1, c: 'a' })}</g>` +
      `<g id="rL"><g class="bx">${box(200, 230, 390, 90, 'b', { fo: 0.1 })}</g>${t(216, 258, 'operated ∧ didn\'t travel ⇒ no refund', { s: 14, c: 'b', w: 700 })}` +
        `<g class="tag">${t(576, 252, 'early', { a: 'end', s: 11, c: 'd' })}</g>` +
        `<g class="smt">${t(216, 284, '(=> (and didFlightOperate', { s: 11.5, m: 1, c: 'b' })}${t(232, 302, '(not didPassengerTravel)) (not isRefundEligible))', { s: 11.5, m: 1, c: 'b' })}</g></g>` +
      `<g id="rR"><g class="bx">${box(610, 230, 350, 90, 'b', { fo: 0.1 })}</g>${t(626, 258, 'denied boarding ⇒ refund', { s: 14, c: 'b', w: 700 })}` +
        `<g class="tag">${t(946, 252, 'much later', { a: 'end', s: 11, c: 'd' })}</g>` +
        `<g class="smt">${t(626, 284, '(=> (= flightDisruptionReason', { s: 11.5, m: 1, c: 'b' })}${t(642, 302, 'DENIED_BOARDING) isRefundEligible)', { s: 11.5, m: 1, c: 'b' })}</g></g>` +
      `<g id="flash"><circle cx="600" cy="275" r="26" fill="#ff6b6b" opacity=".55"/>${rays(600, 275, 12, 30, 62)}</g>` +
      `<g id="spark"><polygon points="600,330 610,350 630,345 615,362 627,380 605,370 595,390 589,368 567,372 581,356 567,340 589,344" fill="#ff6b6b"/></g>` +
      `<g id="imp">${verdict(600, 430, 'IMPOSSIBLE', { s: 22 })}</g>` +
      `<g id="cap">${t(500, 510, '"No refund" early, the exceptions much later: the formalization missed the link.', { a: 'middle', s: 16, c: 'i', w: 700 })}</g>` +
      `</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 41.12;
      // the refund policy and the customer's question
      A.fadeUp(tl, $('#pg'), 0.3);
      A.fadeIn(tl, $('#pgCap'), 1.0);
      const hl = $$('#pg rect[opacity="0.95"]');
      A.bob(tl, $('#pg'), 1.2, 15, 2);

      const q = at('My', 3, 4.3);
      A.pop(tl, $('#q'), q - 0.1, { from: 0.85, d: 0.4 });
      sfx('pop', q - 0.1, 0.45);
      $$('#q tspan').forEach((s, i) => A.type(tl, s, q + 0.1 + i * 1.7, { d: 1.6 }));
      sfx('type', q + 0.1, 0.3);
      const y = at('Yes', 8, 8.96);
      A.pop(tl, $('#yes'), y, { from: 0.6 });
      sfx('blip', y, 0.5);
      A.bob(tl, $('#yes'), y + 0.6, 8, 2);

      // the premises type in, one condition per spoken phrase
      const p = cue.premises;
      tl.from($('#prem'), { x: 30, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, p);
      sfx('whoosh', p, 0.35);
      A.type(tl, $('#prem text'), p + 0.4, { d: 5.4 });
      sfx('type', p + 0.4, 0.3);

      // two rules light up in the document, then fly out of their far-apart lines
      const r = cue.rules;
      tl.from(hl, { attr: { fill: '#c9ced6' }, opacity: 0.35, duration: 0.3 }, r);
      tl.to(hl, { opacity: 0.2, duration: 0.18, yoyo: true, repeat: 5 }, r + 0.35);
      tl.to(hl, { attr: { height: 7 }, duration: 0.3 }, r);
      sfx('shimmer', r, 0.45);
      const one = at('One', r, r + 2.2), oth = at('other', one, r + 7.3);
      tl.from($('#rL'), { x: 115 - 395, y: 124 - 275, scale: 0.25, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.3)' }, one - 0.1);
      sfx('whoosh', one - 0.1, 0.45);
      A.fadeIn(tl, $('#rL .smt'), one + 1.2, 0.6);
      A.fadeIn(tl, $('#rL .tag'), one + 0.8, 0.4);
      tl.from($('#rR'), { x: 115 - 785, y: 236 - 275, scale: 0.25, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(1.3)' }, oth - 0.1);
      sfx('whoosh', oth - 0.1, 0.45);
      A.fadeIn(tl, $('#rR .smt'), oth + 1.2, 0.6);
      A.fadeIn(tl, $('#rR .tag'), oth + 0.8, 0.4);

      // they wind up, slam together: red flash, screen shake, IMPOSSIBLE
      const c = cue.crash;
      tl.to($('#rL'), { x: -28, duration: 0.45, ease: 'power2.out' }, c - 0.55);
      tl.to($('#rR'), { x: 28, duration: 0.45, ease: 'power2.out' }, c - 0.55);
      tl.to($('#rL'), { x: 10, duration: 0.16, ease: 'power3.in' }, c - 0.1);
      tl.to($('#rR'), { x: -10, duration: 0.16, ease: 'power3.in' }, c - 0.1);
      tl.to($('#rL'), { x: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' }, c + 0.06);
      tl.to($('#rR'), { x: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' }, c + 0.06);
      tl.to($$('#rL .bx rect, #rR .bx rect'), { attr: { stroke: '#ff6b6b' }, duration: 0.1, yoyo: true, repeat: 3 }, c + 0.06);
      tl.fromTo($('#flash'), { opacity: 0, scale: 0.3, svgOrigin: '600 275' }, { opacity: 1, scale: 1, svgOrigin: '600 275', duration: 0.18, ease: 'power2.out' }, c + 0.05);
      tl.to($('#flash'), { opacity: 0, scale: 1.6, svgOrigin: '600 275', duration: 0.5, ease: 'power1.in' }, c + 0.25);
      tl.set($('#flash'), { opacity: 0 }, 0);
      tl.from($('#spark'), { scale: 0, rotation: -40, opacity: 0, svgOrigin: '598 360', duration: 0.45, ease: 'back.out(2.5)' }, c + 0.15);
      A.shake(tl, $('#all'), c + 0.06, 9);
      tl.to($('#all'), { y: 5, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, c + 0.06).set($('#all'), { y: 0 }, c + 0.38);
      sfx('zap', c + 0.05, 0.6);
      tl.to($('#spark'), { scale: 1.12, svgOrigin: '598 360', duration: 0.5, yoyo: true, repeat: Math.floor((dur - c - 1.2) / 0.5) - 1, ease: 'sine.inOut' }, c + 0.7);

      const imp = at('impossible', c, c + 2.3);
      tl.from($('#imp'), { scale: 2.4, opacity: 0, svgOrigin: '600 430', duration: 0.35, ease: 'power3.in' }, imp - 0.3);
      A.shake(tl, $('#imp'), imp + 0.05, 4);
      sfx('stamp', imp + 0.05, 0.7);

      // the caption, and the two labels pointing at where each rule lives
      const k = cue.caption;
      A.fadeUp(tl, $('#cap'), k);
      const early = at('early', k, k + 2), later = at('later', k, k + 4.3);
      tl.to($('#rL .tag text'), { attr: { fill: '#ebe7e0' }, scale: 1.35, transformOrigin: '100% 50%', duration: 0.25, yoyo: true, repeat: 1 }, early);
      tl.to(hl[0], { opacity: 0.25, duration: 0.2, yoyo: true, repeat: 3 }, early);
      tl.to($('#rR .tag text'), { attr: { fill: '#ebe7e0' }, scale: 1.35, transformOrigin: '100% 50%', duration: 0.25, yoyo: true, repeat: 1 }, later);
      tl.to(hl[1], { opacity: 0.25, duration: 0.2, yoyo: true, repeat: 3 }, later);
      const pts = at('points', k, k + 8.1);
      tl.to($('#imp'), { scale: 1.12, svgOrigin: '600 430', duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, pts);
      sfx('blip', pts, 0.35);
    },
  };
})(window);
