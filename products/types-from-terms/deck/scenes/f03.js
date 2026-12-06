/* F03 · Terms, types, judgements */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.TFM, { t, box, brace, badge, term } = D;
  const TYS = [['nat', 200], ['α → β', 500], ['(nat → nat) → nat', 800]];
  const CARDS = [['variable', 'x', 'd', 230], ['application', 'M N', 'a', 500], ['function', 'λx : A. M', 'b', 770]];
  const J = 'x : nat, f : nat → nat ⊢ f x : nat', S = 24, a = i => O.at(500, J, i, S);
  // the ": A" of λx : A. M on the third card (centred at 770, size 22)
  const ax = i => O.at(770, 'λx : A. M', i, 22);
  const NS = 'nat : ∗', SX = O.at(420, NS, 6, 30);

  G.SCENES.F03 = {
    title: 'Terms, types, judgements',
    defaults: { duration: 26.4, cues: { terms: 6.8, judge: 13.28, star: 18 } },
    svg: () =>
      TYS.map(([x, px], i) => `<g id="ty${i}">${badge(px, 60, x, { s: 20 })}</g>`).join('') +
      CARDS.map(([l, src, c, x], i) => `<g id="c${i}">` + box(x - 110, 110, 220, 74, c, { fo: 0.08 }) +
        t(x, 132, l, { a: 'middle', s: 13, c, w: 700 }) + term(x, 168, src, { s: 22, a: 'middle', wires: false }) + '</g>').join('') +
      `<rect id="ann" x="${ax(3) - 7}" y="149" width="${ax(5) - ax(3) + 14}" height="27" rx="6" fill="${D.col('t')}" fill-opacity=".16" stroke="${D.col('t')}" stroke-width="1.6"/>` +
      `<g id="J">${term(500, 270, J, { s: S, a: 'middle' })}</g>` +
      `<g id="br0">${brace(a(0) - 8, a(21) + 8, 286, 'context', 's')}</g>` +
      `<g id="br1">${brace(a(25) - 8, a(27) + 8, 286, 'term', 'i')}</g>` +
      `<g id="br2">${brace(a(31) - 8, a(33) + 8, 286, 'type', 't')}</g>` +
      `<g id="quote">${t(500, 350, '"in this context, f x has type nat"', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<circle id="glow" cx="${SX}" cy="429" r="26" fill="${D.col('q')}" opacity="0"/>` +
      `<g id="ns">${term(420, 440, NS, { s: 30, a: 'middle', wires: false })}</g>` +
      `<g id="read">${t(560, 440, '"nat is a type"', { s: 17, c: 'q' })}</g>` +
      `<g id="star">${term(392, 485, '∗', { s: 15, wires: false })}${t(410, 485, '("star"): the type of all types', { s: 14, c: 'd' })}</g>`,

    build(tl, { $, $$, cue, at, sfx, n }) {
      const dur = (n && n.duration) || 26.4;
      const gl = (sel, ...ix) => ix.map(i => $(`${sel} .gl[data-i="${i}"]`)).filter(Boolean);
      const jump = (els, tx, k = 1.45) => tl.to(els, { scale: k, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' }, tx);

      // the types: three badges arrive, then each ingredient lights as it is named
      [0, 1, 2].forEach(i => {
        tl.from($(`#ty${i}`), { y: -24, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, 0.15 + i * 0.3);
      });
      sfx('pop', 0.15, 0.3);
      const nm = at('names', 2, 4.0), vr = at('variables', nm, 4.56), ar = at('arrow.', vr, 5.84);
      jump([$('#ty0'), ...gl('#ty2', 1, 2, 3, 7, 8, 9, 14, 15, 16)], nm, 1.2);
      jump(gl('#ty1', 0, 4), vr, 1.6);
      jump([...gl('#ty1', 2), ...gl('#ty2', 5, 12)], ar, 1.7);
      sfx('tick', nm, 0.25); sfx('tick', vr, 0.25); sfx('tick', ar, 0.25);

      // terms: one card per word
      const Tm = cue.terms;
      const tC = [Tm, at('applications,', Tm, 8.64) - 0.1, at('functions,', Tm, 9.36) - 0.1];
      tC.forEach((tx, i) => {
        tl.from($(`#c${i}`), { y: 30, opacity: 0, scale: 0.85, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(1.8)' }, tx);
        sfx('pop', tx, 0.3);
      });
      // "every function says the type of its input": the binder's annotation lights
      const inp = at('type', tC[2], 11.68);
      tl.from($('#ann'), { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.35, ease: 'power2.out' }, inp - 0.25);
      jump(gl('#c2', 5), inp + 0.1, 1.5);
      sfx('blip', inp, 0.3);

      // the judgement types in; its braces draw on as context, term and type are named
      const Jt = cue.judge;
      A.typeTerm(tl, $('#J'), Jt, { per: 0.03 });
      A.wires(tl, $('#J'), Jt + 1.0);
      sfx('type', Jt, 0.3);
      const parts = [at('context,', Jt, 15.12), at('term', Jt, 16.16), at('type.', Jt, 17.12)];
      parts.forEach((p, i) => {
        tl.from($(`#br${i} path`), { drawSVG: '50% 50%', duration: 0.45, ease: 'power2.out' }, p - 0.2);
        tl.from($(`#br${i} text`), { y: -6, opacity: 0, duration: 0.35, ease: 'power2.out' }, p);
        sfx('tick', p - 0.15, 0.3);
      });
      A.fadeUp(tl, $('#quote'), parts[2] + 0.3, { y: 8, d: 0.45 });

      // one more symbol: nat : ∗ arrives; on "star" its ∗ pops rose
      const St = cue.star;
      tl.from($$('#ns .gl').filter(g => g.dataset.i !== '6'), { opacity: 0, y: 10, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, St);
      sfx('whoosh', St, 0.3);
      const star = at('star,', St, 19.6), sg = $('#ns .gl[data-i="6"]');
      tl.from(sg, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.55, ease: 'back.out(3)' }, star - 0.1);
      tl.fromTo($("#glow"), { opacity: 0.55, attr: { r: 8 } }, { opacity: 0, attr: { r: 42 }, duration: 0.7, ease: 'power2.out', immediateRender: false }, star);
      sfx('pop', star, 0.45);
      const all = at('type', star, 20.64);
      A.fadeUp(tl, $('#star'), all - 0.15, { y: 6, d: 0.45 });
      // "nat has type star means: nat is a type"
      const has = at('Nat', all, 22.64), mean = at('means:', has, 24.24);
      jump(gl('#ns', 0, 1, 2), has, 1.25);
      jump([sg], at('star', has, 23.68), 1.5);
      tl.from($('#read'), { x: -20, opacity: 0, duration: 0.45, ease: 'power2.out' }, mean);
      sfx('chime', mean + 0.1, 0.35);

      // idle: badges bob through the cards, the cards through the judgement, braces then ∗ breathe
      A.bob(tl, $$('#ty0, #ty1, #ty2'), 1.15, Math.min(2.8, nm - 1.15), 2);
      A.bob(tl, $$('#ty0, #ty1, #ty2'), ar + 0.6,Math.max(2.8, inp - ar - 0.6), 2);
      A.pulse(tl, $('#ann'), inp + 0.5, Jt - inp - 0.4, { to: 0.4 });
      A.bob(tl, $$('#c0, #c1, #c2'), Jt + 0.2, St - Jt - 0.3, 2);
      A.pulse(tl, $$('#br0 path, #br1 path, #br2 path'), parts[2] + 0.8, St - parts[2] - 0.6, { to: 0.5 });
      A.pulse(tl, $('#star'), all + 0.6, has - all - 0.5, { to: 0.55 });
      A.pulse(tl, $('#read'), mean + 0.5, Math.max(1.6, dur - mean - 0.6), { to: 0.6 });
    },
  };
})(window);
