/* F14 · Same letter, different jobs */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, line, term } = D;
  const s = 'x(λx. xy)', S = 70, X = 500, ax = i => term.at(X, s, i, S, 'middle');
  const tag = (id, i, l, c, y2 = 340) => `<g id="${id}">${line(ax(i), 310, ax(i), y2, c)}${t(ax(i), y2 + 22, l, { a: 'middle', s: 16, c, w: 700 })}</g>`;
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F14 = {
    title: 'Same letter, different jobs',
    defaults: { duration: 25.2, cues: { tags: 5.12, wires: 17.12 } },
    svg: () =>
      `<g id="base">${term(X, 280, s, { s: S, a: 'middle', wires: false })}</g>` +
      tag('tg0', 0, 'free', 'd') + tag('tg3', 3, 'binding', '#5fd3e0') + tag('tg6', 6, 'bound', '#5fd3e0') + tag('tg7', 7, 'free', 'd', 380) +
      `<g id="wr">${term(X, 280, s, { s: S, a: 'middle', only: 'wires', ws: 3, lift: 14 })}</g>` +
      `<g id="hue">${term(X, 280, s, { s: S, a: 'middle', wires: false, hues: 1, mark: { 0: 'd', 7: 'd' } })}</g>` +
      `<g id="cap">${t(500, 460, 'same letter, different jobs', { a: 'middle', s: 18, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 25.2, gl = (r, i) => $(`${r} .gl[data-i="${i}"]`);
      const ty = A.typeTerm(tl, $('#base'), 0.2, { per: 0.06 });
      sfx('type', 0.2, 0.3);
      // "the same letter, x": all three x's lift together
      const xs = [0, 3, 6].map(i => gl('#base', i));
      tl.to(xs, { y: -12, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.12 }, Math.max(0.3 + ty, at('x,', 1, 2.56) - 0.1));

      // one tag per variable, as each is named
      const tagAt = (id, i, tt) => {
        tl.from($(`#${id} line`), { drawSVG: 0, duration: 0.3 }, tt);
        A.fadeUp(tl, $(`#${id} text`), tt + 0.15, { y: -8, d: 0.4 });
        tl.to(gl('#base', i), { scale: 1.18, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, tt);
        sfx('blip', tt, 0.3);
      };
      tagAt('tg0', 0, at('first', cue.tags, 5.28));
      tagAt('tg3', 3, at('x', 8, 8.56));
      tagAt('tg6', 6, at('x', 11, 11.6));
      tagAt('tg7', 7, at('y', 15, 15.52));

      // every binder gets a colour, then a wire; free variables dangle
      const w0 = cue.wires;
      tl.from($('#hue'), { opacity: 0, duration: 0.8 }, w0 + 0.1);
      tl.to($('#base'), { opacity: 0, duration: 0.8 }, w0 + 0.1);
      tl.to(gl('#hue', 3), { scale: 1.25, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('binder', w0, 18.4));
      tl.to([gl('#hue', 3), gl('#hue', 6)], { scale: 1.2, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('colour,', w0, 19.6));
      const tw = at('wire', w0, 20.48) - 0.1;
      tl.from($$('#wr .wire'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, tw);
      sfx('shimmer', tw, 0.35);
      A.fadeUp(tl, $('#cap'), tw + 1.2);
      const ts = at('free', 22.5, 23.04);
      tl.from($$('#wr .stub'), { opacity: 0, y: 10, duration: 0.4, stagger: 0.12 }, ts);
      sfx('pop', ts, 0.3);
      // the stubs swing loose
      $$('#wr .stub').forEach((st, k) => {
        const ln = st.querySelector('line'), x = ln.getAttribute('x1'), y = ln.getAttribute('y1');
        tl.to(st, { rotation: 10, svgOrigin: `${x} ${y}`, duration: 0.18, yoyo: true, repeat: 5, ease: 'sine.inOut' }, at('dangling.', ts, 24.4) + k * 0.1);
      });
      breathe(tl, $$('#tg0, #tg3, #tg6, #tg7'), tw + 0.4, dur + 1.1 - tw - 0.4, 0.6);
      breathe(tl, $('#wr .wire'), tw + 1.0, ts - tw - 0.8, 0.55, 0.6);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
