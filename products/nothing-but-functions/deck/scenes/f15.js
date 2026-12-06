/* F15 · The root-path test */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, term, tree } = D;
  const H = G.NBF.HERO, TO = { a: 'middle', dx: 80, dy: 76 };
  // root paths: y (pink) and x (cyan) are bound; z and v (grey, dashed) reach the root
  const PATHS = [[0, '#ee8fd8'], [1, '#5fd3e0'], [2, 'd', 1], [3, 'd', 1]];
  // each path is revealed bottom-up by a clip rectangle whose top edge climbs the tree
  const CLIP = [505, 505, 352, 200];
  const breathe = (tl, el, at, len, to = 0.5, d = 0.9) => {
    let n = Math.floor(len / d) - 1; if (n % 2 === 0) n--; if (n < 1) return;
    tl.to(el, { opacity: to, duration: d, ease: 'sine.inOut', yoyo: true, repeat: n }, at);
  };

  G.SCENES.F15 = {
    title: 'The root-path test',
    defaults: { duration: 18.32, cues: { walk: 2.72, free: 10 } },
    svg: () =>
      `<defs>${CLIP.map((y, i) => `<clipPath id="f15c${i}"><rect x="150" y="${y}" width="400" height="500"/></clipPath>`).join('')}</defs>` +
      `<g id="ht">${term(330, 60, H, { s: 26, a: 'middle' })}</g>` +
      `<g id="tr">${tree(330, 110, H, { ...TO, paths: PATHS, ring: { 1: '#5fd3e0', 3: '#ee8fd8' } })}</g>` +
      `<g id="bnd">${t(700, 200, 'x and y: bound', { s: 20, c: 'i', w: 700 })}</g>` +
      `<g id="fre">${t(700, 260, 'z and v: free', { s: 20, c: 'd', w: 700 })}</g>` +
      `<g id="fv">${box(690, 320, 260, 70, 'k', { fo: 0.06 })}${t(820, 365, 'FV = {z, v}', { a: 'middle', s: 26, w: 700, m: 1 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 18.32, nd = id => $(`#tr .nd[data-id="${id}"]`), clip = i => $(`#f15c${i} rect`);
      const paths = $$('#tr .rpath');
      paths.forEach((p, i) => p.setAttribute('clip-path', `url(#f15c${i})`));
      // the hero tree comes back
      A.fadeIn(tl, $('#ht'), 0.1, 0.5);
      A.growTree(tl, $('#tr'), 0.2, { per: 0.08 });
      sfx('pop', 0.2, 0.3);
      const rings = $$('#tr .ring');
      tl.set(rings, { opacity: 0 }, 0);

      // climb: the clip's top edge rises; ring the binder when the path reaches it
      const climb = (i, y0, y1, tt, d, ease = 'none') => tl.fromTo(clip(i), { attr: { y: y0 } }, { attr: { y: y1 }, duration: d, ease, immediateRender: false }, tt);
      const ring = (id, tt) => {
        const r = $(`#tr .nd[data-id="${id}"] .ring`);
        tl.fromTo(r, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(3)', immediateRender: false }, tt);
        tl.to(nd(id), { scale: 1.15, transformOrigin: '50% 50%', duration: 0.18, yoyo: true, repeat: 1 }, tt);
        sfx('ding', tt, 0.35);
      };
      // x walks up: passes λy (wrong name: a grey flicker), stops under λx, then rings it
      const w0 = at('walk', cue.walk, 3.92);
      // (a bound path stops at its binder; only free paths reach the root)
      climb(1, 505, 215, w0, 2.4, 'power1.inOut');
      tl.to(nd(3), { opacity: 0.35, duration: 0.15, yoyo: true, repeat: 1 }, w0 + 1.3);
      const tSame = at('same', w0, 7.32);
      climb(1, 215, 186, tSame - 0.4, 0.3, 'power1.in');
      ring(1, tSame - 0.1);
      // y walks up and meets its λy straight away
      const tY = tSame + 0.5;
      climb(0, 505, 338, tY, 0.6, 'power1.in');
      ring(3, tY + 0.55);
      const tB = at('bound.', tY, 9.04);
      A.fadeUp(tl, $('#bnd'), tB);

      // z and v climb all the way to the root without meeting λz or λv
      const f0 = cue.free;
      climb(2, 352, 98, f0 + 0.2, 1.3);
      climb(3, 200, 98, at('root', f0, 10.64) - 0.1, 0.6);
      tl.to(nd(0), { scale: 1.22, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 1 }, f0 + 1.45);
      sfx('blip', f0 + 1.45, 0.3);
      A.fadeUp(tl, $('#fre'), at('free.', f0, 12.08) - 0.1);
      const tH = at('hero', f0, 13.52);
      A.pop(tl, $('#fv'), tH - 0.2, { from: 0.7 });
      sfx('pop', tH - 0.2, 0.35);
      // the verdict again, as it is spoken
      const tXb = at('x', tH, 14.56);
      tl.to($('#bnd text'), { scale: 1.08, transformOrigin: '0% 50%', duration: 0.3, yoyo: true, repeat: 1 }, tXb);
      tl.to(rings, { attr: { 'stroke-width': 5 }, duration: 0.3, yoyo: true, repeat: 1 }, tXb);
      const tZv = at('z', tXb, 16.4);
      tl.to($('#fv rect'), { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 1 }, tZv);
      tl.to([paths[2], paths[3]], { opacity: 0.85, duration: 0.3, yoyo: true, repeat: 1 }, tZv);
      breathe(tl, rings, tB + 0.6, tXb - tB - 0.7, 0.45);
      breathe(tl, [paths[0], paths[1]], tZv + 0.8, dur + 1.1 - tZv - 0.8, 0.2, 0.7);
      tl.to({}, { duration: 0.01 }, dur + 1.2);
    },
  };
})(window);
