/* F18 · Names don't matter */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, check, term } = D;
  const L = 'λx. x(λz. xy)', R = 'λu. u(λz. uy)', ON = [1, 4, 10];
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F18 = {
    title: 'Names don\'t matter',
    defaults: { duration: 15.68, cues: { rule: 9.2 } },
    svg: () =>
      `<g id="a">${term(270, 150, 'λx. x²', { s: 56, a: 'middle' })}</g>` +
      `<g id="eq">${t(500, 150, '=α', { a: 'middle', s: 36, c: 'v', m: 1, w: 700 })}</g>` +
      `<g id="b">${term(730, 150, 'λu. u²', { s: 56, a: 'middle' })}</g>` +
      `<g id="sub">${t(500, 220, 'same function, different label', { a: 'middle', s: 16, c: 'd' })}</g>` +
      `<g id="rule">${box(100, 270, 800, 90, 'v', { fo: 0.07 })}${t(500, 325, 'λx. M  =α  λy. M  with x renamed y', { a: 'middle', s: 24, m: 1 })}</g>` +
      `<g id="l">${term(290, 460, L, { s: 32, a: 'middle' })}</g>` +
      `<g id="eq2">${t(500, 460, '=α', { a: 'middle', s: 26, c: 'v', m: 1 })}</g>` +
      // the copy on the right starts with x's, which flip to u's along the whole wire at once
      `<g id="r">${term(710, 460, R, { s: 32, a: 'middle' })}` +
      `<g id="old">${ON.map(i => t(term.at(710, R, i, 32, 'middle'), 460, 'x', { a: 'middle', s: 32, c: D.HUES[0], m: 1 })).join('')}</g></g>` +
      `<g id="ok">${check(900, 460)}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 15.68;
      // λx. x² first: the x's are just labels
      const ty = A.typeTerm(tl, $('#a'), 0.3, { per: 0.07 });
      sfx('type', 0.3, 0.3);
      A.wires(tl, $('#a'), 0.4 + ty);
      const tLab = at('label.', 1, 2.48);
      tl.to($$('#a .gl[data-i="1"], #a .gl[data-i="4"]'), { y: -10, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, tLab - 0.3);
      // λu. u²: the same wire, different label
      const tU = at('lambda', 5, 5.68);
      const ty2 = A.typeTerm(tl, $('#b'), tU, { per: 0.07 });
      A.wires(tl, $('#b'), tU + ty2);
      A.pop(tl, $('#eq'), at('are', tU, 7.48) - 0.1);
      sfx('pop', at('are', tU, 7.48) - 0.1, 0.35);
      const tF = at('function.', tU, 8.16);
      A.fadeUp(tl, $('#sub'), tF - 0.4);
      tl.to($$('#a .wire, #b .wire'), { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 1 }, tF);

      // the rule, then a whole wire relabelled at once
      const r0 = cue.rule;
      A.fadeUp(tl, $('#rule'), r0);
      const tB = at('binder,', r0, 10.32) - 0.4;
      A.typeTerm(tl, $('#l'), tB, { per: 0.035 });
      A.wires(tl, $('#l'), tB + 0.5, { d: 0.5 });
      // the right term arrives still reading x on the cyan wire
      const tR = at('together', r0, 11.04);
      tl.set($$(ON.map(i => `#r .gl[data-i="${i}"]`).join(', ')), { opacity: 0 }, 0);
      A.fadeUp(tl, $('#r'), tR, { y: 10, d: 0.5 });
      A.pop(tl, $('#eq2'), tR + 0.2, { from: 0.5 });
      // every glyph on the wire flips at the same moment
      const tW = at('wire.', r0, 12.8) - 0.1;
      const lwire = $$('#l .wire'), rwire = $$('#r .wire[data-to="1"]');
      tl.to([...lwire.filter(w => w.dataset.to === '1'), ...rwire], { attr: { 'stroke-width': 3.6 }, duration: 0.25, yoyo: true, repeat: 1 }, tW - 0.5);
      tl.to($$('#old text'), { scaleY: 0, transformOrigin: '50% 70%', opacity: 0, duration: 0.2, ease: 'power2.in' }, tW);
      tl.fromTo($$(ON.map(i => `#r .gl[data-i="${i}"]`).join(', ')), { opacity: 1, scaleY: 0, transformOrigin: '50% 70%' },
        { scaleY: 1, duration: 0.3, ease: 'back.out(2.5)', immediateRender: false }, tW + 0.2);
      sfx('flip', tW, 0.45);
      A.pop(tl, $('#ok'), at('alpha-conversion.', r0, 14.4));
      sfx('ding', at('alpha-conversion.', r0, 14.4), 0.4);
      breathe(tl, $$('#a .wires, #b .wires'), tF + 0.8, r0 + 2.5 - tF - 0.8, 0.5, 0.6);
      breathe(tl, $('#rule rect'), r0 + 1.0, dur + 1.1 - r0 - 1.0, 0.5, 1.0);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
