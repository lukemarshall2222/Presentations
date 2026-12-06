/* F10 · The Π binder */
(function (G) {
  const D = G.SB_DRAW, A = G.ANIM, O = G.FET, { t, term } = D;
  const J1 = O.ID + ' : ' + O.ID_T, J2 = 'λβ : ∗. λx : β. x : Πβ : ∗. β → β';
  const DT = 'D : ' + O.TW_T, CT = '∘ : ' + O.CMP_T;
  const bobTo = (tl, el, st, end, amp) => { const k = Math.floor((end - st) / 2.8); if (k > 0) A.bob(tl, el, st, k * 2.8, amp); };
  const pulseTo = (tl, el, st, end, o) => { const k = Math.floor((end - st) / 1.6); if (k > 0) A.pulse(tl, el, st, k * 1.6, o); };

  G.SCENES.F10 = {
    title: 'The Π binder',
    defaults: { duration: 27.44, cues: { rename: 11.76, more: 17.28 } },
    svg: () =>
      `<g id="j1">${term(500, 105, J1, { s: 30, a: 'middle' })}</g>` +
      `<g id="cap">${t(500, 190, 'Π: "for every type α, a function from α to α"', { a: 'middle', s: 17, c: 'f', w: 700 })}</g>` +
      `<g id="j2">${term(500, 270, J2, { s: 22, a: 'middle' })}</g>` +
      `<g id="ok">${t(500, 320, 'rename on both sides: the same term, the same type ✓', { a: 'middle', s: 15, c: 'g' })}</g>` +
      `<g id="dt">${term(80, 405, DT, { s: 20 })}</g>` +
      `<g id="ct">${term(80, 470, CT, { s: 20 })}</g>`,

    build(tl, { $, $$, cue, at, sfx }) {
      const dur = 27.44;
      const gl = (root, ids) => ids.map(i => $(`${root} .gl[data-i="${i}"]`)).filter(Boolean);
      const range = (p, q) => Array.from({ length: q - p + 1 }, (_, k) => p + k);
      const swell = (els, tt, c, k = 1.4) => tl.to(els, Object.assign({ scale: k, transformOrigin: '50% 60%', duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, c ? { fill: c } : {}), tt);
      const tw = (root, from) => [...$$(`${root} .twire`)].filter(w => +w.dataset.to >= from);

      // the identity, then its new type: Π first, then the rest as it is read
      tl.from(gl('#j1', range(0, 18)), { opacity: 0, duration: 0.01, stagger: 0.04 }, 0.15);
      sfx('type', 0.15, 0.3);
      A.wires(tl, $('#j1'), 0.9, { only: 'term', d: 0.4 });
      tl.from(tw('#j1', 0).filter(w => +w.dataset.to < 18), { drawSVG: 0, duration: 0.45 }, 1.0);
      const tPi = at('pi.', 2, 3.32);
      tl.from(gl('#j1', [20]), { scale: 3, opacity: 0, transformOrigin: '50% 60%', duration: 0.5, ease: 'back.out(1.8)' }, tPi - 0.15);
      sfx('shimmer', tPi - 0.1, 0.4);
      const tPa = at('Pi', tPi, 4.24);
      tl.from(gl('#j1', range(21, 26)), { opacity: 0, x: -8, duration: 0.3, stagger: 0.05 }, at('alpha,', tPa, 4.56) - 0.1);
      const tAa = at('alpha', tPa + 0.6, 5.28);
      tl.from(gl('#j1', range(28, 32)), { opacity: 0, x: -8, duration: 0.3, stagger: 0.08 }, tAa - 0.05);
      tl.from(tw('#j1', 18), { drawSVG: 0, duration: 0.55, stagger: 0.1 }, at('reads:', tAa, 6.48) - 0.2);
      // the reading
      const tFe = at('for', 6.5, 7.36);
      A.type(tl, $('#cap text'), tFe - 0.1, { cps: 20 });
      swell(gl('#j1', [20, 21]), at('every', tFe, 7.6), '#8be6d8');
      swell(gl('#j1', [28, 30, 32]), at('function', tFe, 9.04));

      // step 1: the α in the type is bound too; renaming works on both sides
      const c1 = cue.rename;
      const tBd = at('bound', c1, 13.36);
      swell(gl('#j1', [28, 32]), at('alpha', c1, 12.32), '#3fd1c0');
      tl.to(tw('#j1', 18), { attr: { 'stroke-width': 3.4 }, duration: 0.3, yoyo: true, repeat: 1 }, tBd - 0.1);
      sfx('ding', tBd, 0.3);
      const tRn = at('renaming', c1, 14.48);
      tl.from(gl('#j2', range(0, 32)), { opacity: 0, y: -24, duration: 0.45, stagger: 0.012, ease: 'power2.out' }, tRn - 0.5);
      // the four β's flip in together, on both sides of the colon
      tl.fromTo(gl('#j2', [1, 13, 21, 28, 32]), { scaleY: 0, transformOrigin: '50% 60%' }, { scaleY: 1, duration: 0.35, stagger: 0.05, ease: 'back.out(2)', immediateRender: false }, tRn + 0.1);
      sfx('flip', tRn + 0.1, 0.4);
      A.wires(tl, $('#j2'), tRn + 0.6, { d: 0.45, stagger: 0.08 });
      const tBo = at('both', tRn, 15.6);
      swell(gl('#j2', [1, 13]), tBo - 0.1);
      swell(gl('#j2', [21, 28, 32]), tBo + 0.2);
      A.fadeUp(tl, $('#ok'), at('once.', tBo, 16.48) - 0.3, { y: 8, d: 0.45 });
      sfx('chime', at('once.', tBo, 16.48), 0.3);

      // step 2: the types of the other examples
      const c2 = cue.more;
      tl.from(gl('#dt', [0, 2]), { opacity: 0, x: -14, duration: 0.3, stagger: 0.06 }, c2);
      sfx('type', c2, 0.3);
      const tFo = at('for', c2, 19.04), tFn = at('function', tFo, 20.56), tTo = at('to', tFn, 21.6);
      tl.from(gl('#dt', range(4, 10)), { opacity: 0, duration: 0.01, stagger: 0.05 }, tFo - 0.05);
      tl.from(gl('#dt', range(12, 18)), { opacity: 0, y: -10, duration: 0.25, stagger: 0.04 }, tFn - 0.4);
      tl.from(gl('#dt', range(20, 26)), { opacity: 0, y: -10, duration: 0.25, stagger: 0.04 }, tTo);
      tl.from($$('#dt .twire'), { drawSVG: 0, duration: 0.5, stagger: 0.08 }, at('alpha.', tTo, 22.72) - 0.2);
      const tCo = at('composition:', c2, 24.32);
      tl.from(gl('#ct', range(0, 42)), { opacity: 0, duration: 0.01, stagger: 0.018 }, tCo - 0.5);
      sfx('type', tCo - 0.5, 0.3);
      // α, β, γ named one by one; each binder's wires draw as it is said
      [['alpha,', 5, 25.68], ['beta', 8, 26.4], ['gamma.', 11, 27.12]].forEach(([w, i, fb]) => {
        const tt = at(w, tCo, fb);
        swell(gl('#ct', [i]), tt - 0.1, null, 1.6);
        tl.from(tw('#ct', 0).filter(x => +x.dataset.to === i), { drawSVG: 0, duration: 0.4, stagger: 0.06 }, tt - 0.1);
      });
      sfx('pop', at('gamma.', tCo, 27.12) - 0.1, 0.35);

      // gentle life
      pulseTo(tl, $$('#j1 .twire'), 8.6, 11.8, { to: 0.5 });
      bobTo(tl, $('#j1'), 11.0, 27.4, 2);
      pulseTo(tl, $('#ok'), 17.2, 23.6, { to: 0.6 });
      tl.to({}, { duration: 0.01 }, dur + 0.35);
    },
  };
})(window);
