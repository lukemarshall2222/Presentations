/* F22 · (appl) and (abst), on two floors */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, { t, box, rule, dial, term } = D;
  const S = 18;
  const AP = [['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ MN : B'];
  const AB = [['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], 'Γ ⊢ λx : A. M : A → B'];
  const BW = rule.w(AB[0], AB[1], S);
  // where rule() would put the (abst) dial; drawn on its own so its needle can turn
  const DX = +(300 + BW / 2 + 12 + 6 * 16 * 0.62 + 40).toFixed(1), DY = 240 - S * 1.5;
  const HX = 300 - BW / 2 + 12 + term.w(AB[0][0], S) + 44 - 6;
  const DEG = { '∗': (-2.6 + Math.PI / 2) * 180 / Math.PI, '□': (-0.55 + Math.PI / 2) * 180 / Math.PI };
  const T1 = 'λf : α → β. … : (α → β) → γ', T2 = 'λα : ∗ → ∗. α γ : (∗ → ∗) → ∗';

  G.SCENES.F22 = {
    title: '(appl) and (abst), on two floors',
    defaults: { duration: 33.6, cues: { abst: 2.4, floors: 10.4, missing: 24.32 } },
    svg: () =>
      `<g id="appl">${rule(300, 110, '(appl)', AP[0], AP[1], 'a', { s: S })}</g>` +
      `<g id="abst">${rule(300, 240, '(abst)', AB[0], AB[1], 'b', { s: S })}</g>` +
      `<g id="adial">${dial(DX, DY, 'both', { r: 13 })}</g>` +
      `<rect id="hl" x="${HX}" y="180" width="${term.w(AB[0][1], S) + 12}" height="30" rx="6" fill="${D.col('t')}" fill-opacity="0" stroke="${D.col('t')}" stroke-width="1.6"/>` +
      `<g id="cap">${t(300, 290, 'the type it hands out must be well formed', { a: 'middle', s: 14, c: 't' })}</g>` +
      `<g id="r1"><g class="dl">${dial(580, 362, '∗')}</g><g class="tm">${term(632, 368, T1, { s: 15, wires: false })}</g>${t(632, 394, 'a term', { s: 13, c: 'd' })}</g>` +
      `<g id="r2"><g class="dl">${dial(580, 432, '□')}</g><g class="tm">${term(632, 438, T2, { s: 14, wires: false })}</g>${t(632, 464, 'a constructor', { s: 13, c: 'd' })}</g>` +
      `<g id="miss">${box(60, 340, 440, 110, 'r', { fo: 0.05, dash: 1 })}${t(80, 372, 'not in λω:', { s: 15, c: 'r', w: 700 })}` +
      `${t(80, 402, 'no Π, and no term that takes a type', { s: 16 })}${t(80, 430, 'its functions on types live on floor 2', { s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 33.6;
      const parts = id => { const R = [...$(id).children]; return { p1: R.slice(0, 2), p2: R.slice(2, 4), bar: R[4], concl: R.slice(5, 7), name: R[7] }; };
      const P = parts('#appl'), Q = parts('#abst');
      const needle = $('#adial line');
      const swing = (deg, w, d = 0.45) => tl.to(needle, { rotation: deg, svgOrigin: `${DX} ${DY}`, duration: d, ease: 'back.out(2)' }, w);
      const gl = (els, a, b) => [...els[1].querySelectorAll('.gl')].filter(g => +g.dataset.i >= a && +g.dataset.i <= b);

      // (appl), as it was
      tl.from([...P.p1, ...P.p2], { y: -12, opacity: 0, duration: 0.45, ease: 'power2.out', stagger: 0.15 }, 0.15);
      A.draw(tl, P.bar, 0.4, { d: 0.5 });
      tl.from(P.concl, { y: 12, opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.7);
      A.pop(tl, P.name, 0.9, { from: 0.4 });
      sfx('pop', 0.9, 0.4);

      // (abst): its old shape first, then the new second premiss slides in, boxed in lilac
      const c1 = cue.abst;
      A.pop(tl, Q.name, c1, { from: 0.4 });
      tl.from(Q.p1, { y: -12, opacity: 0, duration: 0.45, ease: 'power2.out' }, c1 + 0.1);
      A.draw(tl, Q.bar, c1 + 0.2, { d: 0.5 });
      tl.from(Q.concl, { y: 12, opacity: 0, duration: 0.45, ease: 'power2.out' }, c1 + 0.35);
      sfx('pop', c1, 0.4);
      const sec = at('second', c1, 3.68);
      tl.from(Q.p2, { x: 60, opacity: 0, duration: 0.55, ease: 'back.out(1.4)' }, sec - 0.1);
      tl.from($('#hl'), { drawSVG: 0, duration: 0.6, ease: 'power1.inOut' }, sec + 0.3);
      tl.to($('#hl'), { attr: { 'fill-opacity': 0.14 }, duration: 0.4 }, sec + 0.8);
      sfx('whoosh', sec - 0.1, 0.35);
      // "the function type it hands out, A to B": A → B lights in the conclusion and in the new premiss
      const ab = at('A', sec, 6.96) - 0.25;
      tl.to(gl(Q.concl, 16, 20), { scale: 1.35, transformOrigin: '50% 70%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.05 }, ab);
      tl.to(gl(Q.p2, 4, 8), { scale: 1.35, transformOrigin: '50% 70%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.05 }, ab + 0.5);
      sfx('blip', ab, 0.3);
      const wf = at('well', sec, 9.12);
      A.fadeUp(tl, $('#cap'), at('must', sec, 8.08) - 0.1, { y: 8, d: 0.45 });
      tl.to($('#hl'), { attr: { 'stroke-width': 3.2 }, duration: 0.2, yoyo: true, repeat: 1 }, wf);

      // two floors: the (abst) dial appears; both rule names flash
      const c2 = cue.floors;
      A.pop(tl, $('#adial'), c2, { from: 0.4 });
      sfx('tick', c2, 0.4);
      const both = at('both', c2, 10.64);
      [P.name, Q.name].forEach((n, i) => tl.to(n, { scale: 1.25, transformOrigin: '0% 50%', duration: 0.22, yoyo: true, repeat: 1 }, both + i * 0.25));
      tl.to(needle, { rotation: 30, svgOrigin: `${DX} ${DY}`, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 1 }, at('two', c2, 11.84) - 0.2);

      // on ∗: an ordinary function on terms
      const st = at('star,', c2, 13.92);
      swing(DEG['∗'], st - 0.6);
      A.pop(tl, $('#r1 .dl'), st - 0.5, { from: 0.4 });
      sfx('tick', st - 0.5, 0.4);
      const fn = at('ordinary', st, 15.2) - 0.1;
      A.typeTerm(tl, $('#r1 .tm'), fn, { per: 0.035 });
      sfx('type', fn, 0.3);
      A.fadeIn(tl, $('#r1 > text'), at('terms.', st, 16.4) - 0.2, 0.4);

      // on □: a type constructor, one that takes a machine
      const bx = at('box,', st, 18.24);
      swing(DEG['□'], bx - 0.6);
      A.pop(tl, $('#r2 .dl'), bx - 0.5, { from: 0.4 });
      sfx('tick', bx - 0.5, 0.4);
      const tc = at('type', bx, 20.28) - 0.1;
      A.typeTerm(tl, $('#r2 .tm'), tc, { per: 0.035 });
      sfx('type', tc, 0.3);
      A.fadeIn(tl, $('#r2 > text'), at('constructors,', bx, 20.48) + 0.2, 0.4);
      const mm = at('machine', bx, 21.76) - 0.1;
      const lamA = [...$$('#r2 .tm .gl')].filter(g => +g.dataset.i <= 10);
      tl.to(lamA, { scale: 1.3, transformOrigin: '50% 70%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.03 }, mm);
      sfx('blip', mm, 0.3);

      // what is missing, on purpose
      const c3 = cue.missing, M = [...$('#miss').children];
      tl.from(M[0], { opacity: 0, scale: 0.92, transformOrigin: '50% 50%', duration: 0.45, ease: 'power2.out' }, c3);
      tl.from(M[1], { opacity: 0, x: -10, duration: 0.4 }, c3 + 0.25);
      sfx('door', c3, 0.35);
      const no = at('no', c3, 27.76) - 0.2;
      tl.from(M[2], { opacity: 0, x: -10, duration: 0.45, ease: 'power2.out' }, no);
      A.shake(tl, M[2], at('type', no, 28.96), 3);
      sfx('snip', at('type', no, 28.96), 0.3);
      tl.from(M[3], { opacity: 0, x: -10, duration: 0.45, ease: 'power2.out' }, at('Its', no, 30.32) - 0.1);
      tl.to($('#r2 .dl circle'), { attr: { 'stroke-width': 4 }, duration: 0.25, yoyo: true, repeat: 3 }, at('type', no + 2.5, 32.88) - 0.2);

      // idle: the highlight breathes, the dial needle drifts, the rows bob
      A.pulse(tl, $('#hl'), wf + 0.6, c2 - wf - 0.6 > 1.6 ? c2 - wf - 0.6 : 1.6, { to: 0.5 });
      A.bob(tl, [$('#r1'), $('#r2')], bx + 2.6, dur - bx - 2.7, 2);
      A.pulse(tl, $('#miss rect'), c3 + 1.2, dur - c3 - 1.3, { to: 0.6 });
    },
  };
})(window);
