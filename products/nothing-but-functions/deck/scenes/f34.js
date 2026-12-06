/* F34 · Every term has one */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term, brace } = D;
  const M = '(λx. L(xx))(λx. L(xx))', R = 'L((λx. L(xx))(λx. L(xx)))';
  const mx = i => term.at(560, M, i, 30, 'middle'), rx = i => term.at(560, R, i, 30, 'middle');
  const Ystr = 'Y ≡ λy. (λx. y(xx))(λx. y(xx))';

  // idle loops: an odd number of repeats, so a yoyo ends where it started
  const odd = (len, p) => { const n = Math.max(1, Math.floor(len / p)); return (n % 2 ? n : n - 1) * p + 0.01; };

  G.SCENES.F34 = {
    title: 'Every term has one',
    defaults: { duration: 30.4, cues: { build: 5.76, xx: 13.52, y: 18.88, plus: 24.24 } },
    svg: () =>
      `<g id="thm">${box(130, 25, 740, 60, 'r', { fo: 0.06 })}${t(500, 64, 'for every L there is an M with  LM =β M', { a: 'middle', s: 22, w: 700 })}</g>` +
      `<g id="mlab">${t(90, 160, 'M :=', { s: 26, m: 1, w: 700 })}</g>` +
      `<g id="M">${term(560, 160, M, { s: 30, a: 'middle', hl: [[0, 22, 'a', 0.08]] })}</g>` +
      `<g id="blab">${t(90, 245, '→β', { s: 26, m: 1, c: 'd' })}</g>` +
      `<g id="R">${term(560, 245, R, { s: 30, a: 'middle' })}</g>` +
      `<g id="br">${brace(rx(2) - 9, rx(23) + 9, 262, 'M', 'a', { s: 18, m: 1 })}</g>` +
      `<g id="xx"><rect x="${mx(7) - 12}" y="133" width="40" height="38" rx="6" fill="none" stroke="#ff6b6b" stroke-width="2.5"/><rect x="${mx(18) - 12}" y="133" width="40" height="38" rx="6" fill="none" stroke="#ff6b6b" stroke-width="2.5"/></g>` +
      `<g id="xxl">${t(900, 120, 'xx: the parked\nself-application', { a: 'end', s: 14, c: 'r', w: 700 })}</g>` +
      `<g id="Ybox">${box(80, 330, 840, 110, 'b', { fo: 0.06 })}${t(890, 365, 'Curry\'s fixed-point combinator', { a: 'end', s: 16, c: 'b', w: 700 })}</g>` +
      `<g id="Y">${term(110, 420, Ystr, { s: 24 })}</g>` +
      `<g id="Yeq">${t(890, 420, 'L(YL) =β YL', { a: 'end', s: 22, m: 1, c: 'g', w: 700 })}</g>` +
      `<g id="foot">${t(500, 500, 'even λx. (x + 1) has a fixed point, but it isn\'t a number', { a: 'middle', s: 16, c: 'd', it: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 30.4;
      // mo[0]: the theorem
      A.fadeUp(tl, $('#thm'), 0.3);
      sfx('flip', 0.3, 0.35);
      tl.fromTo($('#thm rect'), { attr: { 'fill-opacity': 0.06 } }, { attr: { 'fill-opacity': 0.22 }, duration: 0.4, yoyo: true, repeat: 1 }, at('every', 1, 1.52));

      // mo[1]: build M; one β step gives L applied to a copy of M
      const b = cue.build;
      A.fadeIn(tl, $('#mlab'), b, 0.3);
      const ty = A.typeTerm(tl, $('#M'), at('build', b, 7.12), { per: 0.04 });
      sfx('type', at('build', b, 7.12), 0.35);
      A.wires(tl, $('#M'), at('build', b, 7.12) + ty);
      tl.from($('#M .hl'), { opacity: 0, duration: 0.4 }, at('redex', b, 9.2));
      sfx('blip', at('redex', b, 9.2), 0.35);
      const red = at('reducing', b, 10.16);
      A.fadeIn(tl, $('#blab'), red, 0.3);
      // the outer L and brackets pop, the copy of M slides down into place
      const rIn = [0, 1, 24].map(i => $(`#R .gl[data-i="${i}"]`));
      tl.from(rIn, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.08, ease: 'back.out(2)' }, at('L', red, 11.2));
      const copy = [...$$('#R .gl')].filter(g => +g.dataset.i >= 2 && +g.dataset.i <= 23);
      tl.from(copy, { x: mx(0) - rx(2), y: -85, opacity: 0, duration: 0.7, ease: 'power2.inOut', stagger: 0.012 }, red + 0.3);
      sfx('whoosh', red + 0.3, 0.4);
      A.wires(tl, $('#R'), at('applied', red, 11.6) + 0.2, { stagger: 0.05 });
      const its = at('itself', red, 12.4) - 0.2;
      tl.from($('#br path'), { drawSVG: '50% 50%', duration: 0.45 }, its);
      tl.from($('#br text'), { opacity: 0, y: -6, duration: 0.35 }, its + 0.3);
      sfx('pop', its + 0.3, 0.35);

      // mo[2]: the two xx's glow
      const x = cue.xx, xa = at('x', x, 14.4);
      tl.from($$('#xx rect'), { drawSVG: 0, duration: 0.5, stagger: 0.25 }, xa);
      sfx('zap', xa, 0.3);
      tl.to($$('#M .gl[data-i="7"], #M .gl[data-i="8"], #M .gl[data-i="18"], #M .gl[data-i="19"]'), { y: -5, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, xa + 0.4);
      A.fadeUp(tl, $('#xxl'), at('self-application', x, 16.36), { y: 8 });

      // mo[3]: Curry's Y
      const y = cue.y;
      A.fadeUp(tl, $('#Ybox'), y, { y: 16 });
      sfx('flip', y, 0.4);
      const yt = at('Y', y, 20.56) - 0.3;
      const tyY = A.typeTerm(tl, $('#Y'), yt, { per: 0.035 });
      A.wires(tl, $('#Y'), yt + tyY, { stagger: 0.06 });
      const fd = at('finds', y, 21.92);
      A.pop(tl, $('#Yeq'), fd, { from: 0.6 });
      sfx('ding', fd + 0.1, 0.45);

      // mo[4]: the footnote; then the theorem box flares red: "not how functions behave"
      const p = cue.plus;
      A.fadeUp(tl, $('#foot'), p + 0.2, { y: 8 });
      const nb = at('not', p, 28.24);
      tl.to($('#thm rect'), { attr: { 'fill-opacity': 0.25 }, duration: 0.35, yoyo: true, repeat: 1 }, nb);
      A.shake(tl, $('#thm'), nb, 4);
      sfx('tick', nb, 0.35);

      // idle
      A.pulse(tl, $('#xx'), xa + 1, odd(y - xa - 1.2, 0.8), { to: 0.35 });
      A.pulse(tl, $('#M .hl'), its + 0.6, odd(6, 0.8), { to: 0.4 });
      A.bob(tl, $('#Yeq'), fd + 0.8, odd(dur - fd - 1.2, 1.4), 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
