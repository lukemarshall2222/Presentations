/* F11 · W: three paths, one answer (template W) */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, P = G.PAT, { t, box, pill, arr, line, frag, term, snake, balloon } = D;
  G.SCENES.F11 = {
    title: "W: three paths, one answer",
    defaults: { duration: 32.96, cues: { glow: 1.36, first: 6.24, split: 16.88, meet: 22.64, t: 28.08 } },
    svg: () => (() => {
      const s = 16, nd = (x, y, src, c) => P.L(x, y, src, s, { a: 'middle', ink: c });
      return P.tag(4) + P.strip('U := ' + P.U) + P.kit(3) +
        P.L(80, 158, P.U, 24) +
        frag(1, P.L(80, 158, P.U, 24, { hl: [[0, 20, 'a', 0.1], [10, 19, 'a', 0.28]] }) + t(80, 196, 'R1: the whole term', { s: 14, c: 'a', w: 700 }) +
          t(term.at(80, P.U, 14, 24), 196, 'R2', { a: 'middle', s: 14, c: 'a', w: 700 }) + P.jt(410, 158, 'zxz and xy apply variables, not λs: no redex there')) +
        frag(2, nd(500, 250, 'U') + arr(482, 258, 330, 300, 'd') + arr(518, 258, 720, 300, 'd') + t(392, 270, 'R1 first', { a: 'end', s: 13, c: 'd' }) + t(630, 270, 'R2 first', { s: 13, c: 'd' }) +
          nd(270, 322, '(λy. xy)xx((λy. xy)x)') + nd(760, 322, '(λz. zxz)(xx)')) +
        frag(3, arr(240, 332, 175, 372, 'd') + arr(300, 332, 365, 372, 'd') + nd(160, 395, 'xxx((λy. xy)x)') + nd(380, 395, '(λy. xy)xx(xx)')) +
        frag(4, arr(175, 405, 470, 448, 'g') + arr(385, 405, 485, 445, 'g') + arr(760, 332, 525, 445, 'g') +
          t(300, 445, '1', { s: 13, c: 'g', w: 700 }) + t(440, 428, '2', { s: 13, c: 'g', w: 700 }) + t(650, 400, '3', { s: 13, c: 'g', w: 700 }) +
          P.ans(500, 468, 'xxx(xx)', 20, 'middle') + t(560, 468, 'the β-normal form', { s: 14, c: 'g' })) +
        P.banner(5, 'The order changes the amount of work, not the answer.');
    })() + '<g id="fx"></g>',
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      A.work(tl, ctx, Object.values(cue));
      // the copied argument: two small amber copies fly from R2 down into the left node as R1 fires
      sfx('whoosh', cue.first, 0.3);
      A.fly(tl, $('#fx'), '(λy. xy)x', 290, 160, 210, 322, cue.first + 0.1, { s: 13, d: 0.7 });
      A.fly(tl, $('#fx'), '(λy. xy)x', 290, 160, 330, 322, cue.first + 0.25, { s: 13, d: 0.7 });
    },
  };
})(window);
