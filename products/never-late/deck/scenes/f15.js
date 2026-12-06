/* F15 · What the real Analyzer adds (S4.5)
   The same equation types in; four additions pop on their words (blocking, jitter, overheads, overrun);
   then the green card: proven to compute the least fixed point, its verdict an evidence item. */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM;
  const { t, g, pill, box } = D;
  const EQ = 'R  =  C  +  Σ ⌈ R / T ⌉ · C';

  // reveal a one-line <text> left to right in chunks: cuts = [[chars shown, time], …]
  function typer(tl, el, cuts, d = 0.3) {
    const L = el.textContent.length;
    let bx = null;
    try { bx = el.getBBox(); } catch (e) { /* no layout */ }
    const right = k => {
      if (k >= L) return 0;
      try {
        const x = el.getStartPositionOfChar(k).x;
        if (bx && bx.width > 0) return Math.max(0, Math.min(100, 100 - (x - bx.x) / bx.width * 100));
      } catch (e) { /* fall through */ }
      return 100 - k / L * 100;
    };
    tl.set(el, { clipPath: 'inset(0% 100% 0% 0%)' }, 0);
    cuts.forEach(([k, at]) => tl.to(el, { clipPath: `inset(0% ${right(k).toFixed(2)}% 0% 0%)`, duration: d, ease: 'power1.out' }, at));
  }

  G.SCENES.F15 = {
    title: 'What the real Analyzer adds',
    defaults: { duration: 25.44, cues: { b: 4.56, jo: 8.08, ov: 12.56, prov: 17.76 } },
    svg: () =>
      g(t(500, 150, EQ, { a: 'middle', s: 30, m: 1, w: 700 }), { id: 'eq' }) +
      g(pill(110, 210, '+ B  blocking from shared data', 'ru', { s: 15 }), { id: 'pB' }) +
      g(pill(400, 210, '+ J  release jitter (measured)', 'a', { s: 15 }), { id: 'pJ' }) +
      g(pill(110, 260, '+ O  Kernel overheads', 'ru', { s: 15 }), { id: 'pO' }) +
      g(pill(400, 260, '+ overrun before the Kernel stops it', 'r', { s: 15 }), { id: 'pV' }) +
      g(box(200, 340, 600, 80, 'g', { fo: 0.08 }), { id: 'card' }) +
      g(t(500, 372, 'proven to compute the least fixed point', { a: 'middle', s: 18, c: 'g', w: 700 }), { id: 'l1' }) +
      g(t(500, 400, 'its verdict is an evidence item of the verification job', { a: 'middle', s: 14, c: 'p' }), { id: 'l2' }),
    build(tl, ctx) {
      const { $, cue, at, sfx, n } = ctx;
      const dur = n ? n.duration : 25.44;

      // the same equation, typed in term by term; "four additions" makes it flash
      const eq = $('#eq text'), tSame = at('same', 1.5, 1.84);
      typer(tl, eq, [[6, 0.3], [9, 0.8], [12, 1.3], [27, tSame]], 0.35);
      sfx('type', 0.3, 0.25);
      A.flash(tl, $('#eq'), at('four', 3, 3.12), 1.05);

      // each addition pops on its words
      const popIn = (el, when, snd) => { A.pop(tl, el, when, { from: 0.5, d: 0.45 }); if (snd) sfx('pop', when, 0.3); };
      popIn($('#pB'), cue.b, true);
      A.flash(tl, $('#pB'), at('shared', 5.5, 5.84), 1.06);
      popIn($('#pJ'), cue.jo + 0.05, true);
      A.flash(tl, $('#pJ'), at('measured', 9, 9.16), 1.06);
      popIn($('#pO'), at('kernel\'s', 10.5, 10.72) - 0.1, true);
      popIn($('#pV'), cue.ov + 0.05, true);
      A.flash(tl, $('#pV'), at('overrun', 14.5, 14.8), 1.06);
      A.shake(tl, $('#pV'), at('stops', 16.5, 16.72), 4);
      sfx('blip', at('stops', 16.5, 16.72), 0.3);
      A.bob(tl, $('#pB'), cue.b + 0.6, cue.prov - cue.b - 0.8, 2);

      // the green card: proven to compute the least fixed point; its verdict is evidence
      A.fadeUp(tl, $('#card'), cue.prov, { y: 12 });
      sfx('shimmer', cue.prov, 0.3);
      A.fadeUp(tl, $('#l1'), at('proven', 19, 19.28) - 0.1, { y: 8 });
      A.flash(tl, $('#l1'), at('fixed', 20.5, 20.72), 1.05);
      A.fadeUp(tl, $('#l2'), at('verdict', 22.5, 22.88) - 0.1, { y: 8 });
      sfx('ding', at('evidence', 24, 24.64), 0.3);
      A.pulse(tl, $('#card'), at('proven', 19, 19.28) + 0.5, dur - 19.9, { to: 0.55 });
    },
  };
})(window);
