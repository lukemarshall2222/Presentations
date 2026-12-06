/* F11 · Curry-style: solving for types */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, term, note, box, badge } = D;
  const NOTES = [
    ['λzu. z : A → B   (it\'s applied to yx)', -1], ['B is a function type: B ≡ C → D', 1], ['z : A  and  z : D,  so  A ≡ D', -1],
    ['y : E → F  and  x : E', 1], ['yx : A  and  yx : F,  so  A ≡ F', -1],
  ];
  const NY = i => 112 + i * 54;
  const FILLS = [['x : β, y : β → α, z : α, u : δ', 'δ → α'], ['x : α → α, y : (α → α) → β, z : β, u : γ', 'γ → β'],
    ['x : α, y : α → α → β, z : α → β, u : α → α', '(α → α) → α → β']];

  G.SCENES.F11 = {
    title: 'Curry-style: solving for types',
    defaults: { duration: 27.68, cues: { left: 4.2, right: 15.12, scheme: 20.4, fill: 22.64 } },
    svg: () =>
      `<g id="tm">${term(500, 58, '(λzu. z)(yx)', { s: 34, a: 'middle' })}</g>` +
      `<g id="tmc">${t(500, 88, 'no types anywhere', { a: 'middle', s: 14, c: 'd' })}</g>` +
      NOTES.map(([s, r], i) => `<g id="n${i}">${note(40, NY(i), 410, s, { c: 't', s: 14, r })}</g>`).join('') +
      `<g id="sc">${box(510, 112, 460, 110, 't', { fo: 0.08 })}${t(526, 136, 'the general scheme', { s: 14, c: 't', w: 700 })}</g>` +
      `<g id="scj">${term(526, 172, 'x : E, y : E → A, z : A, u : C', { s: 17, wires: false })}</g>` +
      `<g id="sct">${t(526, 206, 'so the term has type', { s: 14, c: 'd' })}</g><g id="scb">${badge(700, 200, 'C → A', { s: 16, a: 'start' })}</g>` +
      FILLS.map(([c, ty], i) => `<g id="f${i}">${term(526, 262 + i * 66, c, { s: 14.5, wires: false })}` +
        `${t(526, 288 + i * 66, '→ the term has type', { s: 13, c: 'd' })}</g><g id="fb${i}">${badge(660, 283 + i * 66, ty, { s: 14, a: 'start' })}</g>`).join('') +
      `<g id="many">${t(500, 525, 'many types fit the same term', { a: 'middle', s: 16, c: '#5fd3e0', w: 700 })}</g>` +
      `<g id="fx"></g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.68;
      // the bare term
      A.typeTerm(tl, $('#tm'), 0.3, { per: 0.06 });
      A.wires(tl, $('#tm'), 1.1, { d: 0.5 });
      sfx('type', 0.3, 0.3);
      A.fadeUp(tl, $('#tmc'), at('no', 2, 2.72) - 0.1, { y: 6 });
      A.bob(tl, $('#tm'), 3.2, 16.8, 2);

      // the constraints, one note at a time as each is spoken
      const noteIn = (i, tt) => {
        tl.from($('#n' + i), { x: -40, opacity: 0, duration: 0.45, ease: 'power3.out' }, tt);
        sfx('flip', tt, 0.3);
      };
      const flash = (i, tt) => {
        tl.to($$(`#n${i} rect`), { attr: { 'fill-opacity': 0.45 }, duration: 0.3, yoyo: true, repeat: 3 }, tt);
        tl.to($('#n' + i), { scale: 1.04, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, tt);
        sfx('blip', tt, 0.3);
      };
      const l = cue.left;
      // it's an application: the function part and the argument light up
      const gl = f => $$('#tm .gl').filter(g => f(+g.dataset.i));
      const app = at('application,', l, 4.76);
      tl.to(gl(i => i <= 7), { attr: { fill: '#6aa9ff' }, duration: 0.3, yoyo: true, repeat: 1 }, app - 0.3);
      tl.to(gl(i => i >= 8), { attr: { fill: '#ffbf5e' }, duration: 0.3, yoyo: true, repeat: 1 }, app + 0.2);
      noteIn(0, at('function,', app, 6.64));
      noteIn(1, at('b', 9, 9.84) - 0.1);
      noteIn(2, at("z's", 11, 12.32) - 0.1);
      flash(2, at('returns.', 12.5, 13.84));
      const r = cue.right;
      noteIn(3, at('y', r, 15.44) - 0.1);
      const two = at('two', r, 18);
      noteIn(4, two - 0.2);
      flash(4, at('equal.', two, 19.64) - 0.3);

      // the notes merge into the general scheme
      const sc = cue.scheme, fx = $('#fx');
      NOTES.forEach((n, i) => {
        const c = $('#n' + i).cloneNode(true);
        c.removeAttribute('id');
        c.setAttribute('opacity', '0');
        fx.appendChild(c);
        const T = sc + i * 0.12;
        tl.set(c, { opacity: 0.9 }, T);
        tl.to(c, { x: 740 - 245, y: 167 - (NY(i) + 21), scale: 0.25, transformOrigin: '50% 50%', opacity: 0, duration: 0.75, ease: 'power3.out' }, T + 0.01);
      });
      sfx('whoosh', sc, 0.4);
      tl.from($('#sc'), { scale: 0.85, opacity: 0, svgOrigin: '740 167', duration: 0.45, ease: 'back.out(2)' }, sc + 0.6);
      const gen = at('general', sc, 21.44);
      A.typeTerm(tl, $('#scj'), gen - 0.4, { per: 0.03 });
      A.fadeIn(tl, $('#sct'), gen + 0.3, 0.3);
      A.pop(tl, $('#scb'), at('scheme.', gen, 21.68) + 0.35);
      sfx('pop', 22.0, 0.4);
      A.pulse(tl, $$('#n0, #n1, #n2, #n3, #n4'), sc + 0.4, 1.6, { to: 0.6 });

      // three fillings, each typing the same term
      const fl = cue.fill;
      const rows = [fl + 0.05, at('like,', fl, 23.72) - 0.2, at('term', fl, 24.4)];
      rows.forEach((tt, i) => {
        tl.from($('#f' + i), { x: 30, opacity: 0, duration: 0.45, ease: 'power2.out' }, tt);
        A.pop(tl, $('#fb' + i), tt + 0.4, { from: 0.4 });
        sfx('pop', tt + 0.45, 0.35);
      });
      tl.to($$('#scb rect'), { attr: { 'fill-opacity': 0.35 }, duration: 0.25, yoyo: true, repeat: 5 }, fl);
      const many = at('many', fl, 26.48);
      A.fadeUp(tl, $('#many'), many - 0.2, { y: 8 });
      sfx('chime', many, 0.4);
      tl.to($$('#fb0 rect, #fb1 rect, #fb2 rect'), { attr: { 'fill-opacity': 0.4 }, duration: 0.3, stagger: 0.2, yoyo: true, repeat: 1 }, many + 0.3);
      A.bob(tl, $$('#fb0, #fb1, #fb2'), 24.8, 2.4, 2);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
