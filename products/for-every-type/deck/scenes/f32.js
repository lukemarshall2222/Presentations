/* F32 · A circle that holds */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term, box, stamp } = D;
  const S = O.ID_T + ' : ∗', SZ = 34, a = i => O.at(500, S, i, SZ);
  const X1 = a(O.len(S) - 1), X2 = a(5);   // the final ∗, and the ∗ inside the quantifier

  G.SCENES.F32 = {
    title: 'A circle that holds',
    defaults: { duration: 22.96, cues: { imp: 9.84, russell: 13.04, girard: 17.6 } },
    svg: () =>
      `<g id="ty">${term(500, 110, S, { s: SZ, a: 'middle', twires: false, mark: { 0: 'f' } })}</g>` +
      `<g id="loop"><path d="M${X1} 70 C${X1} 20 ${X2} 20 ${X2} 64" fill="none" stroke="#3fd1c0" stroke-width="2.2"/>` +
        `<polygon points="${X2 - 6},63 ${X2 + 6},63 ${X2},75" fill="#3fd1c0"/></g>` +
      `<g id="cap">${t(500, 160, 'a type that talks about every type, itself included', { a: 'middle', s: 15, c: 'd' })}</g>` +
      `<g id="imp">${t(500, 220, 'impredicative', { a: 'middle', s: 26, c: 'f', w: 800 })}</g>` +
      `<g id="rus">${box(150, 280, 330, 110, 'p', { fo: 0.06 })}${t(315, 315, 'Russell: banned', { a: 'middle', s: 18, w: 700 })}` +
        `<g id="rus2">${t(315, 345, 'feared contradictions', { a: 'middle', s: 14, c: 'd' })}${t(315, 372, '(Whitehead & Russell, 1910)', { a: 'middle', s: 13, c: 'd' })}</g></g>` +
      `<g id="st">${stamp(700, 335, 'CONSISTENT', 'g', { s: 24 })}</g>` +
      `<g id="gc">${t(700, 410, 'Girard: the circle is harmless', { a: 'middle', s: 15, c: 'g' })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 22.96;
      const gl = i => $(`#ty .gl[data-i="${i}"]`);
      const tail = [13, 14, 15, 16].map(gl).filter(Boolean);
      // the type types in, its tail ': ∗' held back
      tl.from($$('#ty .gl').filter(g => +g.dataset.i < 13), { opacity: 0, duration: 0.01, stagger: 0.05 }, 0.3);
      sfx('type', 0.3, 0.3);
      // "for every alpha": the Π α lifts
      const fe = at('For', 0, 2.16);
      tl.to([gl(0), gl(1)], { scale: 1.3, transformOrigin: '50% 70%', duration: 0.25, yoyo: true, repeat: 1 }, fe);
      tl.to([gl(8), gl(10), gl(12)], { scale: 1.25, transformOrigin: '50% 70%', duration: 0.22, yoyo: true, repeat: 1, stagger: 0.12 }, at('alpha', fe + 0.6, 3.52));
      // "is itself a type": ': ∗' drops in
      const ty = at('type,', fe, 5.36);
      tl.from(tail, { y: -18, opacity: 0, duration: 0.4, ease: 'back.out(2)', stagger: 0.08 }, ty - 0.4);
      sfx('pop', ty - 0.2, 0.4);
      // "talks about every type, itself included": the loop draws back from the final ∗ to the bound one
      A.fadeUp(tl, $('#cap'), at('talks', ty, 6.68) - 0.2);
      const it = at('itself', ty + 1, 8.24);
      tl.from($('#loop path'), { drawSVG: 0, duration: 0.8, ease: 'power1.inOut' }, it - 0.5);
      tl.from($('#loop polygon'), { opacity: 0, scale: 0, transformOrigin: '50% 0%', duration: 0.25, ease: 'back.out(3)' }, it + 0.25);
      tl.to([gl(16), gl(5)], { scale: 1.4, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, stagger: 0.25 }, it + 0.2);
      sfx('whoosh', it - 0.5, 0.3);

      // impredicative
      const c1 = cue.imp;
      A.fadeUp(tl, $('#imp'), c1, { y: 10 });
      tl.to($('#imp text'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, at('impredicative.', c1, 11.52));
      sfx('shimmer', at('impredicative.', c1, 11.52), 0.35);

      // Russell's old card slides in; "banned" thuds
      const c2 = cue.russell;
      tl.from($('#rus'), { x: -60, opacity: 0, duration: 0.55, ease: 'power3.out' }, c2 - 0.1);
      sfx('door', c2, 0.3);
      const bn = at('banned', c2, 13.92);
      A.shake(tl, $('#rus'), bn, 4);
      tl.to($('#loop path'), { attr: { stroke: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, bn);
      tl.to($('#loop polygon'), { attr: { fill: '#ff6b6b' }, duration: 0.3, yoyo: true, repeat: 1 }, bn);
      A.fadeUp(tl, $('#rus2'), at('fearing', bn, 15.84) - 0.2, { y: 8 });

      // Girard: the circle is harmless, consistent
      const c3 = cue.girard;
      A.fadeUp(tl, $('#gc'), c3, { y: 8 });
      sfx('tick', c3, 0.3);
      const hm = at('harmless:', c3, 19.92);
      tl.to($('#loop path'), { attr: { 'stroke-width': 4 }, duration: 0.35, yoyo: true, repeat: 1 }, hm);
      const cs = at('two', hm, 21.36);
      tl.from($('#st'), { scale: 1.8, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, ease: 'power3.in' }, cs);
      sfx('stamp', cs + 0.3, 0.5);
      tl.to($('#rus'), { opacity: 0.55, duration: 0.5 }, cs);

      // idle motion
      A.pulse(tl, $('#loop'), it + 0.8, Math.max(1.6, c2 - it - 1.2), { to: 0.5 });
      A.bob(tl, $('#imp'), c1 + 0.8, 2.8, 2);
      A.bob(tl, $('#ty'), c3 + 0.4, Math.max(1.4, dur - c3 - 0.4 - 1.4), 2);
    },
  };
})(window);
