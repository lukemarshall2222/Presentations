/* F10 · W: one letter makes the difference (template W) */
(function (G) {
  const A = G.ANIM;
  G.SCENES.F10 = {
    title: "W: one letter makes the difference",
    defaults: { duration: 32.4, cues: { x: 8.4, ans: 11.92, b: 15.28, snap: 20.56, t: 26.88 } },
    svg: () => G.SB.FRAMES[9].svg() + '<g id="fx"></g>',
    build(tl, ctx) {
      A.work(tl, ctx, Object.values(ctx.cue));
      ctx.$$('.sf[data-f="4"] rect').forEach((r, i) => tl.fromTo(r, { scale: 1.08 }, { scale: 1, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out', immediateRender: false }, ctx.cue.snap + 0.5 + i * 0.12));
    },
  };
})(window);
