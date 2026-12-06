/* F34 · The code, and the trap goes quiet (Lean) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, rail, code, trap, pill, arr, line } = D;
  const CODE = ['def sumTo : Nat → Nat', '  | 0     => 0', '  | n + 1 => sumTo n + (n + 1)', '',
    'a|theorem sumTo_eq (n : Nat) :', 'a|    2 * sumTo n = n * (n + 1) := by', 'v|  induction n with', 'v|  | zero => rfl',
    'v|  | succ k ih => simp only [sumTo, Nat.mul_add, ih]; ring'];
  const NL = { x: 620, y: 250, w: 270 };
  const BRIDGE = [['Rust', 'b'], ['Charon', 'd'], ['Aeneas', 'd'], ['Lean', 'pa']];

  G.SCENES.F34 = {
    title: 'The code, and the trap goes quiet',
    defaults: { duration: 28, cues: { code: 0.3, trap: 5.2, vanish: 8, model: 13.6, bridge: 17.1, result: 22.1, back: 24.4 } },
    svg: () => {
      let ticks = '';
      for (let i = 0; i <= 9; i++) ticks += line(NL.x + i * 30, NL.y - 5, NL.x + i * 30, NL.y + 5, 'k', { sw: 1.5 });
      return `<g id="rail">${rail(G.RAIL[7], 0)}</g>` +
        `<g id="code">${code(40, 70, CODE, { s: 14 })}</g>` +
        `<rect id="modelBox" x="30" y="60" width="532" height="226" rx="14" fill="none" stroke="#ee8fd8" stroke-width="2"/>` +
        `<g id="modelLbl">${t(40, 306, 'the model you wrote', { s: 14, c: 'pa', w: 700 })}</g>` +
        `<g id="trap">${trap(780, 132, { k: 0.9 })}</g>` +
        `<g id="trapQ">${t(780, 186, 'the trap?', { a: 'middle', s: 14, c: 'r' })}</g>` +
        `<g id="gone">${t(780, 150, 'the trap vanishes', { a: 'middle', s: 17, c: 'pa', w: 700 })}</g>` +
        `<g id="nl">${line(NL.x, NL.y, NL.x + NL.w, NL.y, 'd')}${ticks}${t(NL.x, NL.y + 26, '0', { a: 'middle', s: 13, c: 'd' })}</g>` +
        `<g id="ceil"><rect x="${NL.x + NL.w - 3}" y="${NL.y - 22}" width="7" height="44" rx="3" fill="#ff6b6b"/>${t(NL.x + NL.w, NL.y + 40, '2³² − 1', { a: 'middle', s: 13, c: 'r' })}</g>` +
        `<g id="u32">${t(NL.x, NL.y - 30, 'u32 has a ceiling', { s: 14, c: 'r', w: 600 })}</g>` +
        `<g id="ext">${arr(NL.x + NL.w, NL.y, 975, NL.y, 'pa', { sw: 2.5 })}</g>` +
        `<g id="natLbl">${t(NL.x, NL.y - 30, 'Nat has no ceiling', { s: 14, c: 'pa', w: 700 })}${t(960, NL.y + 26, '…', { a: 'middle', s: 16, c: 'pa' })}</g>` +
        BRIDGE.map(([l, c], i) => `<g class="br">${pill(40 + i * 150, 336, l, c, { s: 14, w: 120 })}${i < 3 ? arr(162 + i * 150, 352, 188 + i * 150, 352, 'd', { sw: 2 }) : ''}</g>`).join('') +
        `<g id="res">${t(40, 412, 'u32 addition returns a Result:', { s: 16, c: 'a', w: 600 })}${t(40, 434, 'overflow comes back as a proof obligation.', { s: 16, c: 'a', w: 600 })}</g>` +
        `<g id="trap2">${trap(700, 352, { k: 0.55 })}</g><g id="trap2L">${t(700, 392, 'overflow is back', { a: 'middle', s: 13, c: 'r' })}</g>` +
        `<g id="cap">${t(40, 500, 'You prove things about the model you wrote.', { s: 20, w: 700 })}</g>` +
        `<g id="note">${t(960, 526, 'Lean code illustrative: validate before the final cut', { a: 'end', s: 11, c: 'd' })}</g>`;
    },

    build(tl, { $, $$, cue, at, sfx }) {
      A.fadeIn(tl, $('#rail'), 0, 0.6);
      A.fadeIn(tl, [$('#code > rect'), $('#note')], 0, 0.5);

      // the definition types in, then the theorem
      const lines = $$('#code text');
      const c0 = Math.max(0.3, cue.code);
      lines.slice(0, 3).forEach((x, i) => A.type(tl, x, c0 + i * 0.55, { cps: 40 }));
      sfx('type', c0, 0.5);
      const th = at('theorem', cue.code, c0 + 2.6);
      lines.slice(4).forEach((x, i) => A.type(tl, x, th + i * 0.35, { cps: 60 }));
      sfx('type', th, 0.4);

      // the trap is waiting, as in every section, next to u32's ceiling
      tl.from($('#trap'), { scale: 0, opacity: 0, svgOrigin: '780 132', duration: 0.5, ease: 'back.out(2.5)' }, c0 + 1.2);
      A.bob(tl, $('#trap'), c0 + 1.8, Math.max(1.4, cue.trap - c0 - 2), 3);
      A.draw(tl, $('#nl line'), cue.trap - 1, { d: 0.6 });
      tl.from($$('#nl line:not(:first-child), #nl text'), { opacity: 0, duration: 0.3, stagger: 0.03 }, cue.trap - 0.6);
      tl.from($('#ceil'), { y: -30, opacity: 0, duration: 0.4, ease: 'bounce.out' }, cue.trap - 0.2);
      A.fadeUp(tl, $('#u32'), cue.trap);
      A.fadeUp(tl, $('#trapQ'), cue.trap + 0.3);
      tl.to($('#trap'), { rotation: 8, svgOrigin: '780 132', duration: 0.12, yoyo: true, repeat: 5 }, cue.trap + 0.4);

      // Nat has no ceiling: the wall slides off, the line runs on, the trap vanishes
      const v = cue.vanish;
      tl.to($('#ceil'), { x: 120, opacity: 0, duration: 0.7, ease: 'power2.in' }, v);
      tl.to($('#u32'), { opacity: 0, duration: 0.3 }, v);
      tl.from($('#ext line'), { drawSVG: 0, duration: 0.7, ease: 'power2.out' }, v + 0.4);
      tl.from($('#ext polygon'), { opacity: 0, duration: 0.2 }, v + 1);
      A.fadeUp(tl, $('#natLbl'), v + 0.5);
      tl.to([$('#trap'), $('#trapQ')], { scale: 0, opacity: 0, svgOrigin: '780 150', duration: 0.4, ease: 'back.in(2)' }, v + 1.2);
      sfx('pop', v + 1.2, 0.8);
      tl.from($('#gone'), { scale: 0.6, opacity: 0, svgOrigin: '780 150', duration: 0.5, ease: 'back.out(2)' }, v + 1.6);
      sfx('shimmer', v + 1.6, 0.5);

      // it's a guarantee about the model you wrote
      A.draw(tl, $('#modelBox'), cue.model, { d: 1 });
      A.fadeUp(tl, $('#modelLbl'), cue.model + 0.6);
      A.fadeUp(tl, $('#cap'), cue.model + 1.2);

      // the bridge from real Rust brings overflow back
      $$('.br').forEach((b, i) => tl.from(b, { x: -40, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, cue.bridge + 0.4 + i * 0.45));
      sfx('whoosh', cue.bridge + 0.4, 0.6);
      A.fadeUp(tl, $('#res'), cue.result);
      sfx('blip', cue.result, 0.5);
      tl.from($('#trap2'), { x: 80, y: -220, scale: 1.6, opacity: 0, svgOrigin: '700 352', duration: 0.9, ease: 'power3.inOut' }, cue.back);
      tl.to($('#trap2'), { scaleY: 0.85, svgOrigin: '700 352', duration: 0.12, yoyo: true, repeat: 3 }, cue.back + 0.9);
      sfx('chomp', cue.back + 0.9, 0.6);
      A.fadeUp(tl, $('#trap2L'), cue.back + 1.2);
    },
  };
})(window);
