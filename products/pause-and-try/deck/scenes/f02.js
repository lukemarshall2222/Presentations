/* F02 · The toolkit */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, frag } = D;
  G.SCENES.F02 = {
    title: 'The toolkit',
    defaults: { duration: 32.08, cues: { r1: 2, r2: 8.64, r3: 12.64, r4: 15.84, r5: 22 } },
    svg: () => (() => {
      const rows = [
        ['writing terms', 'i', 'application groups to the left; a λ reaches as far right as it can', 'xyz ≡ (xy)z     λx. xy ≡ λx. (xy)     λxy. M ≡ λx. λy. M'],
        ['renaming (α)', 'v', 'the new name must not be free in the body, nor a binder inside it', 'λx. xy =α λu. uy'],
        ['substitution', 'o', 'M[x := N] replaces only free x; rename any λ that would capture', '(λy. yx)[x := y] ≡ λz. zy'],
        ['β-steps', 'a', 'a redex (λx. M)N steps to M[x := N] · ↠β many steps · =β either way', '(λx. xx)y →β yy'],
        ['answers', 'g', 'β-normal form: no redex left · Church–Rosser: β-equal terms meet', 'M =β N  ⇒  M ↠β L  and  N ↠β L,  for some L'],
      ];
      return t(500, 48, 'The toolkit', { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 400, 'k', { fo: 0.04 }) +
        rows.map(([lab, c, rule, ex], i) => { const y = 112 + i * 74; return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + t(270, y, rule, { s: 15 }) + P.L(270, y + 30, ex, 17)); }).join('');
    })(),
    build(tl, ctx) {
      const { $, $$, cue, sfx, n } = ctx;
      A.fadeUp(tl, $('.world > text'), 0.1, { y: -10 });
      A.fadeIn(tl, $('.world > rect'), 0.3, 0.6);
      sfx('whoosh', 0.2, 0.3);
      const T = Object.values(cue);
      T.forEach((at, i) => {
        const g = $('.sf[data-f="' + (i + 1) + '"]');
        tl.from(g, { opacity: 0, x: -16, duration: 0.45, ease: 'power2.out' }, at);
        A.reveal(tl, ctx, g, at + 0.3);
        sfx('flip', at, 0.25);
      });
      // idle: the newest row's label breathes until the next one arrives
      const labs = $$('.sf > text:first-child'), ends = T.concat([n ? n.duration : 32]);
      labs.forEach((l, i) => A.pulse(tl, l, ends[i] + 0.8, Math.max(1.7, ends[i + 1] - ends[i] - 1.0), { to: 0.6 }));
    },
  };
})(window);
