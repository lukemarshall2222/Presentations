/* F26 · Two redexes, one destination */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, arr, term } = D;
  const HERO = G.NBF.HERO, R1 = '(λy. yv)z', R2 = '(λx. zx)v';
  const h = i => term.at(500, HERO, i, 40, 'middle'), r1 = i => term.at(230, R1, i, 36, 'middle'), r2 = i => term.at(770, R2, i, 36, 'middle');
  const zv = i => term.at(500, 'zv', i, 52, 'middle');
  const gl = (root, ix) => ix.map(i => `${root} .gl[data-i="${i}"]`).join(', ');

  G.SCENES.F26 = {
    title: 'Two redexes, one destination',
    defaults: { duration: 20.88, cues: { r1: 2.72, r2: 8.08, meet: 15.12 } },
    svg: () =>
      `<g id="hero">${term(500, 90, HERO, { s: 40, a: 'middle', hl: [[0, 16, 'o', 0.08], [5, 14, 'a', 0.25]] })}</g>` +
      `<g id="l1">${t(220, 60, 'redex 1: the whole term', { a: 'middle', s: 14, c: 'o', w: 700 })}</g>` +
      `<g id="l2">${t(790, 60, 'redex 2: the inner part', { a: 'middle', s: 14, c: 'a', w: 700 })}</g>` +
      `<g id="a1" class="arrow">${arr(410, 130, 290, 220, 'o')}</g>` +
      `<g id="t1">${term(230, 280, R1, { s: 36, a: 'middle' })}</g>` +
      `<g id="a2" class="arrow">${arr(590, 130, 710, 220, 'a')}</g>` +
      `<g id="t2">${term(770, 280, R2, { s: 36, a: 'middle', hue0: 0 })}</g>` +
      `<g id="g1" class="arrow">${arr(290, 320, 440, 420, 'g', { dash: 1 })}</g><g id="g2" class="arrow">${arr(710, 320, 560, 420, 'g', { dash: 1 })}</g>` +
      `<g id="zv">${term(500, 470, 'zv', { s: 52, a: 'middle', mark: { 0: 'g', 1: 'g' }, wires: false })}</g>` +
      `<g id="zc">${t(500, 525, 'they meet again', { a: 'middle', s: 16, c: 'g', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 20.88;
      const [hlO, hlI] = $$('#hero .hl');
      // the hero term, and its two redexes
      const ty = A.typeTerm(tl, $('#hero'), 0.2, { per: 0.045 });
      sfx('type', 0.2, 0.3);
      A.wires(tl, $('#hero'), 0.3 + ty);
      const two = at('two', 1, 1.36);
      A.fadeIn(tl, hlO, two, 0.4); A.fadeUp(tl, $('#l1'), two);
      A.fadeIn(tl, hlI, two + 0.3, 0.4); A.fadeUp(tl, $('#l2'), two + 0.3);
      sfx('blip', two + 0.1, 0.3);

      // redex 1, the whole term: v goes into x's hole
      const a = cue.r1;
      tl.to(hlO, { attr: { 'fill-opacity': 0.3 }, duration: 0.3, yoyo: true, repeat: 1 }, a);
      A.arrow(tl, $('#a1'), a + 0.5);
      const lamY = at('lambda', a, 4.8);
      tl.from($$(gl('#t1', [0, 1, 2, 3, 5, 7, 8])), { opacity: 0, duration: 0.01, stagger: 0.06 }, lamY - 0.3);
      tl.from($('#t1 .wire'), { drawSVG: 0, duration: 0.45 }, lamY + 0.3);
      const yv = at('v,', lamY, 6.16);
      A.fly(tl, $('#fx'), 'v', h(15), 90, r1(6), 280, yv - 0.75, { s: 36, lift: 50, d: 0.75 });
      sfx('whoosh', yv - 0.75, 0.35);
      tl.from($('#t1 .gl[data-i="6"]'), { opacity: 0, duration: 0.1 }, yv);
      tl.from($$('#t1 .stub'), { opacity: 0, y: 6, duration: 0.3, stagger: 0.1 }, yv + 0.1);

      // redex 2, the inner part: z goes into y's hole
      const b = cue.r2;
      tl.to(hlI, { attr: { 'fill-opacity': 0.5 }, duration: 0.3, yoyo: true, repeat: 1 }, b);
      A.arrow(tl, $('#a2'), b + 0.5);
      const lamX = at('lambda', b, 10.72);
      tl.from($$(gl('#t2', [0, 1, 2, 3, 6, 7, 8])), { opacity: 0, duration: 0.01, stagger: 0.06 }, lamX - 0.3);
      tl.from($('#t2 .wire'), { drawSVG: 0, duration: 0.45 }, lamX + 0.3);
      const zx = at('z', lamX, 11.76);
      A.fly(tl, $('#fx'), 'z', h(13), 90, r2(5), 280, zx - 0.6, { s: 36, lift: 50, d: 0.75 });
      sfx('whoosh', zx - 0.6, 0.35);
      tl.from($('#t2 .gl[data-i="5"]'), { opacity: 0, duration: 0.1 }, zx + 0.15);
      tl.from($$('#t2 .stub'), { opacity: 0, y: 6, duration: 0.3, stagger: 0.1 }, zx + 0.25);
      const diff = at('Different', zx, 13.76);
      tl.to($$('#t1, #t2'), { scale: 1.06, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, diff);

      // one more step each: they meet again at zv
      const m = cue.meet;
      // dashed arrows: grow the shaft by its end point (drawSVG would eat the dash pattern)
      const dash = (g, t0) => {
        const l = g.querySelector('line');
        tl.from(l, { opacity: 0, duration: 0.05 }, t0);
        tl.from(l, { attr: { x2: l.getAttribute('x1'), y2: l.getAttribute('y1') }, duration: 0.6, ease: 'power1.inOut' }, t0);
        tl.from(g.querySelector('polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.2, ease: 'back.out(3)' }, t0 + 0.5);
      };
      dash($('#g1'), at('one', m, 15.52) - 0.1);
      dash($('#g2'), at('one', m, 15.52) + 0.3);
      const meet = at('meet', m, 17.36);
      A.fly(tl, $('#fx'), 'z', r1(8), 280, zv(0), 470, meet - 0.2, { s: 46, c: '#5fd99a', lift: 30, d: 0.9 });
      A.fly(tl, $('#fx'), 'v', r2(8), 280, zv(1), 470, meet, { s: 46, c: '#5fd99a', lift: 30, d: 0.9 });
      sfx('whoosh', meet - 0.2, 0.35);
      const zvT = at('z', meet, 18.56);
      A.pop(tl, $('#zv'), zvT - 0.25, { from: 0.5 });
      sfx('chime', zvT - 0.2, 0.5);
      A.fadeUp(tl, $('#zc'), zvT + 0.2);
      tl.to($$('#zv .gl'), { attr: { fill: '#8ff0bd' }, duration: 0.5, yoyo: true, repeat: 1 }, at('Hold', zvT, 19.84));

      // keep the two glows breathing until the end
      A.pulse(tl, hlO, 3.5, m - 4.3, { to: 0.6 });
      A.pulse(tl, hlI, 9.0, dur - 10, { to: 0.6 });
    },
  };
})(window);
