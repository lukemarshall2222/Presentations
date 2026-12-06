/* F28 · Why check B′? */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFT, { t, term, shelf, machine, badge, arr } = D;
  const EQ = 'β → γ  =β  (λα : ∗. β → γ) y';
  const M = { src: 'λα : ∗. β → γ', ins: ['∗'], out: '∗', feed: ['y'], jam: 0 };
  const MW = machine.w(M), CY = 260 + 33, CX = 560 + MW / 2;   // chute: right edge of the body, centre height
  const gl = (root, a, b) => [...root.querySelectorAll('.gl')].filter(e => +e.dataset.i >= a && +e.dataset.i < b);

  G.SCENES.F28 = {
    title: 'Why check B′?',
    defaults: { duration: 33.28, cues: { junk: 6.08, check: 25.36 } },
    svg: () =>
      `<g id="qq">${t(500, 55, 'B is well formed. Isn\'t B′ too, if B =β B′?', { a: 'middle', s: 20, w: 600 })}</g>` +
      `<g id="eq">${O.ty(500, 120, EQ, { s: 26, a: 'middle', plain: [[O.len(EQ) - 1, O.len(EQ)]] })}</g>` +
      `<g id="shelf">${shelf(60, 180, 180, ['β : ∗', 'γ : ∗', ['y : β', { c: 'r' }]])}</g>` +
      `<g id="yt">${t(150, 330, 'y is a term', { a: 'middle', s: 14, c: 'r' })}</g>` +
      `<g id="mach">${machine(560, 260, { ...M, jam: null, only: 'base' })}</g>` +
      `<g id="feed">${machine(560, 260, { ...M, only: 'feed' })}</g>` +
      // it still computes to a perfectly good type
      D.arrG('oarr', CX + 34, CY, CX + 64, CY, 'f') +
      `<g id="out">${badge(CX + 72, CY, 'β → γ', { s: 16, a: 'start', fo: 0.2 })}</g>` +
      `<g id="fine">${t(560, 365, 'computes to a fine type, but is junk itself', { a: 'middle', s: 15, c: 'r' })}</g>` +
      `<g id="chk">${t(470, 430, 'so (conv) checks:', { a: 'end', s: 20, w: 700 })}${term(490, 430, 'Γ ⊢ B′ : s', { s: 22, wires: false })}</g>` +
      `<g id="skip">${t(500, 470, 'shortened derivations skip it when B′ is obviously fine', { a: 'middle', s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 33.28, R = D.col('r');

      // the question
      A.fadeUp(tl, $('#qq'), 0.1, { y: 10, d: 0.5 });
      sfx('whoosh', 0.1, 0.3);
      const eqd = at('equal', 3, 5.4);
      tl.to($('#qq'), { scale: 1.05, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, eqd - 0.1);

      // equal up to computing isn't enough: the context, then the equation piece by piece
      const j = cue.junk, sh = [...$('#shelf').children];   // rect, title, [tag, term] × 3
      tl.to($('#qq'), { opacity: 0.55, duration: 0.5 }, j);
      tl.from(sh.slice(0, 2), { opacity: 0, x: -16, duration: 0.45 }, j);
      tl.from(sh.slice(2, 6), { opacity: 0, x: -16, duration: 0.4, stagger: 0.12 }, j + 0.2);
      sfx('pop', j + 0.2, 0.3);
      const eq = $('#eq'), b1 = at('beta', j, 8.96), eqs = at('equals', b1, 10), lam = at('lambda', eqs, 10.48), ap = at('applied', lam, 12.8);
      tl.from(gl(eq, 0, 5), { opacity: 0, y: -10, duration: 0.3, stagger: 0.06 }, b1 - 0.1);
      tl.from(gl(eq, 7, 9), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.3 }, eqs - 0.05);
      tl.from(gl(eq, 11, 26), { opacity: 0, duration: 0.01, stagger: (ap - lam - 0.4) / 15 }, lam - 0.1);
      A.pop(tl, gl(eq, 27, 28), ap);
      sfx('type', lam - 0.1, 0.3);
      // because α isn't used: the binder flashes and dims
      const un = at('alpha', ap, 14.72), al = gl(eq, 13, 14);
      tl.to(al, { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, un - 0.1);
      tl.to(al, { opacity: 0.45, duration: 0.4 }, un + 0.5);

      // apply it to y: the machine, the term y on the shelf
      const ay = at('apply', un, 16.56);
      tl.from($('#mach'), { scale: 0.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(1.6)' }, ay - 0.1);
      sfx('whoosh', ay - 0.1, 0.3);
      const yy = at('y', ay, 17.12);
      tl.from(sh.slice(6, 8), { opacity: 0, x: -16, duration: 0.4 }, yy - 0.1);
      tl.to(gl(eq, 27, 28), { scale: 1.5, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 1 }, yy - 0.1);
      const tm = at('term', yy, 18.04);
      A.fadeUp(tl, $('#yt'), tm - 0.1, { y: 6, d: 0.4 });
      // it wants a type: the hopper star glows
      const star = $('#mach polygon'), wants = at('type', tm, 19.76);
      tl.to(star, { scale: 1.6, svgOrigin: '560 244', duration: 0.3, yoyo: true, repeat: 1 }, wants - 0.2);
      // gets a term: the y card drops in from the shelf, the hopper jams red, shakes and sparks
      const F = [...$('#feed').children], card = F.slice(0, 3), spark = F[3], jam = F[4];   // rect, wires, glyphs, spark, label
      const gets = at('gets', wants, 20.56), hop = $('#mach > path');
      tl.from(card, { x: -455, duration: 0.6, ease: 'power2.inOut' }, gets - 0.4);
      tl.from(card, { y: 98, opacity: 0, duration: 0.6, ease: 'power3.out' }, gets - 0.4);
      const jt = gets + 0.3;
      tl.to(hop, { stroke: R, duration: 0.15 }, jt);
      A.shake(tl, $('#mach'), jt, 5);
      tl.from(spark, { scale: 0, opacity: 0, svgOrigin: '596 216', duration: 0.35, ease: 'back.out(3)' }, jt);
      sfx('zap', jt, 0.45);
      const junk = at('junk', gets, 21.76);
      A.pop(tl, jam, junk - 0.1);
      sfx('snip', junk - 0.1, 0.3);

      // yet it computes to a perfectly good type
      const yet = at('computes', junk, 23.08);
      A.arrow(tl, $('#oarr'), yet - 0.3, 0.35);
      tl.from($('#out'), { x: -24, opacity: 0, duration: 0.45, ease: 'power2.out' }, yet);
      sfx('pop', yet + 0.1, 0.35);
      A.fadeIn(tl, $('#fine'), at('good', yet, 24.24) - 0.2, 0.4);

      // so (conv) checks its second premiss
      const c = cue.check, ck = [...$('#chk').children];
      A.fadeUp(tl, ck[0], c, { y: 8, d: 0.4 });
      tl.from(ck.slice(1), { opacity: 0, scale: 0.6, transformOrigin: '0% 50%', duration: 0.45, ease: 'back.out(2)' }, c + 0.2);
      sfx('stamp', c + 0.3, 0.4);
      const sec = at('second', c, 27.2), sg = gl($('#chk'), 9, 10);
      tl.to(sg, { scale: 1.6, transformOrigin: '50% 60%', duration: 0.3, yoyo: true, repeat: 1 }, sec);
      const sk = at('shortened', sec, 28.68);
      A.fadeUp(tl, $('#skip'), sk - 0.1, { y: 6, d: 0.45 });

      // idle: the jam spark throbs, the output glows, the check breathes
      tl.to(spark, { scale: 1.25, svgOrigin: '596 216', duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 3 }, junk + 0.5);
      A.pulse(tl, $('#out'), yet + 0.8, c - yet - 1, { to: 0.55 });
      A.pulse(tl, $('#mach > path'), c + 0.5, dur - c - 0.6, { to: 0.4 });
      A.bob(tl, $('#chk'), sk + 0.6, dur - sk - 0.7, 2);
      A.pulse(tl, $('#eq'), 18.5, 2.2, { to: 0.7 });
      tl.to({}, { duration: 0.01 }, dur);
    },
  };
})(window);
