/* F23 · W: carry the other part along (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F23 = {
    title: "W: carry the other part along",
    defaults: { duration: 25.28, cues: { mn: 4.24, n: 9.44, so: 11.12, conv: 15.6, t: 20.16 } },
    svg: () => (() => P.tag(9) + P.strip('if MN is strongly normalising, then M and N are too') + P.kit(4) +
      t(80, 152, 'Turn it around: suppose M has an infinite path.', { s: 16 }) + P.L(80, 200, 'M₀  →β  M₁  →β  M₂  →β  ⋯', 22) +
      frag(1, P.L(80, 260, 'M₀N  →β  M₁N  →β  M₂N  →β  ⋯', 22, { ink: 'r' }) + t(500, 260, 'carry N along: MN runs forever too', { s: 14, c: 'r' })) +
      frag(2, P.L(80, 320, 'MN₀  →β  MN₁  →β  MN₂  →β  ⋯', 22, { ink: 'r' }) + t(500, 320, 'the same if N runs forever', { s: 14, c: 'r' })) +
      frag(3, t(80, 390, "So if MN can't run forever, neither can M or N.", { s: 17, c: 'g', w: 700 })) +
      frag(4, box(590, 368, 380, 100, 'r', { fo: 0.06 }) + t(606, 392, 'the converse fails', { s: 13, c: 'r', w: 700 }) +
        t(606, 418, 'λx. xx is a normal form on its own, but', { s: 14 }) + P.L(606, 448, '(λx. xx)(λx. xx) ≡ Ω', 16)) +
      P.banner(5, "A term that can't run forever can't contain a part that can."))() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
