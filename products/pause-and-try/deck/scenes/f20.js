/* F20 · W: the bridge (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F20 = {
    title: "W: the bridge",
    defaults: { duration: 17.52, cues: { cr: 4.64, nf: 7.32, so: 13.12 } },
    svg: () => (() => {
      const xs = [170, 280, 390, 500, 610, 720, 830], ys = [205, 175, 235, 175, 235, 175, 205];
      let zz = '';
      for (let i = 0; i < 6; i++) zz += i % 2 ? arr(xs[i + 1], ys[i + 1], xs[i] + 6, ys[i] + (ys[i] < ys[i + 1] ? 4 : -4), 'd', { h: 9, sw: 2 }) : arr(xs[i], ys[i], xs[i + 1] - 6, ys[i + 1] + (ys[i + 1] > ys[i] ? -4 : 4), 'd', { h: 9, sw: 2 });
      return P.tag(8) + P.strip('prove: Ω and ΔΔ are not β-equal to any normal form') + P.kit(4) +
        t(500, 145, 'M =β N: a zig-zag of steps, forwards and backwards', { a: 'middle', s: 15, c: 'd' }) +
        P.L(130, 212, 'M', 26, { a: 'middle' }) + P.L(870, 212, 'N', 26, { a: 'middle' }) + zz +
        frag(1, arr(145, 228, 482, 342, 'g', { dash: 1 }) + arr(855, 228, 518, 342, 'g', { dash: 1 }) + P.L(500, 368, 'L', 26, { a: 'middle' }) +
          t(500, 300, 'Church–Rosser: a common reduct L', { a: 'middle', s: 14, c: 'g' })) +
        frag(2, box(848, 186, 44, 36, 'g', { fo: 0.1 }) + t(870, 172, 'a normal form', { a: 'middle', s: 13, c: 'g' }) +
          t(500, 405, 'a normal form only reduces to itself, so L ≡ N', { a: 'middle', s: 15 })) +
        frag(3, t(500, 458, 'so if M =β N and N is a normal form, then M ↠β N', { a: 'middle', s: 19, c: 'g', w: 700 }));
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
      // the zig-zag draws one leg at a time, alternating direction
      const legs = [...$('.base').querySelectorAll('line')];
      legs.forEach((l, i) => { tl.killTweensOf(l); tl.fromTo(l, { drawSVG: 0 }, { drawSVG: '100%', duration: 0.3, immediateRender: true }, 0.6 + i * 0.35); });
      sfx('patter', 0.6, 0.25);
    },
  };
})(window);
