/* F21 · Working modulo α */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, line, term } = D;
  const CLOUD = [['λx. λy. x', 120, 80], ['λu. λv. u', 420, 60], ['λa. λb. a', 150, 200], ['λp. λq. p', 430, 190]];
  const BAD = '(λxy. xz)(λxz. z)', GOOD = '(λxy. xz)(λuv. v)';
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };
  const drift = (tl, el, at, len, amp = 3, d = 1.4) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { y: `-=${amp}`, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F21 = {
    title: 'Working modulo α',
    defaults: { duration: 22.24, cues: { one: 4.56, conv: 8.96 } },
    svg: () =>
      CLOUD.map(([s, x, y], i) => `<g id="k${i}">${term(x, y, s, { s: 24 })}</g>`).join('') +
      // ghost copies that fly into the box
      CLOUD.map(([s, x, y], i) => `<g id="gh${i}" opacity="0">${term(x, y, s, { s: 24 })}</g>`).join('') +
      `<g id="ar" class="arrow">${D.arr(560, 130, 640, 130, 'v')}</g>` +
      `<g id="bx">${box(660, 85, 300, 80, 'v', { fo: 0.1 })}</g>` +
      `<g id="one">${term(810, 138, 'λx. λy. x', { s: 28, a: 'middle' })}</g>` +
      `<g id="mod">${t(810, 195, 'one term, modulo α', { a: 'middle', s: 16, c: 'v', w: 700 })}</g>` +
      `<g id="div">${line(40, 250, 960, 250, 'k', { dash: 1 })}</g>` +
      `<g id="bc">${t(500, 300, 'Barendregt convention: every binder distinct, and distinct from the free variables', { a: 'middle', s: 17, c: 'i', w: 600 })}</g>` +
      `<g id="bad">${term(300, 400, BAD, { s: 30, a: 'middle' })}</g>` +
      `<g id="badl">${t(300, 460, '✗ z is free here and bound there', { a: 'middle', s: 15, c: 'r' })}</g>` +
      `<g id="good">${term(720, 400, GOOD, { s: 30, a: 'middle' })}</g>` +
      `<g id="goodl">${t(720, 460, '✓ no clashes', { a: 'middle', s: 15, c: 'g' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.24;
      // a cloud of renamed variants, each with the same wiring
      CLOUD.forEach((c, i) => {
        const tt = 0.2 + i * 0.45;
        A.fadeUp(tl, $(`#k${i}`), tt, { y: 10, d: 0.5 });
        A.wires(tl, $(`#k${i}`), tt + 0.35, { d: 0.45 });
      });
      sfx('pop', 0.2, 0.3);
      tl.to($$('#k0 .wire, #k1 .wire, #k2 .wire, #k3 .wire'), { attr: { 'stroke-width': 3.2 }, duration: 0.3, yoyo: true, repeat: 1 }, at('one', 3, 3.28));

      // they all converge into one box
      const o0 = cue.one;
      CLOUD.forEach(([s, x, y], i) => {
        const g = $(`#gh${i}`), cx = x + D.term.w(s, 24) / 2;
        const tt = o0 + 0.05 + i * 0.08;
        tl.to(g, { x: 810 - cx, y: 130 - y, scale: 0.7, transformOrigin: '50% 50%', duration: 0.85, ease: 'power1.inOut' }, tt);
        tl.to(g, { opacity: 0.6, duration: 0.35, ease: 'power1.in' }, tt + 0.1);
        tl.to(g, { opacity: 0, duration: 0.3 }, tt + 0.6);
      });
      sfx('whoosh', o0 + 0.05, 0.4);
      A.arrow(tl, $('#ar'), o0 + 0.1);
      A.pop(tl, $('#bx'), o0 + 0.7, { from: 0.6 });
      A.pop(tl, $('#one'), o0 + 0.9, { from: 0.4 });
      A.wires(tl, $('#one'), o0 + 1.2, { d: 0.4 });
      sfx('shimmer', o0 + 0.9, 0.4);
      A.fadeUp(tl, $('#mod'), at('modulo', o0, 7.36) - 0.2);

      // the Barendregt convention: no clashes
      const c0 = cue.conv;
      tl.from($('#div'), { scaleX: 0, svgOrigin: '500 250', duration: 0.6, ease: 'power2.out' }, c0);
      A.fadeUp(tl, $('#bc'), c0 + 0.4);
      const tE = at('every', c0, 11.68);
      A.typeTerm(tl, $('#bad'), tE - 0.6, { per: 0.03 });
      A.wires(tl, $('#bad'), tE - 0.05, { d: 0.5 });
      // the clash: the free z on the left, the bound z on the right
      const tF = at('free', tE, 14.72);
      const clash = $$('#bad .gl[data-i="7"], #bad .gl[data-i="12"], #bad .gl[data-i="15"]');
      tl.to(clash, { attr: { fill: '#ff6b6b' }, scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 3 }, tF - 0.2);
      A.fadeUp(tl, $('#badl'), tF + 0.2, { y: 8 });
      sfx('zap', tF - 0.2, 0.35);
      // rewritten with fresh names
      const tB = at('barendregt', tF, 16.96);
      tl.to($('#bc text'), { attr: { fill: '#b39dff' }, duration: 0.4, yoyo: true, repeat: 1 }, tB);
      A.typeTerm(tl, $('#good'), tB - 0.3, { per: 0.03 });
      A.wires(tl, $('#good'), tB + 0.3, { d: 0.5 });
      tl.to($$('#good .gl[data-i="11"], #good .gl[data-i="12"], #good .gl[data-i="15"]'), { scale: 1.3, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, tB + 0.9);
      sfx('flip', tB + 0.9, 0.35);
      const tH = at('from', tB, 18.8);
      A.fadeUp(tl, $('#goodl'), tH, { y: 8 });
      sfx('ding', tH, 0.4);
      tl.to($('#goodl text'), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, at('happen.', tH, 21.64) - 0.2);
      // the cloud keeps drifting; the box breathes
      CLOUD.forEach((c, i) => drift(tl, $(`#k${i}`), 2.2 + i * 0.3, dur + 1.0 - 2.2 - i * 0.3, 3));
      breathe(tl, $('#bx rect'), o0 + 1.5, dur + 1.1 - o0 - 1.5, 0.5, 1.0);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
