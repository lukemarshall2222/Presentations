/* F13 · Fewer parentheses, and a trap */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, pill, line, term, tree } = D;
  const FULL = '((λx. (λy. (λz. (z((xy)z)))))(λu. u))';
  // glyphs each shortcut removes from the fully bracketed term
  const R1 = [0, 36], R2 = [19, 22], R3 = [16, 25], R4 = [4, 5, 6, 7, 9, 10, 11, 12, 26, 27];
  const TO = { a: 'middle', dx: 56, dy: 52, r: 15 };
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F13 = {
    title: 'Fewer parentheses, and a trap',
    defaults: { duration: 26.96, cues: { r12: 4.8, r34: 8.8, trap: 13.76 } },
    svg: () =>
      `<g id="full">${term(500, 70, FULL, { s: 21, a: 'middle', wires: false, hues: 1 })}</g>` +
      `<g id="p1">${pill(40, 100, '1 · drop outer brackets', 'd', { s: 13 })}</g>` +
      `<g id="p2">${pill(260, 100, '2 · MNL = ((MN)L)', 'a', { s: 13 })}</g>` +
      `<g id="p3">${pill(450, 100, '3 · application before λ', 'a', { s: 13 })}</g>` +
      `<g id="p4">${pill(690, 100, '4 · λxy. M = λx. (λy. M)', 'b', { s: 13 })}</g>` +
      `<g id="res">${term(500, 190, '(λxyz. z(xyz))(λu. u)', { s: 30, a: 'middle' })}</g>` +
      `<g id="div">${line(40, 230, 960, 230, 'k', { dash: 1 })}</g>` +
      `<g id="trap">${term(500, 280, 'λy. y(xy)', { s: 30, a: 'middle' })}</g>` +
      `<g id="ok">${tree(260, 330, 'λy. (y(xy))', TO)}</g>` +
      `<g id="okl">${t(260, 530, 'λy. (y(xy))  ✓', { a: 'middle', s: 16, c: 'g', w: 700, m: 1 })}</g>` +
      `<g id="bad">${tree(740, 330, '(λy. y)(xy)', TO)}</g>` +
      `<g id="badl">${t(740, 530, '(λy. y)(xy)  ✗', { a: 'middle', s: 16, c: 'r', w: 700, m: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 26.96, gl = i => $(`#full .gl[data-i="${i}"]`);
      // the fully bracketed term types out; its brackets flash
      const ty = A.typeTerm(tl, $('#full'), 0.2, { per: 0.045 });
      sfx('type', 0.2, 0.3);
      const br = [...FULL].map((c, i) => (c === '(' || c === ')') ? gl(i) : null).filter(Boolean);
      tl.to(br, { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.02 }, Math.max(0.3 + ty, at('read', 1.5, 1.92)));

      // each shortcut pops its brackets out (they flash red, then fade to a ghost)
      const drop = (ids, tt) => {
        const els = ids.map(gl);
        tl.to(els, { attr: { fill: '#ff6b6b' }, scale: 1.35, transformOrigin: '50% 50%', duration: 0.18, ease: 'power2.out' }, tt);
        tl.to(els, { opacity: 0.14, scale: 1, duration: 0.4, ease: 'power1.in' }, tt + 0.25);
        sfx('snip', tt, 0.35);
      };
      A.pop(tl, $('#p1'), cue.r12);
      sfx('pop', cue.r12, 0.35);
      drop(R1, at('brackets,', cue.r12, 5.6));
      A.pop(tl, $('#p2'), at('application', cue.r12, 6.56) - 0.1);
      drop(R2, at('left.', cue.r12, 7.84));
      A.pop(tl, $('#p3'), cue.r34);
      sfx('pop', cue.r34, 0.35);
      drop(R3, at('lambda,', cue.r34, 10.48));
      A.pop(tl, $('#p4'), at('nested', cue.r34, 11.44) - 0.1);
      drop(R4, at('merge', cue.r34, 12.32) - 0.2);
      const tr = at('one.', cue.r34, 12.88) - 0.3;
      A.fadeUp(tl, $('#res'), tr, { y: -18 });
      A.wires(tl, $('#res'), tr + 0.4, { d: 0.5, stagger: 0.06 });
      sfx('chime', tr + 0.2, 0.35);

      // the trap: one reading, two trees
      const tp = cue.trap;
      tl.from($('#div'), { scaleX: 0, svgOrigin: '500 230', duration: 0.6, ease: 'power2.out' }, tp);
      A.fadeUp(tl, $('#trap'), tp + 0.4);
      A.wires(tl, $('#trap'), tp + 1.0);
      tl.to($$('#trap .gl'), { attr: { fill: '#ff6b6b' }, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.03 }, at('treacherous.', tp, 15.52));
      const tOk = at('applied', tp, 18.24);
      A.growTree(tl, $('#ok'), tOk, { per: 0.14 });
      sfx('pop', tOk, 0.35);
      A.fadeUp(tl, $('#okl'), at('function...', tp, 20.88) - 0.4);
      sfx('ding', at('function...', tp, 20.88) - 0.3, 0.35);
      const tBad = at('not', tp + 6, 21.68);
      A.growTree(tl, $('#bad'), tBad, { per: 0.14 });
      sfx('pop', tBad, 0.35);
      const tBl = at('applied', tBad, 23.44);
      A.fadeUp(tl, $('#badl'), tBl - 0.2);
      A.shake(tl, $('#bad'), at('something.', tBad, 24.32), 6);
      sfx('zap', at('something.', tBad, 24.32), 0.3);
      // "when in doubt, draw the tree": the right reading nods
      const tD = at('draw', tp + 10, 26.16);
      tl.to($$('#ok .nd'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1, stagger: 0.07 }, tD - 0.3);
      breathe(tl, $('#res .wires'), tr + 1.2, tp - tr - 1.0, 0.45);
      breathe(tl, $('#badl'), tBl + 1.2, dur + 1.1 - tBl - 1.2, 0.55);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
