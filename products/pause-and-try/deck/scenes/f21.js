/* F21 · W: what the loopers reduce to (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F21 = {
    title: "W: what the loopers reduce to",
    defaults: { duration: 22.4, cues: { om: 5.44, dd: 8.56, dd2: 13.12, t: 15.84 } },
    svg: () => (() => P.tag(8) + P.strip('prove: Ω and ΔΔ are not β-equal to any normal form') + P.kit(4) + line(400, 130, 400, 470, 'k') +
      snake(200, 205, { r: 40 }) + P.L(200, 320, 'Ω  →β  Ω', 24, { a: 'middle' }) +
      frag(1, t(200, 362, 'one redex, and it gives back Ω', { a: 'middle', s: 14, c: 'd' }) + t(200, 405, 'reducts: { Ω }  ·  not a normal form  ✗', { a: 'middle', s: 15, c: 'r' })) +
      frag(2, balloon(600, 232, 0.7) + balloon(690, 232, 0.95) + balloon(800, 232, 1.2) + P.L(700, 320, 'ΔΔ  →β  ΔΔΔ  →β  ΔΔΔΔ  →β  …', 20, { a: 'middle' })) +
      frag(3, t(700, 362, 'only the leftmost ΔΔ is a redex; each step adds a Δ', { a: 'middle', s: 14, c: 'd' }) + t(700, 405, 'reducts: ΔΔ, ΔΔΔ, …  ·  every one has a redex  ✗', { a: 'middle', s: 15, c: 'r' })) +
      P.banner(4, "If it's equal to an answer, it reduces to that answer, and these two never do."))() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
      // the snake keeps eating its tail; the balloons inflate one after another
      const parts = $('.base').querySelectorAll(':scope > path, :scope > ellipse, :scope > circle');
      tl.to(parts, { rotation: 360, svgOrigin: '200 205', duration: 4, ease: 'none', repeat: Math.max(0, Math.floor((n.duration - 1) / 4) - 1) }, 0.6);
      const bl = $$('.sf[data-f="2"] ellipse');
      bl.forEach((e, i) => { tl.from(e, { scale: 0.2, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)' }, cue.dd + i * 0.7); sfx('pop', cue.dd + i * 0.7, 0.3); });
    },
  };
})(window);
