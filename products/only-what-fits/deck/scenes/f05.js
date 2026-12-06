/* F05 · A function has a domain */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, arr } = D;
  // grow a (possibly dashed) arrow from its tail: no drawSVG, so dashes survive
  const grow = (tl, g, at, d = 0.45) => {
    const l = g.querySelector('line');
    tl.from(l, { opacity: 0, duration: 0.05 }, at);
    tl.from(l, { attr: { x2: +l.getAttribute('x1'), y2: +l.getAttribute('y1') }, duration: d, ease: 'power1.inOut' }, at);
    tl.from(g.querySelector('polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, at + d * 0.85);
  };

  G.SCENES.F05 = {
    title: 'A function has a domain',
    defaults: { duration: 17.92, cues: { bounce: 8.16, rational: 10.4, missing: 15.28 } },
    svg: () =>
      `<g id="mN">${box(380, 95, 240, 110, 'p', { l: 'square on ℕ', ls: 20 })}</g>` +
      `<g id="i3">${t(230, 160, '3', { a: 'middle', s: 34, c: 'p', w: 700, m: 1 })}</g>` + D.arrG('a1', 260, 150, 372, 150, 'd') +
      D.arrG('a2', 628, 150, 740, 150, 'g') + `<g id="o9">${t(780, 162, '9', { a: 'middle', s: 34, c: 'g', w: 700, m: 1 })}</g>` +
      `<path id="cv" d="M235 255 Q320 230 372 200" fill="none" stroke="#ff6b6b" stroke-width="2.5"/>` +
      D.arrG('back', 360, 214, 262, 270, 'r', { dash: 1 }) +
      `<g id="h">${t(200, 268, '3½', { a: 'middle', s: 30, c: 'r', w: 700, m: 1 })}</g>` +
      `<g id="nd">${t(280, 315, 'not in the domain', { s: 14, c: 'r', w: 600 })}</g>` +
      `<g id="mQ">${box(380, 330, 240, 110, 'p', { l: 'square on ℚ', ls: 20 })}</g>` +
      `<g id="h2">${t(220, 395, '3½', { a: 'middle', s: 30, c: 'p', w: 700, m: 1 })}</g>` + D.arrG('a3', 258, 385, 372, 385, 'd') +
      D.arrG('a4', 628, 385, 740, 385, 'g') + `<g id="o12">${t(800, 397, '12¼', { a: 'middle', s: 30, c: 'g', w: 700, m: 1 })}</g>` +
      `<g id="cap">${t(500, 510, 'a function comes with a domain: the things it may take', { a: 'middle', s: 17, c: 't', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 17.92;
      // square on ℕ: the machine, then 3 goes in and 9 comes out
      A.pop(tl, $('#mN'), at('function', 0, 1.28) - 0.1, { from: 0.7 });
      sfx('pop', 1.2, 0.35);
      A.bob(tl, $('#mN'), 2.0, 4.2, 2);
      const sq = at('square', 5, 5.6);
      A.fadeUp(tl, $('#i3'), sq, { y: 8 });
      A.arrow(tl, $('#a1'), sq + 0.4);
      const tk = at('takes', sq, 7.28);
      A.fly(tl, $('#fx'), '3', 230, 160, 392, 160, tk - 0.45, { s: 34, c: '#c9ced6', lift: 12, d: 0.45 });
      tl.to($('#mN rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.15, yoyo: true, repeat: 1 }, tk);
      A.arrow(tl, $('#a2'), tk + 0.1, 0.35);
      tl.from($('#o9'), { x: -60, opacity: 0, duration: 0.4, ease: 'back.out(1.8)' }, tk + 0.35);
      sfx('pop', tk + 0.4, 0.4);

      // 3½ tries the slot and bounces off
      const b = cue.bounce;
      A.pop(tl, $('#h'), b);
      A.draw(tl, $('#cv'), b + 0.3, { d: 0.5 });
      tl.to($('#h'), { x: 140, y: -62, duration: 0.5, ease: 'power2.in' }, b + 0.3);
      tl.to($('#h'), { x: 0, y: 0, duration: 0.6, ease: 'power2.out' }, b + 0.8);
      A.shake(tl, $('#mN'), b + 0.8, 5);
      sfx('zap', b + 0.8, 0.45);
      grow(tl, $('#back'), b + 0.85, 0.5);
      A.fadeUp(tl, $('#nd'), at('half.', b, 9.36), { y: 6 });
      A.bob(tl, $('#h'), b + 1.6, 4.2, 2);

      // square on ℚ: takes 3½, gives 12¼
      const r = cue.rational;
      A.pop(tl, $('#mQ'), r - 0.1, { from: 0.7 });
      sfx('pop', r, 0.35);
      A.fadeUp(tl, $('#h2'), r + 0.5, { y: 8 });
      A.arrow(tl, $('#a3'), r + 0.8);
      const both = at('takes', r, 11.68);
      A.fly(tl, $('#fx'), '3½', 220, 395, 392, 395, both - 0.1, { s: 30, c: '#c9ced6', lift: 12, d: 0.45 });
      tl.to($('#mQ rect'), { attr: { 'fill-opacity': 0.3 }, duration: 0.15, yoyo: true, repeat: 1 }, both + 0.35);
      A.arrow(tl, $('#a4'), both + 0.45, 0.35);
      tl.from($('#o12'), { x: -60, opacity: 0, duration: 0.4, ease: 'back.out(1.8)' }, both + 0.7);
      sfx('pop', both + 0.75, 0.4);
      // same rule, different function: the two machines answer each other
      const same = at('same', r, 12.96), diff = at('different', same, 14);
      tl.to($$('#mN text, #mQ text'), { attr: { fill: '#ebe7e0' }, duration: 0.3, yoyo: true, repeat: 1 }, same);
      tl.to($('#mN rect'), { attr: { stroke: '#b39dff' }, duration: 0.3, yoyo: true, repeat: 1 }, diff);
      tl.to($('#mQ rect'), { attr: { stroke: '#b39dff' }, duration: 0.3, yoyo: true, repeat: 1 }, diff + 0.25);
      A.bob(tl, $$('#o9, #o12'), 12.6, 4.2, 2);

      // the missing ingredient
      const m = cue.missing;
      A.fadeUp(tl, $('#cap'), m, { y: 10 });
      sfx('chime', m + 0.1, 0.4);
      tl.to($('#cap text'), { attr: { 'font-size': 18 }, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at('ingredient.', m, 16.08));
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
