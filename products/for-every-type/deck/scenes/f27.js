/* F27 · Booleans as a type */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.SB_DRAW.P, { t, term } = D;
  const NEG = 'Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x';
  const AND = 'And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y';
  const BX = 500 - 24 * 16.8 / 2;

  // an option chip (x or y); `on` = colour of the glow it gets when picked
  const chip = (id, cx, cy, lab, on) =>
    `<g id="${id}"><rect x="${cx - 15}" y="${cy - 15}" width="30" height="30" rx="7" fill="${P.i}" fill-opacity=".05" stroke="${P.d}" stroke-width="1.6"/>` +
    (on ? `<rect class="on" x="${cx - 15}" y="${cy - 15}" width="30" height="30" rx="7" fill="${P[on]}" fill-opacity=".25" stroke="${P[on]}" stroke-width="2.2"/>` : '') +
    t(cx, cy + 6, lab, { a: 'middle', s: 17, m: 1, c: on ? on : 'i' }) + '</g>';

  G.SCENES.F27 = {
    title: 'Booleans as a type',
    defaults: { duration: 20.4, cues: { tf: 6.88, neg: 10.08, and: 12.16, lists: 17.84 } },
    svg: () =>
      `<g id="bool"><g id="bool1">${term(BX, 70, 'Bool ≡ ', { s: 28 })}</g><g id="bool2">${term(BX + 7 * 16.8, 70, 'Πα : ∗. α → α → α', { s: 28, type: true })}</g></g>` +
      `<g id="boolc">${t(500, 127, '"given two options of any type, pick one"', { a: 'middle', s: 15, c: 'd' })}</g>` +
      // True and False, each pointing at one of two option chips
      `<g id="tru">${term(80, 175, 'True  ≡ λα : ∗. λx, y : α. x', { s: 19, twires: false })}</g>` +
      `<g id="tch">${chip('tx', 470, 169, 'x', 'g')}${chip('ty', 515, 169, 'y')}</g>` +
      `<g id="trc">${t(640, 175, 'picks the first', { s: 15, c: 'g' })}</g>` +
      `<g id="fal">${term(80, 215, 'False ≡ λα : ∗. λx, y : α. y', { s: 19, twires: false })}</g>` +
      `<g id="fch">${chip('fx', 470, 209, 'x')}${chip('fy', 515, 209, 'y', 'r')}</g>` +
      `<g id="fac">${t(640, 215, 'picks the second', { s: 15, c: 'r' })}</g>` +
      // Neg swaps the options
      `<g id="neg">${term(80, 290, NEG, { s: 19, twires: false })}</g>` +
      `<g id="nch">${chip('nx', 700, 284, 'x')}${chip('ny', 650, 284, 'y')}</g>` +
      `<g id="negc">${t(80, 320, 'swap the options', { s: 14, c: 'd' })}</g>` +
      // And: if u is true, the answer is v; otherwise False
      `<g id="and">${term(80, 385, AND, { s: 19, twires: false, hl: [[44, 51, 'g', 0.16], [53, 54, 'r', 0.2]] })}</g>` +
      `<g id="andc">${t(80, 415, 'if u is true, the answer is v; otherwise False', { s: 14, c: 'd' })}</g>` +
      `<g id="lists">${t(500, 490, 'lists and trees work the same way (Böhm & Berarducci, 1985)', { a: 'middle', s: 15, c: 't' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.4;
      const gl = (root, i) => $(`${root} .gl[data-i="${i}"]`);
      // Bool: the type types itself, its Π wires draw
      A.typeTerm(tl, $('#bool'), 0.1, { per: 0.035 });
      sfx('type', 0.1, 0.3);
      A.wires(tl, $('#bool'), at('way.', 0, 1.2), { d: 0.6 });
      A.fadeUp(tl, $('#boolc'), at('given', 2, 3.92) - 0.2, { y: 8 });
      // two options … pick one
      const two = at('two', 3, 4.16), one = at('one.', 5, 6.08);
      tl.to([gl('#bool2', 8), gl('#bool2', 12)], { y: -7, duration: 0.22, yoyo: true, repeat: 1, stagger: 0.15 }, two);
      tl.to(gl('#bool2', 16), { y: -7, attr: { fill: P.g }, duration: 0.25, yoyo: true, repeat: 1 }, one - 0.1);
      sfx('blip', one - 0.1, 0.3);

      // True picks the first, False the second
      const c1 = cue.tf, fa = at('false', c1, 8.56);
      A.fadeUp(tl, $('#tru'), c1 - 0.05, { y: 10, d: 0.45 });
      A.wires(tl, $('#tru'), c1 + 0.25, { d: 0.5 });
      A.pop(tl, $$('#tx, #ty'), at('picks', c1, 7.28) - 0.1, { d: 0.35 });
      const first = at('first,', c1, 7.76);
      tl.from($('#tx .on'), { opacity: 0, duration: 0.3 }, first - 0.1);
      tl.to($('#tx'), { y: -6, duration: 0.18, yoyo: true, repeat: 1 }, first - 0.1);
      A.fadeUp(tl, $('#trc'), first - 0.05, { y: 8, d: 0.45 });
      sfx('pop', first - 0.1, 0.35);
      A.fadeUp(tl, $('#fal'), fa - 0.15, { y: 10, d: 0.45 });
      A.wires(tl, $('#fal'), fa + 0.1, { d: 0.5 });
      A.pop(tl, $$('#fx, #fy'), fa + 0.05, { d: 0.35 });
      const sec = at('second.', fa, 9.04);
      tl.from($('#fy .on'), { opacity: 0, duration: 0.3 }, sec);
      tl.to($('#fy'), { y: -6, duration: 0.18, yoyo: true, repeat: 1 }, sec);
      A.fadeUp(tl, $('#fac'), sec + 0.05, { y: 8, d: 0.45 });
      sfx('pop', sec, 0.35);

      // Neg swaps the options
      const c2 = cue.neg;
      A.typeTerm(tl, $('#neg'), c2, { per: 0.018 });
      sfx('type', c2, 0.25);
      A.wires(tl, $('#neg'), c2 + 0.75, { d: 0.5, stagger: 0.08 });
      A.pop(tl, $$('#nx, #ny'), c2 + 0.3, { d: 0.35 });
      const sw = at('swaps', c2, 10.8);
      // the chips are drawn in their swapped places (y, x); they start in order x, y and trade places
      tl.from($('#nx'), { x: -50, duration: 0.6, ease: 'power2.inOut' }, sw);
      tl.from($('#ny'), { x: 50, duration: 0.6, ease: 'power2.inOut' }, sw);
      tl.to($('#nx'), { y: -18, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.out' }, sw);
      tl.to($('#ny'), { y: 18, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.out' }, sw);
      tl.to([gl('#neg', 40), gl('#neg', 42)], { y: -6, duration: 0.2, yoyo: true, repeat: 1 }, sw + 0.1);
      sfx('flip', sw, 0.4);
      A.fadeUp(tl, $('#negc'), at('options.', sw, 11.28) - 0.2, { y: 8 });

      // And
      const c3 = cue.and;
      A.typeTerm(tl, $('#and'), c3, { per: 0.016 });
      sfx('type', c3, 0.25);
      A.wires(tl, $('#and'), c3 + 0.8, { d: 0.55, stagger: 0.06 });
      A.fadeUp(tl, $('#andc'), at('if', c3, 13.08) - 0.15, { y: 8 });
      const hl = $$('#and .hl');
      const av = at('v;', c3, 15.12), ot = at('otherwise,', c3, 15.92);
      tl.from(hl[0], { opacity: 0, scaleX: 0.3, transformOrigin: '0% 50%', duration: 0.4 }, av - 0.15);
      sfx('blip', av - 0.1, 0.3);
      tl.from(hl[1], { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(2)' }, ot + 0.1);
      sfx('blip', ot + 0.1, 0.3);

      // lists and trees
      A.fadeUp(tl, $('#lists'), cue.lists - 0.05, { y: 10 });
      sfx('chime', cue.lists, 0.3);

      // idle motion
      A.pulse(tl, $$('#tx .on, #fy .on'), 9.6, 4.0, { to: 0.4 });
      A.bob(tl, $('#nch'), 12.0, 4.2, 2.5);
      A.pulse(tl, hl, Math.min(17.2, dur - 3.25), 3.2, { to: 0.45 });
    },
  };
})(window);
