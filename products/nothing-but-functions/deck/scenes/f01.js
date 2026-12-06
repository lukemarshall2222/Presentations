/* F01 · A function, given an input */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, arr, check, term } = D;
  const L = '(λx. x² + 1)(3)', S = 52, at = i => term.at(500, L, i, S, 'middle');

  G.SCENES.F01 = {
    title: 'A function, given an input',
    defaults: { duration: 8.6, cues: { line: 0.1, swap: 3.0, ten: 8.0 } },
    svg: () =>
      `<rect id="cur" x="470" y="140" width="4" height="44" fill="#ebe7e0" opacity=".7"/>` +
      `<g id="l1">${term(500, 190, L, { s: S, a: 'middle' })}</g>` +
      `<path id="arc" d="M${at(13)} 140 Q600 40 ${at(5)} 128" fill="none" stroke="#ffbf5e" stroke-width="2.5" stroke-dasharray="6 6"/>` +
      `<g id="a1">${arr(500, 225, 500, 275, 'd')}</g>` +
      `<g id="l2">${term(500, 340, '3² + 1', { s: S, a: 'middle', mark: { 0: 'a' } })}</g>` +
      `<g id="a2">${arr(500, 375, 500, 420, 'd')}</g>` +
      `<g id="ten">${t(500, 500, '10', { a: 'middle', s: 72, c: 'g', w: 800, m: 1 })}${check(570, 480, 'g', 30)}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at: word, sfx }) {
      const dur = 8.6;
      // the cursor blinks, then the line types itself over it
      tl.to($('#cur'), { opacity: 0, duration: 0.25, repeat: 1, yoyo: true }, 0);
      const ty = A.typeTerm(tl, $('#l1'), cue.line + 0.3, { per: 0.07 });
      tl.to($('#cur'), { x: 300, duration: ty, ease: 'none' }, cue.line + 0.3);
      tl.to($('#cur'), { opacity: 0, duration: 0.2 }, cue.line + 0.3 + ty);
      sfx('type', cue.line + 0.3, 0.35);
      A.wires(tl, $('#l1'), cue.line + 0.4 + ty);

      // the 3 flies along the arc into the hole x left; the λx. and the brackets dim
      const sw = cue.swap;
      A.draw(tl, $('#arc'), sw, { d: 0.6 });
      tl.to($$('#l1 .gl[data-i="5"]'), { opacity: 0.2, duration: 0.3 }, sw + 0.5);
      A.fly(tl, $('#fx'), '3', at(13), 190, at(5), 190, sw + 0.4, { s: S, lift: 120, d: 0.9 });
      sfx('whoosh', sw + 0.4, 0.4);
      tl.to($$('#l1 .gl[data-i="0"], #l1 .gl[data-i="1"], #l1 .gl[data-i="2"], #l1 .gl[data-i="3"], #l1 .gl[data-i="11"], #l1 .gl[data-i="12"], #l1 .gl[data-i="13"], #l1 .gl[data-i="14"], #l1 .wires'),
        { opacity: 0.3, duration: 0.4 }, sw + 1.2);
      tl.to($('#arc'), { opacity: 0, duration: 0.4 }, sw + 1.4);
      A.arrow(tl, $('#a1'), sw + 1.3);
      A.fadeUp(tl, $('#l2'), sw + 1.6, { y: -16 });
      tl.from($('#l2 .gl[data-i="0"]'), { scale: 1.6, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, sw + 1.8);
      sfx('pop', sw + 1.8, 0.4);

      // ... and settles to ten
      const tn = cue.ten;
      A.arrow(tl, $('#a2'), tn - 0.6);
      A.pop(tl, $('#ten'), tn - 0.2, { from: 0.4 });
      sfx('ding', tn - 0.1, 0.5);
      // hold: the answer glows, then the frame rests
      tl.to($('#ten text'), { attr: { fill: '#8ff0bd' }, duration: 0.5, yoyo: true, repeat: 1 }, tn + 0.4);
      A.bob(tl, $('#l2'), sw + 2.4, dur - sw - 2.6, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
