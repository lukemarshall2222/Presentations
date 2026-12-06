/* F33 · In real languages */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, code, line, brace } = D;
  const L = 'Πα : ∗. List α → nat', S = 30, a = i => O.at(500, L, i, S);
  // rose underlines under the kind part of each code line: [line, first char, length]; code is mono 20 (12 per char) from x 76
  const UL = [[0, 10, 6], [1, 10, 6], [2, 10, 11]];
  const ul = ([i, c, n]) => `<rect class="ul" x="${76 + c * 12 - 1}" y="${101 + i * 29 + 6}" width="${n * 12 + 2}" height="3" rx="1.5" fill="${D.col('q')}"/>`;

  G.SCENES.F33 = {
    title: 'In real languages',
    defaults: { duration: 29.76, cues: { length: 12.08, scala: 24.48 } },
    svg: () =>
      `<g id="code">${code(60, 70, ['i|[]     :: * -> *', 'i|Maybe  :: * -> *', 'i|Either :: * -> * -> *'], { s: 20, title: 'Haskell (Haskell 98 report)' })}${UL.map(ul).join('')}</g>` +
      `<g id="kc">${t(560, 120, 'kinds, written * -> *', { s: 16, c: 'q' })}</g>` +
      `<g id="L">${O.ty(500, 300, L, { s: S, a: 'middle' })}</g>` +
      `<g id="pl">${line(a(0) - 10, 250, a(6) + 10, 250, 'f', { sw: 2 })}</g>` +
      `<g id="plt">${t(a(3), 238, 'for every type α: polymorphism', { a: 'middle', s: 14, c: 'f', w: 700 })}</g>` +
      `<g id="br">${brace(a(8) - 10, a(13) + 10, 352, 'List α: a type constructor', 't')}</g>` +
      `<g id="sc">${t(500, 470, 'Haskell and Scala can take List itself as a parameter', { a: 'middle', s: 17, w: 600 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 29.76;
      const kids = [...$('#code').children]; // title, rect, three lines, three underlines
      const [ttl, rect] = kids, lines = kids.slice(2, 5), uls = kids.slice(5);
      const gl = [...$$('#L .gl')], G_ = (i, j) => gl.filter(g => +g.dataset.i >= i && +g.dataset.i <= j);
      const ulOn = (u, tm, d = 0.4) => tl.from(u, { scaleX: 0, transformOrigin: '0% 50%', duration: d, ease: 'power2.out' }, tm);

      // "kinds in real languages": the Haskell card and the rose caption
      tl.from(rect, { opacity: 0, scaleY: 0.5, transformOrigin: '50% 0%', duration: 0.45, ease: 'power2.out' }, 0.15);
      A.fadeIn(tl, ttl, 0.3, 0.4);
      sfx('flip', 0.15, 0.3);
      const ki = at('kinds', 0, 0.64);
      A.fadeUp(tl, $('#kc'), ki, { y: 8 });

      // the list constructor: star to star
      const li = at('list', ki, 4.16), st = at('star', li, 5.68);
      tl.from(lines[0], { opacity: 0, x: -10, duration: 0.35 }, li - 0.2);
      sfx('type', li - 0.2, 0.3);
      ulOn(uls[0], st, 0.6);
      tl.to($('#kc text'), { attr: { fill: '#ffc3da' }, duration: 0.25, yoyo: true, repeat: 1 }, st);
      // Maybe is the same shape
      const mb = at('star,', st, 6.24) + 0.35;
      tl.from(lines[1], { opacity: 0, x: -10, duration: 0.35 }, mb);
      ulOn(uls[1], mb + 0.3);
      // Either takes two types: star to star to star
      const ei = at('Either,', st, 7.44), st2 = at('star', ei, 9.92);
      tl.from(lines[2], { opacity: 0, x: -10, duration: 0.35 }, ei - 0.2);
      sfx('type', ei - 0.2, 0.3);
      tl.to(lines[2], { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, at('two', ei, 8.64) - 0.1);
      ulOn(uls[2], st2, 1.1);
      sfx('tick', st2, 0.3);

      // "A length function needs both ideas": its type types in
      const c1 = cue.length;
      A.typeTerm(tl, $('#L'), c1, { per: 0.04 });
      sfx('type', c1, 0.35);
      // for every type alpha (Π binds α: the teal type wire), a list of alpha, gives a number
      const fe = at('for', c1, 15.04), lo = at('list', fe, 16.64), nu = at('number.', lo, 17.84);
      tl.to(G_(0, 6), { y: -7, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.04, ease: 'power1.out' }, fe);
      A.wires(tl, $('#L'), fe + 0.25, { only: 'type' });
      tl.to(G_(8, 13), { y: -7, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.04, ease: 'power1.out' }, lo);
      tl.to(G_(17, 19), { y: -7, duration: 0.2, yoyo: true, repeat: 1, stagger: 0.05, ease: 'power1.out' }, nu - 0.2);
      sfx('pop', nu - 0.1, 0.3);

      // the for-every comes from polymorphism; the list of alpha from type constructors
      const f2 = at('for', nu, 18.88), poly = at('polymorphism.', f2, 20.24);
      A.draw(tl, $('#pl line'), f2 - 0.1, { d: 0.5 });
      A.fadeUp(tl, $('#plt'), poly - 0.45, { y: 6 });
      sfx('tick', poly - 0.4, 0.3);
      const l2 = at('list', poly, 21.6), tc = at('type', l2, 23.04);
      A.draw(tl, $('#br path'), l2 - 0.1, { d: 0.6 });
      A.fadeUp(tl, $('#br text'), tc - 0.3, { y: 6 });
      sfx('tick', tc - 0.25, 0.3);

      // "some languages let you take List itself as a parameter"
      const c2 = cue.scala;
      A.fadeUp(tl, $('#sc'), c2, { y: 10 });
      sfx('chime', c2, 0.35);
      const lt = at('List', c2, 27.84);
      tl.to(G_(8, 11), { y: -7, duration: 0.22, yoyo: true, repeat: 1, stagger: 0.05, ease: 'power1.out' }, lt - 0.1);
      tl.to(lines[0], { attr: { fill: '#b39dff' }, duration: 0.3, yoyo: true, repeat: 1 }, lt - 0.1);
      tl.to($('#br path'), { attr: { 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 1 }, lt);

      // idle motion
      A.bob(tl, $('#code'), 1, 10.6, 2);
      A.pulse(tl, $$('#code .ul'), 11.6, 3.2, { to: 0.5 });
      A.bob(tl, $('#L'), at('once:', c1, 14.16) - 0.8, 0.0 + 2.8, 2);
      A.pulse(tl, $('#plt'), poly + 0.4, Math.max(1.6, c2 - poly - 0.6), { to: 0.6 });
      A.bob(tl, $('#sc'), c2 + 0.8, dur - c2 - 1, 2);
    },
  };
})(window);
