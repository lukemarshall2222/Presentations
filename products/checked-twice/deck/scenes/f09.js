/* F09 · Creusot: proofs about application code (S1.4)
   The contract card types in and a highlight steps through it; Creusot → Why3 splits the code into goals;
   each goal is passed twice, by the two disjoint solver pairs; the padlock drops on the rsk API calls
   and the orchid bracket lands on Source. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, N = G.CT;
  const { P, t, box, pill, arr, check, rs, trust, ladder5, bracket, g } = D;
  const LH = 11.5 * 1.5;
  G.SCENES.F09 = {
    title: 'Creusot: proofs about application code',
    defaults: { duration: 37.36, cues: { why: 11.36, twice: 17.52, api: 30.24 } },
    svg: () =>
      g(rs(30, 70, [
        'cr|#[cfg_attr(creusot, creusot_std::macros::ensures((match c {',
        'cr|    Chamber::A => (*st).chamber@[0].unconfirmed || (*st).chamber@[1].unconfirmed,',
        'cr|    Chamber::V => (*st).chamber@[1].unconfirmed }) ==> ^st == *st))]',
        'fn account(p: &Params, st: &mut State, c: Chamber, instant: Micros)'], { s: 11.5 }), { id: 'card' }) +
      g(rs(30, 70, ['x', 'x', 'x', 'x'], { s: 11.5, w: 591, only: 'hl', hl: [0], hc: 'cr' }), { id: 'hl' }) +
      g(t(30, 190, 'if the Chamber\'s report is still unconfirmed, the state is unchanged', { s: 14, c: 'p', it: 1 }), { id: 'gloss' }) +
      g(box(30, 226, 120, 44, 'cr', { l: 'Creusot', ls: 15 }), { id: 'creu' }) +
      D.arrG('a1', 152, 248, 182, 248, 'd') +
      g(box(184, 226, 100, 44, 'cr', { l: 'Why3', ls: 15 }), { id: 'why3' }) +
      D.arrG('a2', 286, 248, 316, 248, 'd') +
      g([2, 1].map(k => `<circle class="gback" cx="340" cy="${248 - k * 5}" r="20" fill="#16181d" stroke="${P.cr}" stroke-opacity="${0.7 - k * 0.2}" stroke-width="1.5"/>`).join(''), { id: 'gstack' }) +
      g(`<circle cx="340" cy="248" r="20" fill="#16181d"/><circle cx="340" cy="248" r="20" fill="${P.cr}" fill-opacity=".25" stroke="${P.cr}" stroke-width="2"/>` + t(340, 253, 'goal', { a: 'middle', s: 12, c: 'cr', w: 700 }), { id: 'goal' }) +
      D.arrG('l1', 362, 240, 420, 214, 'cr') + D.arrG('l2', 362, 256, 420, 284, 'cr') +
      g(pill(424, 198, 'Alt-Ergo or Z3', 'cr', { s: 13 }), { id: 'p1' }) + g(pill(424, 270, 'CVC5 or CVC4', 'cr', { s: 13 }), { id: 'p2' }) +
      g(check(580, 220, 'g', 22), { id: 'c1' }) + g(check(580, 292, 'g', 22), { id: 'c2' }) +
      D.arrG('a3', 600, 250, 640, 250, 'g') + g(t(650, 256, 'proved only when both pass', { s: 14, c: 'g', w: 700 }), { id: 'both' }) +
      g(trust(48, 352, { s: 1.3 }), { id: 'lock' }) +
      g(t(48 + 12 * 1.3, 352 + 6 * 1.3, 'rsk API calls: trusted contracts here; the Kernel side is proved with Verus', { s: 14, c: 'tr', w: 600 }), { id: 'locklab' }) +
      g(ladder5(60, 400, { w: 160, h: 26, ls: 11 }), { id: 'mini' }) +
      g(bracket(230, 400, 1, 1, 'cr', 'Creusot · apps', { h: 26, ls: 11, bw: 9 }), { id: 'brk' }) +
      g(N.path('Creusot 0.15.0-dev · Why3 1.8.2 · Alt-Ergo · Z3 · CVC4 · CVC5', 420, 470), { id: 'path' }),
    build(tl, ctx) {
      const { $, $$, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 37.36;

      // opening: the contract card types in, line by line
      A.fadeIn(tl, $('#card .rsbg'), 0.1, 0.4);
      $$('#card .rl text').forEach((el, k) => tl.from(el, { clipPath: 'inset(0 100% 0 0)', duration: 0.55, ease: 'steps(22)' }, 0.3 + k * 0.5));
      sfx('type', 0.3, 0.3);
      // the orchid highlight steps through the contract: the attribute, the A case, the conclusion
      const hl = $('#hl rect');
      tl.from(hl, { opacity: 0, duration: 0.3 }, at('contract', 2, 3.28));
      A.hlTo(tl, hl, at('unconfirmed', 6, 7.64) - 0.3, LH);
      A.hlTo(tl, hl, at('unchanged', 8, 10) - 0.3, 2 * LH);
      A.fadeUp(tl, $('#gloss'), at('if', 5.5, 6.08), { y: 8 });

      // why: Creusot → Why3 → goals
      A.pop(tl, $('#creu'), cue.why, { from: 0.6 });
      sfx('pop', cue.why, 0.3);
      tl.to(hl, { opacity: 0, duration: 0.4 }, cue.why + 0.2);
      A.arrow(tl, $('#a1'), at('translates', cue.why, 12));
      A.pop(tl, $('#why3'), at('Why3', cue.why, 13.12) - 0.2, { from: 0.6 });
      const tSplit = at('splits', cue.why, 14.4);
      A.arrow(tl, $('#a2'), tSplit - 0.15, 0.3);
      // the goal chips fan out of Why3 and stack up
      tl.from($$('#gstack circle'), { x: -40, y: 0, opacity: 0, duration: 0.4, ease: 'back.out(2)', stagger: 0.12 }, tSplit + 0.15);
      tl.from($('#goal'), { x: -50, opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, tSplit + 0.45);
      sfx('patter', tSplit + 0.15, 0.3);

      // twice: the left pair, then the right pair
      const tL = at('Alt-Ergo', cue.twice, 20.56), tR = at('C-V-C', 22.5, 23.84);
      A.flash(tl, $('#goal'), cue.twice, 1.15);
      A.arrow(tl, $('#l1'), tL - 0.6, 0.4);
      A.pop(tl, $('#p1'), tL - 0.2, { from: 0.6 });
      A.pass(tl, $('#c1'), at('Z3', tL, 21.52), sfx);
      A.arrow(tl, $('#l2'), tR - 0.6, 0.4);
      A.pop(tl, $('#p2'), tR - 0.2, { from: 0.6 });
      A.pass(tl, $('#c2'), at('four', tR, 25.84), sfx);
      const tBug = at('bug', 26, 26.92);
      A.arrow(tl, $('#a3'), tBug - 0.3, 0.35);
      A.fadeUp(tl, $('#both'), tBug, { y: 6 });
      // each goal in the stack gets its pair of ✓s: the stack cycles once
      [0, 1].forEach(k => {
        const t0 = tBug + 0.9 + k * 1.1;
        tl.to($('#goal'), { x: 30, opacity: 0, duration: 0.25, ease: 'power1.in' }, t0);
        tl.set($('#goal'), { x: 0, y: -10 }, t0 + 0.26);
        tl.to($('#goal'), { x: 0, y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }, t0 + 0.3);
        A.flash(tl, $('#c1'), t0 + 0.55, 1.25);
        A.flash(tl, $('#c2'), t0 + 0.75, 1.25);
      });

      // api: the padlock drops onto the rsk API calls; the orchid bracket lands on Source
      tl.from($('#lock'), { y: -60, opacity: 0, duration: 0.5, ease: 'bounce.out' }, cue.api);
      sfx('door', cue.api + 0.3, 0.3);
      A.fadeIn(tl, $('#locklab'), cue.api + 0.4, 0.6);
      A.fadeUp(tl, $$('#mini .shelf'), at('trusted', cue.api, 32.64), { y: 8, d: 0.4, stagger: 0.08 });
      const tBr = at('side', 34.5, 35.32);
      tl.from($('#brk'), { x: 90, opacity: 0, duration: 0.6, ease: 'power3.out' }, tBr - 0.3);
      sfx('whoosh', tBr - 0.3, 0.3);
      A.flash(tl, $('#mini .shelf[data-i="1"]'), tBr + 0.3, 1.06);
      A.fadeIn(tl, $('#path'), tBr + 0.2, 0.5);

      // idle: the stack of goals breathes while the contract is read; the padlock glints at the end
      A.pulse(tl, $$('#gstack circle'), tSplit + 0.8, cue.twice - tSplit - 0.9, { to: 0.4 });
      A.bob(tl, $('#lock'), cue.api + 1, dur - cue.api - 1.2, 2);
      A.glow(tl, $('#brk rect'), tBr + 0.8, { from: 0.5, d: 0.35, repeat: 2 });
    },
  };
})(window);
