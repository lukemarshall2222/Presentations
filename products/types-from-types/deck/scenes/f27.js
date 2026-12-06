/* F27 · (conv) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, rule, dtree, box } = D;
  const PREMS = ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], CONCL = 'Γ ⊢ A : B′';
  // the Sort Dial on the rule card (same arithmetic as rule()): centre of the dial
  const BW = rule.w(PREMS, CONCL, 22), DX = 430 + BW / 2 + 12 + 6 * 16 * 0.62 + 40, DY = 100 - 22 * 1.5;
  const BACK = 'λy : α. x : (λβ : ∗. β → β) α', B0 = O.len('λy : α. x : ');
  const TREE = { j: 'Γ ⊢ x : β → β', r: '(conv)', n: '(20)', f: 13, c: [{ j: 'Γ ⊢ x : ' + O.RED, n: '(18)', f: 11 }, { j: 'Γ ⊢ β → β : ∗', n: '(19)', f: 12 }] };

  G.SCENES.F27 = {
    title: '(conv)',
    defaults: { duration: 28.56, cues: { instance: 13.68, back: 17.68 } },
    svg: () =>
      `<g id="rule">${rule(430, 100, '(conv)', PREMS, CONCL, 'f', { s: 22, side: 'if B =β B′', dial: 'both' })}</g>` +
      // the conclusion's glow once it is derived
      `<g id="glow">${box(424, 268, 152, 32, 'g', { rx: 8, fo: 0.12 })}</g>` +
      `<g id="tree">${dtree(500, 290, TREE, { s: 18, gap: 60 })}</g>` +
      `<g id="no">${O.no(680, 290)}</g><g id="ok">${O.yes(680, 290)}</g>` +
      `<g id="gam">${term(500, 330, 'Γ ≡ β : ∗, x : ' + O.RED, { a: 'middle', s: 14, wires: false, ink: 's' })}</g>` +
      `<g id="ctx">${t(280 - term.w('α : ∗, x : α', 14) - 8, 450, 'in context', { a: 'end', s: 13, c: 's' })}${term(280, 450, 'α : ∗, x : α', { a: 'end', s: 14, wires: false, ink: 's' })}</g>` +
      `<g id="top">${term(500, 420, 'λy : α. x : α → α', { s: 20, a: 'middle', wires: false })}</g>` +
      D.arrG('barr', 500, 432, 500, 460, 'f') +
      `<g id="bot">${term(500, 488, BACK, { s: 20, a: 'middle', wires: false, hl: [[B0, O.len(BACK), 'f', 0.14]] })}</g>` +
      `<g id="bcap">${t(720, 450, 'backwards: to the unreduced form', { s: 14, c: 'f' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 28.56;
      const R = [...$('#rule').children];
      // 0,1 premiss 1 · 2,3 premiss 2 · 4 bar · 5,6 conclusion · 7 name · 8–14 Sort Dial · 15 side condition
      const needle = R[9], dialEls = R.slice(8, 15);

      // the name and the dial pop: a new rule
      const conv = at('conversion', 0, 1.68);
      A.pop(tl, R[7], 0.9);
      tl.from(dialEls, { opacity: 0, scale: 0.4, svgOrigin: `${DX} ${DY}`, duration: 0.5, ease: 'back.out(2)' }, conv);
      sfx('pop', 0.9, 0.4);

      // the rule assembles as it is read
      const a = at('if', 2, 3.04);
      tl.from(R.slice(0, 2), { y: -12, opacity: 0, duration: 0.45, ease: 'power2.out' }, a + 0.1);
      const bp = at('b', a + 1, 5.12);
      tl.from(R.slice(2, 4), { y: -12, opacity: 0, duration: 0.45, ease: 'power2.out' }, bp - 0.1);
      // "a type or kind": the dial clicks to ∗, then to □, then rests on both
      const ty = at('type', bp, 6.8), kind = at('kind', ty, 7.44);
      const sGl = R[3].querySelector('.gl[data-i="9"]');
      tl.to(sGl, { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, ty - 0.2);
      tl.to(needle, { rotation: -59, svgOrigin: `${DX} ${DY}`, duration: 0.18, ease: 'back.out(3)' }, ty);
      tl.to(needle, { rotation: 58, svgOrigin: `${DX} ${DY}`, duration: 0.22, ease: 'back.out(3)' }, kind);
      tl.to(needle, { rotation: 0, svgOrigin: `${DX} ${DY}`, duration: 0.3, ease: 'power2.inOut' }, kind + 0.7);
      sfx('tick', ty, 0.4); sfx('tick', kind, 0.4);
      const eq = at('beta-equal', kind, 10);
      A.fadeUp(tl, R[15], eq - 0.1, { y: 6, d: 0.4 });
      const then = at('then', eq, 11.2);
      tl.from(R[4], { drawSVG: '50% 50%', opacity: 0, duration: 0.4 }, then - 0.1);
      tl.from(R.slice(5, 7), { y: 10, opacity: 0, duration: 0.45, ease: 'power2.out' }, then + 0.2);
      sfx('stamp', then + 0.3, 0.35);

      // the instance: last frame's red judgement, then its premisses, then it turns green
      const c = cue.instance, root = $('#tree .sf[data-f="13"]'), RT = [...root.children]; // wires, glyphs, bar, name, number
      tl.from(RT.slice(0, 2), { opacity: 0, y: 8, duration: 0.35 }, c);
      tl.from($$('#tree .sf[data-f="13"] .gl'), { fill: D.col('r'), duration: 0.5 }, at('beta', c, 15.28));
      A.pop(tl, $('#no'), c + 0.1);
      tl.from($('#tree .sf[data-f="11"]'), { y: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, c + 0.3);
      tl.from($('#tree .sf[data-f="12"]'), { y: -16, opacity: 0, duration: 0.4, ease: 'power2.out' }, c + 0.55);
      tl.from(RT[2], { drawSVG: '50% 50%', opacity: 0, duration: 0.35 }, c + 0.85);
      tl.from(RT.slice(3), { opacity: 0, duration: 0.3 }, c + 1.0);
      A.fadeIn(tl, $('#gam'), c + 0.5, 0.4);
      sfx('flip', c + 0.3, 0.35);
      const last = at('last', c, 16.56), turn = at('beta', c, 15.28);
      tl.to($('#no'), { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.2 }, turn);
      A.pop(tl, $('#ok'), turn + 0.15);
      tl.from($('#glow'), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, turn + 0.1);
      sfx('chime', turn + 0.15, 0.4);
      tl.to($('#ok'), { scale: 1.4, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, last);
      // the (conv) card's name glows with it
      tl.to(R[7], { scale: 1.2, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, c + 1.0);

      // backwards: α → α, converted the other way to the unreduced form
      const b = cue.back;
      A.fadeIn(tl, $('#ctx'), b, 0.4);
      A.typeTerm(tl, $('#top'), b + 0.1, { per: 0.035 });
      sfx('type', b + 0.1, 0.3);
      const also = at('also', b, 22.16);
      A.arrow(tl, $('#barr'), also - 0.1, 0.4);
      const lam = at('lambda', also, 23.2), arg = at('alpha', lam, 26.36);
      tl.from($$('#bot .gl'), { opacity: 0, duration: 0.01, stagger: (arg - lam) / O.len(BACK) }, lam - 0.1);
      const un = at('unreduced', arg, 27.2);
      tl.from($('#bot .hl'), { opacity: 0, duration: 0.3 }, un - 0.5);
      A.fadeIn(tl, $('#bcap'), un - 0.4, 0.4);
      sfx('shimmer', un - 0.4, 0.35);

      // idle: the dial needle trembles, the green ✓ breathes, the arrow glows
      tl.to(needle, { rotation: 6, svgOrigin: `${DX} ${DY}`, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 3 }, kind + 1.4);
      A.pulse(tl, $('#glow'), last + 0.5, b - last - 0.4, { to: 0.4 });
      A.pulse(tl, R[15], 12.5, c - 12.6, { to: 0.5 });
      A.pulse(tl, $('#ok'), b + 0.4, also - b - 0.6, { to: 0.5 });
      A.pulse(tl, $('#barr'), also + 0.6, Math.max(1.6, dur - also - 0.8), { to: 0.5 });
      tl.to({}, { duration: 0.01 }, Math.min(dur + 0.3, un + 1.2));
    },
  };
})(window);
