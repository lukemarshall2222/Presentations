/* F14 · W: B composes; both sides meet at K (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F14 = {
    title: "W: B composes; both sides meet at K",
    defaults: { duration: 27.28, cues: { c1: 1.84, c2: 4.08, dl: 10.96, dr: 16.4, meet: 19.28, t: 22.24 } },
    svg: () => (() => {
      const cl = [['B U V W  ≡  S(KS)K U V W', ''], ['↠  KS U (KU) V W', 'S: P=KS, Q=K, R=U'], ['↠  S(KU) V W', 'K S U ↠ S'], ['↠  KU W (VW)', 'S: P=KU, Q=V, R=W']];
      return P.tag(5) + P.strip('shortcuts:  K P Q ↠ P    S P Q R ↠ P R (Q R)    B := S(KS)K') + P.kit(3) +
        t(40, 150, '(c)', { s: 16, c: 'd' }) + line(495, 130, 495, 480, 'k') +
        cl.map(([src, why], i) => { const y = 160 + i * 50, el = P.L(70, y, src, 20) + (why ? P.jt(310, y, why) : ''); return i === 0 ? el : frag(i < 3 ? 1 : 2, el); }).join('') +
        frag(2, P.ans(70, 360, '↠  U(VW)', 20) + P.jt(310, 360, 'K U W ↠ U') + t(70, 405, 'B is composition: apply V, then U', { s: 14, c: 'g' })) +
        t(520, 150, '(d)', { s: 16, c: 'd' }) +
        frag(3, t(560, 172, 'left side', { s: 12, c: 'd' }) + P.L(560, 200, 'S S S K K', 20) + P.L(560, 250, '↠ S K (SK) K', 20) + P.L(560, 300, '↠ K K (SKK)', 20)) +
        frag(4, t(800, 172, 'right side', { s: 12, c: 'd' }) + P.L(800, 200, 'S K K K', 20) + P.L(800, 250, '↠ K K (KK)', 20)) +
        frag(5, arr(640, 312, 720, 365, 'g') + arr(860, 262, 755, 365, 'g') + P.ans(737, 392, 'K', 22, 'middle') +
          t(737, 440, 'both reduce to K, so S S S K K =β S K K K', { a: 'middle', s: 14, c: 'g' })) +
        P.banner(6, 'Once you know what S and K do, everything else is bookkeeping.');
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
    },
  };
})(window);
